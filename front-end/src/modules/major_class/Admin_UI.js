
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
    myFacultyMembers: {
      title: 'my faculty members',
      path: 'my-faculty-members'
    },
    userManagement: {
      title: 'user management',
      path: 'user-management'
    },
    manageRepository: {
      title: 'manage repository',
      path: 'manage-repository'
    },
    manageReminders: {
      title: 'manage reminders',
      path: 'manage-reminders'
    }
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
