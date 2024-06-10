import LogIn from "../components/LogIn"

const AdminLogIn = () => {
  return (
    <LogIn 
      userType='admin'
      path='/admin/dashboard'
      username="admin"
      password="admin123"
    />
  )
}

export default AdminLogIn