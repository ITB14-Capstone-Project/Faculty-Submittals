import React, { createContext, useEffect } from "react";
import Header from "../components/Header";
import MainContent from "../components/MainContent";
import Footer from "../components/Footer";
import SideBar from "../components/SideBar";
import { useCurrentUser } from "../hooks/users/useCurrentUser";
import UseLoading from "../hooks/useLoading";
import { useFetchSetDocuments } from "../hooks/set-documents/useFetchSetDocuments";

// Create a context
export const AuthContext = createContext();

const Admin_UI = () => {
  const { currentUser, loading, fetchCurrentUser, error } = useCurrentUser();
  const { setDocuments } = useFetchSetDocuments()

  const sideBarOptions = {
    myDashboard: { title: "my dashboard", path: "dashboard" },
    setDocuments: { title: "Set Documents", path: "set-documents" },
    manageTeachingLoad: {
      title: "manage teaching load",
      path: "manage-teaching-load",
    },
    manageAcademicYear: {
      title: "manage academic year",
      path: "manage-academic-year",
    },
    submittedRequirements: {
      title: "Submitted Requirements",
      path: "submitted-requirements",
    },
    userManagement: { title: "manage users", path: "manage-users" },
    manageRepository: { title: "manage repository", path: "manage-repository" },
    managePrivileges: { title: "manage privileges", path: "manage-privileges" },
  };

  useEffect(() => {
    const userId = sessionStorage.getItem("authenticated");
    if (userId) {
      fetchCurrentUser(userId);
    }
  }, []);

  if (loading) return <UseLoading />;

  if (error) return <div>Error: {error}</div>;

  return (
    <AuthContext.Provider
      value={{ role: currentUser.data.role, id: currentUser.data.id }}
    >
      <div className="App">
        <Header
          // currentUsername={currentUser.data.role
          //   .replace("admin_", "")
          //   .replace(/_/g, " ")
          //   .split(" ")
          //   .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          //   .join(" ")}
          currentUsername={`${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase()}
          userId={currentUser.data.id}
          type="admin"
          logoutPath="/admin/login/"
          myAccount={[]}
          setDocumentsInfo={setDocuments ? setDocuments : []}
        />
        <MainContent />
        <Footer />
        <SideBar sideBarOptions={sideBarOptions} type="admin" />
      </div>
    </AuthContext.Provider>
  );
};

export default Admin_UI;
