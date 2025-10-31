
import React, { useContext } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import image8 from '../assets/logo.png'
import Profile from './usercomp/Profile';
import { useNavigate } from 'react-router-dom';
import { tokenAuthContex } from '../context/ContextAPI';

const Header = () => {
      const navigate=useNavigate()
          const {isauthlogin,setisauthlogin}=useContext(tokenAuthContex)
      
  
  const handlelogout=()=>{
      sessionStorage.clear()
      setisauthlogin(false)
          navigate('/login')


}
  
  return (
    <Navbar bg="primary" variant="dark" expand="lg" style={{ height: "60px" }}>
  <Container fluid>
    {/* Brand with Logo */}
    <Navbar.Brand href="#" className="d-flex align-items-center">
      <img
        src={image8}
        alt="HealthCare+ Logo"
        style={{ width: 40, height: 40, objectFit: 'cover' }}
        className="d-inline-block align-top me-2"
      />
      <span style={{ fontWeight: '700', fontSize: '1.3rem', color: 'white', userSelect: 'none' }}>
        Medivance Lifecare
      </span>
    </Navbar.Brand>

    {/* Hamburger Toggle */}
    <Navbar.Toggle aria-controls="responsive-navbar-nav" />

    {/* Collapsible Content */}
    <Navbar.Collapse id="responsive-navbar-nav" className="justify-content-end">
      <Nav>
        <Button
          onClick={handlelogout}
          className="my-2 my-lg-0"
          style={{
            fontWeight: 600,
            backgroundColor: '#FFD700', // a nice gold/yellow shade
            color: '#000',
            borderRadius: '20px',
            padding: '6px 18px',
            border: 'none',
            boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
            transition: 'background-color 0.3s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#FFC107')}
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#FFD700')}
        >
          Logout
        </Button>
      </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>

  );
};

export default Header;
