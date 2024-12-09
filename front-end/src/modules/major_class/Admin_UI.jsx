import React, { createContext } from "react";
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

const Admin_UI = () => {
  const { currentUser, loading, error } = useCurrentUser();
  const { currentAcademicYear, fetchAcademicYearLoading} = useFetchAcademicYear()
  const { fetch_privileges } = useFetchPrivileges()

  const sideBarOptions = {
    myDashboard: { title: "my dashboard", path: "dashboard" },
    setDocuments: { title: "manage Set Documents", path: "set-documents" },
    manageTeachingLoad: {
      title: "manage teaching load",
      path: "manage-teaching-load",
    },
    manageAcademicTracker: {
      title: "manage academic tracker",
      path: "manage-academic-tracker",
    },
    submittedRequirements: {
      title: "Submitted Requirements",
      path: "submitted-requirements",
    },
    userManagement: { title: "manage users", path: "manage-users" },
    manageRepository: { title: "manage repository", path: "manage-repository" },
    managePrivileges: { title: "manage privileges", path: "manage-privileges" },
    generateReport: { title: "generate report", path: "generate-report"},
    manageDocumentTemplate: { title: "manage document template", path: "manage-document-template"},
    manageUnits: { title: "manage units", path: "manage-units"},
    manageMastery: { title: "manage mastery", path: "manage-mastery"},
  };

  if (loading || fetchAcademicYearLoading) return <UseLoading />;

  if (error) return <div>Error: {error}</div>;

  const privilegeDeptChair = fetch_privileges
  .filter(val => val.role === 'admin_department_chair')
  .map(val => ({
    privilege: val.privilege,
    privilege_status: val.privilege_status
  }));

  const privilegeSecretary = fetch_privileges
    .filter(val => val.role === 'admin_secretary')
    .map(val => ({
      privilege: val.privilege,
      privilege_status: val.privilege_status
    }));


  return (

    <AuthContext.Provider
    value={{
      role: currentUser.data.role,
      id: currentUser.data.id,
      fullname: `${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase(),
      department: currentUser.data.department,
      privilegeDeptChair: privilegeDeptChair,
      privilegeSecretary: privilegeSecretary,
      currentAcademicYear: currentAcademicYear,
      fetchAcademicYearLoading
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
        <SideBar 
          sideBarOptions={sideBarOptions} 
          type="admin"
        />
      </div>
    </AuthContext.Provider>
  );
};

export default Admin_UI;
