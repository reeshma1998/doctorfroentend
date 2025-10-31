import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Card, Form, Button, ListGroup } from 'react-bootstrap'
import { useParams } from 'react-router-dom'
import { createrazorpayapi, getappoinmentbyid, verifysignaturapi } from '../../services/allapi'
import { PaymentContex } from '../../context/ContextAPI'
import { useContext } from 'react'

function Payment() {
  const {id}=useParams()
  console.log("id",id);
  const [appoinment,setappoinment]=useState({})
  // const [appoinmentdata,setappoinmentdata]=useState({})
      const {appointmentdata, setappointmentdata} = useContext(PaymentContex)
  
  console.log("data",appoinment);
  
    useEffect(() => {
    const appoinmentpayment = async () => {
      const token = sessionStorage.getItem('token');
      if (token) {
        const reqheader = {
          "authorization":`Bearer ${token}`
        };
        try {
          const result = await getappoinmentbyid(id, reqheader);
          console.log("appo", result);
          if (result.status==200) {
            setappoinment(result.data.appoinment); 
          }        } catch (err) {
          console.log(err);
        }
      }
    };

    appoinmentpayment();
  }, [id]);
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);
  const handlepayment=async()=>{
    const token=sessionStorage.getItem("token")
    const reqheader = {
      "content-type": "application/json",
      "authorization":`Bearer ${token}`
    };

    try{
      const result=await createrazorpayapi({fees:appoinment.doctorId.fees,id},reqheader)
      console.log("tttooo",result);
      
      
      console.log("deta",appoinment.doctorId.fees,id);
      const options = {
        key: "rzp_test_RQGH1CrVpxKaku", 
        amount: result.data.order.amount,
        currency: result.data.order.currency,
        name: "medivancecare",
        description: " Booking Payment",
        image: "https://your-logo-url.com/logo.png", // Optional: Add your logo
        order_id: result.data.order.id,
        handler:async function(response){
          console.log(response);
          
          try{
            console.log("dataaveri");
            
            const result=await verifysignaturapi(id,response,reqheader)
            console.log("verifyres",result);
            
          }
          catch(err){
            console.log(err);
            
          }
          
        },
        
        theme: {
          color: "#28a745",
        },
      };
        console.log("options",options);
        
      const razorpayment = new window.Razorpay(options);
     razorpayment.open();
    
      
    }
    catch(err){
      console.log(err.message);
      
    }
  }

  
  return (
    <>
    <button onClick={() => window.history.back()}style={{ backgroundColor: 'transparent',border: 'none',color: 'black',cursor: 'pointer',fontSize: '36px',}}>
  <i class="fa-solid fa-arrow-left"></i>
</button>
    <Row>
      <Col>
      </Col>
      <Col>
      <h3 style={{marginTop:'100px',textAlign:'center'}}>Test Booking Payment</h3>
      <Card style={{ width: '500px' ,height:'200px'}}>
      <Card.Body>
        <Card.Title>Enter the amount:</Card.Title>
          <input type="number" style={{ width: '100%',maxWidth: '450px',padding: '12px 16px',fontSize: '16px', border: '1px solid #ccc', borderRadius: '6px', outline: 'none',
marginBottom: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', transition: 'border-color 0.3s ease'}}  placeholder='Enter the amount' defaultValue={appoinment?.doctorId?.fees}/>
<div className='d-flex justify-content-center'>
         <Button onClick={handlepayment} style={{backgroundColor:'green'}}>Pay Now</Button>

</div>
      </Card.Body>
    </Card>
      </Col>
      <Col>
      </Col>
    </Row>
    </>
  )
}

export default Payment