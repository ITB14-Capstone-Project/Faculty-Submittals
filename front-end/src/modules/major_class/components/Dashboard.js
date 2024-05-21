import React from 'react';
import '../styles/Dashboard.css'; // Import your CSS file for Dashboard styling
// Import images dynamically
// import img2 from '../images/img2.jpg'; 
// import img3 from '../images/img3.jpg';
// import img4 from '../images/img4.jpg';
// import img5 from '../images/img5.jpg';
// import img6 from '../images/img6.jpg';

const Dashboard = () => {
  return (
    <section className="dashboard-container">
      <div className="container">
        <div className="cards-grid">
          {/* Card 1 */}
          <div className="card">
            {/* <img src={img2} alt="Explore Faculty Submittals" className="card-image" /> */}
            <div className="card-content">
              <h2 className="card-title">Explore Faculty Submittals</h2>
              <p className="card-text">Discover a variety of faculty submittals and stay updated with their progress. From research papers to course materials, we provide insights to help you monitor every aspect efficiently.</p>
            </div>
          </div>
          {/* Card 2 */}
          <div className="card">
            {/* <img src={img3} alt="Track Submittal Progress" className="card-image" /> */}
            <div className="card-content">
              <h2 className="card-title">Track Submittal Progress</h2>
              <p className="card-text">Efficiently track the progress of faculty submittals and ensure timely completion. With our monitoring tools, you can stay organized and informed about every submission stage.</p>
            </div>
          </div>

          {/* Additional cards */}
          {/* Card 3 */}
          <div className="card">
            {/* <img src={img4} alt="Analytical Insights" className="card-image" /> */}
            <div className="card-content">
              <h2 className="card-title">Analytical Insights</h2>
              <p className="card-text">Gain valuable insights into faculty submittals with our analytics tools. Visualize data trends and make informed decisions to optimize submission processes.</p>
            </div>
          </div>
          {/* Card 4 */}
          <div className="card">
            {/* <img src={img5} alt="Collaborative Workspace" className="card-image" /> */}
            <div className="card-content">
              <h2 className="card-title">Collaborative Workspace</h2>
              <p className="card-text">Foster collaboration among faculty members with our integrated workspace. Share resources, provide feedback, and streamline collaboration for enhanced productivity.</p>
            </div>
          </div>
          {/* Card 5 */}
          <div className="card">
            {/* <img src={img6} alt="Notification System" className="card-image" /> */}
            <div className="card-content">
              <h2 className="card-title">Notification System</h2>
              <p className="card-text">Stay informed about important updates and deadlines with our notification system. Receive timely alerts and reminders to ensure smooth submission processes.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
