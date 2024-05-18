import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Faculty from '../Faculty';
import FacultyLogIn from '../FacultyLogIn';
import Dashboard from '../components/Dashboard';
import CCS113 from '../components/CCS113';
import CCS112 from '../components/CCS112';
import ITEW4 from '../components/ITEW4';


const PageRouter = () => {  
  return (
    <Router>
      <Routes>
        <Route exact path='faculty' element={<Faculty />}>
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='courses/ccs113' element={<CCS113 />} />
          <Route path='courses/ccs112' element={<ITEW4 />} />
          <Route path='courses/ITEW4' element={<CCS112 />} />
        </Route>
        <Route exact path='/faculty/login' element={<FacultyLogIn />} /> 
        <Route path='*' element={<div>Page Not Found</div>} />
      </Routes>
    </Router>
  )
}

export default PageRouter