
export const useRegister = () => {

const registerUser = async (formData) => {

const fullname = formData.firstName + '' + formData.lastName; 

const role = localStorage.getItem('Role');
const url = role === 'faculty member' ? '/faculty/login' : '/admin/login';

if(formData.password !== formData.confirmPassword){
  alert("Password didn't match!");
  return;
}
const res = await fetch('http://127.0.0.1:8000/api/register', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({ name: fullname,
                         email: formData.email, 
                         password: formData.password,
                         role: localStorage.getItem('Role') }),
});
const data = await res.json();

if(!res.ok){
  if(data.message.name){
    let name = JSON.stringify(data.message.name);
    let convert = name.substring(2, name.length-2);

    alert(convert);
  } else if(data.message.email){

    let email = JSON.stringify(data.message.email);
    let convert = email.substring(2, email.length-2);

    alert(convert);
    
  } else if(data.message.password){
    let password = JSON.stringify(data.message.password);
    let convert = password.substring(2, password.length-2);

    alert(convert);
  }

}

let message = JSON.stringify(data.message);
let convert = message.substring(1, message.length-2);

alert(convert);
window.location.href = url;



 };
 return {registerUser}
};