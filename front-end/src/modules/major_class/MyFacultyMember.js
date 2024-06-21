import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/MyFacultyMembers.css'; // Import your CSS file

const MyFacultyMember = () => {
  const listMember = [
    { id: '2001', path: 'admin/faculty-member/2001', title: 'Kathleen Equial' },
    { id: '2002', path: 'admin/faculty-member/2002', title: 'Alastair Ferrer' },
    { id: '2003', path: 'admin/faculty-member/2003', title: 'Lander Pelagio' },
  ];

  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = listMember.filter(member =>
    member.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="MyFaculyMembers-table-container"> {/* Apply container ID */}
      <h2 className="faculty-name">Faculty Members</h2>
      <input
        type="text"
        placeholder="Search faculty members..."
        className="search-bar"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <table id="MyFaculyMembers-table"> {/* Apply table ID */}
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredMembers.map((member, index) => (
            <tr key={index}>
              <td>{member.id}</td>
              <td>{member.title}</td>
              <td>
                <Link to={`/${member.path}`}>
                  <button id='view-file-button'>view documents</button>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyFacultyMember;
