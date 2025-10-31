import React, { createContext, useState } from 'react'

export const addResponseContext = createContext()
export const addEditResponseContext = createContext()
export const DoctorContext = createContext()
export const PaymentContex = createContext()
export const adminappointmentContex=createContext()
export const tokenAuthContex=createContext()
function ContextAPI({ children }) {
  const [addresponse, setaddresponse] = useState({})
  const [editresponse, seteditresponse] = useState({})
  const [doctors, setDoctors] = useState([]);
      const [appointmentdatacount, setappointmentdatacount] = useState([])
      const [adminappointment,setadminappointment]=useState([])
      const [isauthlogin,setisauthlogin]=useState(sessionStorage.getItem("user"))

  return (
    <>
          <tokenAuthContex.Provider value={{isauthlogin,setisauthlogin}}>
         <adminappointmentContex.Provider value={{adminappointment,setadminappointment}}>
        <PaymentContex.Provider value={{appointmentdatacount, setappointmentdatacount}}>
      <DoctorContext.Provider value={{ doctors, setDoctors }}>
        <addEditResponseContext.Provider value={{ editresponse, seteditresponse }}>
          <addResponseContext.Provider value={{ addresponse, setaddresponse }}>
            {children}
          </addResponseContext.Provider>
        </addEditResponseContext.Provider>
      </DoctorContext.Provider>
      </PaymentContex.Provider>
      </adminappointmentContex.Provider>
      </tokenAuthContex.Provider>
    </>
  )
}

export default ContextAPI