import React, { createContext, useEffect } from "react";
import Header from "../components/Header";
import MainContent from "../components/MainContent";
import Footer from "../components/Footer";
import SideBar from "../components/SideBar";
import { useCurrentUser } from "../hooks/users/useCurrentUser";
import UseLoading from "../hooks/useLoading";
import { useFetchPrivileges } from "../hooks/privileges/useFetchPrivileges";

import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";

// Create a context
export const AuthContext = createContext();

const Faculty_UI = () => { 
  const { currentUser, loading, error } = useCurrentUser();
  const { currentAcademicYear, fetchAcademicYearLoading} = useFetchAcademicYear()
  const { fetch_privileges } = useFetchPrivileges()
  
  const sideBarOptions = {
    myDashboard: "my dashboard",
    myCourses: "submittals per course",
    otherSubmittals: "submittals per faculty",
    documentsTemplate: "documents template",
    manageMyMastery: "manage my mastery",
  };


  if (loading || fetchAcademicYearLoading) return <UseLoading />;

  if (error) return <div>Error: {error}</div>;

  const privilegesFaculty = fetch_privileges
  .filter(val => val.role === 'faculty_member')
  .map(val => ({
    privilege: val.privilege,
    privilege_status: val.privilege_status
  }));

  return (
    <AuthContext.Provider
      value={{ role: currentUser.data.role, 
               id: currentUser.data.id, 
               fullname: `${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase(),
               email: currentUser.data.email,
               privilegesFaculty: privilegesFaculty,
               currentAcademicYear: currentAcademicYear
              }}
    >
      <div className="App">
        <Header
          currentUsername={`${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase()}
          userId={currentUser.data.id}
          type="faculty"
          logoutPath="/faculty/login/"
        />
        <MainContent />
        <Footer />
        <SideBar 
          sideBarOptions={sideBarOptions} 
          type="faculty"
        />
      </div>
    </AuthContext.Provider>
  );
};

export default Faculty_UI;

