
import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'
import { useCurrentLoggedIn } from '../hooks/useCurrentLoggedIn'


const Admin_UI = () => {
  const { userProfile } = useCurrentLoggedIn();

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
    // manageReminders: {
    //   title: 'manage reminders',
    //   path: 'manage-reminders'
    // }
  }

  return (
    <div className='App'>
      <Header 
        currentUsername={localStorage.getItem('Role') === 'dean' || 'departmentChair' || 'secretary' ? userProfile.currentUsername : ''}
        userId= {localStorage.getItem('Role') === 'dean' || 'departmentChair' || 'secretary' ? userProfile.number : '' }
        type='admin'
        logoutPath='/admin/login/'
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
