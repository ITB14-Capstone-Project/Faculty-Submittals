import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'
import { useCurrentLoggedIn } from '../hooks/useCurrentLoggedIn'
import { useMyCourses } from '../hooks/useMyCourses'


const Faculty_UI = () => {
  const { userProfile } = useCurrentLoggedIn();
  const { listMember } = useMyCourses();
  // const listMember = [
  //   {
  //     id: documentList.map(docu=>docu.folderId), 
  //     title: documentList.map(docu=>docu.courseCode), 
  //     description: documentList.map(docu=>docu.courseDescription)

  //   }
  // ]

  const sideBarOptions = {
    myDashboard: 'my dashboard',
    myCourses: 'my courses'
  }

  return (
    <div className='App'>
      <Header 
        currentUsername = {localStorage.getItem('Role') === 'faculty member' ? userProfile.currentUsername : ''}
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