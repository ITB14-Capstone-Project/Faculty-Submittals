import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'
import { useCurrentLoggedIn } from '../hooks/useCurrentLoggedIn'


const Faculty_UI = () => {
  const { userProfile } = useCurrentLoggedIn();
  
  const listMember = [
    {id: '1001', path: 'courses/ccs112', title: 'CCS112', description: 'Application Development and Emerging Technology'},
    {id: '1002', path: 'courses/ccs113', title: 'CCS113', description: 'Information Assurance and Security'},
    {id: '1003', path: 'courses/itew4', title: 'ITEW4', description: 'Responsive Web Design'},
  ]

  const sideBarOptions = {
    myDashboard: 'my dashboard',
    myCourses: 'my courses'
  }

  return (
    <div className='App'>
      <Header 
        currentUsername = {localStorage.getItem('Role') === 'faculty' ? userProfile.currentUsername : ''}
        userId = {localStorage.getItem('Role') === 'dean' || 'departmentChair' || 'secretary' ? userProfile.number : '' }
        type='faculty'
        logoutPath='/faculty/login/'
      />
      <MainContent />
      <Footer />
      <SideBar 
        sideBarOptions = {sideBarOptions}
        listMember = {listMember}
        type='faculty'
      />
    </div>
  )
}

export default Faculty_UI