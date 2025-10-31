import React, { useContext, useEffect, useState } from 'react';
import { Table, Button, Modal, Form, Row, Col } from 'react-bootstrap';
import Editdoctor from '../usercomp/Editdoctor';
import { adddoctorapi, deletedoctorapi, getalldoctorapi, onedoctoruserapi } from '../../services/allapi';
import { addEditResponseContext, addResponseContext, DoctorContext } from '../../context/ContextAPI';
import { useNavigate } from 'react-router-dom';

function Doctortable() {
  const [doctordetails, setdoctordetails] = useState({ doctorname: "", specialty: "", experiance: "", contact: "", fees: "", doctorimg: "", timeslot: [], tokens: ""})
  console.log("docto", doctordetails);
  const { editresponse, seteditresponse } = useContext(addEditResponseContext)
  const { doctors, setDoctors } = useContext(DoctorContext);
  const [isinvalidfile, setisinvalidfile] = useState(false)
  const [preview, setpreview] = useState('https://plus.unsplash.com/premium_photo-1658506671316-0b293df7c72b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9jdG9yfGVufDB8fDB8fHww')
  const [timeinput, settimeinput] = useState("")
  const [alldoctors, setalldoctors] = useState([])
  const navigate = useNavigate();
  
  // console.log(alldoctors[0].timeslot[0].split(","));
  if (alldoctors.length > 0 && alldoctors[0].timeslot?.[0]) {
    console.log(alldoctors[0].timeslot[0].split(","));
  }

  const { addresponse, setaddresponse } = useContext(addResponseContext)
  console.log(addresponse);

  const [oneuserdata, setoneuserdata] = useState([])

  const [show, setShow] = useState(false);

  const handleShow = () => setShow(true);
  const handleClose = () => {
    setShow(false);
    setpreview("https://plus.unsplash.com/premium_photo-1658506671316-0b293df7c72b?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZG9jdG9yfGVufDB8fDB8fHww")
  }
  useEffect(() => {
    if (doctordetails.doctorimg.type == "image/png" || doctordetails.doctorimg.type == "image/jpg" || doctordetails.doctorimg.type == "image/jpeg") {
      setpreview(URL.createObjectURL(doctordetails.doctorimg))
      setisinvalidfile(true)
    }
    else {
      setisinvalidfile(false)
      setdoctordetails({ ...doctordetails, doctorimg: "" })
    }
  }, [doctordetails.doctorimg])
  useEffect(() => {
    getalldoctors()
  }, [addresponse, editresponse])

  const handleupload = async () => {
    const { doctorname, specialty, email, experiance, contact, fees, doctorimg, timeslot, tokens } = doctordetails
    console.log(doctorname, specialty, experiance, contact, fees, doctorimg, timeslot, tokens);
    if (doctorname && specialty && email && experiance && contact && fees && doctorimg && timeslot && tokens) {
      // reqbody creation for form data multipart requ
      const reqbody = new FormData()
      reqbody.append("doctorname", doctorname)
      reqbody.append("specialty", specialty)
      reqbody.append("email", email)
      reqbody.append("experiance", experiance)
      reqbody.append("contact", contact)
      reqbody.append("fees", fees)
      reqbody.append("doctorimg", doctorimg)
      reqbody.append("timeslot", timeslot)
      reqbody.append("tokens", tokens)

      const token = sessionStorage.getItem("token")
      if (token) {
        const reqheader = {
          "content-type": "multipart/formdata",
          "authorization": `Bearer ${token}`
        }
        // api call
        try {
          const result = await adddoctorapi(reqbody, reqheader)
          console.log(result);
          if (result.status == 200) {
            handleClose()

          }
          else {
            if (result.status == 406) {
              alert(result.response.data)
              handleClose()
            }
          }

        }
        catch (err) {
          console.log(err);

        }
      }

    }
    else {
      alert("enter the feild completily")
    }
  }
  const handletimeslot = (e) => {
    e.preventDefault()
    setdoctordetails({ ...doctordetails, timeslot: [...doctordetails.timeslot, timeinput] });
    settimeinput("")


  }
  const getalldoctors = async () => {
    const token = sessionStorage.getItem('token')
    if (token) {
      const reqheader = {
        "content-type": "multypart/formdata",
        "authorization": `Bearer ${token}`
      }
      try {
        const result = await getalldoctorapi(reqheader, reqheader)
        console.log("alll", result);
        if (result.status == 200) {
          setalldoctors(result.data)

          setaddresponse(result)
          setDoctors(result.data);

        }

      }
      catch (err) {
        console.log(err);


      }
    }
  }
  const getoneuser = async () => {
    const token = sessionStorage.getItem('token')
    if (token) {
      const reqheader = {
        "content-type": "multypart/formdata",
        "authorization": `Bearer ${token}`
      }
      try {
        const result = await onedoctoruserapi(reqheader)
        console.log("alll", result);
        if (result.status == 200) {
          setoneuserdata(result.data)

        }

      }
      catch (err) {
        console.log(err);


      }
    }

  }
  const deletedoctor = async (pid) => {
    const token = sessionStorage.getItem('token')
    if (token) {
      const reqheader = {
        "content-type": "application/json",
        "authorization": `Bearer ${token}`
      }
      try {
        const result = await deletedoctorapi(pid, reqheader)
        console.log("del", result);
        if (result.status == 200) {
          getoneuser()

        }

      }
      catch (err) {
        console.log(err);

      }
    }


  }
  return (
    <>
      {/* Table Section */}
<section className="mb-5 px-3 px-md-5">
  <div className="d-flex flex-column flex-md-row justify-content-between align-items-center mt-4 mb-3">
    {/* Title */}
    <h2
      style={{
        fontFamily: "'Dancing Script', cursive",
        color: 'brown',
      }}
      className="text-center text-md-start mb-3 mb-md-0"
    >
      All Doctors
    </h2>

    {/* Add Doctor Button */}
    <Button variant="primary" onClick={handleShow}>
      Add Doctor
    </Button>
  </div>

  {/* Doctor Table */}
  <div className="table-responsive">
    <Table striped bordered hover responsive className="align-middle text-nowrap">
      <thead className="table-dark text-center">
        <tr>
          <th>Name</th>
          <th>Specialty</th>
          <th>Fees</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody className="text-center">
        {alldoctors.length > 0 ? 
          alldoctors.map((doctor, index) => (
            <tr key={doctor._id || index}>
              <td>{doctor.doctorname}</td>
              <td>{doctor.specialty}</td>
              <td>₹{doctor.fees}</td>
              
              <td>
                <div className="d-flex justify-content-center gap-2 flex-wrap">
                  <Editdoctor doctor={doctor} />
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deletedoctor(doctor._id)}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))
         : 
          <tr>
            <td colSpan="4" className="text-center text-muted fw-bold py-3">
              No doctors available
            </td>
          </tr>
        }
      </tbody>
    </Table>
  </div>
</section>


      {/* Add Doctor Modal */}
      <Modal show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Doctor</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col>
                <label>
                  <img src={preview} alt="" style={{ width: '200px', height: "100px" }} />
                  <input onChange={(e) => setdoctordetails({ ...doctordetails, doctorimg: e.target.files[0] })} type="file" style={{ display: 'none' }}></input>

                </label>
                {
                  !isinvalidfile &&
                  <p style={{ color: 'red' }}>Upload only jpg,jpeg,png files</p>

                }
              </Col>
              <Col>
                <Form.Control onChange={(e) => setdoctordetails({ ...doctordetails, doctorname: e.target.value })} type="text" placeholder="Doctor Name" className='mb-2' />
                <Form.Control onChange={(e) => setdoctordetails({ ...doctordetails, specialty: e.target.value })} type="text" placeholder="Specialty" />
                <Form.Control onChange={(e) => setdoctordetails({ ...doctordetails, email: e.target.value })} type="email" placeholder="email" className='mt-2' />


              </Col>
            </Row>


            <Row className="mb-3">
              <Col>
                <Form.Control onChange={(e) => setdoctordetails({ ...doctordetails, experiance: e.target.value })} type="text" placeholder="Experience" />
              </Col>
              <Col>
                <Form.Control onChange={(e) => setdoctordetails({ ...doctordetails, contact: e.target.value })} type="text" placeholder="Contact" />
              </Col>
              <Col >
                <Form.Control onChange={(e) => setdoctordetails({ ...doctordetails, fees: e.target.value })} type="number" placeholder="Fees" defaultValue={250} />

              </Col>

            </Row>
            <Row >
              <Col className='d-flex'>
                <label htmlFor="">Time slot</label>
                <Form.Control onChange={(e) => settimeinput(e.target.value)} type="text" placeholder="Time Slot " />
                <button onClick={(e) => handletimeslot(e)}>Add</button>
                <div className="mt-3">
                  {doctordetails.timeslot.length > 0 ? 
                    <ul className="list-unstyled">
                      {doctordetails.timeslot.map((slot, index) => (
                        <li
                          key={index}
                          className="d-flex justify-content-between align-items-center border rounded px-3 py-2 mb-2"
                        >
                          <span>{slot}</span>
                          <Button variant="danger" size="sm" onClick={() => setdoctordetails((prev) => ({
                            ...prev,
                            timeslot: prev.timeslot.filter((_, i) => i !== index),
                          }))}><i class="fa-solid fa-trash"></i></Button> </li>))}</ul>
                   : 
                    <p className="text-muted mt-2">No time slots added yet.</p>
                  }
                </div>
              </Col>

              <Row>

                <Col>
                  <label htmlFor="">Available token</label>
                  <Form.Control onChange={(e) => setdoctordetails({ ...doctordetails, tokens: e.target.value })} type="number" placeholder="tokens" />




                </Col>
              </Row>
              
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleupload}>
            Save Doctor
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default Doctortable;