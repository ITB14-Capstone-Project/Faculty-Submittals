import LogIn from "../components/LogIn"


const FacultyLogIn = () => {
  return (
          <LogIn 
             userType='faculty member'
             path='/faculty/dashboard'
          />  

  )
}

export default FacultyLogIn