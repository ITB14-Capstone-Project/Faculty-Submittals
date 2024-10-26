import React, { useState, useEffect, useContext } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";
import DashboardCSS from "../styles/Dashboard.module.css";
import UseLoading from "../hooks/useLoading";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useFetchSetDocuments } from "../hooks/set-documents/useFetchSetDocuments";
import { useFormatDate } from "../hooks/useFormatDate";
import ProgressBar from '../hooks/ProgressBar';
import { useFetchUsers } from "../hooks/users/useFetchUsers";
import { AuthContext } from '../minor_class/Faculty_UI';

const Dashboard = ({ type }) => {
  const isAdmin = type === "admin";
  const { submittals, submittalsLoading } = useFetchSubmittals();
  const { id } = useContext(AuthContext) || { id: null };
  const { users } = useFetchUsers();
  const { setDocuments, documentsLoading } = useFetchSetDocuments();
  const { formatDate } = useFormatDate();

  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [listFacultyMembers, setListFacultyMembers] = useState([]);
  const [filteredAdminRecords, setFilteredAdminRecords] = useState([]);
  const [filteredFacultyRecords, setFilteredFacultyRecords] = useState([]);

  useEffect(() => {
    if (users) {
      const usersData = users
        .filter(({ role }) => role === 'faculty_member')
        .map(({ id, firstname, lastname }) => ({
          user_id: id,
          fullname: `${firstname}, ${lastname}`
        }));
      setListFacultyMembers(usersData);
    }
  }, [users]);

  useEffect(() => {
    if (setDocuments) {
      const documentsData = setDocuments.map(docs => ({
        user_id: docs.submittals.map(uid => uid.user_id),
        Course: docs.course,
        AssignedDate: docs.assigned_date,
        Status: docs.submittals.map(status => status.status),
        DocumentName: docs.submittals.map(dName => dName.document_name),
        UploadedDate: docs.submittals.map(sDate => sDate.submitted_date),
        ApprovedDate: docs.submittals.map(uptAt => uptAt.created_at),
      }));
      setFilteredAdminRecords(documentsData);
    }
  }, [setDocuments]);

  useEffect(() => {
    if (submittals) {
      let submittalsData = [];

      if (isAdmin) {
        submittalsData = submittals.map(val => ({
          id: val.id,
          user_id: val.user.id,
          document_name: val.document_name,
          course: val.course_code,
          detail: val.document_description,
          status: val.status,
          assignedDate: val.set_document_data?.assigned_date,
          submittedDate: val.submitted_date,
          document: val.document,
        }));
        setFilteredAdminRecords(submittalsData);
      } else {
        submittalsData = submittals
          .filter(doc => doc.user.id === id)
          .map(val => ({
            id: val.id,
            user_id: val.user.id,
            document_name: val.document_name,
            course: val.course_code,
            detail: val.document_description,
            status: val.status,
            assignedDate: val.set_document_data?.assigned_date,
            submittedDate: val.submitted_date,
            document: val.document,
          }));
      }

      setFilteredFacultyRecords(submittalsData);
    }
  }, [submittals, id, isAdmin]);

  const handleViewDocuments = (faculty) => {
    setSelectedFaculty(faculty);
    setSelectedCourse(null);
  };

  const handleSelectCourse = (course) => {
    setSelectedCourse(course);
  };

  const handleBack = () => {
    setSelectedFaculty(null);
    setSelectedCourse(null);
  };

  const renderTableHeader = () => {
    if (isAdmin) {
      if (selectedCourse) {
        return (
          <tr>
            <th>Document Name</th>
            <th>Uploaded Date</th>
            <th>Approved Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        );
      }

      if (selectedFaculty) {
        return (
          <tr>
            <th>#</th>
            <th>Courses</th>
            <th>Assigned Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        );
      }

      return (
        <tr>
          <th>Faculty Name</th>
          <th>Action</th>
        </tr>
      );
    } else {
      if (selectedFaculty) {
        return (
          <tr>
            <th>Course</th>
            <th>Document Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        );
      }
      return (
        <tr>
          <th>Status</th>
          <th>Action</th>
        </tr>
      );
    }
  };

  const renderTableBody = () => {
    if (isAdmin) {
      if (selectedCourse) {
        const documents = filteredAdminRecords.filter(record => record.Course === selectedCourse);
        return documents.map((doc, index) => (
          <tr key={index}>
            <td>{doc.DocumentName.join(', ')}</td>
            <td>{formatDate(doc.UploadedDate.join(', '))}</td>
            <td>{doc.ApprovedDate.length > 0 ? formatDate(doc.ApprovedDate.join(', ')) : 'N/A'}</td>
            <td>{doc.Status.join(', ')}</td>
            <td>
              <button className={`${DashboardCSS.button} ${DashboardCSS["check-document"]}`}>
                Check Document
              </button>
            </td>
          </tr>
        ));
      }

      if (selectedFaculty) {
        const courses = filteredAdminRecords.filter(record => record.user_id.includes(selectedFaculty));
        return courses.map((course, index) => (
          <tr key={index}>
            <td>{index + 1}</td>
            <td>{course.Course}</td>
            <td>{formatDate(course.AssignedDate)}</td>
            <td>{course.Status.join(', ')}</td>
            <td>
              <button 
                onClick={() => handleSelectCourse(course.Course)}
                className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}>
                View Documents
              </button>
            </td>
          </tr>
        ));
      }

      return listFacultyMembers.map((faculty, index) => (
        <tr key={index}>
          <td>{faculty.fullname}</td>
          <td>
            <button onClick={() => handleViewDocuments(faculty.user_id)} className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}>
              View Courses
            </button>
          </td>
        </tr>
      ));
    } else {
      if (selectedFaculty) {
        const facultyDocuments = filteredFacultyRecords.filter(doc => doc.user_id === selectedFaculty);
        if (facultyDocuments.length === 0) {
          return (
            <tr>
              <td colSpan={4} style={{ textAlign: "center" }}>
                No documents found for this faculty.
              </td>
            </tr>
          );
        }

        return facultyDocuments.map((doc, index) => (
          <tr key={index}>
            <td>{doc.course}</td>
            <td>{doc.document_name}</td>
            <td>{doc.status}</td>
            <td>
              {doc.status === 'approved' ? (
                <button className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}>
                  Preview Document
                </button>
              ) : (
                <button className={`${DashboardCSS.button} ${DashboardCSS["submit-now"]}`}>
                  Submit Now
                </button>
              )}
            </td>
          </tr>
        ));
      }

      return filteredFacultyRecords.map((record, index) => (
        <tr key={index}>
          <td>{record.status}</td>
          <td>
            <button onClick={() => handleViewDocuments(record.user_id)} className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}>
              View Documents
            </button>
          </td>
        </tr>
      ));
    }
  };

  const completed = filteredFacultyRecords.filter(doc => doc.status === 'approved').length;
  const notYetCompleted = filteredFacultyRecords.filter(doc => !doc.status || doc.status !== 'approved').length;
  const totalCount = completed + notYetCompleted;

  const barData = {
    labels: ['Submittals'],
    datasets: [
      {
        label: 'Completed',
        data: [completed],
        backgroundColor: '#4CAF50',
      },
      {
        label: 'Not Yet Completed',
        data: [notYetCompleted],
        backgroundColor: '#f87f2e',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: ({ label = "", raw = 0 }) => {
            const percentage = totalCount ? ((raw / totalCount) * 100).toFixed(2) + "%" : "0%";
            return `${label}: ${raw} (${percentage})`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Number of Submittals',
        },
      },
      x: {
        title: {
          display: true,
        },
      },
    },
  };

  if (submittalsLoading || documentsLoading) return <UseLoading />;
  if (!submittals || submittals.length === 0) return <NoRecordsFound />;

  const totalSubmittals = filteredFacultyRecords.length;
  const progressPercentage = totalSubmittals > 0 ? (completed / totalSubmittals) * 100 : 0;

  return (
    <div className={DashboardCSS.dashboard}>
      {isAdmin && (
        <div className={DashboardCSS["dashboard-card"]}>
          <div className={DashboardCSS["bar-chart-container"]}>
            <Bar data={barData} options={options} />
          </div>
        </div>
      )}

      {!isAdmin && (
        <div className="mb-4">
          <ProgressBar percentage={progressPercentage} />
        </div>
      )}

      <div className={DashboardCSS["table-container"]}>
        <p className={DashboardCSS["matrics-title"]}>
          {`Table Matrices for ${isAdmin ? "Faculty" : "Your"} Submittal Details`}
        </p>
        <table className={DashboardCSS.table}>
          <thead>
            {renderTableHeader()}
          </thead>
          <tbody>
            {renderTableBody()}
            {filteredAdminRecords.length === 0 && (
              <tr>
                <td colSpan={isAdmin ? 5 : 4} style={{ textAlign: "center" }}>
                  No records found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {selectedFaculty && (
          <button onClick={handleBack} className={`${DashboardCSS.button} ${DashboardCSS.back}`}>
            Back
          </button>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
