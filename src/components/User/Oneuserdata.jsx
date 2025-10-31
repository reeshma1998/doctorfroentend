import React from 'react'
import { Button, Table } from 'react-bootstrap'
import { getoneuserappointapi } from '../../services/allapi';
import { useEffect } from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';

function Oneuserdata() {
    const [oneuserappointments, setoneuserappointments] = useState([]);
     const { id } = useParams();

    useEffect(() => {
      onepatientdetails()
    }, [oneuserappointments])
    
    const onepatientdetails=async()=>{
      const token = sessionStorage.getItem("token");
      const   reqheader={
      "authorization":`Bearer ${token}`
    }
    try{
           const result=await getoneuserappointapi(id,reqheader)
           console.log("one",result);
           setoneuserappointments(result.data.allappointments)
           
    }
    catch(err){
      console.log(err);
      
    }

    }

  return (
    <>
    <div className="p-4">
  <h4 className="mb-4 fw-bold text-primary">My Appointments</h4>

  <div className="table-responsive">
    <Table striped bordered hover responsive className="align-middle shadow-sm">
      <thead className="table-dark">
        <tr>
          <th>Name</th>
          <th>Doctor</th>
          <th>Fees</th>
          <th>Date</th>
          <th>Time</th>
          <th>Token</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {oneuserappointments.length > 0 ? 
          oneuserappointments.map((appo, index) => (
            <tr key={index}>
              <td>{appo?.userId?.username}</td>
              <td>{appo?.doctorId?.doctorname}</td>
              <td>₹{appo?.doctorId?.fees}</td>
              <td>{appo?.date}</td>
              <td>{appo?.doctorId?.timeslot}</td>
              <td>{appo?.tokenNumber}</td>
              <td
                style={{color: appo.status === 'pending' ? 'red': appo.status === 'cancelled'? 'orange' : 'green',fontWeight: 'bold', textTransform: 'capitalize',}}> {appo.status}
              </td>
            </tr>
          )
        ) : 
          <tr>
            <td colSpan="7" className="text-center text-muted py-4">
              No appointments found.
            </td>
          </tr>
        }
      </tbody>
    </Table>
  </div>
</div>
    </>
  )
}

export default Oneuserdata