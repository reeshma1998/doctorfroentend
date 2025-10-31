import React, { useContext, useEffect, useState } from 'react'
import Header from '../components/Header'
import { Col, Container, Row, Table } from 'react-bootstrap'
import image14 from '../assets/hos.webp'
import Doctorcard from '../components/Doctorcard'
import Profile from '../components/usercomp/Profile'
import Appoinmenttable from '../components/User/Appoinmenttable'
import Footer from '../components/Footer'
import Oneuserdata from '../components/User/Oneuserdata'
import { getalldoctorapi } from '../services/allapi'
import { tokenAuthContex } from '../context/ContextAPI'

function Userdashboard() {
  const [alldoctors,setalldoctors]=useState([])
   const [searchkey,setsearchkey]=useState("")
  console.log(searchkey);
  
  console.log(alldoctors);
  const [isname,setisname]=useState()
  
    console.log(isname);
    
    useEffect(() => {
     if(sessionStorage.getItem("user")){
      setisname(JSON.parse(sessionStorage.getItem("user")).username)
     }
     else{
      setisname("")
     }
    }, [])
  
  useEffect(() => {
  getalldoctors()
  }, [searchkey])
  const {isauthlogin}=useContext(tokenAuthContex)
 const getalldoctors=async()=>{
  const token=sessionStorage.getItem("token")
            if(token){
              const reqheader={
                "content-type":"application/json",
                "authorization":`Bearer ${token}`
              }
            
  try{
     const result=await getalldoctorapi(reqheader,searchkey)
     console.log(result);
     
     if(result.status==200){
      setalldoctors(result.data)
     }
     
  }
  catch(err){
         console.log(err);
         
  }
}
 }
  return (
    <>
    <Header />
    {/* Header Section */}
<Container className='mt-4'>
  <Row className='align-items-center'>
    {/* Welcome message */}
    <Col xs={12} md={4} className='text-md-start text-center mb-2'>
      <h4 style={{ fontFamily: 'Arial, sans-serif', color: 'green' }}>
        Welcome <span style={{ color: 'orange' }}>{isauthlogin.username}</span>
      </h4>
    </Col>

    {/* Search Input */}
    <Col xs={12} md={5} className='mb-2'>
      <input onChange={(e) => setsearchkey(e.target.value)} type="text" placeholder='Search by department'
        className='form-control rounded-pill shadow-sm px-4 w-75' />
    </Col>

    {/* Profile Component */}
    <Col xs={12} md={3} className='d-flex justify-content-md-end justify-content-center'>
      <Profile />
    </Col>
  </Row>
</Container>

{/* Banner Marquee Section */}
<Container className="mt-4">
  <marquee behavior="scroll" direction="left" scrollamount="5">
    <div style={{position: 'relative',width: '100%',maxWidth: '100%',}}>
      <img src={image14} alt="" style={{ width: '100%', height: '300px', objectFit: 'cover',borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(66, 41, 41, 0.1)',}}
      />
      <div style={{ position: 'absolute', top: '50%',left: '50%',transform: 'translate(-50%, -50%)',
  color: 'black',fontSize: '2rem', fontWeight: 'bold',textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
          textAlign: 'center',width: '100%',padding: '0 20px',}} >
        🏥 Welcome to Medivance Hospital <br />
        <span style={{ fontSize: '1.2rem' }}>Your Health, Our Priority</span>
      </div>
    </div>
  </marquee>
</Container>

{/* All Doctors Section */}
<h4 style={{ fontFamily: 'Arial, sans-serif',color: 'darkgreen',fontWeight: 'bold', textAlign: 'center',}}
  className='p-3'> All Doctors</h4>

<Container>
  {alldoctors.length > 0 ? (
    <Row className='mt-3'>
      {alldoctors.map((display, index) => (
        <Col key={index} xs={12} sm={6} md={4} lg={3} className='mb-4'>
          <Doctorcard display={display} />
        </Col>
      ))}
    </Row>
  ) : (
    <div className='text-danger mt-5 fw-bold text-center'>No doctors</div>
  )}
</Container>

{/* Appointments Section */}
<Container className='p-5'>
  <h3 className='text-center mb-4'>My Appointments</h3>
  <Oneuserdata />
</Container>

   <Footer/>
    </>
  )
}

export default Userdashboard