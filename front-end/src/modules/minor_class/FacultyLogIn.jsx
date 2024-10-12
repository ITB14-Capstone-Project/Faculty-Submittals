import React from 'react' // -- DO NOT REMOVE --
import LogIn from "../components/LogIn"

const FacultyLogIn = () => {
  return (
          <LogIn 
             userType='faculty'
             path='/faculty/dashboard'
          />  

  )
}

export default FacultyLogIn