import React from "react";
import { Modal, Button } from "react-bootstrap";

export default function ConfirmModal({ show, title, message, confirmText="Confirm", onCancel, onConfirm }) {
  return (
    <Modal centered show={show} onHide={onCancel}>
      <Modal.Header closeButton>
        <Modal.Title className="fw-bold">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>{message}</Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button variant="danger" onClick={onConfirm}>{confirmText}</Button>
      </Modal.Footer>
    </Modal>
  );
}