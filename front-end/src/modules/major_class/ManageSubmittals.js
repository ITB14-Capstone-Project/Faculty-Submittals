import '../styles/ManageSubmittals.css'

const ManageSubmittals = () => {
  return (
    <div className='manage-submittals'>
      <div className='manage-submittals-button-container'>
        <button className='add-new-reminder'>
          add new submittals reminder
        </button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Required Filename</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <span>
                OBTLP
              </span>
            </td>
            <td>
              <span>
                June 01, 2024
              </span>
            </td>
          </tr>
          <tr>
            <td>
              <span>
                Exam
              </span>
            </td>
            <td>
              <span>
                June 02, 2024
              </span>
            </td>
          </tr>
          <tr>
            <td>
              <span>
                Quizzes
              </span>
            </td>
            <td>
              <span>
                June 03, 2024
              </span>
            </td>
          </tr>
          <tr>
            <td>
              <span>
                Learning Materials
              </span>
            </td>
            <td>
              <span>
                June 04, 2024
              </span>
            </td>
          </tr>
          <tr>
            <td>
              <span>
                Portfolio
              </span>
            </td>
            <td>
              <span>
                June 05, 2024
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      <div className='send-container'>
        <button className='send'>
          send to faculty member
        </button>
      </div>
    </div>
  )
}

export default ManageSubmittals