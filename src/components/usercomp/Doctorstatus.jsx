import React, { useContext, useEffect, useState } from 'react'
import { Button, Table } from 'react-bootstrap';
import { getAllAppointmentsapi, updateAppointmentStatusapi } from '../../services/allapi';
import { PaymentContex } from '../../context/ContextAPI';

function Doctorstatus() {
  const [appointments, setAppointments] = useState([]);
        const {appointmentdatacount, setappointmentdatacount} = useContext(PaymentContex)
  
  useEffect(() => {
    getallappoinment()
  }, [])
  
  const getallappoinment = async () => {
      const token = sessionStorage.getItem('token')
      const reqheader = {
        "content-type": "multipart/formdata",
        "authorization": `Bearer ${token}`
      }
      try {
        const result = await getAllAppointmentsapi(reqheader)
        console.log("ppppp", result);
        if (result.status == 200) {
          setAppointments(result.data.allappointments)
                      setappointmentdatacount(result.data.allappointments)

          
        }


      }
      catch (err) {
        console.log(err);

      }
    }
const  handleConfirm=async(id)=>{
 const token = sessionStorage.getItem('token')
      const reqheader = {
        "content-type": "multipart/formdata",
        "authorization": `Bearer ${token}`
      }
      try{
           const result=await updateAppointmentStatusapi(id,reqheader)
           console.log("statusss",result);
           if(result.status==200){
            getallappoinment()
           }
           
      }
      catch(err){
        console.log(err);
        
      }
}

  return (
    <>
      <section className='mt-5'>
        <h2 className='mt-5 ms-5'>Appointments</h2>
        <div className='p-5'>
          <Table striped bordered hover responsive>
            <thead>
              <tr><th>Name</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Token</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {
                appointments.length>0?
                appointments.map((app,index)=>(
                  <tr key={index}>
                <td>{app?.userId?.username}</td>
                <td>{app?.doctorId?.doctorname}</td>
                <td>{app?.date}</td>
                <td>{app?.doctorId?.timeslot}</td>
                <td>{app?.status}</td>
                <td>{app?.tokenNumber}</td>

                <td>
                 <Button onClick={() => handleConfirm(app._id)}disabled={app.status =="Confirmed"}style={{width: '100px',height: '35px', backgroundColor: app.status == "Confirm" ? '#6c757d' : '#198754',border: 'none', borderRadius: '5px', color: 'white' }}>{app.status =="Confirmed" ? "Confirmed" : "Confirm"}</Button>
                </td>
                
              </tr>
                ))
                :
                <div style={{color:"red"}}>Not data</div>
              }
              
            </tbody>
          </Table>
        </div>
      </section>
    </>
  )
}



export default Doctorstatus