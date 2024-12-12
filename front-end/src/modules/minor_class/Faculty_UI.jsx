import React, { Suspense, createContext } from "react";
import { useCurrentUser } from "../hooks/users/useCurrentUser";
import UseLoading from "../hooks/useLoading";
import { useFetchPrivileges } from "../hooks/privileges/useFetchPrivileges";
import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";


import Header  from "../components/Header";
import MainContent from "../components/MainContent";
import Footer from "../components/Footer";
import SideBar from "../components/SideBar";


export const AuthContext = createContext();

const Faculty_UI = () => {
  const { currentUser, loading } = useCurrentUser();
  const { currentAcademicYear, fetchAcademicYearLoading } = useFetchAcademicYear();
  const { fetch_privileges } = useFetchPrivileges();


  if (loading || fetchAcademicYearLoading) return <UseLoading />;

  const getPrivilegesByRole = (role) => {
    return fetch_privileges
      .filter(val => val.role === role)
      .map(val => ({
        privilege: val.privilege,
        privilege_status: val.privilege_status,
      }));
  };

  const privilegesFaculty = getPrivilegesByRole('faculty_member');


  const sideBarOptions = {
    myDashboard: "my dashboard",
    myCourses: "submittals per course",
    otherSubmittals: "submittals per faculty",
    documentsTemplate: "documents template",
    manageMyMastery: "manage my mastery",
  };

  return (
    <AuthContext.Provider
      value={{
        role: currentUser.data.role,
        id: currentUser.data.id,
        fullname: `${currentUser.data.lastname}, ${currentUser.data.firstname} ${currentUser.data.middlename}`.toUpperCase(),
        email: currentUser.data.email,
        privilegesFaculty,
        currentAcademicYear,
      }}
    >
      <div className="App">
        <Suspense fallback={<UseLoading/>}>
          <Header
            currentUsername={`${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase()}
            userId={currentUser.data.id}
            type="faculty"
            logoutPath="/faculty/login/"
          />
          <MainContent />
          <Footer />
          <SideBar sideBarOptions={sideBarOptions} type="faculty" />
        </Suspense>
      </div>
    </AuthContext.Provider>
  );
};

export default Faculty_UI;
