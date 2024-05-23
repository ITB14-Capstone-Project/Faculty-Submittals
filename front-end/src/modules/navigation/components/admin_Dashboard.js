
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

      <section className="dashboard-container">
        <div className="container">
          <div className="cards-grid">
            <div className="card">
              <div className="card-content">
                <h2 className="card-title">Explore Faculty Submittals</h2>
                <p className="card-text">Discover a variety of faculty submittals and stay updated with their progress. From research papers to course materials, we provide insights to help you monitor every aspect efficiently.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-content">
                <h2 className="card-title">Track Submittal Progress</h2>
                <p className="card-text">Efficiently track the progress of faculty submittals and ensure timely completion. With our monitoring tools, you can stay organized and informed about every submission stage.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-content">
                <h2 className="card-title">Analytical Insights</h2>
                <p className="card-text">Gain valuable insights into faculty submittals with our analytics tools. Visualize data trends and make informed decisions to optimize submission processes.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-content">
                <h2 className="card-title">Collaborative Workspace</h2>
                <p className="card-text">Foster collaboration among faculty members with our integrated workspace. Share resources, provide feedback, and streamline collaboration for enhanced productivity.</p>
              </div>
            </div>

            <div className="card">
              <div className="card-content">
                <h2 className="card-title">Notification System</h2>
                <p className="card-text">Stay informed about important updates and deadlines with our notification system. Receive timely alerts and reminders to ensure smooth submission processes.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
