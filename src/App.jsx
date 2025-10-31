import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Owner from './pages/Owner'
import Userdashboard from './pages/Userdashboard'
import Home from './pages/Home'
import Admindashboard from './pages/Admindashboard'
import Authi from './pages/Authi'
import Doctortable from './components/User/Doctortable'
import Appoinmenttable from './components/User/Appoinmenttable'
import Payment from './components/usercomp/Payment'
import Doctorstatus from './components/usercomp/Doctorstatus'
import { useContext, useEffect, useState } from 'react'
import { tokenAuthContex } from './context/ContextAPI'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  
            const {isauthlogin,setisauthlogin}=useContext(tokenAuthContex)
  

  return (
    <>
    
     
       <Routes>

    <Route path='/'  element={<Home/>}></Route>
           <Route path='/admindashboard' element={isauthlogin?.role==="admin"?<Admindashboard/>:<Navigate to={'/login'} />}></Route>


       <Route path='/owner' element={isauthlogin?.role==="doctor"?<Owner/>:<Navigate to={'/login'} />}></Route>
        <Route path='/userdashboard' element={isauthlogin?.role==="user"?<Userdashboard/>:<Navigate to={'/login'}/>}></Route>
         <Route path='/login' element={<Authi/>}></Route>
        <Route path='/register'   element={<Authi insideregister={true}/>}></Route>
      <Route path='/about'  element={<Home/>}></Route> 
        <Route path='/alldoctor'   element={<Doctortable/>}></Route>
      <Route path='/appoinments'   element={<Appoinmenttable/>}></Route>
     <Route path='/payments'   element={<Doctorstatus/>}></Route>
          <Route path='/payment/:id'   element={<Payment/>}></Route>



 </Routes>
 
    </>
  )
}

export default App
