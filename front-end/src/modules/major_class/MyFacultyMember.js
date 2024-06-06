import React from 'react';

const MyFacultyMember = () => {
  const listMember = [
    { id: '2001', path: 'faculty-member/2001', title: 'Kathleen Equial' },
    { id: '2002', path: 'faculty-member/2002', title: 'Alastair Ferrer' },
    { id: '2003', path: 'faculty-member/2003', title: 'Lander Pelagio' },
  ];

  return (
    <div className="dashboard-card">
      <h2 className="faculty-name">Faculty Members</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {listMember.map((member, index) => (
            <tr key={index}>
              <td>{member.title}</td>
              <td><button onClick={() => console.log(member)}>VIEW FILE</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyFacultyMember;
