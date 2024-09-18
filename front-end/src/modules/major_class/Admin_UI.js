
import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'
import { useCurrentLoggedIn } from '../hooks/useCurrentLoggedIn'
import { useMyCourses } from '../hooks/useMyCourses'


const Admin_UI = () => {
  const { userProfile  } = useCurrentLoggedIn();
  const { documentList } = useMyCourses();
  
  const sideBarOptions = {
    myDashboard: {
      title: 'my dashboard',
      path: 'dashboard'
    },
     manageTeachingLoad: {
      title: 'manage teaching load',
      path: 'manage-teaching-load'
    },
    manageAcademicYear: {
      title: 'manage academic year',
      path: 'manage-academic-year'
    },
    myFacultyMembers: {
      title: 'faculty members',
      path: 'faculty-members'
    },
    userManagement: {
      title: 'manage users',
      path: 'manage-users'
    },
    manageRepository: {
      title: 'manage repository',
      path: 'manage-repository'
    },
    managePrivileges: {
      title: 'manage privileges',
      path: 'manage-privileges'
    },
  }

  return (
    <div className='App'>
      <Header 
        currentUsername={userProfile.currentUsername || ''}
        userId= {userProfile.number || '' }
        type='admin'
        logoutPath='/admin/login/'
        assignedLoadsInfo={documentList}
      />  
      <MainContent/>    
      <Footer />
      <SideBar 
        sideBarOptions = {sideBarOptions}
        type='admin'
      />
   
    </div>
  );
}

export default Admin_UI;
