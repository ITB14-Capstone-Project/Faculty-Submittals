import React from 'react'
import Header from '../components/Header'
import MainContent from '../components/MainContent'
import Footer from '../components/Footer'
import SideBar from '../components/SideBar'

const Admin_UI = () => {

  const listMember = [
    {id: '2001', path: '2001', title: 'Kathleen Equial'},
    {id: '2002', path: '2002', title: 'Alastair Ferrer'},
    {id: '2003', path: '2003', title: 'Lander Pelagio'},
  ]

  return (
    <div className='App'>
      <Header 
        currentUsername = 'Dr. Alice M. Lacorte'
        userType = 'Admin No'
      />
      <MainContent />
      <Footer />
      <SideBar 
        listHeader = 'My Faculty Member'
        listMember = {listMember}
      />
    </div>
  )
}

export default Admin_UI
