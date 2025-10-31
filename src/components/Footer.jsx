import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import image8 from '../assets/logo.png'

function Footer() {
  return (
    <>
    <footer style={{ backgroundColor: 'lightseagreen', color: 'white', width: '100vw', margin: 0 }} className=' p-3 shadow'>
      <Container fluid className="p-4">
        <Row className="m-0">
          {/* Logo and About */}
          <Col lg={5} className="mb-3">
            <p style={{
              fontSize: '30px',
              fontWeight: 'bold',
              fontFamily: "'Dancing Script', cursive"
            }}>
              <img src={image8} style={{ height: '70px' }} alt="" />  Medivance Lifecare
              </p>
            <p style={{ textAlign: 'justify' }}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Sequi voluptates voluptate quaerat? Delectus dolorem accusamus molestiae commodi.
            </p>
            <p>Code is licensed by Luminar</p>
            <p>Currently v5.3.2</p>
          </Col>
           <Col lg={2} className="mb-3">
            <h5>Links</h5>
            <Link style={{ textDecoration: 'none', color: 'white' }} to="/">Home</Link><br />
            <Link  style={{ textDecoration: 'none', color: 'white' }} to="/login">Login</Link><br />
            <Link style={{ textDecoration: 'none', color: 'white' }} to="/register">Sign up</Link>
          </Col>
           <Col lg={2} className="mb-3">
            <h5>Guides</h5>
            <Link style={{ textDecoration: 'none', color: 'white' }}>React</Link><br />
            <Link style={{ textDecoration: 'none', color: 'white' }}>React Bootstrap</Link><br />
            <Link style={{ textDecoration: 'none', color: 'white' }}>React Router</Link>
          </Col>
          <Col lg={3} className="mb-3">
            <h5>Contact Us</h5>
            <div className="d-flex mb-3">
              <input type="text" style={{ borderRadius: '6px',width:'90px'}} placeholder="Enter email" />
              
            <button style={{ backgroundColor: 'green',}}> <i style={{ color: 'white' }} className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
            <div className="d-flex gap-2">
              <i className="fa-brands fa-facebook"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-linkedin"></i>
              <i className="fa-brands fa-github"></i>
              <i className="fa-solid fa-phone"></i>
            </div>
             </Col>
        </Row>

        {/* Bottom Text */}
        <Row className="m-0">
          <Col className="text-center mt-3">
            Copyright &copy; July 2024 Batch, Medivance Lifecare, Built with React
          </Col>
        </Row>
      </Container>
       </footer>
 

    </>
  )
}

export default Footer