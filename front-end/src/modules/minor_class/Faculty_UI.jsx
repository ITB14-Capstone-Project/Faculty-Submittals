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

const Faculty_UI = () => {
  const { currentUser, loading, fetchCurrentUser, error } = useCurrentUser();
  const { setDocuments } = useFetchSetDocuments()
  
  const sideBarOptions = {
    myDashboard: "my dashboard",
    myCourses: "my courses",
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
      value={{ role: currentUser.data.role, id: currentUser.data.id, email: currentUser.data.email }}
    >
      <div className="App">
        <Header
          currentUsername={`${currentUser.data.lastname}, ${currentUser.data.firstname}`.toUpperCase()}
          userId={currentUser.data.id}
          type="faculty"
          logoutPath="/faculty/login/"
          myAccount={[]}
          setDocumentsInfo={setDocuments ? setDocuments : []}
        />
        <MainContent />
        <Footer />
        <SideBar sideBarOptions={sideBarOptions} type="faculty" />
      </div>
    </AuthContext.Provider>
  );
};

export default Faculty_UI;

