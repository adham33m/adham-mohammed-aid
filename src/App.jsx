import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';

// 1. Importing All Pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import SignIn from './pages/SignIn'; // Page Login

import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(0);

  // Function to sync cart badge
  useEffect(() => {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem('carHouseCart')) || [];
      setCartCount(cart.length);
    };
    updateCount();
    window.addEventListener('storage', updateCount);
    return () => window.removeEventListener('storage', updateCount);
  }, []);

  return (
    <Router>
      {/* --- The "Fager" Navbar Start --- */}
      <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-lg border-bottom border-warning py-3">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-2 text-warning animate__animated animate__bounceIn">
            Car House 🏎️
          </Navbar.Brand>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto fs-5 align-items-center">
              <Nav.Link as={Link} to="/" className="mx-2 hover-link text-white">Home</Nav.Link>
              <Nav.Link as={Link} to="/products" className="mx-2 hover-link text-white">Store</Nav.Link>
              <Nav.Link as={Link} to="/about" className="mx-2 hover-link text-white">About</Nav.Link>
              
              {/* Cart Button */}
              <Nav.Link as={Link} to="/cart" className="mx-2 position-relative btn btn-outline-warning text-white px-3 py-1 rounded-pill border-2">
                Cart 🛒
                {cartCount > 0 && (
                  <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle shadow">
                    {cartCount}
                  </Badge>
                )}
              </Nav.Link>

              {/* --- LOGIN BUTTON IS HERE NOW --- */}
              <Nav.Link as={Link} to="/signin" className="btn btn-warning text-light fw-bold ms-lg-3 px-4 py-1 rounded-pill animate__animated animate__pulse animate__infinite">
                Login 👤
              </Nav.Link>
              
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {/* --- Navbar End --- */}

      <main style={{ minHeight: '85vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/signin" element={<SignIn />} />
        </Routes>
      </main>

      <footer className="bg-dark text-white text-center py-5 mt-5 border-top border-warning">
        <Container>
          <h4 className="text-warning fw-bold mb-3">Car House 🏎️</h4>
          <p className="text-muted">Premium Auto Parts | Trusted Worldwide</p>
          <hr className="bg-secondary w-25 mx-auto" />
          <p className="mb-0 opacity-75">© 2026 Developed by <span className="text-warning fw-bold">Adham Mohamed</span></p>
        </Container>
      </footer>
    </Router>
  );
}

export default App;