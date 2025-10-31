import React, { useContext, useEffect, useState } from 'react';
import { Collapse, Form, Button, Card } from 'react-bootstrap';
import { profileUpdateapi } from '../../services/allapi';
import SERVER_URL from '../../services/servralurl';
import image97 from '../../assets/mened.jpg'
import { tokenAuthContex } from '../../context/ContextAPI';
function Profile() {
  const [open, setOpen] = useState(false); // collapse toggle
   const [profiledetails,setprofiledetails]=useState({username:"",email:"",password:"",role:"",contact:"", profilepic:""})
   console.log(profiledetails);
   
   const [existinimage,setexistinimage]=useState("")
     const [preview,setpreview]=useState("")
     const {isauthlogin,setisauthlogin}=useContext(tokenAuthContex)
     useEffect(() => {
       if(sessionStorage.getItem("user")){
      const existinguser=JSON.parse(sessionStorage.getItem('user'))
       console.log("tttt",existinguser);
       setprofiledetails({...profiledetails,username:existinguser.username,email:existinguser.email,password:existinguser.password,role:existinguser.role,contact:existinguser.contact})
       setexistinimage(existinguser.profilepic)
       }
       
     }, [open])
     useEffect(() => {
       if(profiledetails.profilepic){
      if(profiledetails.profilepic.type=="image/png" ||profiledetails.profilepic.type=="image/jpg" || profiledetails.profilepic.type=="image/jpeg"){
        
        setpreview(URL.createObjectURL(profiledetails.profilepic))
        console.log("sessoion true");
        
      }
      else{
        
        setpreview("")
        
      }
    }  
     }, [profiledetails.profilepic])
   const handleupdateprofile=async()=>{
      const{ username, email, password, role,contact,profilepic}=profiledetails
      if(username&&email&&contact){
        const reqbody=new FormData()
     reqbody.append("username",username)
      reqbody.append("email",email)
      reqbody.append("password",password)
      reqbody.append("role",role)
      reqbody.append("contact",contact)
     preview?reqbody.append("profilepic", profilepic):reqbody.append("profilepic",existinimage)
      const token=sessionStorage.getItem("token")

       if(token){
              const reqheader={
                "content-type":preview?"multypart/formdata":"application/json",
                "authorization":`Bearer ${token}`
              }
              // api call update
              try{
                const result=await profileUpdateapi(reqbody,reqheader)
              
                console.log("profile",result);
                if(result.status==200){
                  alert("profile update successfully")
                  setOpen(!open)
                  sessionStorage.setItem("user",JSON.stringify(result.data))
                  setisauthlogin(result.data)
                  
                }
                if(result.status==406){
                  alert(result.response.data)
                }
                
                
          
              }
              catch(err){
                console.log("error",err);
                
              }
            }
          
        
      }
      else{
       alert("enter the feild completely")
      }
   }
     
  return (
    <div className="container " style={{ maxWidth: '600px' }}>
  {/* Header Section */}
  <div className="d-flex justify-content-start align-items-center">
    <h4 className="ms-2">Profile</h4>
    <Button onClick={() => setOpen(!open)} aria-controls="example-collapse-text" aria-expanded={open} >
      <i className="fa-solid fa-angle-down"></i>
    </Button>
  </div>

  {/* Collapsible Section */}
  <Collapse in={open}>
    <div id="example-collapse-text">
      <div className="shadow p-4 mt-3 rounded">
        <div className="text-center mb-3">
          {/* Image upload and preview */}
          <label style={{ cursor: 'pointer' }}>
            <input type="file" onChange={(e) =>setprofiledetails({ ...profiledetails,profilepic: e.target.files[0],})} style={{ display: 'none' }} />
            <img src={ existinimage? preview? preview: `${SERVER_URL}/uploads/${existinimage}`: preview
 ? preview: image97} className="img-fluid rounded-circle" alt="Profile" style={{ height: '200px', objectFit: 'cover' }} />
          </label>
        </div>

        {/* Form inputs */}
        <div>
          <input value={profiledetails.username} onChange={(e) =>setprofiledetails({ ...profiledetails, username: e.target.value })}type="text" placeholder="Username" className="form-control mb-3"/>
          <input value={profiledetails.email} onChange={(e) =>setprofiledetails({ ...profiledetails, email: e.target.value }) } type="email" placeholder="Email"
            className="form-control mb-3"/>
          <input value={profiledetails.contact} onChange={(e) =>setprofiledetails({ ...profiledetails, contact: e.target.value })} type="tel" placeholder="Contact" className="form-control mb-4"/>
          <button onClick={handleupdateprofile} className="btn btn-warning w-100 fw-bold">
            Update Profile
          </button>
        </div>
      </div>
    </div>
  </Collapse>
</div>

 


  )
}

export default Profile