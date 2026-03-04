import React, { useEffect, useState } from "react";
import { Container, Card, Button, Spinner, Alert, Row, Col } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { getAccountById } from "../services/accountService";

export default function AccountDetailPage() {
  const { id } = useParams();
  const nav = useNavigate();

  const [acc, setAcc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getAccountById(id);
        setAcc(data);
      } catch (e) {
        setErr(e.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const badge = (label, type) => (
    <span className={`badge-soft ${type}`}>{label}</span>
  );

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">Account Details</h3>

      <Card className="card-soft">
        <Card.Body>
          {loading && (
            <div className="text-center py-4">
              <Spinner animation="border" />
            </div>
          )}

          {!loading && err && <Alert variant="danger">{err}</Alert>}

          {!loading && acc && (
            <Row className="g-4 align-items-center">
              <Col md={3} className="text-center">
                <img
                  src={acc.avatar}
                  alt={acc.username}
                  style={{ width: 140, height: 140, borderRadius: "50%", objectFit: "cover" }}
                />
              </Col>
              <Col md={9}>
                <div className="mb-2"><b>Username:</b> {acc.username}</div>
                <div className="mb-2"><b>Email:</b> {acc.email}</div>
                <div className="mb-2">
                  <b>Role:</b>{" "}
                  {acc.role === "admin" ? badge("Admin", "badge-admin") : badge("User", "badge-user")}
                </div>
                <div className="mb-2">
                  <b>Status:</b>{" "}
                  {acc.status === "active" ? badge("Active", "badge-active") : badge("Locked", "badge-locked")}
                </div>

                <Button variant="secondary" onClick={() => nav("/accounts")}>
                  Back to list
                </Button>
              </Col>
            </Row>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}