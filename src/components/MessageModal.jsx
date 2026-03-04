import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function MessageModal({ show, title, message, onClose, onContinue }) {
  return (
    <Modal centered show={show} onHide={onClose} backdrop="static">
      <Modal.Header closeButton className="bg-gradient-brand text-white">
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="fw-semibold">{message}</div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Close</Button>
        {onContinue && <Button className="btn-brand" onClick={onContinue}>Continue</Button>}
      </Modal.Footer>
    </Modal>
  );
}