import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import image10 from '../assets/home2.jpg'
import image18 from '../assets/home3.jpg'
import image19 from '../assets/home19.jpg'
import image20 from '../assets/home20.jpg'


function Carosal() {
  return (
    <>
    <Carousel>
  <Carousel.Item interval={1000}>
    <img
      src={image10}
      alt="Medivance Logo"
      style={{
        borderRadius: '50%',
        objectFit: 'cover',
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
        width: '200px',       // Added width to control size
        height: '200px',
        margin: '0 auto',     // Center image horizontally
      }}
      className="d-block"
    />

    <Carousel.Caption style={{ color: 'chocolate' }}>
      <h3>"Medivance"</h3>
      <p className="ms-5">Where Medical Care Meets Innovation</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item interval={500}>
    <img
      src={image20}
      alt="Advanced Treatments"
      style={{
        width: '300px',
        height: '200px',
        objectFit: 'cover',
        borderRadius: '30px',
        margin: '0 auto',
      }}
      className="d-block"
    />

    <Carousel.Caption style={{ color: 'chocolate' }}>
      <h3>Advanced Treatments</h3>
      <p>Powered by technology, driven by compassion.</p>
    </Carousel.Caption>
  </Carousel.Item>

  <Carousel.Item>
    <img
      src={image19}
      alt="Healthy patient consultation"
      style={{
        borderRadius: '50%',
        objectFit: 'cover',
        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
        width: '200px',
        height: '200px',
        margin: '0 auto',
      }}
      className="d-block"
    />

    <Carousel.Caption style={{ color: 'chocolate' }}>
      <h3 className="ms-5">Your Health, Our Commitment</h3>
      <p>Healing with care. Advancing with purpose.</p>
    </Carousel.Caption>
  </Carousel.Item>
</Carousel>

    </>
  )
}

export default Carosal