import LogIn from "../components/LogIn"


const FacultyLogIn = () => {
  return (
          <LogIn 
            userType='faculty member'
             path='/faculty/dashboard'
             username="faculty"
             password="faculty123"
          />  

  )
}

export default FacultyLogIn