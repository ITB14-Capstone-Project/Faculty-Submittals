import React from 'react'
import LogIn from "../components/LogIn";

const AdminLogIn = () => {
  return (
    <LogIn userType="admin" path="/admin/dashboard" />
  );
};

export default AdminLogIn;
