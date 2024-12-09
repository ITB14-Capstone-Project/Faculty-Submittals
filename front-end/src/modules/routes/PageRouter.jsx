import React from 'react' // -- DO NOT REMOVE --
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Faculty from "../minor_class/Faculty_UI";
import MyCourses from "../minor_class/MyCourses";
import FacultyLogIn from "../minor_class/FacultyLogIn";
import Admin from "../major_class/Admin_UI";
import MyFacultyMemberList from "../major_class/MyFacultyMemberList";
import ManageTeachingLoad from "../major_class/ManageTeachingLoad";
import AdminLogin from "../major_class/AdminLogIn";
import ManageRepository from "../major_class/ManageRepository";
import Dashboard from "../components/Dashboard";
import RegistrationForm from "../components/RegistrationForm";
import ViewReminder from "../minor_class/ViewReminder";
import ManageUsers from "../major_class/ManageUsers";
import MyAccount from "../components/MyAccount";
import ForgotPassword from "../components/ForgotPassword";
import ChangePassword from "../components/ChangePassword";
import ManageAcademicTracker from "../major_class/ManageAcademicTracker";
import ManagePrivileges from "../major_class/ManagePrivileges";
import SetDocuments from "../major_class/SetDocuments";
import SubmittedRequirements from "../major_class/SubmittedRequirements";
import GenerateReports from "../major_class/GenerateReports";
import { AuthProvider } from "../hooks/AuthProvider";
import ProtectedFacultyRoute from "./ProtectedFacultyRoute";
import ProtectedAdminRoute from "./ProtectedAdminRoute";
import OtherSubmittals from '../minor_class/OtherSubmittals';
import ManageDocumentTemplate from '../major_class/ManageDocumentTemplate';
import DocumentsTemplate from '../minor_class/DocumentsTemplate';
import ManageUnits from '../major_class/ManageUnits';
import ManageMastery from '../major_class/ManageMastery';
import ManageMyMastery from '../minor_class/ManageMyMastery';

const PageRouter = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="faculty/login" element={<FacultyLogIn />} />
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="/" element={<Navigate to="/admin/login" />} />
          <Route
            path="faculty/registration-form"
            element={<RegistrationForm />}
          />
          <Route path="sign-up" element={<RegistrationForm />} />
          <Route path="forgot-password" element={<ForgotPassword />} />

          <Route
            exact
            path="/faculty"
            element={
              <ProtectedFacultyRoute>
                <Faculty />
              </ProtectedFacultyRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard type="faculty" />} />
            <Route path="my-account" element={<MyAccount />} />
            <Route path="change-password" element={<ChangePassword />} />
            <Route path="courses" element={<MyCourses />} />
            <Route path="other-submittals" element={<OtherSubmittals />} />
            <Route path="documents-template" element={<DocumentsTemplate />} />
            <Route path="manage-my-mastery" element={<ManageMyMastery />} />

            <Route path="view-reminder" element={<ViewReminder />} />
          </Route>

          <Route
            exact
            path="/admin"
            element={
              <ProtectedAdminRoute>
                <Admin />
              </ProtectedAdminRoute>
            }
          >
            <Route path="dashboard" element={<Dashboard type="admin" />} />
            <Route path="set-documents" element={<SetDocuments />} />
            <Route path="submitted-requirements" element={<SubmittedRequirements />} />
            <Route path="my-account" element={<MyAccount />} />
            <Route path="change-password" element={<ChangePassword />} />
            <Route
              path="faculty-member-list"
              element={<MyFacultyMemberList />}
            />
            {/* <Route path="faculty-members" element={<MyFacultyMember />} /> */}
            <Route
              path="manage-teaching-load"
              element={<ManageTeachingLoad />}
            />
            <Route
              path="manage-academic-tracker"
              element={<ManageAcademicTracker />}
            />
            <Route path="manage-users" element={<ManageUsers />} />
            <Route path="manage-repository" element={<ManageRepository />} />
            <Route path="manage-document-template" element={<ManageDocumentTemplate />} />
            <Route path="manage-units" element={<ManageUnits />} />
            <Route path="manage-mastery" element={<ManageMastery />} />
            <Route path="manage-privileges" element={<ManagePrivileges />} />
            <Route path="view-reminder" element={<ViewReminder />} />
            <Route path='generate-report'   element={<GenerateReports/>}/> 
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default PageRouter;
