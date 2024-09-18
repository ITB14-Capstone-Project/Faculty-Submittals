import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';
import DashboardCSS from '../styles/Dashboard.module.css';
import { useMyCourses } from '../hooks/useMyCourses';

const Dashboard = ({ type }) => {
  const isAdmin = type === 'admin';
  const { adminCount, facultyCount } = useMyCourses();

  const data = isAdmin ? adminCount : facultyCount || [];

  const submittedCount = data.map(item => item.submitted);
  const pendingCount = data.map(item => item.not_yet_submitted);
  const resubmissionCount = data.map(item => item.Resubmission);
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
    <div className={DashboardCSS['dashboard']}>
      <div className={DashboardCSS['dashboard-header']}>
        <h1>{isAdmin ? 'Summary' : 'Your Dashboard'}</h1>
      </div>
      <div className={DashboardCSS['dashboard-card']}>
        <div className={DashboardCSS['pie-chart-container']}>
          <Pie data={pieData} options={options} />
        </div>
        <div>
          <p className={DashboardCSS['dashboard-note']}>
            <b><i>Note:</i></b> Please review the pending documents and follow up with faculty members if necessary.
          </p>
          <p className={DashboardCSS['admin-summary']}>
            <b><i>Summary:</i></b> Out of (<strong>{data.map((item)=>item.overall)}</strong>) documents, 
            (<strong>{submittedCount}</strong>) {submittedCount ? 'document' : 'documents'} Approved,
            (<strong>{submittedCount}</strong>) {submittedCount ? 'document' : 'documents'} submitted successfully,
            (<strong>{pendingCount}</strong>) {pendingCount ? 'document' : 'documents'} pending, and
            (<strong>{resubmissionCount}</strong>) {resubmissionCount ? 'document is' : 'documents are'} in resubmission.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;




