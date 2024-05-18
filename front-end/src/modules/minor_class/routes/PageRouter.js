import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Faculty from '../Faculty';
import FacultyLogIn from '../FacultyLogIn';
import Dashboard from '../components/Dashboard';
import Course from '../components/Course';

const PageRouter = () => {
  return (
    <Router>
      <Routes>
        <Route exact path='faculty' element={<Faculty />}>
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='courses/ccs113' element={<Course />} />
        </Route>
        <Route exact path='faculty/login' element={<FacultyLogIn />} />
        <Route path='*' element={<div>Page Not Found</div>} />
      </Routes>
    </Router>
  )
}

export default PageRouter