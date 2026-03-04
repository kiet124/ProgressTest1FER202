import React from "react";
import { Toast, ToastContainer } from "react-bootstrap";

export default function ToastMessage({ show, message, variant="success", onClose }) {
  return (
    <ToastContainer position="top-end" className="p-3">
      <Toast bg={variant} show={show} delay={2200} autohide onClose={onClose}>
        <Toast.Header closeButton>
          <strong className="me-auto">Notification</strong>
        </Toast.Header>
        <Toast.Body className={variant === "light" ? "" : "text-white"}>
          {message}
        </Toast.Body>
      </Toast>
    </ToastContainer>
  );
}