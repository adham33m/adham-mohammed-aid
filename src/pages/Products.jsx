import { Row, Col, Card, Button, Container, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { products } from '../productsData';

function Products() {
  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('carHouseCart')) || [];
    localStorage.setItem('carHouseCart', JSON.stringify([...cart, product]));
    alert(`${product.name} Added to Cart! 🛒`);
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <Container className="my-5 pt-5">
      <h1 className="text-center mb-5 fw-bold display-4 animate__animated animate__slideInDown">Spare Parts Gallery 🛠️</h1>
      <Row>
        {products.map((item) => (
          <Col key={item.id} lg={3} md={4} sm={6} className="mb-5">
            <Card className="h-100 shadow-sm border-0 product-card">
              <div className="overflow-hidden position-relative">
                <Card.Img variant="top" src={item.img} className="img-hover" style={{ height: '200px', objectFit: 'cover' }} />
                <Badge bg="warning" text="dark" className="position-absolute top-0 start-0 m-2 p-2">{item.category}</Badge>
              </div>
              <Card.Body>
                <Card.Title className="fw-bold mb-3" style={{ height: '50px', overflow: 'hidden' }}>{item.name}</Card.Title>
                <div className="d-flex justify-content-between align-items-center mt-4">
                  <span className="h5 fw-bold text-success mb-0">{item.price} EGP</span>
                  <Button variant="outline-dark" size="sm" as={Link} to={`/product/${item.id}`}>Details</Button>
                </div>
                <Button variant="danger" className="w-100 mt-3 shadow-sm py-2 fw-bold" onClick={() => addToCart(item)}>Add to Cart +</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
export default Products;