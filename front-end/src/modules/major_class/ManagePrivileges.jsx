import React, { useState, useEffect, useContext } from "react";
import styles from "../styles/ManagePrivileges.module.css";
import { useCreatePrivilege } from "../hooks/privileges/useCreatePrivilege";
import { AuthContext } from  "../major_class/Admin_UI"
import UseLoading from "../hooks/useLoading"
import { useDeletePrivilege } from "../hooks/privileges/useDeletePrivilege";
import { useFetchPrivileges } from "../hooks/privileges/useFetchPrivileges";

const ManagePrivileges = () => {
  
  const { createPrivilege, create_privilege_loading } = useCreatePrivilege();
  const { deletePrivilege, delete_privilege_loading} = useDeletePrivilege();
  const { fetch_privileges , privilege_loading} = useFetchPrivileges();

  const { id , role } = useContext(AuthContext);

  const [privileges, setPrivileges] = useState({
    admin_department_chair: {
      viewDashboard: false,
      manageAcademicYear: false,
      setDocuments: false,
      manageTeachingLoad: false,
      manageSubmittedRequirements: false,
      manageUsers: false,
      manageRepository: false,
      generateReports: false,
    },
    admin_secretary: {
      viewDashboard: false,
      manageAcademicYear: false,
      manageSubmittedRequirements: false,
      manageUsers: false,
      manageRepository: false,
    },
    faculty_member: {
      viewDashboard: false,
      submitDocuments: false,
      generateReports: false,
      viewProfile: false,
      changeCredentials: false,
    },
  });

  const [checkedCount, setCheckedCount] = useState(0);

  // Function to calculate total checked checkboxes
  const calculateCheckedCount = () => {
    let count = 0;
    Object.keys(privileges).forEach((role) => {
      Object.keys(privileges[role]).forEach((privilege) => {
        if (privileges[role][privilege]) {
          count += 1;
        }
      });
    });
    setCheckedCount(count); // Update the count in state
  };

  // Call this function whenever privileges state changes
  useEffect(() => {
    calculateCheckedCount();
  }, [privileges]);

  // Function to handle "Select All" functionality
  const handleSelectAll = (role, isChecked) => {
    setPrivileges((prevPrivileges) => ({
      ...prevPrivileges,
      [role]: Object.keys(prevPrivileges[role]).reduce((acc, privilege) => {
        acc[privilege] = isChecked; // Set all privileges to true or false
        return acc;
      }, {}),
    }));
  };

  // Function to handle individual privilege checkbox changes
  const handlePrivilegeChange = (role, privilege) => {
    setPrivileges((prevPrivileges) => ({
      ...prevPrivileges,
      [role]: {
        ...prevPrivileges[role],
        [privilege]: !prevPrivileges[role][privilege],
      },
    }));
  };

  const handleCreatePrivilege = async () => {
  if (!checkedCount) {
    alert('You have to select at least one (1) privilege.');
    return;
  }

  const createPrivilegeContainer = {};
  const privilegesToDelete = []; 

  Object.keys(privileges).forEach((role) => {
    createPrivilegeContainer[role] = Object.keys(privileges[role]).filter(
      (privilege) => privileges[role][privilege]
    );
    if (fetch_privileges[role]) {
      Object.keys(privileges[role]).forEach((privilege) => {
        if (!privileges[role][privilege] && fetch_privileges[role].includes(privilege)) {
          privilegesToDelete.push({ role, privilege });
        }
      });
    }
  });

  const yesNoDialog = confirm('Save the Privilege?');
  if (yesNoDialog) {
    alert('Successfully Saved!');

    // Call createPrivilege to save new privileges
    await createPrivilege({ id, createPrivilegeContainer, role });

   /* hindi pa nagana */
    // for (const { role, privilege } of privilegesToDelete) {
    //   await deletePrivilege({ id, role, privilege });
    // }
  }
};


  const renderPrivilegesSection = (role, privilegesList) => {
    const isAllSelected = Object.values(privileges[role]).every(Boolean);


    return (
      <div className={styles.privilegesCard}>
        <div className={styles["privilege-card-header"]}>
          <h3 className={styles.sectionTitle}>
            {role
              .replace(/([A-Z])/g, " $1")
              .trim()
              .toUpperCase()}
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
          {privilegesList.map(({ label, key }) => (
            <div key={key} className={styles.privilegeItem}>
              <label
                className={styles.privilegeLabel}
                htmlFor={`${role}_${key}`}
              >
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  id={`${role}_${key}`}
                  checked={privileges[role][key]}
                  onChange={() => handlePrivilegeChange(role, key)}
                />
                {label}
              </label>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (create_privilege_loading || delete_privilege_loading) return <UseLoading />;
  
  return (
    <div className={styles.managePrivileges}>
      <h2 className={styles.mainTitle}>Manage Privileges</h2>
      <div className={styles.rolesContainer}>
        {renderPrivilegesSection("admin_department_chair", [
          { label: "Can view dashboard", key: "viewDashboard" },
          { label: "Can manage academic year", key: "manageAcademicYear" },
          { label: "Can set documents", key: "setDocuments" },
          { label: "Can manage teaching load", key: "manageTeachingLoad" },
          {
            label: "Can manage submitted requirements",
            key: "manageSubmittedRequirements",
          },
          { label: "Can manage users", key: "manageUsers" },
          { label: "Can manage repository", key: "manageRepository" },
          { label: "Can generate reports", key: "generateReports" },
        ])}
        {renderPrivilegesSection("admin_secretary", [
          { label: "Can view dashboard", key: "viewDashboard" },
          { label: "Can manage academic year", key: "manageAcademicYear" },
          {
            label: "Can manage submitted requirements",
            key: "manageSubmittedRequirements",
          },
          { label: "Can manage users", key: "manageUsers" },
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
    </div>
  );
};

export default ManagePrivileges;
