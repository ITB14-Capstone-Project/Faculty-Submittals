import React from 'react'
import '../../styles/admin_MainContent.css'
import { Outlet } from 'react-router-dom'

const MainContent = () => {
  return (
    <main>
      <Outlet />
    </main>
  )
}

export default MainContent