import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'

const Admin_UI = () => {

  const listMember = [
    {id: '2001', path: 'faculty-member/2001', title: 'Kathleen Equial'},
    {id: '2002', path: 'faculty-member/2002', title: 'Alastair Ferrer'},
    {id: '2003', path: 'faculty-member/2003', title: 'Lander Pelagio'},
  ]

  return (
    <div className='App'>
      <Header 
        currentUsername = 'Dr. Kathleen Equial'
        userType = 'Admin No'
        type='admin'
      />
      <MainContent />
      <Footer />
      <SideBar 
        listHeader = 'My Faculty Member'
        listMember = {listMember}
        type='admin'
      />
    </div>
  )
}

export default Admin_UI
