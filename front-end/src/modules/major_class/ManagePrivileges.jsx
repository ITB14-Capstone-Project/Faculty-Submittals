import React, { useState, useEffect, useContext } from "react";
import styles from "../styles/ManagePrivileges.module.css";
import { AuthContext } from "../major_class/Admin_UI";
import UseLoading from "../hooks/useLoading";
import { useFetchPrivileges } from "../hooks/privileges/useFetchPrivileges";
import { useUpdatePrivilege } from "../hooks/privileges/useUpdatePrivilege";

import { ToastContainer } from "react-toastify";
import { useToastMessage } from "../hooks/useToastMessage";
import { useConfirmation } from "../hooks/useConfirmation";

const ManagePrivileges = () => {

  const { showSavePrivilege } = useConfirmation()
  const { notify } = useToastMessage()

  const { createPrivilege, create_privilege_loading, create_privilege_error, create_privilege_success } = useUpdatePrivilege();
  const { fetch_privileges, privilege_loading } = useFetchPrivileges();
  const { id, role } = useContext(AuthContext) || {};
  const userId = id;

  const [privileges, setPrivileges] = useState({
    admin_department_chair: {},
    admin_secretary: {},
    faculty_member: {},
  });

  const [checkedCount, setCheckedCount] = useState(0);

  const calculateCheckedCount = () => {
    let count = 0;
    Object.keys(privileges).forEach((role) => {
      Object.keys(privileges[role]).forEach((privilege) => {
        if (privileges[role][privilege]) {
          count += Object.values(privileges[role][privilege]).filter(Boolean).length;
        }
      });
    });
    setCheckedCount(count);
  };

  useEffect(() => {
    calculateCheckedCount();
    create_privilege_error && alert(create_privilege_error);
    create_privilege_success && alert(create_privilege_success);
  }, [privileges, create_privilege_error, create_privilege_success]);

  useEffect(() => {
    if (fetch_privileges && Array.isArray(fetch_privileges)) {
      const updatedPrivileges = {
        admin_department_chair: {},
        admin_secretary: {},
        faculty_member: {},
      };

      fetch_privileges.forEach(({ id, role, privilege, privilege_status }) => {
        if (!updatedPrivileges[role]) {
          updatedPrivileges[role] = {};
        }

        if (!updatedPrivileges[role][privilege]) {
          updatedPrivileges[role][privilege] = {};
        }

        updatedPrivileges[role][privilege][id] = privilege_status === "true";
      });
      setPrivileges(updatedPrivileges);
    }
  }, [fetch_privileges]);

  const handleSelectAll = (role, isChecked) => {
    setPrivileges((prevPrivileges) => ({
      ...prevPrivileges,
      [role]: Object.keys(prevPrivileges[role]).reduce((acc, privilege) => {
        acc[privilege] = Object.keys(prevPrivileges[role][privilege]).reduce((acc2, id) => {
          acc2[id] = isChecked;
          return acc2;
        }, {});
        return acc;
      }, {}),
    }));
  };

  const handlePrivilegeChange = (role, privilege, id) => {
    setPrivileges((prevPrivileges) => ({
      ...prevPrivileges,
      [role]: {
        ...prevPrivileges[role],
        [privilege]: {
          ...prevPrivileges[role][privilege],
          [id]: !prevPrivileges[role][privilege][id], 
        },
      },
    }));
  };

  const handleCreatePrivilege = async () => {
    if (!checkedCount) {
      notify("info","You have to select at least one (1) privilege.");
      return;
    }
  
    const privilegesToUpdate = [];
  
    Object.keys(privileges).forEach((role) => {
      Object.keys(privileges[role]).forEach((privilege) => {
        Object.keys(privileges[role][privilege]).forEach((id) => {
          const status = privileges[role][privilege][id] ? "true" : "false"; 
          privilegesToUpdate.push({
            user_id: userId,  
            role: role,      
            privilege: privilege,
            privilege_status: status, 
            id: id, 
          });
        });
      });
    });

  
    const yesNoDialog = await showSavePrivilege("Save the Privileges?");
    if (yesNoDialog) {
      try {
        await createPrivilege(privilegesToUpdate);

      } catch (error) {
        console.error("Error updating privileges", error);
        notify("error","There was an error updating the privileges. Please try again.");
      }
    }
  };
  
  

  const renderPrivilegeItem = (role, key, label, id) => {
    return (
      <div key={id} className={styles.privilegeItem}>
        <label className={styles.privilegeLabel} htmlFor={`${role}_${key}_${id}`}>
          <input
            type="checkbox"
            className={styles.checkbox}
            id={`${role}_${key}_${id}`} 
            checked={privileges[role]?.[key]?.[id] || false}  
            onChange={() => handlePrivilegeChange(role, key, id)}
          />
          {label}
        </label>
      </div>
    );
  };

  const renderPrivilegesSection = (role, privilegesList) => {
    const isAllSelected = Object.values(privileges[role]).every((priv) =>
      Object.values(priv).every((status) => status)
    );

    return (
      <div className={styles.privilegesCard}>
        <div className={styles["privilege-card-header"]}>
          <h3 className={styles.sectionTitle}>
          {role === 'admin_dean' ? 'Dean' : 
           role === 'admin_department_chair' ? 'Department Chair' : 
           role === 'admin_secretary' ? 'Secretary' : 
           role === 'faculty_member' ? 'Faculty Member' : 
          '--'}
          </h3>
          <label>
            Select All
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={(e) => handleSelectAll(role, e.target.checked)}
            />
          </label>
        </div>
        <div className={styles.privilegeItems}>
          {privilegesList.map(({ label, key }) =>
            Object.keys(privileges[role][key] || {}).map((id) =>
              renderPrivilegeItem(role, key, label, id)
            )
          )}
        </div>
      </div>
    );
  };

  if (create_privilege_loading || privilege_loading) return <UseLoading />;

  return (
    <div className={styles.managePrivileges}>
      <h2 className={styles.mainTitle}>Manage Privileges</h2>
      <div className={styles.rolesContainer}>
        {renderPrivilegesSection("admin_department_chair", [
          { label: "Can view dashboard", key: "viewDashboard" },
          { label: "Can manage academic tracker", key: "manageAcademicTracker" },
          { label: "Can set documents", key: "setDocuments" },
          { label: "Can manage teaching load", key: "manageTeachingLoad" },
          { label: "Can manage submitted requirements", key: "manageSubmittedRequirements" },
          { label: "Can manage users", key: "manageUsers" },
          { label: "Can manage repository", key: "manageRepository" },
          { label: "Can manage units", key: "manageUnits" },
          { label: "Can manage mastery", key: "manageMastery" },
          { label: "Can generate reports", key: "generateReports" },
        ])}
        {renderPrivilegesSection("admin_secretary", [
          { label: "Can view dashboard", key: "viewDashboard" },
          { label: "Can manage academic tracker", key: "manageAcademicTracker" },
          { label: "Can view submitted requirements", key: "manageSubmittedRequirements" },
          { label: "Can view units", key: "manageUnits" },
          { label: "Can view mastery", key: "manageMastery" },
          { label: "Can view users", key: "manageUsers" },
          { label: "Can manage repository", key: "manageRepository" },
        ])}
        {renderPrivilegesSection("faculty_member", [
          { label: "Can view dashboard", key: "viewDashboard" },
          { label: "Can submit documents", key: "submitDocuments" },
          { label: "Can generate reports", key: "generateReports" },
          { label: "Can view profile", key: "viewProfile" },
          { label: "Can change credentials", key: "changeCredentials" },
        ])}
      </div>

      <button onClick={handleCreatePrivilege} className={styles.save}>
        Save
      </button>
      <ToastContainer/>
    </div>
  );
};

export default ManagePrivileges;
