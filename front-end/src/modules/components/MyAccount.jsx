import React, { useContext, useEffect, useState } from "react";
import MyAccountCSS from "../styles/MyAccount.module.css";
import UseLoading from "../hooks/useLoading";

import { AuthContext as AdminAuthContext } from '../major_class/Admin_UI';
import { AuthContext as FacultyAuthContext } from '../minor_class/Faculty_UI';
import { useFetchUsers } from "../hooks/users/useFetchUsers";
import defaultImage from '../images/default-profile-picture.jpg';

const MyAccount = () => {
  const { users, fetchUsersLoading } = useFetchUsers();
  const adminContext = useContext(AdminAuthContext);
  const facultyContext = useContext(FacultyAuthContext);
  
  const context = adminContext || facultyContext;
  const { id, role } = context || {};

  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [profilePicture, setProfilePicture] = useState(defaultImage); 

  useEffect(() => {
    if (!fetchUsersLoading && users.length) {
      const foundUser = users.find(user => user.id === id);
      setCurrentUser(foundUser);
      setLoading(false);
    }

    if (currentUser) {
      const pictureUrl = currentUser.profile_picture 
        ? `http://127.0.0.1:8000/storage/${currentUser.profile_picture}` 
        : defaultImage; 
      setProfilePicture(pictureUrl);
    }
    
  }, [fetchUsersLoading, users, id, currentUser]);

  if (loading) return <UseLoading />;

  const { firstname, lastname, middlename, gender, department } = currentUser || {};

  return (
    <div className={MyAccountCSS["profile-container"]}>
      <div className={MyAccountCSS["profile-card"]}>
        <div className={MyAccountCSS["profile-header"]}>
          <div className={MyAccountCSS["image-container"]}>
            <img
              src={profilePicture}
              alt="profile"
              className={`${MyAccountCSS["profile-picture"]} ${MyAccountCSS["fade-in"]}`}
            />
          </div>

          <h2>{`${firstname} ${middlename} ${lastname}` || "Please Contact Admin for Support"}</h2>
          <p className={MyAccountCSS["profile-role"]}>
            {role === 'admin_dean' ? 'Dean' : 
              role === 'admin_department_chair' ? 'Department Chair' : 
              role === 'admin_secretary' ? 'Secretary' : 
              role === 'faculty_member' ? 'Faculty Member' : 
              '--'}
          </p>
        </div>
        <div className={MyAccountCSS["profile-details"]}>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>
              {role === "faculty_member" ? "Faculty Number:" : "Admin ID:"}
            </span>
            <span className={MyAccountCSS["profile-value"]}>{id || "--"}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Sex:</span>
            <span className={MyAccountCSS["profile-value"]}>{gender || "--"}</span>
          </div>
          <div className={MyAccountCSS["profile-row"]}>
            <span className={MyAccountCSS["profile-label"]}>Department:</span>
            <span className={MyAccountCSS["profile-value"]}>{department?.replace(/_/g, " ") || "--"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAccount;
