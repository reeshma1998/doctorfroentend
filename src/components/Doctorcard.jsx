import React, { useState } from 'react'
import { Navbar, Nav, Container, Button, Card, Row, Col, ListGroupItem, ListGroup, Form } from 'react-bootstrap';
import image8 from '../assets/doc11.png'
import Modal from 'react-bootstrap/Modal';
import Payment from './usercomp/Payment';
import { Link, useNavigate } from 'react-router-dom';
import SERVER_URL from '../services/servralurl';
import { appoinmentapi } from '../services/allapi';
import { PaymentContex } from '../context/ContextAPI';
import { useContext } from 'react';


function Doctorcard({display}) {
  console.log("gvhvg",display);
  
    const [show, setShow] = useState(false);
    const [selectedDate, setSelectedDate] = useState("")
const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
// const [selectedToken, setSelectedToken] = useState(null);
// const { appointmentdata, setappointmentdata } = useContext(PaymentContex);
const navigate = useNavigate();
  const handleClose = () => setShow(false);
  const handleShow = () =>{
    if (!display.available) {
    alert("Doctor is not available");
    return;
  }
     setShow(true);
     setSelectedDate('');
    setSelectedTimeSlot('');
  }
  const getTodayDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0]; // 'YYYY-MM-DD'
};
  const handleConfirm=async()=>{
    if(selectedDate&&selectedTimeSlot){
       
      const token=sessionStorage.getItem('token')
    if(token){
     const   reqheader={
      "authorization":`Bearer ${token}`
    }
    // const userId=sessionStorage.getItem('userId')
    const requestBody = { doctoremail: display.email,doctorId:display._id,date: selectedDate,timeSlot: selectedTimeSlot,status:"Created"};
    console.log(requestBody);
 try{
const result= await appoinmentapi(requestBody,reqheader);

console.log("resu",result);

      if(result.status==200){
        alert(" Appointment created!");
        
      navigate(`/payment/${result.data.data._id}`);
      
      
      
      handleClose()
      }
      if(result.status==400){
        alert(" No more tokens available");
        console.log("no more tokens");
        
        handleClose()


      }
 }
 catch(err){
  console.log(err.message);

  
 }
}
else{
 
//  alert("please login")
//  navigate('/login')
//   handleClose()
setTimeout(() => {
  navigate('/login');
  handleClose();
}, 300);

 
}  

    }
    else{
      alert("enter the feild")
    }

  }


  return (
    <>
     <div className='container d-flex align-items-center justify-content-between' >
        
<Card onClick={handleShow} className="shadow-sm text-center p-4"
        style={{borderRadius: '20px', width:'250px',height:'300px', cursor: 'pointer',transition: 'transform 0.3s ease',userSelect: 'none', margin: 'auto',backgroundColor: '#dbcacaff' ,boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'}}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.07)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
      >
        
         <Card.Img  variant="top" src={`${SERVER_URL}/uploads/${display?.doctorimg}`} style={{ width: '130px', height: '130px', objectFit: 'cover', borderRadius: '50%', margin: '20px auto',
 boxShadow: '0 6px 12px rgba(0,0,0,0.15)',}} />

        <Card.Body>
          <Card.Title style={{ fontWeight: '700', fontSize: '1.4rem', color: '#3a3a3a' }}>
            {display?.doctorname}
          </Card.Title>
          <Card.Text style={{ color: '#555', fontSize: '1.1rem', marginTop: '5px', fontStyle: 'italic' }}>
           {display?.specialty}
          </Card.Text>
          {/* <Card.Text style={{ color: '#777', fontSize: '0.9rem', marginTop: '10px' }}>
             7 years
          </Card.Text> */}
         
        </Card.Body>
      </Card>

      {/* Modal */}
      <Modal show={show} onHide={handleClose} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Doctor Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col md={5} className="text-center border-end pe-4">
              <Card.Img variant="top" src={`${SERVER_URL}/uploads/${display?.doctorimg}`} alt="" style={{width: '140px', height: '140px',
 objectFit: 'cover', borderRadius: '50%',margin: '0 auto 20px',boxShadow: '0 6px 15px rgba(0,0,0,0.2)',}}
              />
              <h3 className="mb-2" style={{ fontWeight: '700', color: '#2c3e50' }}>
                {display?.doctorname}
              </h3>
              <p style={{ fontSize: '1rem', fontWeight: '600', color: '#16a085', marginBottom: '12px' }}>
                Specialty:{display?.specialty}
              </p>
              <p style={{ fontSize: '1rem', fontWeight: '600', color: '#16a085', marginBottom: '12px' }}>
                Experiance:{display?.experiance}years
              </p>
              <p style={{ fontSize: '0.95rem', color: '#16a085' }}>
               Contact:{display?.contact}
              </p>
            </Col>

            <Col md={7} className="ps-4">
              <h4 style={{ fontWeight: '700', marginBottom: '20px', color: '#2980b9' }}>
                Schedule Your Appointment
              </h4>

              <p style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '10px' }}>
                Consultation Fee: <span style={{ color: '#e74c3c' }}>₹{display?.fees}</span>
              </p>

              <Form.Group className="mb-4" controlId="appointmentDate">
                <Form.Label style={{ fontWeight: '600' }}>Select Appointment Date</Form.Label>
                <Form.Control onChange={(e) => setSelectedDate(e.target.value)} type="date" value={selectedDate} min={getTodayDate()} />
              </Form.Group>

              <Form.Label style={{ fontWeight: '600', marginBottom: '8px' }}>
                Choose a Time Slot
              </Form.Label><br></br>
              
                <div className='d-flex flex-wrap gap-2 mb-3'>
                  {
                  display.timeslot[0].split(",").map((slot) => (
                    <Button 
                      key={slot}
                      variant={selectedTimeSlot === slot ? 'primary' : 'outline-primary'}
                      size="sm"
                      style={{ minWidth: '140px' }}
                      onClick={() => setSelectedTimeSlot(slot)}
                    >
                      {slot}
                    </Button>
                  ))
                   
                }

                </div>

              <p style={{ fontWeight: '600', color: '#27ae60', fontSize: '1rem' }}>
                Available Slots: <span style={{ fontWeight: '700' }}>{display.tokens}</span>
              </p>

             

              <Link  ><Button  onClick={handleConfirm} variant="success" className="w-100 py-2" style={{ fontWeight: '700' }}>
                Confirm & Pay
              </Button></Link>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
     
     </div>
     
    </>
  )
}

export default Doctorcard