import React, { useContext, useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import SERVER_URL from '../../services/servralurl';
import { addEditResponseContext } from '../../context/ContextAPI';
import { updatedoctorapi } from '../../services/allapi';

function Editdoctor({doctor}) {
  console.log(doctor);
  
    const [doctordetails,setdoctordetails]=useState({id:doctor.id,doctorname:doctor.doctorname,specialty:doctor.specialty,experiance:doctor.experiance,contact:doctor.contact,fees:doctor.fees,doctorimg:"",timeslot:doctor.timeslot,tokens:doctor.tokens ,availability: doctor.availability ?? [],})
        console.log(doctordetails);
        const [availableDate, setAvailableDate] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
          const {editresponse,seteditresponse}=useContext(addEditResponseContext)

           const [isinvalidfile,setisinvalidfile]=useState(false)
           const [preview,setpreview]=useState("")
                 const [timeinput,settimeinput]=useState("")
                  //  const [alldoctors,setalldoctors]=useState([])
      useEffect(() => {
          if(doctordetails.doctorimg.type=="image/png" || doctordetails.doctorimg.type=="image/jpg" || doctordetails.doctorimg.type=="image/jpeg"){
            setpreview(URL.createObjectURL(doctordetails.doctorimg))
            setisinvalidfile(true)
          }
          else{
            setisinvalidfile(false)
            setpreview("")
            setdoctordetails({...doctordetails,doctorimg:""})
          }
        }, [doctordetails.doctorimg])             
     
    const [show, setShow] = useState(false);
    
      const handleClose = () => {
      setShow(false)
   setdoctordetails ({id:doctor._id,doctorname:doctor.doctorname,specialty:doctor.specialty,experiance:doctor.experiance,email:doctor.email,contact:doctor.contact,fees:doctor.fees,doctorimg:"",timeslot:doctor.timeslot,tokens:doctor.tokens , availability: doctor.availability ?? []})

      }
    const handleShow = () => {
      setShow(true);
      setdoctordetails ({id:doctor._id,doctorname:doctor.doctorname,specialty:doctor.specialty,experiance:doctor.experiance,email:doctor.email,contact:doctor.contact,fees:doctor.fees,doctorimg:"",timeslot:doctor.timeslot,tokens:doctor.tokens,availability: doctor.availability ?? [] })
    }

       const handletimeslot=(e)=>{
      e.preventDefault()
      setdoctordetails({ ...doctordetails,timeslot: [...doctordetails.timeslot, timeinput]});
            settimeinput("")

    }
     const addAvailability = () => {
    if (availableDate) {
      setdoctordetails({ ...doctordetails, availability: [...doctordetails.availability,{ date: availableDate, isAvailable },], });
      setAvailableDate('');
    } else {
      alert('Please select a date');
    }
  };

  const removeAvailability = (index) => {
    setdoctordetails((prev) => ({
      ...prev,
      availability: prev.availability.filter((_, i) => i !== index),
    }));
  };
      const handleupdate=async()=>{
              const {id,doctorname,specialty,email,experiance,contact,fees,doctorimg,timeslot,tokens,availability}=doctordetails
              console.log(doctorname,specialty,experiance,contact,fees,doctorimg,timeslot,tokens,availability);
              if(doctorname&&specialty&&email&&experiance&&contact&&fees&&timeslot&&tokens,availability){
                  // reqbody creation for form data multipart requ
                  const reqbody=new FormData()
                  reqbody.append("doctorname",doctorname)
                   reqbody.append("specialty",specialty)
                 reqbody.append("email",email)
                 reqbody.append("experiance",experiance)
                  reqbody.append("contact",contact)
                  reqbody.append("fees",fees)
                  reqbody.append("timeslot",timeslot)
                  reqbody.append("tokens",tokens)
                  reqbody.append('availability', JSON.stringify(availability));
               preview? reqbody.append("doctorimg",doctorimg):reqbody.append("doctorimg",doctor.doctorimg)

                 
                const token=sessionStorage.getItem("token")
                if(token){
                  const reqheader={
                    "content-type":preview?"multipart/formdata":"application/json",
                    "authorization":`Bearer ${token}`
                  }
                 
                  
                 try{
          const result=await updatedoctorapi(id,reqbody,reqheader)
        
          console.log("result",result);
          if(result.status==200){
            // toast.success("project added successfully")
            seteditresponse(result)
            handleClose()
          }
          if(result.status==406){
            alert(result.response.data)
            handleClose()
          }
          
          
    
        }
        catch(err){
          console.log("error",err);
          
        }
      }
    }
        else{
          alert("enter the field completely")
        }
    
      }
    
  return (
    <>
    <Button onClick={handleShow} variant="warning" size="sm" className="me-2">
                  Edit
    </Button>
   <Modal show={show} onHide={handleClose} centered>
           <Modal.Header closeButton>
             <Modal.Title>Update Doctor details</Modal.Title>
           </Modal.Header>
           <Modal.Body>
          <Form>
            <Row className="mb-3">
               <Col>
               <label>
                <img src={preview?preview:`${SERVER_URL}/uploads/${doctor.doctorimg}`} alt=""  style={{width:'200px', height:"100px"}}/>
                <input onChange={(e)=>setdoctordetails({...doctordetails,doctorimg:e.target.files[0]})} type="file" style={{display:'none'}}></input>
            
               </label>
               {
                ! isinvalidfile&&
                  <p style={{color:'red'}}>Upload only jpg,jpeg,png files</p>
            
                  }
                  </Col>
                  <Col>
                   <Form.Control value={doctordetails.doctorname}  onChange={(e) =>setdoctordetails({ ...doctordetails,doctorname: e.target.value })} type="text" placeholder="Doctor Name" className='mb-2' />
                    <Form.Control value={doctordetails.specialty} onChange={(e) =>setdoctordetails({ ...doctordetails,specialty: e.target.value })} type="text" placeholder="Specialty" />
                      <Form.Control value={doctordetails.email} onChange={(e) =>setdoctordetails({ ...doctordetails,email: e.target.value })} type="email" placeholder="email" className='mt-2' />
                  

                              
                              
                    </Col>
                        </Row>
            
                       
                        <Row className="mb-3">
                          <Col>
                            <Form.Control value={doctordetails.experiance}  onChange={(e) =>setdoctordetails({ ...doctordetails,experiance: e.target.value })} type="text" placeholder="Experience" />
                          </Col>
                          <Col>
                            <Form.Control  value={doctordetails.contact} onChange={(e) =>setdoctordetails({ ...doctordetails,contact: e.target.value })} type="text" placeholder="Contact" />
                          </Col>
                          <Col >
                            <Form.Control value={doctordetails.fees} onChange={(e) =>setdoctordetails({ ...doctordetails,fees: e.target.value })} type="number" placeholder="Fees" defaultValue={250} />
                            
                          </Col>
                          
                        </Row>
                      <Row >
                        <Col  className='d-flex'>
                           <label htmlFor="">Time slot</label>
                            <Form.Control value={timeinput} onChange={(e)=>settimeinput(e.target.value)} type="text" placeholder="Time Slot " />
                              <button onClick={(e)=>handletimeslot(e)}>Add</button>
                              
                                
                            </Col>
                            <div className="mt-3">
  {doctordetails.timeslot.length > 0 ? (
    <ul className="list-unstyled">
      {doctordetails.timeslot.map((slot, index) => (
        <li
          key={index}
          className="d-flex justify-content-between align-items-center border rounded px-3 py-2 mb-2"
        >
          <span>{slot}</span>
          <Button  variant="danger" size="sm" onClick={() => setdoctordetails((prev) => ({...prev,
timeslot: prev.timeslot.filter((_, i) => i !== index), }))}><i class="fa-solid fa-trash"></i></Button> </li>))}</ul>
  ) : (
    <p className="text-muted mt-2">No time slots added yet.</p>
  )}
</div>
                                           
  <Row>
                              
    <Col>
       <label htmlFor="">Available token</label>
       <Form.Control value={doctordetails.tokens} onChange={(e) =>setdoctordetails({ ...doctordetails,tokens: e.target.value })} type="number" placeholder="tokens" />
            
        </Col>
       </Row>
       
                            
    </Row>
           
           
            
          </Form>
        </Modal.Body>
                <Modal.Footer>
                  <Button variant="secondary" onClick={handleClose}>
                    Cancel
                  </Button>
                  <Button onClick={handleupdate} variant="success" >
                    Update
                  </Button>
                </Modal.Footer>
              </Modal>
    </>
    
                
  )
}

export default Editdoctor