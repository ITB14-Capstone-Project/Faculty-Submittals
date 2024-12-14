import React, { Suspense } from 'react'; // -- DO NOT REMOVE --
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "../hooks/AuthProvider";
import ProtectedFacultyRoute from "./ProtectedFacultyRoute";
import ProtectedAdminRoute from "./ProtectedAdminRoute";
import UseLoading from '../hooks/useLoading';

// Lazy loading components
const Faculty = React.lazy(() => import("../minor_class/Faculty_UI"));
const MyCourses = React.lazy(() => import("../minor_class/MyCourses"));
const FacultyLogIn = React.lazy(() => import("../minor_class/FacultyLogIn"));
const Admin = React.lazy(() => import("../major_class/Admin_UI"));
const MyFacultyMemberList = React.lazy(() => import("../major_class/MyFacultyMemberList"));
const ManageTeachingLoad = React.lazy(() => import("../major_class/ManageTeachingLoad"));
const AdminLogin = React.lazy(() => import("../major_class/AdminLogIn"));
const ManageRepository = React.lazy(() => import("../major_class/ManageRepository"));
const Dashboard = React.lazy(() => import("../components/Dashboard"));
const RegistrationForm = React.lazy(() => import("../components/RegistrationForm"));
const ViewReminder = React.lazy(() => import("../minor_class/ViewReminder"));
const ManageUsers = React.lazy(() => import("../major_class/ManageUsers"));
const MyAccount = React.lazy(() => import("../components/MyAccount"));
const ForgotPassword = React.lazy(() => import("../components/ForgotPassword"));
const ChangePassword = React.lazy(() => import("../components/ChangePassword"));
const ManageAcademicTracker = React.lazy(() => import("../major_class/ManageAcademicTracker"));
const ManagePrivileges = React.lazy(() => import("../major_class/ManagePrivileges"));
const SetDocuments = React.lazy(() => import("../major_class/SetDocuments"));
const SubmittedRequirements = React.lazy(() => import("../major_class/SubmittedRequirements"));
const GenerateReports = React.lazy(() => import("../major_class/GenerateReports"));
const OtherSubmittals = React.lazy(() => import('../minor_class/OtherSubmittals'));
const ManageDocumentTemplate = React.lazy(() => import('../major_class/ManageDocumentTemplate'));
const DocumentsTemplate = React.lazy(() => import('../minor_class/DocumentsTemplate'));
const ManageUnits = React.lazy(() => import('../major_class/ManageUnits'));
const ManageMastery = React.lazy(() => import('../major_class/ManageMastery'));
const ManageMyMastery = React.lazy(() => import('../minor_class/ManageMyMastery'));


const PageRouter = () => {

  return (
    <AuthProvider>
      <Router>
        <Suspense fallback={<UseLoading />}>
          <Routes>
            <Route path="faculty/login" element={<FacultyLogIn />} />
            <Route path="admin/login" element={<AdminLogin />} />
            <Route path="/" element={<Navigate to="/admin/login" />} />
            <Route path="faculty/registration-form" element={<RegistrationForm />} />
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
              <Route path="faculty-member-list" element={<MyFacultyMemberList />} />
              <Route path="manage-teaching-load" element={<ManageTeachingLoad />} />
              <Route path="manage-academic-tracker" element={<ManageAcademicTracker />} />
              <Route path="manage-users" element={<ManageUsers />} />
              <Route path="manage-repository" element={<ManageRepository />} />
              <Route path="manage-document-template" element={<ManageDocumentTemplate />} />
              <Route path="manage-units" element={<ManageUnits />} />
              <Route path="manage-mastery" element={<ManageMastery />} />
              <Route path="manage-privileges" element={<ManagePrivileges />} />
              <Route path="view-reminder" element={<ViewReminder />} />
              <Route path='generate-report' element={<GenerateReports />} />
            </Route>
          </Routes>
        </Suspense>
      </Router>
    </AuthProvider>
  );
};

export default PageRouter;
