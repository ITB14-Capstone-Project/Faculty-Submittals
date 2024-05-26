import '../styles/Dashboard.css'
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";

const Dashboard = (props) => {
  return (
    <div className='dashboard'>
      <div className='dashboard-header'>
        <h1>
          {
            props.type === 'admin' ? 'overall dashboard' : 'your dashboard'
          }
        </h1>
      </div>
      {
        props.type === 'admin' ?
        <div className={`${props.type === 'admin' ? 'grid-dashboard' : 'dashboard-body'}`}>
          <div className='dashboard-card'>
            {
              props.type === 'admin' ? 
                <span className='faculty-name'>Faculty Member No. 1</span> : ''
            }
            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Status</th>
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
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Exam
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Quizzes
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Learning Materials
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Portfolio
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              <b><i>Summary:</i></b> Out of Five (5) documents, you have successfully submitted two (2) documents and three (3) documents for not yet submitted.
            </p>
            <p>
              <b><i>Note:</i></b> Please remind your faculty member to submit all the documents before the deadline.
            </p>
          </div>
          <div className='dashboard-card'>
            {
              props.type === 'admin' ? 
                <span className='faculty-name'>Faculty Member No. 2</span> : ''
            }
            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Status</th>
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
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Exam
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Quizzes
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Learning Materials
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Portfolio
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              <b><i>Summary:</i></b> Out of Five (5) documents, you have successfully submitted two (2) documents and three (3) documents for not yet submitted.
            </p>
            <p>
              <b><i>Note:</i></b> Please remind your faculty member to submit all the documents before the deadline.
            </p>
          </div>
          <div className='dashboard-card'>
            {
              props.type === 'admin' ? 
                <span className='faculty-name'>Faculty Member No. 3</span> : ''
            }
            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Status</th>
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
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Exam
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Quizzes
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Learning Materials
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Portfolio
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              <b><i>Summary:</i></b> Out of Five (5) documents, you have successfully submitted two (2) documents and three (3) documents for not yet submitted.
            </p>
            <p>
              <b><i>Note:</i></b> Please remind your faculty member to submit all the documents before the deadline.
            </p>
          </div>
          <div className='dashboard-card'>
            {
              props.type === 'admin' ? 
                <span className='faculty-name'>Faculty Member No. 4</span> : ''
            }
            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Status</th>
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
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Exam
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Quizzes
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Learning Materials
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Portfolio
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              <b><i>Summary:</i></b> Out of Five (5) documents, you have successfully submitted two (2) documents and three (3) documents for not yet submitted.
            </p>
            <p>
              <b><i>Note:</i></b> Please remind your faculty member to submit all the documents before the deadline.
            </p>
          </div>
          <div className='dashboard-card'>
            {
              props.type === 'admin' ? 
                <span className='faculty-name'>Faculty Member No. 5</span> : ''
            }
            <table>
              <thead>
                <tr>
                  <th>Document</th>
                  <th>Status</th>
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
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Exam
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Quizzes
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Learning Materials
                    </span>
                  </td>
                  <td>
                    <FaCircleCheck className='check-mark'/>
                  </td>
                </tr>
                <tr>
                  <td>
                    <span>
                      Portfolio
                    </span>
                  </td>
                  <td>
                    <FaCircleXmark className='cross-mark'/>
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              <b><i>Summary:</i></b> Out of Five (5) documents, you have successfully submitted two (2) documents and three (3) documents for not yet submitted.
            </p>
            <p>
              <b><i>Note:</i></b> Please remind your faculty member to submit all the documents before the deadline.
            </p>
          </div>
        </div> 
        :
        <div className={`${props.type === 'admin' ? 'grid-dashboard' : 'dashboard-body'}`}>
        <div className='dashboard-card'>
          {
            props.type === 'admin' ? 
              <span className='faculty-name'>Faculty Member No. 1</span> : ''
          }
          <table>
            <thead>
              <tr>
                <th>Document</th>
                <th>Status</th>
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
                  <FaCircleXmark className='cross-mark'/>
                </td>
              </tr>
              <tr>
                <td>
                  <span>
                    Exam
                  </span>
                </td>
                <td>
                  <FaCircleCheck className='check-mark'/>
                </td>
              </tr>
              <tr>
                <td>
                  <span>
                    Quizzes
                  </span>
                </td>
                <td>
                  <FaCircleXmark className='cross-mark'/>
                </td>
              </tr>
              <tr>
                <td>
                  <span>
                    Learning Materials
                  </span>
                </td>
                <td>
                  <FaCircleCheck className='check-mark'/>
                </td>
              </tr>
              <tr>
                <td>
                  <span>
                    Portfolio
                  </span>
                </td>
                <td>
                  <FaCircleXmark className='cross-mark'/>
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            <b><i>Summary:</i></b> Out of Five (5) documents, you have successfully submitted two (2) documents and three (3) documents for not yet submitted.
          </p>
          <p>
            <b><i>Note:</i></b> Please submit all the documents before the deadline.
          </p>
        </div>
        </div>
      }
    </div>
  )
}

export default Dashboard