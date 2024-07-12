import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Faculty from '../minor_class/Faculty_UI'
import CourseList from '../minor_class/MyCourses'
import FacultyLogIn from '../minor_class/FacultyLogIn'
import Admin from '../major_class/Admin_UI'
import MyFacultyMemberList from '../major_class/MyFacultyMemberList'
import AdminLogin from '../major_class/AdminLogIn'
import ManageReminders from '../major_class/ManageReminders'
import ManageRepository from '../major_class/ManageRepository'
import Dashboard from '../components/Dashboard'
import MyFacultyMember from '../major_class/MyFacultyMember'
// import GenerateReports from '../major_class/GenerateReports' --------------DRAFT MUNA--------------
import RegistrationForm from '../components/RegistrationForm'
import ViewReminder from '../minor_class/ViewReminder';
import UserManagement from '../major_class/UserManagement';
import MyAccount from '../components/MyAccount';
import ForgotPassword from '../components/ForgotPassword';
import ChangePassword from '../components/ChangePassword';
// import ManageReminders2 from '../major_class/ManageReminders2'--------------DRAFT MUNA--------------;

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
          <Route path='change-password' element ={<ChangePassword type='faculty'/>}/>
 
            <Route path='courses'>
              <Route path='ccs112' element={<CourseList />} />
              <Route path='ccs113' element={<CourseList />} />
              <Route path='itew4' element={<CourseList />} />
            </Route>
          <Route path="view-reminder" element={<ViewReminder/>}/>
        </Route>  
        <Route exact path='/admin' element={<Admin />}>
          <Route path='dashboard' element={<Dashboard type='admin'/>} />
          <Route path='my-account' element={<MyAccount/>}/> 
          {/* <Route path='change-password' element ={<ChangePassword type='admin'/>}/> */}
          <Route path='faculty-member'>
            <Route path='2001' element={<MyFacultyMemberList />} />
            <Route path='2002' element={<MyFacultyMemberList />} />
            <Route path='2003' element={<MyFacultyMemberList />} />
          </Route>
          <Route path='my-faculty-members' element={<MyFacultyMember/>}/>
          <Route path='user-management'    element={<UserManagement/>} />
          <Route path='manage-repository'  element={<ManageRepository />} />
          <Route path='manage-reminders'  element={<ManageReminders />} />
          {/* <Route path='manage-reminders'  element={<ManageReminders2 />} /> */}
          {/* <Route path='generate-report'    element={<GenerateReports/>}/> 
          --------------DRAFT MUNA--------------
          */}
          
         
          
        </Route>  
      </Routes>
    </Router>
  );
}

export default PageRouter;
