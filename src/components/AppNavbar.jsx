import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { useAuthActions, useAuthState } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function AppNavbar() {
  const { user } = useAuthState();
  const { logout } = useAuthActions();
  const nav = useNavigate();

  const onLogout = () => {
    logout();
    nav("/login");
  };

  return (
    <Navbar className="bg-gradient-brand" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand className="fw-bold">FER202-02</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            {user && <Nav.Link onClick={() => nav("/accounts")}>Accounts</Nav.Link>}
          </Nav>
          {user && (
            <div className="d-flex align-items-center gap-2 text-white">
              <span className="fw-semibold">{user.username}</span>
              <Button variant="light" size="sm" onClick={onLogout}>Logout</Button>
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}