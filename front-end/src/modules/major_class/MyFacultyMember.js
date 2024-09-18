import React, { useState } from 'react';
import FacultyMemberCSS from '../styles/MyFacultyMember.module.css'; 
import { IoSearch } from 'react-icons/io5';
import { useFacultyMember } from '../hooks/useFacultyMember';

const MyFacultyMember = () => {

  const { listMember , handleViewDocument ,  } = useFacultyMember();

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
              <td>{member.facultyId}</td>
              <td>{member.title}</td>
              <td>
                  <button
                  onClick={()=>{ handleViewDocument(member.facultyId)}} 
                  id={FacultyMemberCSS['view-documets-button']}>view documents</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyFacultyMember;
