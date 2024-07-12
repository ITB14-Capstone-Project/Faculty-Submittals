import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FacultyMemberCSS from '../styles/MyFacultyMember.module.css'; 
import { IoSearch } from 'react-icons/io5';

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
    <div id={FacultyMemberCSS["MyFaculyMembers-table-container"]}> 
      <h2 className={FacultyMemberCSS["faculty-name"]}>Faculty Members</h2>
      <IoSearch className={FacultyMemberCSS["search-icon"]} />
      <input
        type="text"
        placeholder='Search...'
        className={FacultyMemberCSS["search-bar"]}
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />
      <table id={FacultyMemberCSS["MyFaculyMembers-table"]}> 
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
                  <button id={FacultyMemberCSS['view-documets-button']}>view documents</button>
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
