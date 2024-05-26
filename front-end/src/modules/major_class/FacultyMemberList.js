import '../styles/CourseList.css'

const FacultyMemberList = () => {

  const documentList = [
    {file: '', requiredFilename: 'OBTLP', duedate: 'May 25, 2024', status: 'Not Yet Submitted'},
    {file: 'Exam', requiredFilename: 'Exam', duedate: 'May 26, 2024', status: 'Submitted'},
    {file: '', requiredFilename: 'Quizzes', duedate: 'May 27, 2024', status: 'Not Yet Submitted'},
    {file: 'Learning Materials', requiredFilename: 'Learning Materials', duedate: 'May 28, 2024', status: 'Submitted'},
    {file: '', requiredFilename: 'Portfolio', duedate: 'May 29, 2024', status: 'Not Yet Submitted'},
  ]

  return (
    <div className='course-list'>
      <div className='course-list-header'>
        <h1>
          Lander Pelagio
        </h1>
      </div>
      <div className='course-list-body'>
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {
              documentList.map((document, index) => (
                <tr key={index}>
                  <td>
                    <span className={document.file ? 'has-attach': 'no-attach'}>
                      {
                        document.file ? <a href='/'>{`${document.file}.pdf`}</a> : <i>No Attach File</i>
                      }
                    </span>
                  </td>
                  <td>
                    <button className='approve-document'>Approve Document</button>
                    <button className='request-resubmission'>Request Resubmission</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default FacultyMemberList