import React, { useState } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import MessageModal from "../components/MessageModal";
import { loginByUsernameOrEmail } from "../services/authService";
import { useAuthActions } from "../contexts/AuthContext";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [alertMsg, setAlertMsg] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [welcomeName, setWelcomeName] = useState("");

  const nav = useNavigate();
  const { login } = useAuthActions();

  const validate = () => {
    const e = {};
    if (!identifier.trim()) e.identifier = "Username or Email is required.";
    if (!password.trim()) e.password = "Password is required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    setAlertMsg("");

    if (!validate()) return;

    const user = await loginByUsernameOrEmail(identifier.trim(), password);

    if (!user) {
      setAlertMsg("Invalid username/email or password!");
      return;
    }

    if (user.role !== "admin") {
      setAlertMsg("Access denied. Only admin users can log in.");
      return;
    }

    if (user.status === "locked") {
      setAlertMsg("Account is locked. Please contact admin.");
      return;
    }

    login(user);
    setWelcomeName(user.username);
    setShowModal(true);
  };

  return (
    <div className="login-shell">
      <Card className="login-card p-3">
        <Card.Body>
          <h2 className="login-title text-center mb-3">Login</h2>

          {alertMsg && (
            <Alert variant="danger" dismissible onClose={() => setAlertMsg("")}>
              {alertMsg}
            </Alert>
          )}

          <Form onSubmit={handleSubmit} noValidate>
            <Form.Group className="mb-3">
              <Form.Label>Username or email</Form.Label>
              <Form.Control
                value={identifier}
                onChange={(e) => {
                  setIdentifier(e.target.value);
                  if (errors.identifier) setErrors(prev => ({ ...prev, identifier: "" }));
                }}
                isInvalid={!!errors.identifier}
                placeholder="Enter username or email"
              />
              <Form.Control.Feedback type="invalid">
                {errors.identifier}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors(prev => ({ ...prev, password: "" }));
                }}
                isInvalid={!!errors.password}
                placeholder="Enter password"
              />
              <Form.Control.Feedback type="invalid">
                {errors.password}
              </Form.Control.Feedback>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button className="btn-brand flex-grow-1" type="submit">
                Login
              </Button>
              <Button variant="secondary" className="flex-grow-1" type="button"
                onClick={() => { setIdentifier(""); setPassword(""); setErrors({}); setAlertMsg(""); }}>
                Cancel
              </Button>
            </div>

            <div className="text-center mt-3">
              <a className="subtle-link" href="#!" onClick={(e) => e.preventDefault()}>
                Don&apos;t have an account? Sign up.
              </a>
            </div>
          </Form>
        </Card.Body>
      </Card>

      <MessageModal
        show={showModal}
        title="Login successful"
        message={`Welcome, ${welcomeName}! You have successfully logged in.`}
        onClose={() => setShowModal(false)}
        onContinue={() => { setShowModal(false); nav("/accounts"); }}
      />
    </div>
  );
}