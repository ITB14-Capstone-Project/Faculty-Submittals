import React from 'react';
import '../styles/Dashboard.css';
import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

const Dashboard = (props) => {
  return (
    <div className='dashboard'>
      <div className='dashboard-header'>
        <h1>{props.type === 'admin' ? 'Summary' : 'Your Dashboard'}</h1>
      </div>
      <div className='dashboard-body'>
        <div className='dashboard-card'>
          {props.type === 'admin' ? (
            <table className='admin-statistics-table'>
              <thead>
                <tr>
                  <th>Statistics</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Total Documents Submitted</td>
                  <td>30/50</td>
                </tr>
                <tr>
                  <td>Pending Documents</td>
                  <td>20/50</td>
                </tr>
                <tr>
                  <td>Faculty Members Completed</td>
                  <td>10/15</td>
                </tr>
                <tr>
                  <td>Faculty Members Pending</td>
                  <td>5/15</td>
                </tr>
              </tbody>
            </table>
          ) : (
            <table className='documents-table'>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span>OBTLP</span></td>
                  <td><FaTimesCircle className='cross-mark' /></td>
                </tr>
                <tr>
                  <td><span>Exam</span></td>
                  <td><FaCheckCircle className='check-mark' /></td>
                </tr>
                <tr>
                  <td><span>Quizzes</span></td>
                  <td><FaTimesCircle className='cross-mark' /></td>
                </tr>
                <tr>
                  <td><span>Learning Materials</span></td>
                  <td><FaCheckCircle className='check-mark' /></td>
                </tr>
                <tr>
                  <td><span>Portfolio</span></td>
                  <td><FaTimesCircle className='cross-mark' /></td>
                </tr>
              </tbody>
            </table>
          )}
          {props.type === 'admin' ? (
            <p className='admin-note'>
              <b><i>Note:</i></b> Please review the pending documents and follow up with faculty members if necessary.
            </p>
          ) : (
            <p className='user-note'>
              <b><i>Note:</i></b> Please submit all the documents before the deadline.
            </p>
          )}
          {props.type === 'admin' && (
            <p className='admin-summary'>
              <b><i>Summary:</i></b> Out of five (5) documents, you have successfully submitted two (2) documents and three (3) documents are not yet submitted.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
