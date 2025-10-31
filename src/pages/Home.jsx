
import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container, Button, Card, Row, Col } from 'react-bootstrap';
import image from '../assets/doctor1.png'
import image2 from '../assets/doctor2.png'
import image3 from '../assets/doctor3.png'
import image4 from '../assets/doctor4.png'
import image8 from '../assets/online.jpg'
import Doctorcard from '../components/Doctorcard';
import Footer from '../components/Footer'
import Carosal from '../components/Carosal';
import NavDropdown from 'react-bootstrap/NavDropdown';
import image88 from '../assets/logo.png'
import image99 from '../assets/Image/cli.webp';
import image33 from '../assets/Image/cardim.jpg';
import { gethomeapi } from '../services/allapi';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
function Home() {
  const [doctors, setdoctors] = useState([])
  const [user, setuser] = useState({})
  console.log("rree", user);

  console.log(doctors);
  const navigate = useNavigate()

  useEffect(() => {
    gethomedoctors()
  }, [])
  useEffect(() => {
    setuser(JSON.parse(sessionStorage.getItem("user")))
    console.log("hhfv", user)
  }, [])

  const gethomedoctors = async () => {
    try {
      const result = await gethomeapi()
      console.log("ttt", result);
      setdoctors(result.data)

    }
    catch (err) {
      console.log(err);

    }
  }
  const hangledoctors = () => {
    console.log("object")
    if (sessionStorage.getItem('token')) {
      console.log("going to userdashboard")
      navigate('/userdashboard')

    }
    else {
      alert("please login")

      navigate('/login')
    }

  }
const handleLogout = () => {
  sessionStorage.clear()

  navigate('/login');
};

  return (
    <>
       
    <Navbar collapseOnSelect expand="lg" bg="primary" variant="light" sticky="top" className="py-2">
      <Container>
        {/* Brand with logo and name */}
        <Navbar.Brand href="#home" className="d-flex align-items-center" style={{ cursor: 'pointer' }}>
          <img src={image88} alt="Medivance Hospital logo" className="me-2" style={{width: '50px', height: '50px',objectFit: 'cover',}}/>
          <span style={{color: 'black',fontWeight: 'bold',fontSize: '1.25rem', fontFamily: 'Arial, sans-serif',lineHeight: 1, }}> Medivance Hospital</span>
        </Navbar.Brand>

        {/* Toggle button (hamburger on small screens) */}
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />

        {/* Collapsible menu */}
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto" />

          <Nav className="align-items-center gap-3">
            <Nav.Link href="#home" className="fw-bold text-dark">
              Home
            </Nav.Link>
            <Nav.Link href="#about" className="fw-bold text-dark">
              About
            </Nav.Link>

            {user ? 
              <Button onClick={handleLogout} variant="danger" className="fw-semibold px-3 py-1" >Logout
              </Button>
             : 
              <Button href="/login" variant="warning" className="fw-semibold text-dark px-3 py-1"> Login
 </Button>
            }
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>

      {/* 🟦 Hero Section */}
      <Container className="mt-5 text-center " >
        <h1 style={{ color: '#663399', fontWeight: 'bold', fontFamily: "Arial, sans-serif", }}>Welcome to Medivance hospital</h1>
        <p style={{ color: 'black' }}>Book appointments with top doctors near you.</p>

      </Container>

      <Col style={{ marginLeft: '50px' }}>

        <Carosal />
      </Col>

      <Container className="mt-5 text-center">
        {
          user?.role == "admin" &&
          <Link to={'/admindashboard'}> <Button className='ms-5'>Manage your doctors</Button></Link>
        }
        {
          user?.role == "user" &&
          <Link to={'/userdashboard'}> <Button className='ms-5'>Manage your account</Button></Link>

        }
        {
          user?.role == "doctor" &&
          <Link to={'/owner'}> <Button className='ms-5'>Manage your account</Button></Link>

        }
        {
          !user &&
          <Link to={'/login'}> <Button className='ms-5'>Start to explore</Button></Link>

        }



      </Container>
      <Container className="my-5">
        <h3 className="text-center mb-4">Medical Specialties</h3>
        <Row>
          <Col xs={6} md={3} className="mb-4 text-center">
            <Card className="p-3 h-100  shadow-sm" style={{ backgroundImage: `url(${image33})` }}>
              <Card.Img
                src={image2}
                variant="top"

                style={{ width: 60, height: 60, margin: '0 auto' }}
              />
              <Card.Body>
                <Card.Title style={{ fontSize: '1rem' }}>Gynecologist</Card.Title>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={6} md={3} className="mb-4 text-center">
            <Card className="p-3 h-100 shadow-sm" style={{ backgroundImage: `url(${image33})` }}>
              <Card.Img
                src={image}
                variant="top"

                style={{ width: 60, height: 60, margin: '0 auto' }}
              />
              <Card.Body>
                {/* <img src={image} alt="" /> */}
                <Card.Title style={{ fontSize: '1rem' }}>General physicion</Card.Title>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={6} md={3} className="mb-4 text-center">
            <Card className="p-3 h-100 shadow-sm" style={{ backgroundImage: `url(${image33})` }}>
              <Card.Img
                src={image3}
                variant="top"

                style={{ width: 60, height: 60, margin: '0 auto' }}
              />
              <Card.Body>
                {/* <img src={image} alt="" /> */}
                <Card.Title style={{ fontSize: '1rem' }}>Dermatologist</Card.Title>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={6} md={3} className="mb-4 text-center">
            <Card className="p-3 h-100 shadow-sm" style={{ backgroundImage: `url(${image33})` }}>
              <Card.Img src={image4} variant="top" style={{ width: 60, height: 60, margin: '0 auto' }} />
              <Card.Body>
                {/* <img src={image} alt="" /> */}
                <Card.Title style={{ fontSize: '1rem' }}>Pediatricions</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      {
        user?.role==user&&
              <h2 style={{ fontFamily: "Arial, sans-serif", textAlign: 'center' }}>Top Doctors to Book</h2>

      }
     <div className="py-4">
  <Container>
    <Row className="justify-content-center g-4">
      {doctors?.length > 0 &&
        doctors.map((display, index) => (
          <Col key={index} xs={12} sm={6} md={4} lg={3} className="d-flex justify-content-center">
            <Doctorcard display={display} />
          </Col>
        ))}

      {user?.role === "admin" && 
        <Col xs={12} className="text-center mt-3 fw-bold">
          {/* Admin-specific content here */}
          You are logged in as an Admin.
        </Col>
      }
    </Row>
  </Container>
</div>
     <div style={{ textAlign: 'center' }} className='mt-3 fw-bold'>
        <button onClick={hangledoctors}>Click here to more doctors</button>
      </div>
      
      <div className='text-center mt-3 ' style={{ fontSize: '20px' }}>
        <h2 style={{ fontFamily: "Arial, sans-serif", color: 'white' }} className='mt-3'>Our testimional</h2>
      </div>
      <div>
        <h3 id="about" href='/about' style={{ textAlign: 'center', fontWeight: 'bold', fontFamily: "Arial, sans-serif", fontSize: '40px' }}>About</h3>

        <Row className='mb-5'>

          <Col className='ms-b w-100'>
            <img className='w-100' src={image99} alt="left curved" style={{ height: '400px', objectFit: 'cover', borderTopLeftRadius: '80px', borderBottomLeftRadius: '80px', }} />
          </Col>
          <Col className='mt-5' >
            <p style={{
              color: 'green', fontFamily: "Arial, sans-serif", fontSize: '20px', fontWeight: 'bold',
            }}>Compassionate care. Advanced medicine. Close to home.</p>
            <p style={{ textAlign: 'justify' }} >Welcome to Medivance Hospital, a leading healthcare institution committed to providing compassionate, high-quality medical care to our community. With state-of-the-art facilities and a team of experienced doctors, nurses, and healthcare professionals, we are dedicated to your well-being and recovery.</p>
          </Col>
        </Row>
      </div>

      <Footer />

    </>
  );
}

export default Home;
