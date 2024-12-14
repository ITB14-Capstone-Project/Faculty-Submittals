import React, { Suspense } from "react";
import { useCurrentUser } from "../hooks/users/useCurrentUser";
import UseLoading from "../hooks/useLoading";
import { useFetchPrivileges } from "../hooks/privileges/useFetchPrivileges";
import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";

const Header = React.lazy(()=> import( "../components/Header"))
const MainContent = React.lazy(()=> import("../components/MainContent"))
const Footer = React.lazy(()=> import("../components/Footer"))
const SideBar = React.lazy(()=> import("../components/SideBar"))

export const AuthContext = React.createContext();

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
    <Suspense fallback={ <UseLoading />}> 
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
            <Header
              currentUsername={`${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase()}
              userId={currentUser.data.id}
              type="faculty"
              logoutPath="/faculty/login/"
            />
            <MainContent />
            <Footer />
            <SideBar sideBarOptions={sideBarOptions} type="faculty" />
        </div>
      </AuthContext.Provider>
    </Suspense>  
  );
};

export default Faculty_UI;
