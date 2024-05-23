import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Faculty from '../Faculty_UI';
import Admin from '../Admin_UI';

import FacultyLogIn from '../FacultyLogIn';

import Dashboard from '../navigation/components/Dashboard';
import CCS113 from '../major_class/components/CCS113';
import CCS112 from '../major_class/components/CCS112';
import ITEW4 from '../major_class/components/ITEW4';
import HMN101 from '../minor_class/components/HMN101';

import AdminLogIn from '../AdminLogIn';
import AdminDashboard from '../navigation/components/admin_Dashboard';
import CARTAGENAS from '../faculties/components/CARTAGENAS';
import ATANACIO from '../faculties/components/ATANACIO';
import EUSEBIO from '../faculties/components/EUSEBIO';
import QUITCHON from '../faculties/components/QUITCHON';





const PageRouter = () => {
  return (
    <Router>
      <Routes>
        <Route exact path='/faculty' element={<Faculty />}>
          <Route path='login/dashboard' element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard />} />
          <Route path='courses/ccs113' element={<CCS113 />} />
          <Route path='courses/ccs112' element={<CCS112 />} />
          <Route path='courses/ITEW4' element={<ITEW4 />} />
          <Route path='courses/HMN101' element={<HMN101 />} />
          
        </Route>  
        <Route path='*' element={<FacultyLogIn />} />




        <Route exact path='/admin' element={<Admin />}>
          <Route path='login/dashboard' element={<AdminDashboard />} />
          <Route path='dashboard' element={<AdminDashboard />} />
          <Route path='faculties/cartagenas' element={<CARTAGENAS />} />
          <Route path='faculties/atanacio' element={<ATANACIO />} />
          <Route path='faculties/eusebio' element={<EUSEBIO />} />
          <Route path='faculties/quitchon' element={<QUITCHON />} />
        </Route>
        <Route path='/admin/login' element={<AdminLogIn />} />
      </Routes>
    </Router>
  );
}

export default PageRouter;
