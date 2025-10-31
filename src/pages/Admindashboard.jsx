import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
import { Container, Navbar, Row, Col, Card, Table, Button, Nav } from "react-bootstrap";
import Dashboardstatus from '../components/Dashboardstatus';
import Profile from '../components/usercomp/Profile';
import Footer from '../components/Footer'
import image88 from '../assets/logo.png'
import Doctortable from '../components/User/Doctortable';
import { getAllAppointmentadminsapi } from '../services/allapi';
import { adminappointmentContex, tokenAuthContex } from '../context/ContextAPI';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

function Admindashboard() {
  const [isname,setisname]=useState()
  const [admindata, setAdminData] = useState([]);
  const {adminappointment,setadminappointment}=useContext(adminappointmentContex)
      const {isauthlogin}=useContext(tokenAuthContex)
  
  console.log(isname);
    const navigate=useNavigate()

  useEffect(() => {
   if(sessionStorage.getItem("user")){
    setisname(JSON.parse(sessionStorage.getItem("user")).username)
   }
   else{
    setisname("")
   }
getAppointments()
  }, [])
  
  const getAppointments = async () => {
    const token=sessionStorage.getItem('token')
    const   reqheader={
      "authorization":`Bearer ${token}`
    }
  try {
    const result = await getAllAppointmentadminsapi(reqheader);
    if (result.status==200) {
      setAdminData(result.data); 
      setadminappointment(result.data)
    }
  } catch (error) {
    console.log(err);
    
  }
};
const handlelogout=()=>{
      sessionStorage.clear()
          navigate('/login')


}
  
  
  return (
    <>
   <div className="container-fluid p-0">
  {/* Navbar */}
<Navbar collapseOnSelect expand="lg" bg="primary" variant="dark" style={{ height: '60px' }}>
  <Container fluid>
    {/* Brand Section */}
    <Navbar.Brand href="/" className="d-flex align-items-center">
      <img
        src={image88}
        alt="logo"
        className="me-2"
        style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px' }}
      />
      <span
        style={{
          color: '#fff',
          fontWeight: '700',
          fontSize: '1.6rem',
          fontFamily: 'Arial, sans-serif',
          userSelect: 'none',
          textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
        }}
      >
        Medivance Hospital
      </span>
    </Navbar.Brand>

    {/* Toggle Button for Mobile */}
    <Navbar.Toggle aria-controls="responsive-navbar-nav" />

    {/* Collapsible Content */}
    <Navbar.Collapse id="responsive-navbar-nav">
      <Nav className="ms-auto align-items-center gap-3">
        
        {/* Logout Button */}
        <Button
          onClick={handlelogout}
          className="ms-lg-3 mt-2 mt-lg-0"
          style={{
            fontWeight: 600,
            backgroundColor: '#FFC107', // golden yellow
            color: '#212529',
            border: 'none',
            borderRadius: '20px',
            padding: '6px 18px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            transition: 'background-color 0.3s ease',
            userSelect: 'none',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#FFB300')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#FFC107')}
        >
          Logout
        </Button>
      </Nav>
    </Navbar.Collapse>
  </Container>

  {/* Custom CSS for hover effect on Nav.Link */}
  <style jsx>{`
    .hover-bg-light:hover {
      background-color: rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      transition: background-color 0.3s ease;
    }
  `}</style>
</Navbar>



  {/* Welcome + Profile */}
  <Container className="mt-4">
    <Row className="align-items-center text-center text-md-start">
      <Col xs={12} md={6} className="mb-3 mb-md-0">
        <h4 style={{ fontFamily: 'Arial, sans-serif', color: 'green' }}>
          Welcome
          <span className="ms-2" style={{ color: 'orange' }}>
            {isauthlogin.username}
          </span>
        </h4>
      </Col>

      <Col xs={12} md={6} className="d-flex justify-content-start justify-content-md-end">
  <Profile />
</Col>
    </Row>
  </Container>

  {/* Main Dashboard Section */}
  <Container fluid className="mt-4">
    <main className="p-3">
      {/* Dashboard status component */}
      <Dashboardstatus />

      {/* Doctor Table */}
      <div className="mt-4">
        <Doctortable />
      </div>

      {/* Appointments Table */}
      <section className="mt-5">
  <h4 className="mb-4 text-center text-md-start">All Appointments</h4>

  {admindata.length > 0 ? (
    <div className="table-responsive">
      <Table striped bordered hover responsive className="align-middle text-nowrap">
        <thead className="table-dark text-center">
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Specialties</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody className="text-center">
          {admindata.map((appt, index) => (
            <tr key={index}>
              <td>{appt?.userId?.username}</td>
              <td>{appt?.doctorId?.doctorname}</td>
              <td>{appt?.doctorId?.specialty}</td>
              <td>{appt?.date}</td>
              <td>₹{appt?.doctorId?.fees}</td>
              <td
                style={{
                  color: appt.status === 'pending' ? 'red' : 'green',
                  fontWeight: 'bold',
                  textTransform: 'capitalize',
                }}
              >
                {appt.status}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  ) : (
    <div className="text-center text-danger fw-bold py-4">No data available</div>
  )}
</section>
    </main>
  </Container>

  {/* Footer */}
  <Footer />
</div>

    </>
  )
}

export default Admindashboard