import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import '../styles/Dashboard.css';

const Dashboard = ({ type }) => {
  const isAdmin = type === 'admin';

  const adminData = [
    { name: 'Total Documents Submitted', value: 30, total: 50, status: 'submitted' },
    { name: 'Pending Documents', value: 20, total: 50, status: 'pending' },
    { name: 'Faculty Members Completed', value: 10, total: 15, status: 'submitted' },
    { name: 'Faculty Members Resubmission', value: 5, total: 15, status: 'resubmission' },
  ];

  const facultyData = [
    { name: 'OBTLP', value: 2, total: 5, status: 'submitted' },
    { name: 'Exam', value: 1, total: 5, status: 'pending' },
    { name: 'Quizzes', value: 2, total: 5, status: 'submitted' },
    { name: 'Learning Materials', value: 1, total: 5, status: 'pending' },
    { name: 'Portfolio', value: 0, total: 5, status: 'resubmission' },
  ];

  const data = isAdmin ? adminData : facultyData;

  const submittedCount = data.filter(item => item.status === 'submitted').length;
  const pendingCount = data.filter(item => item.status === 'pending').length;
  const resubmissionCount = data.filter(item => item.status === 'resubmission').length;

  const totalCount = submittedCount + pendingCount + resubmissionCount;

  const pieData = {
    labels: ['Submitted', 'Pending', 'Resubmission'],
    datasets: [
      {
        data: [submittedCount, pendingCount, resubmissionCount],
        backgroundColor: ['#4CAF50', '#f87f2e', '#FFC107'],
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top',
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = context.raw || 0;
            const percentage = ((value / totalCount) * 100).toFixed(2) + '%';
            return `${label}: ${value} (${percentage})`;
          },
        },
      },
    },
  };

  return (
    <div className='dashboard'>
      <div className='dashboard-header'>
        <h1>{isAdmin ? 'Summary' : 'Your Dashboard'}</h1>
      </div>
      <div className='dashboard-body'>
        <div className='dashboard-card'>
          <div className='pie-chart-container'>
            <Pie data={pieData} options={options} />     
          </div>
          {isAdmin ? (
            <>
              <p className='dashboard-note'>
                <b><i>Note:</i></b> Please review the pending documents and follow up with faculty members if necessary.
              </p>
              <p className='admin-summary'>
                <b><i>Summary:</i></b> Out of five (5) documents, you have successfully submitted two (2) documents and three (3) documents are not yet submitted.
              </p>
            </>
          ) : (
            <p className='dashboard-note'>
              <b><i>Note:</i></b> Please submit all the documents before the deadline.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
