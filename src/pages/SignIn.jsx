import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function SignIn() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Welcome Back to Car House! 🏎️");
  };

  return (
    <Container className="my-5 pt-5 animate__animated animate__fadeInUp">
      <Row className="justify-content-center">
        <Col md={5}>
          <Card className="shadow-lg border-0 p-4 rounded-4 bg-dark text-white">
            <Card.Body>
              <div className="text-center mb-4">
                <h2 className="fw-bold text-warning">Welcome Back</h2>
                <p className="text-muted">Login to manage your orders</p>
              </div>
              
              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control 
                    type="email" 
                    placeholder="Enter email" 
                    className="p-3 bg-secondary border-0 text-white" 
                  />
                </Form.Group>

                <Form.Group className="mb-4" controlId="formBasicPassword">
                  <Form.Label>Password</Form.Label>
                  <Form.Control 
                    type="password" 
                    placeholder="Password" 
                    className="p-3 bg-secondary border-0 text-white" 
                  />
                </Form.Group>

                <Button variant="warning" type="submit" className="w-100 py-3 fw-bold rounded-pill shadow-sm mb-3">
                  Log In
                </Button>
                
                <div className="text-center">
                  <Link to="/" className="text-warning text-decoration-none small">Forgot Password?</Link>
                  <hr className="bg-secondary" />
                  <p className="small mb-0">Don't have an account? 
                    <Link to="/products" className="text-danger ms-2 text-decoration-none fw-bold">Sign Up</Link>
                  </p>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}