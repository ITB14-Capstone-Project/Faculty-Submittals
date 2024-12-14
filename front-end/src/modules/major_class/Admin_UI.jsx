import React, { Suspense } from "react";
import { useCurrentUser } from "../hooks/users/useCurrentUser";
import UseLoading from "../hooks/useLoading";
import { useFetchPrivileges } from "../hooks/privileges/useFetchPrivileges";
import { useFetchAcademicYear } from "../hooks/academic-year/useFetchAcademicYear";

const Header = React.lazy(()=>import("../components/Header"))
const MainContent = React.lazy(()=> import("../components/MainContent"))
const Footer  = React.lazy(()=> import("../components/Footer"))
const SideBar = React.lazy(()=> import("../components/SideBar"))

export const AuthContext = React.createContext();

const Admin_UI = () => {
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

  const privilegeDeptChair = getPrivilegesByRole('admin_department_chair');
  const privilegeSecretary = getPrivilegesByRole('admin_secretary');

  const sideBarOptions = {
    myDashboard: { title: "my dashboard", path: "dashboard" },
    setDocuments: { title: "manage Set Documents", path: "set-documents" },
    manageTeachingLoad: { title: "manage teaching load", path: "manage-teaching-load" },
    manageAcademicTracker: { title: "manage academic tracker", path: "manage-academic-tracker" },
    submittedRequirements: { title: "Submitted Requirements", path: "submitted-requirements" },
    userManagement: { title: "manage users", path: "manage-users" },
    manageRepository: { title: "manage repository", path: "manage-repository" },
    managePrivileges: { title: "manage privileges", path: "manage-privileges" },
    generateReport: { title: "generate report", path: "generate-report" },
    manageDocumentTemplate: { title: "manage document template", path: "manage-document-template" },
    manageUnits: { title: "manage units", path: "manage-units" },
    manageMastery: { title: "manage mastery", path: "manage-mastery" },
  };

  return (
    <Suspense fallback={ <UseLoading />}> 
      <AuthContext.Provider
        value={{
          role: currentUser.data.role,
          id: currentUser.data.id,
          fullname: `${currentUser.data.lastname}, ${currentUser.data.firstname} ${currentUser.data.middlename} `.toUpperCase(),
          program: currentUser.data.program,
          privilegeDeptChair,
          privilegeSecretary,
          currentAcademicYear,
        }}
      >
        <div className="App">
            <Header
              currentUsername={`${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase()}
              userId={currentUser.data.id}
              type="admin"
              logoutPath="/admin/login/"
            />
            <MainContent />
            <Footer />
            <SideBar sideBarOptions={sideBarOptions} type="admin" />
        </div>
      </AuthContext.Provider>
    </Suspense>
  );
};

export default Admin_UI;
