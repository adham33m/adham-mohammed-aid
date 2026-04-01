import React from 'react';
import { Carousel, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { products } from '../productsData';

function Home() {
  return (
    <div className="animate__animated animate__fadeIn">
      <Carousel fade className="shadow-lg mb-5">
        <Carousel.Item style={{ height: '550px' }}>
          <img className="d-block w-100 h-100" src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1500" style={{ objectFit: 'cover' }} alt="Hero" />
          <Carousel.Caption style={{ background: 'rgba(0,0,0,0.7)', borderRadius: '20px' }} className="p-5 mb-5 mx-auto w-75">
            <h1 className="display-2 fw-bold text-warning">Car House 🏎️</h1>
            <p className="fs-3">Genuine Spare Parts With Real Warranty & Best Price</p>
            <Button as={Link} to="/products" variant="warning" size="lg" className="fw-bold px-5 py-3 rounded-pill shadow">Shop Now</Button>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      <Container className="my-5 py-5 text-start">
        <div className="d-flex justify-content-between align-items-center mb-5 border-bottom pb-3">
          <h2 className="fw-bold display-5">Best Sellers 🔥</h2>
          <Link to="/products" className="btn btn-outline-danger px-4 rounded-pill">View All Products →</Link>
        </div>
        <Row>
          {products.slice(0, 3).map((p) => (
            <Col key={p.id} md={4} className="mb-4">
              <Card className="h-100 shadow-sm border-0 product-card overflow-hidden">
                <Card.Img variant="top" src={p.img} style={{ height: '250px', objectFit: 'cover' }} className="img-hover" />
                <Card.Body>
                  <Card.Title className="fw-bold fs-4">{p.name}</Card.Title>
                  <h4 className="text-danger fw-bold my-3">{p.price} EGP</h4>
                  <Button as={Link} to={`/product/${p.id}`} variant="dark" className="w-100 py-2 rounded-pill">Details</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
}
export default Home;