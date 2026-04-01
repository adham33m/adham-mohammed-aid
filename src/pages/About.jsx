import { Container, Row, Col, Card } from 'react-bootstrap';

export default function About() {
  return (
    <Container className="my-5 pt-5 animate__animated animate__fadeIn">
      {/* Hero Section for About */}
      <div className="text-center mb-5 py-5 bg-dark text-white rounded-5 shadow">
        <h1 className="fw-bold display-3 text-warning">About Car House</h1>
        <p className="lead px-4 fs-4">We are not just a store, we are your partner in road safety.</p>
      </div>

      <Row className="mb-5 align-items-center">
        <Col md={6}>
          <img 
            src="https://images.unsplash.com/photo-1487754164312-62402f5d2219?w=600" 
            className="img-fluid rounded-5 shadow-lg" 
            alt="Our Workshop" 
          />
        </Col>
        <Col md={6} className="ps-md-5">
          <h2 className="fw-bold mb-4 text-danger">Why Choose Us?</h2>
          <p className="fs-5 mb-4 text-secondary">
            At **Car House**, we provide 100% genuine spare parts imported directly from authorized global brands like Bosch, Brembo, NGK, and KYB.
          </p>
          <ul className="fs-5 text-dark list-unstyled">
            <li className="mb-2">✅ Official Warranty on every single part</li>
            <li>✅ Fast delivery across all governorates</li>
            <li>✅ Expert technical support for choosing the right part</li>
          </ul>
        </Col>
      </Row>

      {/* Stats Section */}
      <Row className="text-center g-4 mb-5">
        <Col md={4}>
          <Card className="p-4 border-0 shadow-sm bg-warning text-dark rounded-4">
            <h2 className="fw-bold">10K+</h2>
            <p className="mb-0 fw-bold">Happy Customers</p>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="p-4 border-0 shadow-sm bg-dark text-white rounded-4">
            <h2 className="fw-bold">5000+</h2>
            <p className="mb-0">Genuine Parts</p>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="p-4 border-0 shadow-sm bg-warning text-dark rounded-4">
            <h2 className="fw-bold">24h</h2>
            <p className="mb-0 fw-bold">Expert Support</p>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}