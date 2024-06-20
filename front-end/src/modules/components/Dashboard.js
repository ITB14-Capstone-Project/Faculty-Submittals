import React from 'react';
import '../styles/Dashboard.css';


const ProgressBar = ({ value, total }) => {
  const percentage = (value / total) * 100;
  const status = value === total ? 'submitted' : 'pending';
  const gradientColor = `linear-gradient(90deg, #4CAF50 ${percentage}%, #f87f2e ${percentage}%)`;

  return (
    <div className={`progress-bar ${status}`} style={{ background: gradientColor }}>
      <div className='progress-label'>{percentage.toFixed(1)}%</div>
    </div>
  );
};

// Dashboard Component
const Dashboard = ({ type }) => {

  const isAdmin = type === 'admin' ? true : false;

  const adminData = [
    { name: 'Total Documents Submitted', value: 30, total: 50 },
    { name: 'Pending Documents', value: 20, total: 50 },
    { name: 'Faculty Members Completed', value: 10, total: 15 },
    { name: 'Faculty Members Pending', value: 5, total: 15 }
  ];

  const facultyData = [
    { name: 'OBTLP', value: 2, total: 5 },
    { name: 'Exam', value: 1, total: 5 },
    { name: 'Quizzes', value: 2, total: 5 },
    { name: 'Learning Materials', value: 1, total: 5 },
    { name: 'Portfolio', value: 0, total: 5 }
  ];

  const data = isAdmin ? adminData : facultyData;

  return (
    <div className='dashboard'>
      <div className='dashboard-header'>
        <h1>{isAdmin ? 'Summary' : 'Your Dashboard'}</h1>
      </div>
      <div className='dashboard-body'>
        <div className='dashboard-card'>
          <div className='bar-chart'>
            <div className='bar-container'>
              {
                data.map((item, index) => (
                  <div className='bar' key={index}>
                    <ProgressBar value={item.value} total={item.total} />
                    <div className='bar-label'>{item.name}</div>
                  </div>
                ))
              }
            </div>
            <div className='legend'>
              <div className='legend-item'>
                <span className='legend-color' style={{ backgroundColor: '#4CAF50' }}></span>
                <span className='legend-text'>Submitted</span>
              </div>
              <div className='legend-item'>
                <span className='legend-color' style={{ backgroundColor: '#f87f2e' }}></span>
                <span className='legend-text'>Pending</span>
              </div>
            </div>
          </div>
          {
            isAdmin ? 
            (
              <>
                <p className='dashboard-note'>
                  <b><i>Note:</i></b> Please review the pending documents and follow up with faculty members if necessary.
                </p>
                <p className='admin-summary'>
                  <b><i>Summary:</i></b> Out of five (5) documents, you have successfully submitted two (2) documents and three (3) documents are not yet submitted.
                </p>
              </>
            ) 
            : 
            (
              <p className='dashboard-note'>
                <b><i>Note:</i></b> Please submit all the documents before the deadline.
              </p>
            )
          }
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
