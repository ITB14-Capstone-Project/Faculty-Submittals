import '../styles/CourseList.css'

/*generic table*/
// import '../styles/Table.css' 

const CoursesList = () => {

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
          CCS112
        </h1>
        <h3>
          Applications Development and Emerging Technologies
        </h3>
      </div>
      <div className='course-list-body'>
        <table>
          <thead>
            <tr>
              <th>Document</th>
              <th>Required Filename</th>
              <th>Due Date</th>
              <th>Status</th>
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
                    <span>{document.requiredFilename}</span>
                  </td>
                  <td>
                    <span>
                      {document.duedate}
                    </span>
                  </td>
                  <td>
                    <span>
                      {document.status}
                    </span>
                  </td>
                  <td>
                    <input type='file' className='attach-btn'/>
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

export default CoursesList