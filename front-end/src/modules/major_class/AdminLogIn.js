import LogIn from "../components/LogIn"

const AdminLogIn = () => {
  
  let adminRole = [
    {role: "departmentChair"},
    {role: "dean"},
    {role: "secretary"},
  ];

  let auth = async () => {
    let res = await fetch('http://127.0.0.1:8000/api/login',{
      method: 'POST',
      headers:{
        'Content-Type' : 'application/json',
      },
      body:JSON.stringify(),
    })
  }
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