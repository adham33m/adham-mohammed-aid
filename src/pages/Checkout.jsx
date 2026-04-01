import { Container, Form, Button, Row, Col, Card } from 'react-bootstrap';

export default function Checkout() {
  return (
    <Container className="my-5 pt-5 text-start">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="shadow-lg border-0 p-4 rounded-4">
            <h2 className="text-center mb-5 fw-bold text-danger animate__animated animate__pulse animate__infinite">Order Confirmation 📦</h2>
            <Form>
              <Row className="mb-4">
                <Form.Group as={Col}><Form.Label className="fw-bold">Full Name</Form.Label><Form.Control type="text" className="p-3 bg-light" /></Form.Group>
                <Form.Group as={Col}><Form.Label className="fw-bold">Phone Number</Form.Label><Form.Control type="tel" className="p-3 bg-light" placeholder="01xxxxxxxxx" /></Form.Group>
              </Row>
              <Form.Group className="mb-4"><Form.Label className="fw-bold">Shipping Address</Form.Label><Form.Control placeholder="Street name, City, State" className="p-3 bg-light" /></Form.Group>
              <div className="p-4 bg-warning bg-opacity-10 rounded-4 border border-warning border-2 mb-5 text-center">
                <h4 className="mb-0 text-dark fw-bold">Payment Method: Cash on Delivery ✅</h4>
              </div>
              <Button variant="danger" size="lg" className="w-100 py-3 fw-bold shadow-lg rounded-pill animate__animated animate__tada">Confirm Order 🏎️💨</Button>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}