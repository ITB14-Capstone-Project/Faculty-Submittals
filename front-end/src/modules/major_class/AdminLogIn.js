import LogIn from "../components/LogIn"

const AdminLogIn = () => {
  
  let adminRole = [
    {role: "departmentChair"},
    {role: "dean"},
    {role: "secretary"},
  ];

  return (
   
        <LogIn 
          userType='admin'
          path='/admin/dashboard'
          username="admin"
          password="admin123"
          adminRole={adminRole}
        />
   
  )        
}

export default AdminLogIn