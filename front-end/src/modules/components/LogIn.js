import '../styles/Login.css'
import LogInImage from '../images/ccs-logo.png'
import { Link } from 'react-router-dom'

const LogIn = (props) => {
  return (
    <div className='login-page'>
      <div className='login-form'>
        <div className='login-header'>
          <img src={LogInImage} alt='LogInImage' />
          <h2>
            {props.userType}
          </h2>
          <p>
            document submittals monitoring system
          </p>
        </div>
        <form >
          <label name='username' >username</label>
          <input type='text' placeholder='Enter your username..' id='username' />
          <label name='password' >password</label>
          <input type='text' placeholder='Enter your password..' id='password' />
          <Link to={props.path}>
            <button type='submit'>
              Log In
            </button>
          </Link>
        </form>
      </div>
    </div>
  )
}

export default LogIn