import React, { useContext } from 'react'
import {  Row, Col, Card } from "react-bootstrap";
import { adminappointmentContex, DoctorContext, PaymentContex } from '../context/ContextAPI';

function Dashboardstatus() {
  const { doctors } = useContext(DoctorContext);
     const {adminappointment,setadminappointment}=useContext(adminappointmentContex)
   
  return (
    <>
     <Row className="mb-4">
  <Col 
    xs={12} md={6} 
    className='d-flex justify-content-center align-items-center mb-3 mb-md-0'
  >
    <Card bg="success" text="white" style={{ width: '100%', maxWidth: '300px' }}>
      <Card.Body>
        <Card.Title>Doctors</Card.Title>
        <Card.Text style={{ fontSize: "2rem" }}>{doctors.length}</Card.Text>
      </Card.Body>
    </Card>
  </Col>

  <Col 
    xs={12} md={6} 
    className='d-flex justify-content-center align-items-center'
  >
    <Card bg="warning" text="white" style={{ width: '100%', maxWidth: '300px' }}>
      <Card.Body>
        <Card.Title>Appointments</Card.Title>
        <Card.Text style={{ fontSize: "2rem" }}>{adminappointment.length}</Card.Text>
      </Card.Body>
    </Card>
  </Col>
</Row>

    </>
  )
}

export default Dashboardstatus