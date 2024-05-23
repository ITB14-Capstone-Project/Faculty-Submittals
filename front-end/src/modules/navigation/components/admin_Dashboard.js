
import React, { useState, useEffect } from 'react';
import '../../styles/Dashboard.css';

const Dashboard = () => {
  const [attachedFiles1, setAttachedFiles1] = useState([]);
  const [attachedFiles2, setAttachedFiles2] = useState([]);
  const [attachedFiles3, setAttachedFiles3] = useState([]);

  useEffect(() => {
    const getAttachedFiles1 = localStorage.getItem('attachedFiles1');
    const getAttachedFiles2 = localStorage.getItem('attachedFiles2');
    const getAttachedFiles3 = localStorage.getItem('attachedFiles3');
  
    if (getAttachedFiles1) {
      const parsedData = JSON.parse(getAttachedFiles1);
      setAttachedFiles1(parsedData);
    }
    if (getAttachedFiles2) {
      const parsedData = JSON.parse(getAttachedFiles2);
      setAttachedFiles2(parsedData);
    }
    if (getAttachedFiles3) {
      const parsedData = JSON.parse(getAttachedFiles3);
      setAttachedFiles3(parsedData);
    }
  }, []);

  return (
    <div>
      <section className="dashboard-welcome">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Welcome to the Faculty Submittals Monitoring System</h1>
        </div>
        <div className="welcome-animation"></div>
      </section>

      <section className="dashboard-container">
        <div className="summary-table-container">
          <div className="summary-table-card">
            <div className="card-content">
              <h2 className="table-title">Summary</h2>
              <table className="table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>File Name</th>
                    <th>File Type</th>

                  </tr>
                </thead>
                <tbody>
                
                    <tr >
                      <td>HMN101</td>
                      <td>WIN_20231121_21_45_56_Pro</td>
                      <td>JPG</td>
                    </tr>
            
                  {attachedFiles1.map((repo, index) => (
                    <tr key={index}>
                      <td>{repo.course}</td>
                      <td>{repo.name}</td>
                      <td>{repo.type}</td>
                    </tr>
                  ))}
                </tbody>
                <tbody>
                  {attachedFiles2.map((repo, index) => (
                    <tr key={index}>
                      <td>{repo.course}</td>
                      <td>{repo.name}</td>
                      <td>{repo.description}</td>
                    </tr>
                  ))}
                </tbody>
                <tbody>
                  {attachedFiles3.map((repo, index) => (
                    <tr key={index}>
                      <td>{repo.course}</td>
                      <td>{repo.name}</td>
                      <td>{repo.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Dashboard;
