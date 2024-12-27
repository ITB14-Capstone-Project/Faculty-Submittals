import React, { useState, useEffect, useContext } from "react";
import { Bar } from "react-chartjs-2";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";
import DashboardCSS from "../styles/Dashboard.module.css";
import ManageAcademicYearCSS from "../styles/ManageAcademicYear.module.css";
import UseLoading from "../hooks/useLoading";
import NoRecordsFound from "../hooks/useNoRecordsFound";
import { useFetchSetDocuments } from "../hooks/set-documents/useFetchSetDocuments";
import { useFormatDate } from "../hooks/useFormatDate";
import { useSearchBar } from "../hooks/useSearchBar";


import OrgChart from '../hooks/OrgChart';
// import ProgressBar from '../hooks/ProgressBar';
import { useFetchUsers } from "../hooks/users/useFetchUsers";
import { AuthContext } from '../minor_class/Faculty_UI';
import { useOpenDocument } from '../hooks/usePreviewDocument';
import { useNavigate } from "react-router-dom";
import { useFetchSubmittals } from "../hooks/submittals/useFetchSubmittals";
import { useRemindtoSubmit } from "../hooks/notifications/useRemindtoSubmit";
import { ToastContainer } from "react-toastify";

const Dashboard = ({ type }) => {
  const isAdmin = type === "admin";

  const navigate = useNavigate()
  const { id } = useContext(AuthContext) || { id: null };


  const { getFilteredData } = useSearchBar();
  const [searchTerm, setSearchTerm] = useState("");
  const { users, fetchUsersLoading} = useFetchUsers();
  const { setDocuments, documentsLoading } = useFetchSetDocuments();
  const  { submittals, submittalsLoading } = useFetchSubmittals()
  const { remindToSubmit } = useRemindtoSubmit()
  const [ isModalOpen , setisModalOpen ] = useState(false)

  const { formatDate } = useFormatDate();
  const { setdocumentPath } = useOpenDocument();

  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [selectedDocument, setSelectedDocumentId] = useState(null);
  const [selectedFacultyDocument, setSelectedFacultyDocumentId] = useState(null);
  const [listFacultyMembers, setListFacultyMembers] = useState([]);
  const [filteredAdminRecords, setFilteredAdminRecords] = useState([]);
  const [filteredFacultyRecords, setFilteredFacultyRecords] = useState([]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  
  useEffect(() => {
    let filteredData = [];

    if (isAdmin) {

      if (users) {
        const usersData = users
          .filter(({ role }) => role === 'faculty_member') 
          .map(({ id, firstname, lastname }) => ({
            user_id: id,
            Status: submittals.some(sub => sub.user_id === id && sub.status.includes('approved')) 
              ? 'completed' 
              : 'not yet completed',
            fullname: `${firstname}, ${lastname}`
          }));

        const filteredFacultyMembers = searchTerm
          ? getFilteredData(searchTerm, usersData)
          : usersData;
  
        setListFacultyMembers(filteredFacultyMembers);
      }
  
      if (setDocuments) {
        const adminDocumentsData = setDocuments.map(docs => ({
          document_id: docs.id ?? '--',
          submittals_id: docs.submittals.length > 0
            ? docs.submittals.map(submittals => submittals.id)
            : ['--'],
          user_id: docs.user_id ?? '--',
          Course: docs.course ?? '--',
          AssignedDate: docs.assigned_date ?? '--',
          Status: docs.submittals.length > 0
            ? docs.submittals.map(status => status.status)
            : ['not yet submitted'],
          Remarks: docs.submittals.length > 0
            ? docs.submittals.some(sub => sub.status.includes('approved'))
              ? 'completed'
              : 'not yet completed'
            : 'not yet completed',
          Document: docs.document_name ?? '--',
          DocumentName: docs.submittals.length > 0
            ? docs.submittals.map(dName => dName.document_name)
            : ['--'],
          DocumentPath: docs.submittals.length > 0
            ? docs.submittals.map(dName => dName.document_path)
            : ['--'],
          UploadedDate: docs.submittals.length > 0
            ? docs.submittals.map(sDate => sDate.submitted_date)
            : ['--'],
          ApprovedBy: docs.submittals.length > 0
            ? docs.submittals.map(approvedBy => approvedBy.approved_by)
            : ['--'],
          ApprovedDate: docs.submittals.length > 0
            ? docs.submittals.map(approvedAt => approvedAt.approved_date)
            : ['--'],
        }));
  
        filteredData = adminDocumentsData; 
      }
    } else {
      const facultyDocumentsData = setDocuments
        .filter(doc => doc.teaching_load?.user_id === id)
        .map(val => ({
          id: val.submittals.length > 0
            ? val.submittals.map(submittals => submittals.id)
            : ['--'],
          set_document_id: val.id ?? '--',
          user_id: val.teaching_load ? val.teaching_load.user_id : '--',
          document: val.document_name ?? '--',
          document_name: val.submittals.length > 0
            ? val.submittals.map(submittals => submittals.document_name)
            : ['--'],
          document_path: val.submittals.length > 0
            ? val.submittals.map(submittals => submittals.document_path)
            : ['--'],
          course: val.course ?? '--',
          detail: val.document_description ?? '--',
          status: val.submittals.length > 0
            ? val.submittals.map(submittals => submittals.status)
            : ['not yet submitted'],
          remarks: val.submittals.length > 0
            ? val.submittals.some(submittal => submittal.status.includes('approved'))
              ? 'completed'
              : 'not yet completed'
            : 'not yet submitted',
          assignedDate: val.assigned_date ?? '--',
          submittedDate: val.submittals.length > 0
            ? val.submittals.map(submittals => submittals.submitted_date)
            : ['--'],
        }));
  
      filteredData = facultyDocumentsData; 
    }
  
    if (searchTerm) {
      filteredData = getFilteredData(searchTerm, filteredData);
    }
  
    if (isAdmin) {
      setFilteredAdminRecords(filteredData);
    } else {
      setFilteredFacultyRecords(filteredData);
    }
  
  }, [setDocuments, id, isAdmin, searchTerm, submittals, users]);
  
  

  const handleViewDocuments = (faculty) => {
    setSelectedFaculty(faculty.user_id);
    setSelectedDocumentId(faculty.id);
  };

  const handleFacultyViewDocuments = (set_document_id) => {
    setSelectedFacultyDocumentId(set_document_id)
  };

  const handleSelectedDocumentId = (document_id) => {   
    setSelectedDocumentId(document_id);
  };

  const handleBack = () => {
    if (selectedDocument) {
      setSelectedDocumentId(null); 
    } else if (selectedFaculty) {
      setSelectedFaculty(null); 
    } else if (selectedFacultyDocument) {
      setSelectedFacultyDocumentId(null); 
    }
  };

  const handleCheckDocument = (path) => {
    if (path) {
      setdocumentPath(path);
    }
  };
  
  const handleNavigateToMyCourse = (document, course) => {
    navigate('/faculty/courses', { state: { document , selectedCourses: course } })
  }

  const renderTableHeader = () => {
    if (isAdmin) {
      if (selectedDocument) {
        return (
          <tr>
            <th>Document Name</th>
            <th>Uploaded Date</th>
            <th>Approved Date</th>
            <th>Approved By</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        );
      }
      if (selectedFaculty) {
        return (
          <tr>
            <th>Courses</th>
            <th>Document</th>
            <th>Assigned Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        );
      }
      return (
        <tr>
          <th>Faculty Name</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      );
    } else {
      if (selectedFacultyDocument) {
        return (
          <tr>
            <th>Document Name</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        );
      }
      return (
        <tr>
          <th>Course</th>
          <th>Document</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      );
    }
  };


  const renderTableBody = () => {
    if (isAdmin) {
      if (selectedDocument) {
        const documents = filteredAdminRecords.filter(record => record.submittals_id > 0 ?
          Number(record.submittals_id) === Number(selectedDocument) : null);

        return documents.map((doc, index) => (
          <tr key={index}>
            <td>{doc.DocumentName.join(', ')}</td>
            <td>{formatDate(doc.UploadedDate.join(', '))}</td>
            <td>{doc.ApprovedDate.toString() ? formatDate(doc.ApprovedDate) : '--'}</td>
            <td>{doc.ApprovedBy.toString() ? doc.ApprovedBy : '--'}</td>
            <td>{doc.Status}</td>
            <td>
              {doc.Status.toString() === 'approved' || 'submitted'? 
                <button className={`${DashboardCSS.button} ${DashboardCSS["check-document"]}`}
                  onClick={() => handleCheckDocument(doc.DocumentPath)}>
                  Check Document
                </button>
                :
                <button className={`${DashboardCSS.button} ${DashboardCSS["submit-now"]}`}
                  onClick ={()=> remindToSubmit(doc.document_id)}>
                  Remind to Submit
                </button>
              }
            </td>
          </tr>
        ));
      }

      if (selectedFaculty) {
        const courses = filteredAdminRecords.filter(record => Number(record.user_id) === Number(selectedFaculty)  );
        return courses.map((course, index) => (
          <tr key={index}>
            <td>{course.Course}</td>
            <td>{course.Document}</td>
            <td>{formatDate(course.AssignedDate)}</td>
            <td>{course.Remarks}</td>
            <td>

              {course.Status.toString() === 'resubmission' &&
                <button
                  style={{ marginRight: '10px'}} 
                  className={`${DashboardCSS.button} ${DashboardCSS["submit-now"]}`}
                  onClick ={()=> remindToSubmit(course.document_id)}
                >
                  Remind to Submit
              </button>
              }

              { course.submittals_id > 0 ?
                <button 
                  onClick={() => handleSelectedDocumentId(course.submittals_id)}
                  className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}>
                  View Documents
                </button>
                :
                <button className={`${DashboardCSS.button} ${DashboardCSS["submit-now"]}`}
                  onClick ={()=> remindToSubmit(course.document_id)}>
                    Remind to Submit
                </button>
              }
            </td>
          </tr>
        ));
      }

      return listFacultyMembers.map((faculty, index) => (
        <tr key={index}>
          <td>{faculty.fullname}</td>
          <td>{faculty.Status}</td>
          <td>
            <button onClick={() => handleViewDocuments(faculty)} className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}>
              View Courses
            </button>
          </td>
        </tr>
      ));
    } else {
      if (selectedFacultyDocument) {
        const facultyDocuments = filteredFacultyRecords.filter(doc => Number(doc.set_document_id) === Number(selectedFacultyDocument));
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
            <td>{doc.document_name}</td>
            <td>{doc.status}</td>
            <td>
              {doc.status.toString() === 'approved' || doc.status.toString() === 'submitted' ? (
                <button 
                  className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}
                  onClick={() => handleCheckDocument(doc.document_path)}
                >
                  Preview Document
                </button>
              ) : ( 
                <button 
                  className={`${DashboardCSS.button} ${DashboardCSS["submit-now"]}`}
                  onClick={()=>handleNavigateToMyCourse(doc.document, doc.course)}
                >
                  Submit Now
                </button>
              )}
            </td>
          </tr>
        ));
      }

      return filteredFacultyRecords.map((record, index) => (
        <tr key={index}>
          <td>{record.course}</td>
          <td>{record.document}</td>
          <td>{record.remarks}</td>
          <td>
            <button 
              onClick={() => handleFacultyViewDocuments(record.set_document_id)} 
              className={`${DashboardCSS.button} ${DashboardCSS["view-documents"]}`}
            >
              View Documents
            </button>
          </td>
        </tr>
      ));
    }
  };

  const AllCompletedFaculty = filteredAdminRecords.filter(doc => doc.Status.toString() === 'approved').length;
  const AllNotYetCompletedFaculty = filteredAdminRecords.filter(doc => doc.Status.toString() !== 'approved').length;


  const barData = {
    labels: ['Submittals'],
    datasets: [
      {
        label: 'Completed',
        data: [AllCompletedFaculty],
        backgroundColor: '#4CAF50',
      },
      {
        label: 'Not Yet Completed',
        data: [AllNotYetCompletedFaculty],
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
            const percentage = totalUsersCount ? ((raw / totalUsersCount) * 100).toFixed(2) + "%" : "0%";
            return `${label}: ${raw} users (${percentage})`;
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
    },
  };

  const completed = filteredFacultyRecords.filter(doc => doc.status.toString() === 'approved').length;
  const notYetCompleted = filteredFacultyRecords.filter(doc => !doc.status.toString() || doc.status.toString() !== 'approved').length;
  const totalSubmittals = filteredFacultyRecords.length;

  // Calculate progress percentage
  const progressPercentage = totalSubmittals > 0 ? (completed / totalSubmittals) * 100 : 0;

  // Pie chart data based on completed and not completed submittals
  const pieData = {
    labels: ['Completed', 'Not Completed'],
    datasets: [{
      data: [completed, notYetCompleted],
      backgroundColor: ['#4caf50', '#ff9800'], // Green for completed, Orange for not completed
      hoverBackgroundColor: ['#45a047', '#fb8c00'],
    }],
  };

  // Pie chart options
  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: ({ label = "", raw = 0 }) => {
            // Calculate percentage of total submittals for each section
            const percentage = totalSubmittals ? ((raw / totalSubmittals) * 100).toFixed(2) + "%" : "0%";
            return `${label}: ${raw} submittals (${percentage})`;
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
    },
  };
  
  
  const totalUsersCount = users.length;

  const facultyCount = listFacultyMembers.length;  
  
  const barChart2 = {
    labels: ['All Faculty'],
    datasets: [
      {
        label: 'Faculty Members',
        data: [facultyCount],  
        backgroundColor: ["#4CAF50", "#f87f2e"], 
        hoverOffset: 4,  
      },
    ],
  };
  
  const barChartOption2 = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: ({ label = "", raw = 0 }) => {
            const percentage = ((raw / totalUsersCount) * 100).toFixed(2);
            return `${label}: ${raw} users (${percentage}%)`;
          },
        },
      },
    },
  };
  const data = {
    name: users.find(user => user.role === "admin_dean")?.firstname + " " + users.find(user => user.role === "admin_dean")?.lastname || "Dean",
    position: "Dean",
    employment_status: users.find(user => user.role === "admin_dean")?.employment_status || "No status",
    mastery: users.find(user => user.role === "admin_dean")?.masteries?.mastery || "No mastery",
    program: users.find(user => user.role === "admin_dean")?.program || "No program",
    children: [
      { 
        name: users.find(user => user.role === "admin_secretary")?.firstname + " " + users.find(user => user.role === "admin_secretary")?.lastname || "Secretary",
        position: "Secretary",
        employment_status: users.find(user => user.role === "admin_secretary")?.employment_status || "No status",
        mastery: users.find(user => user.role === "admin_secretary")?.masteries?.mastery || "No mastery",
        program: users.find(user => user.role === "admin_secretary")?.program || "No program",
        children: users
          .filter(user => user.role === "faculty_member")
          .map(faculty => ({
            name: `${faculty.firstname} ${faculty.lastname}`,
            position: faculty.role,
            employment_status: faculty.employment_status || "No status",
            mastery: faculty.masteries?.mastery || "No mastery",
            program: faculty.program || "No program"
          }))
      },
      ...users
        .filter(user => user.role === "admin_department_chair")
        .map(departmentChair => ({
          name: `${departmentChair.firstname} ${departmentChair.lastname}`,
          position: "Department Chair",
          employment_status: departmentChair.employment_status || "No status",
          mastery: departmentChair.masteries?.mastery || "No mastery",
          program: departmentChair.program || "No program",
          children: users
            .filter(user => user.role === "faculty_member" && user.program === departmentChair.program)
            .map(faculty => ({
              name: `${faculty.firstname} ${faculty.lastname}`,
              position: faculty.role,
              employment_status: faculty.employment_status || "No status",
              mastery: faculty.masteries?.mastery || "No mastery",
              program: faculty.program || "No program"
            }))
        }))
    ],
  };
  if (documentsLoading || submittalsLoading || fetchUsersLoading) return <UseLoading />;
  if (submittals === 0 || setDocuments === 0 || users === 0) return <NoRecordsFound />;

  return (
    <>
    <button
              className={`${DashboardCSS.button} ${DashboardCSS.openButton}`}
              onClick={()=>setisModalOpen(true)}
              >
                Open Dashboard Summary
            </button>
    <div className={DashboardCSS.dashboard}>
            
      {isAdmin && (
        <div className={DashboardCSS["dashboard-card"]}>
          <div className={DashboardCSS["bar-chart-container"]}>
            <Bar data={barData} options={options} />
          </div>
          <div className={DashboardCSS["dashboard-card"]}>
            <div className={DashboardCSS["bar-chart-container"]}>
              <Bar data={barChart2} options={barChartOption2} />
            </div>
            <div> 
              <h1>Organization Chart</h1>
              <OrgChart data={data} />
            </div>
        </div>
        </div>
      )}

      {!isAdmin && (
             <div className={DashboardCSS['pie-chart-container']}>
                <h2>Submittals Progress</h2>
                <Pie data={pieData} options={pieOptions}  />
                <p>Progress: {progressPercentage.toFixed(2)}%</p>
            </div>
      )}

      {isModalOpen && (
        <div 
          className={DashboardCSS["modal-overlay"]} 
          role="dialog" 
          aria-labelledby="modalTitle" 
          aria-hidden={!isModalOpen}
          aria-modal="true"
        >
          <div className={DashboardCSS["modal-content"]}>
          <span
              onClick={() => setisModalOpen(false)}
              style={{ display: 'flex',justifyContent: 'right', fontSize: '20px', cursor:'pointer'}}
              aria-label="Close modal"
            >
              &times;
            </span>
            <h2 id="modalTitle" className={DashboardCSS["modal-title"]}>
              Filter Results
            </h2>

           
               
            {(selectedFaculty || selectedDocument || selectedFacultyDocument) && (
              <button onClick={handleBack} className={`${DashboardCSS.button} ${DashboardCSS.back}`}>
                Back
              </button>
            )}

            <label htmlFor="filterResult" className={ManageAcademicYearCSS.searchLabel}>
              Search:
            </label>
            <input
              type="text"
              placeholder="Enter a term to search..."
              value={searchTerm}
              onChange={handleSearchChange}
              className={ManageAcademicYearCSS.searchInput}
              id="filterResult"
              aria-describedby="searchHelpText"
            />
            <small id="searchHelpText" className={ManageAcademicYearCSS["help-text"]}>
              Type a keyword to filter the results.
            </small>

            <div className={DashboardCSS["table-container"]}>
              <table className={DashboardCSS.table}>
                <thead>
                  {renderTableHeader()}
                </thead>
                <tbody>
                  {renderTableBody()}
                </tbody>
              </table>
            </div>

        
          </div>
        </div>
      )}

    
    </div>

    <div className={DashboardCSS.dashboard} style={{ marginTop:'10rem', textAlign: 'center'  }}>
      <label htmlFor="video-tutorial" className={DashboardCSS["matrics-title"]}>
        Faculty Submittals Monitoring System Video Tutorial
      </label>
    
      <iframe
        id="video-tutorial"
        src="https://drive.google.com/file/d/1P5IDcKwoT3L2YT05xDa3xk-JodTAeedg/preview?fbclid=IwY2xjawGrhGFleHRuA2FlbQIxMAABHezg1Bn9moKCmIMtvZ6CTbK_Ut-n1g37TBJUXC-r22hQyd0N2chwgLVFXw_aem_F24I0hCPn06q0iwRKVB-BA&pli=1"
        height="500px"        
      />

    </div>

    <ToastContainer/>
    </>
  );
};

export default Dashboard;
