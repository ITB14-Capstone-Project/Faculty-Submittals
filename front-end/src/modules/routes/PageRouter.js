import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Faculty from '../minor_class/Faculty_UI'
import Dashboard from '../components/Dashboard'
import CourseList from '../minor_class/CoursesList'
import Admin from '../major_class/Admin_UI'
import FacultyMemberList from '../major_class/FacultyMemberList'

const PageRouter = () => {
  return (
    <Router>
      <Routes>
        <Route exact path='/faculty' element={<Faculty />}>
          <Route path='login/dashboard' element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='courses/ccs113' element={<CourseList />} />
        </Route>  
        <Route exact path='/admin' element={<Admin />}>
          <Route path='login/dashboard' element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='2001' element={<FacultyMemberList />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default PageRouter;
