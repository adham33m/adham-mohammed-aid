import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Button, Badge } from 'react-bootstrap';
import { products } from '../productsData';

function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <h2 className="text-center my-5">Product Not Found!</h2>;

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('carHouseCart')) || [];
    localStorage.setItem('carHouseCart', JSON.stringify([...cart, product]));
    alert("Added Successfully! 🚀");
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <Container className="my-5 pt-5 animate__animated animate__fadeIn">
      <Row className="align-items-center shadow-lg p-5 rounded-4 bg-white border text-start">
        <Col md={6} className="mb-4 mb-md-0">
          <img src={product.img} alt={product.name} className="img-fluid rounded-4 shadow hover-zoom" />
        </Col>
        <Col md={6}>
          <Badge bg="danger" className="mb-3 px-3 py-2 fs-6">Brand: {product.brand}</Badge>
          <h1 className="fw-bold display-5 mb-4">{product.name}</h1>
          <h2 className="text-success fw-bold mb-4 border-bottom pb-3">{product.price} EGP</h2>
          <h5 className="text-muted fw-bold mb-3">Description:</h5>
          <p className="fs-5 text-secondary leading-relaxed mb-5">{product.description}</p>
          <div className="d-grid gap-3">
            <Button variant="dark" size="lg" className="py-3 shadow" onClick={handleAddToCart}>Add to Cart +</Button>
            <Button as={Link} to="/products" variant="outline-secondary">Back to Store</Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
export default ProductDetail;