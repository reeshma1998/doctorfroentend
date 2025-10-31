import React from 'react'
import {  Table } from "react-bootstrap";

function Appoinmenttable() {
  return (
    <>
    <button onClick={() => window.history.back()}style={{ backgroundColor: 'transparent',border: 'none',color: 'black',cursor: 'pointer',fontSize: '36px',}}>
  <i class="fa-solid fa-arrow-left"></i>
</button>
     <section className=' p-5'>
            <h2 style={{textAlign:'center',marginTop:'20px',fontFamily: "'Dancing Script', cursive",color:'brown'}}>All Appointments</h2>
            <Table className='mt-4' striped bordered hover responsive>
              <thead>
                <tr><th>Name</th><th>Doctor</th><th>Fees</th><th>Date</th><th>Time</th><th>Status</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>John Doe</td>
                  <td>Dr. Adams</td>
                  <td>300</td>
                  <td>2025-09-15</td>
                  <td>1:00 PM to 3.00PM</td>
                  <td>Confirmed</td>
                </tr>
                <tr>
                  <td>Jane Smith</td>
                  <td>Dr. Brown</td>
                  <td>500</td>
                   <td>2025-09-16</td>
                  <td>10.00AM to 12.00PM</td>
                  <td>Pending</td>
                </tr>
              </tbody>
            </Table>
          </section>
          </>
  )
}

export default Appoinmenttable