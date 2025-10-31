import React, { useContext, useEffect, useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Nav } from 'react-bootstrap';
import Doctortable from '../components/User/Doctortable';
import Appoinmenttable from '../components/User/Appoinmenttable';
import Header from '../components/Header';
import Profile from '../components/usercomp/Profile';
import Editdoctor from '../components/usercomp/Editdoctor';
import Footer from '../components/Footer'
import Doctorstatus from '../components/usercomp/Doctorstatus';
import { PaymentContex, tokenAuthContex } from '../context/ContextAPI';

export default function Owner() {
  const [isname,setisname]=useState()
  const {appointmentdatacount, setappointmentdatacount} = useContext(PaymentContex)
    const {isauthlogin}=useContext(tokenAuthContex)
  
    console.log(isname);
    
    useEffect(() => {
     if(sessionStorage.getItem("user")){
      setisname(JSON.parse(sessionStorage.getItem("user")).username)
     }
     else{
      setisname("")
     }
    }, [])
  return (
    <>
    <Header />

{/* Welcome + Profile */}
<Container className="mt-4">
  <Row className="align-items-center text-center text-md-start">
    {/* Welcome Message */}
    <Col xs={12} md={8} className="mb-3 mb-md-0">
      <h4 className="text-center text-md-start">
  Welcome <span className="ms-2" style={{ color: 'orange' }}>{isauthlogin.username}</span>
</h4>
    </Col>

    {/* Profile Component */}
    <Col xs={12} md={4} className="d-flex justify-content-md-end justify-content-center">
      <Profile />
    </Col>
  </Row>
</Container>

{/* Main Content */}
<Container fluid className="mt-4">
  <Row>
    <Col xs={12} md={6} lg={4} className="mb-4">
      <Card bg="info" text="white" className="text-center shadow">
        <Card.Body>
          <Card.Title>Appointments</Card.Title>
          <Card.Text style={{ fontSize: '2rem' }}>{appointmentdatacount.length}</Card.Text>
        </Card.Body>
      </Card>
    </Col>

    {/* Add more cards/columns if needed */}
  </Row>

  {/* Doctor Status Component */}
  <Row className="mt-4">
    <Col>
      <Doctorstatus />
    </Col>
  </Row>

  {/* Payments Table or any other section can go here */}
</Container>

    <Footer/>
    </>
  );
}
