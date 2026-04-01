import React, { useState, useEffect } from 'react';
import { Container, Table, Button, Card, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('carHouseCart')) || [];
    setCartItems(data);
  }, []);

  const removeItem = (index) => {
    const updated = cartItems.filter((_, i) => i !== index);
    setCartItems(updated);
    localStorage.setItem('carHouseCart', JSON.stringify(updated));
    window.dispatchEvent(new Event('storage'));
  };

  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <Container className="my-5 pt-5">
      <h2 className="mb-5 fw-bold display-5">Shopping Cart 🛒</h2>
      <Row>
        <Col lg={8}>
          {cartItems.length > 0 ? (
            <Table responsive className="bg-white shadow rounded overflow-hidden border text-center">
              <thead className="bg-dark text-white">
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item, index) => (
                  <tr key={index} className="align-middle">
                    <td className="text-start ps-4">
                        <img src={item.img} style={{ width: '50px', borderRadius: '5px' }} className="me-3" />
                        {item.name}
                    </td>
                    <td className="fw-bold">{item.price} EGP</td>
                    <td><Button variant="link" className="text-danger" onClick={() => removeItem(index)}>Remove</Button></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <div className="text-center p-5 bg-light rounded shadow-sm border">
              <h3>Your cart is empty! 😢</h3>
              <Button as={Link} to="/products" variant="warning" className="mt-3 px-5 py-2">Go Shopping</Button>
            </div>
          )}
        </Col>
        <Col lg={4}>
          <Card className="shadow border-0 p-3 bg-dark text-white rounded-4 mt-4 mt-lg-0">
            <Card.Body>
              <h4 className="text-warning mb-4">Order Summary</h4>
              <div className="d-flex justify-content-between h5"><span>Items:</span> <span>{cartItems.length}</span></div>
              <hr className="bg-warning" />
              <div className="d-flex justify-content-between h3 text-warning"><span>Total:</span> <span>{total} EGP</span></div>
              <Button as={Link} to="/checkout" variant="warning" className="w-100 mt-4 py-3 fw-bold fs-5 shadow" disabled={cartItems.length === 0}>Checkout ✅</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};
export default Cart;