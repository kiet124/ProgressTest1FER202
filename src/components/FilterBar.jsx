import React from "react";
import { Card, Row, Col, Form, InputGroup } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

export default function FilterBar({ filters, onChange }) {
  return (
    <Card className="card-soft mb-3">
      <Card.Body>
        <Row className="g-3 align-items-end">
          <Col md={4}>
            <Form.Label className="fw-semibold">Search</Form.Label>
            <InputGroup>
              <InputGroup.Text><FaSearch /></InputGroup.Text>
              <Form.Control
                placeholder="Search by username or email"
                value={filters.q}
                onChange={(e) => onChange({ q: e.target.value })}
              />
            </InputGroup>
          </Col>

          <Col md={2}>
            <Form.Label className="fw-semibold">Status</Form.Label>
            <Form.Select value={filters.status} onChange={(e) => onChange({ status: e.target.value })}>
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="locked">Locked</option>
            </Form.Select>
          </Col>

          <Col md={2}>
            <Form.Label className="fw-semibold">Role</Form.Label>
            <Form.Select value={filters.role} onChange={(e) => onChange({ role: e.target.value })}>
              <option value="all">All</option>
              <option value="admin">Admin</option>
              <option value="user">User</option>
            </Form.Select>
          </Col>

          <Col md={4}>
            <Form.Label className="fw-semibold">Sort</Form.Label>
            <Form.Select value={filters.sort} onChange={(e) => onChange({ sort: e.target.value })}>
              <option value="username_asc">Username (A→Z)</option>
              <option value="username_desc">Username (Z→A)</option>
              <option value="role">Role (Admin/User)</option>
              <option value="status">Status (Active/Locked)</option>
            </Form.Select>
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}