
export const useRegister = () => {

const registerUser = async (formData) => {


if(formData.password !== formData.confirmPassword){
  alert("Password didn't match!");
  return;
}
const res = await fetch('http://127.0.0.1:8000/api/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ firstName: formData.firstName,
                         lastName: formData.lastName ,
                         gender: formData.gender,
                         email: formData.email, 
                         password: formData.password,
                         role: localStorage.getItem('Role') }),
});
const data = await res.json();

  if(!res.ok){
      if(data.message.firstName){
          const firstName = JSON.stringify(data.message.firstName);
          const convert = firstName.substring(2, firstName.length-2);
          alert(convert);
          return;
      }else if(data.message.lastName){
         const lastName = JSON.stringify(data.message.lastName);
         const convert = lastName.substring(2, lastName.length-2);
         alert(convert);
      } else if(data.message.gender){
          const gender = JSON.stringify(data.message.gender);
          const convert = gender.substring(2, gender.length-2);
          alert(convert);
          return;
      } 
    } else {
      alert(data.message);
    }
  
}
 return {registerUser}
};