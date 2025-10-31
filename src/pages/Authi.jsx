import React, { useContext, useState } from 'react';
import { Row, Col, Form, Button, FloatingLabel} from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import image8 from '../assets/logo.png'
import { toast, ToastContainer } from 'react-toastify'
import { loginapi, registerapi } from '../services/allapi';
import Spinner from 'react-bootstrap/Spinner';
import { tokenAuthContex } from '../context/ContextAPI';

function AuthForm({ insideregister }) {
  const [userdetails, setuserdetails] = useState({username:'', email:'',password:'',role:'',contact:""});
  console.log(userdetails);
  

  const [islogin, setIsLogin] = useState(false);
  const navigate=useNavigate()
    const {isauthlogin,setisauthlogin}=useContext(tokenAuthContex)
const handleregister = async() => {
   const {username, email,password,role,contact}=userdetails
   if(username&&email&&password&&role&&contact){
    try{
    const result=await  registerapi(userdetails)
    console.log(result);
    if(result.status==200){
      alert(`Welcome ${result.data.username}...please login to explore `)
      navigate('/login')
      setuserdetails({username:"",email:"",role:"",password:"",contact:""})
    }
    if(result.status==406){
      alert(result.response.data)
      setuserdetails({username:"",email:"",role:"",password:"",contact:""})


    }
    if(result.status==401){
      alert(result.response.data)
        setuserdetails({username:"",email:"",role:"",password:"",contact:""})

    }
    }
    catch(err){
      console.log(err);
      
    }
    

   }
   else{
      alert("enter the feild")
   }
  }
  const handlelogin=async(e)=>{
    if(userdetails.email&& userdetails.password){

      try{
         const result=await loginapi(userdetails)
         console.log(result);
         if(result.status==200){
                setisauthlogin(result.data.user)
                      setIsLogin(true);
            sessionStorage.setItem("user",JSON.stringify(result.data.user))
            sessionStorage.setItem("token",result.data.token)
                  //  alert("successfully login")
                // toast.success("successfully login")   
         
         if(result.data.user.role=="admin"){
           console.log("login adminpage");
           navigate("/")
         }
         if(result.data.user.role=="user"){
          console.log("login userpage");
          navigate("/")

         }
         if(result.data.user.role=="doctor"){
          console.log("login doctorpage");
          navigate("/")

          
         }
        }
        if(result.status==404){
          alert("invalid password")
        }
        if(result.status==405){
          alert("Invalid email")
        }
      }
      catch(err){
        console.log(err);
        
      }
      finally {
      setIsLogin(false); 
    }
    }
    else{
       toast.warning("enter the email and password")
    }
  }

  return (
    <>
   <div className="p-5 d-flex justify-content-center align-items-center" >
     {/* <div className="p-5 d-flex justify-content-center align-items-center  bg-light"> */}
        <div className="p-5 shadow rounded" style={{ width: '400px', backgroundColor: 'white' }}>
           <p style={{fontSize: '20px',fontWeight: 'bold',fontFamily: "Arial, sans-serif"}}>
                    <img src={image8} style={{ height: '70px' }} alt="" />  HealthCare+</p>
        <p className="text-center text-primary mb-4" style={{fontFamily: "Arial, sans-serif",fontWeight:'bold'}}>
          {insideregister ? 'Sign Up to Your Account' : 'Sign In to Your Account'}</p>

        {/* Username (only for register) */}
        {insideregister && (
          <FloatingLabel value={userdetails.username} controlId="floatingUsername" label="User Name" className="mb-2">
            <Form.Control type="text" placeholder="User Name" value={userdetails.username} onChange={(e) => setuserdetails({ ...userdetails, username: e.target.value })}/></FloatingLabel>)}

        {insideregister && 
          <FloatingLabel value={userdetails.role} controlId="floatingRole" label="Select Role" className="mb-2">
            <Form.Select
              value={userdetails.role}
              onChange={(e) => setuserdetails({ ...userdetails, role: e.target.value })}
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="doctor">Doctor</option>
            </Form.Select>
          </FloatingLabel>
           }
           {
            insideregister&&
            <FloatingLabel value={userdetails.contact} controlId="floatingContact" label="contact" className="mb-2">
          <Form.Control
            type="tel"
            placeholder="contact"
            value={userdetails.contact}
            onChange={(e) => setuserdetails({ ...userdetails, contact: e.target.value })}
          />
        </FloatingLabel>
           }

        <FloatingLabel  controlId="floatingEmail" label="Email Address" className="mb-2">
          <Form.Control
            type="email"
            placeholder="Email Address"
            value={userdetails.email}
            onChange={(e) => setuserdetails({ ...userdetails, email: e.target.value })}
          />
        </FloatingLabel>
        
        

        <FloatingLabel  controlId="floatingPassword" label="Password" className="mb-3">
          <Form.Control
            type="password"
            placeholder="Password"
            value={userdetails.password}
            onChange={(e) => setuserdetails({ ...userdetails, password: e.target.value })}
          />
        </FloatingLabel>

        {insideregister ? 
          <Button onClick={handleregister} className="mt-3 w-100" variant="success">
            Sign Up
          </Button>
         : 
          <Button  onClick={(e)=>handlelogin(e)} className="mt-3 w-100" variant="primary">
            Sign In
            {/* {islogin && <Spinner animation="border" size="sm" className="ms-2" />} */}
            {
              islogin&&
       <Spinner animation="border" variant="secondary" />

            }
          </Button>
        }

        <div className="mt-2 text-center mb-1" >
          {insideregister ? 
            <p>Already have an account? <Link to="/login">Login</Link></p>
           : 
            <p>Don't have an account? <Link to="/register">Register</Link></p>
          }
        </div>
    </div>
   </div>
   <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
closeOnClick={false}
theme="colored"
/>
    </>
  );
}

export default AuthForm;
