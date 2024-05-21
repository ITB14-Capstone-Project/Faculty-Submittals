import React from 'react'
import '../../styles/Course.css'

const CCS112 = () => {
  return (
    <div className='submission-matrics'>
      <table>
        <thead>
          <tr>
            <th>Document</th>
            <th>Filename Format</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>File 1</td>
            <td>OBTL</td>
            <td>May 24, 2024</td>
            <td><span className="done">Done</span></td>
            <td>
              <button className="attach-btn">Attach File</button>
            </td>
          </tr>
          <tr>
            <td>File 2</td>
            <td>Exam</td>
            <td>May 24, 2024</td>
            <td><span className="done">Done</span></td>
            <td>
              <button className="attach-btn">Attach File</button>
            </td>
          </tr>
          <tr>
            <td>File 3</td>
            <td>Certificate</td>
            <td>May 24, 2024</td>
            <td><span className="pending">Pending...</span></td>
            <td>
              <button className="attach-btn">Attach File</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default CCS112