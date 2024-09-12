import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Faculty from '../minor_class/Faculty_UI'
import MyCourses from '../minor_class/MyCourses'
import FacultyLogIn from '../minor_class/FacultyLogIn'
import Admin from '../major_class/Admin_UI'
import MyFacultyMemberList from '../major_class/MyFacultyMemberList'
import ManageTeacherLoad from '../major_class/ManageTeacherLoad'
import AdminLogin from '../major_class/AdminLogIn'
import ManageRepository from '../major_class/ManageRepository'
import Dashboard from '../components/Dashboard'
import MyFacultyMember from '../major_class/MyFacultyMember'
// import GenerateReports from '../major_class/GenerateReports' --------------DRAFT MUNA--------------
import RegistrationForm from '../components/RegistrationForm'
import ViewReminder from '../minor_class/ViewReminder';
import ManageUsers from '../major_class/ManageUsers';
import MyAccount from '../components/MyAccount';
import ForgotPassword from '../components/ForgotPassword';
import ChangePassword from '../components/ChangePassword';
import ManageAcademicYear from '../major_class/ManageAcademicYear';
import ManagePrivileges from '../major_class/ManagePrivileges';
import ManageRepositoryList from '../major_class/ManageRepositoryList';


const PageRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path='faculty/login' element={<FacultyLogIn />} />
        <Route path='*' element={<FacultyLogIn />} />
        <Route path='admin/login' element={<AdminLogin />} />
        <Route path="faculty/registration-form" element={<RegistrationForm/>}/>
        <Route path='sign-up' element = {<RegistrationForm/>}/>
        <Route path='forgot-password' element ={<ForgotPassword/>}/>
    
        <Route exact path='/faculty' element={<Faculty />}>
          <Route path='dashboard' element={<Dashboard type='faculty'/>} />
          <Route path='my-account' element={<MyAccount/>}/>
          <Route path='change-password' element ={<ChangePassword/>}/>
          <Route path='courses' element={<MyCourses/>}/>

          <Route path="view-reminder" element={<ViewReminder/>}/>
        </Route>  
        <Route exact path='/admin' element={<Admin />}>
          <Route path='dashboard' element={<Dashboard type='admin'/>} />
          <Route path='my-account' element={<MyAccount/>}/> 
          <Route path='change-password' element ={<ChangePassword/>}/>
          <Route path='faculty-member-list' element={<MyFacultyMemberList />} />
          <Route path='faculty-members' element={<MyFacultyMember/>}/>
          <Route path='manage-teaching-load'  element={<ManageTeacherLoad />} />
          <Route path='manage-academic-year'  element={<ManageAcademicYear />} />
          <Route path='manage-users'    element={<ManageUsers/>} />
          <Route path='manage-repository'  element={<ManageRepository />} />
          <Route path='manage-privileges'  element={<ManagePrivileges />} />
          <Route path='manage-repository-list' element={<ManageRepositoryList/>}/>
          
          {/* <Route path='generate-report'    element={<GenerateReports/>}/> 
          --------------DRAFT MUNA--------------
          */}

        </Route>  
      </Routes>
    </Router>
  );
}

export default PageRouter;
