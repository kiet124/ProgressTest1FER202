import React, { useMemo, useState } from "react";
import { Container, Card, Table, Button, Spinner, Alert } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import FilterBar from "../components/FilterBar";
import ConfirmModal from "../components/ConfirmModal";
import ToastMessage from "../components/ToastMessage";
import { useAccountActions, useAccountState } from "../contexts/AccountContext";
import { useAuthState } from "../contexts/AuthContext";

export default function AccountListPage() {
  const { accounts, loading, error, filters } = useAccountState();
  const { setFilters, toggleLock } = useAccountActions();
  const { user } = useAuthState();
  const nav = useNavigate();

  const [confirm, setConfirm] = useState({ show: false, acc: null, nextStatus: "" });
  const [toast, setToast] = useState({ show: false, msg: "", variant: "success" });

  const filtered = useMemo(() => {
    let list = [...accounts];

    // search
    const q = filters.q.trim().toLowerCase();
    if (q) {
      list = list.filter(a =>
        a.username?.toLowerCase().includes(q) || a.email?.toLowerCase().includes(q)
      );
    }

    // filter role
    if (filters.role !== "all") {
      list = list.filter(a => a.role === filters.role);
    }

    // filter status
    if (filters.status !== "all") {
      list = list.filter(a => a.status === filters.status);
    }

    // sorting
    if (filters.sort === "username_asc") {
      list.sort((a,b) => a.username.localeCompare(b.username));
    } else if (filters.sort === "username_desc") {
      list.sort((a,b) => b.username.localeCompare(a.username));
    } else if (filters.sort === "role") {
      // admin trước user
      const rank = (r) => (r === "admin" ? 0 : 1);
      list.sort((a,b) => rank(a.role) - rank(b.role));
    } else if (filters.sort === "status") {
      // active trước locked
      const rank = (s) => (s === "active" ? 0 : 1);
      list.sort((a,b) => rank(a.status) - rank(b.status));
    }

    return list;
  }, [accounts, filters]);

  const badgeRole = (role) =>
    role === "admin"
      ? <span className="badge-soft badge-admin">admin</span>
      : <span className="badge-soft badge-user">user</span>;

  const badgeStatus = (status) =>
    status === "active"
      ? <span className="badge-soft badge-active">active</span>
      : <span className="badge-soft badge-locked">locked</span>;

  const openConfirm = (acc) => {
    const next = acc.status === "active" ? "locked" : "active";
    setConfirm({ show: true, acc, nextStatus: next });
  };

  const doConfirm = async () => {
    const acc = confirm.acc;
    const next = confirm.nextStatus;

    // KHÔNG tự lock chính mình
    if (acc.id === user?.id && next === "locked") {
      setToast({ show: true, msg: "Cannot self-lock the currently logged-user admin.", variant: "warning" });
      setConfirm({ show: false, acc: null, nextStatus: "" });
      return;
    }

    try {
      await toggleLock(acc.id, next);
      setToast({
        show: true,
        msg: next === "locked" ? "Locked successfully" : "Unlocked successfully.",
        variant: "success",
      });
    } catch (e) {
      setToast({ show: true, msg: e.message || "Update failed", variant: "danger" });
    } finally {
      setConfirm({ show: false, acc: null, nextStatus: "" });
    }
  };

  return (
    <Container className="py-4">
      <h3 className="fw-bold mb-3">User Account Management</h3>

      <FilterBar filters={filters} onChange={setFilters} />

      <Card className="card-soft">
        <Card.Body>
          {loading && (
            <div className="text-center py-4">
              <Spinner animation="border" />
              <div className="mt-2">Loading accounts...</div>
            </div>
          )}

          {!loading && error && <Alert variant="danger">{error}</Alert>}

          {!loading && !error && (
            <Table responsive hover className="align-middle">
              <thead>
                <tr>
                  <th>Avatar</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th style={{ width: 220 }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((a) => (
                  <tr key={a.id}>
                    <td>
                      <img className="avatar" src={a.avatar} alt={a.username} />
                    </td>
                    <td className="fw-semibold">{a.username}</td>
                    <td>{a.email}</td>
                    <td>{badgeRole(a.role)}</td>
                    <td>{badgeStatus(a.status)}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => nav(`/accounts/${a.id}`)}
                        >
                          View Details
                        </Button>

                        {a.status === "active" ? (
                          <Button size="sm" variant="danger" onClick={() => openConfirm(a)}>
                            Lock
                          </Button>
                        ) : (
                          <Button size="sm" variant="success" onClick={() => openConfirm(a)}>
                            Unlock
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center text-muted py-4">
                      No accounts found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <ConfirmModal
        show={confirm.show}
        title={confirm.nextStatus === "locked" ? "Confirm Lock" : "Confirm Unlock"}
        message={
          confirm.acc
            ? (confirm.nextStatus === "locked"
              ? `Lock account ${confirm.acc.username}? The user cannot log in after this`
              : `Unlock account ${confirm.acc.username}?`)
            : ""
        }
        confirmText="Confirm"
        onCancel={() => setConfirm({ show: false, acc: null, nextStatus: "" })}
        onConfirm={doConfirm}
      />

      <ToastMessage
        show={toast.show}
        message={toast.msg}
        variant={toast.variant}
        onClose={() => setToast(prev => ({ ...prev, show: false }))}
      />
    </Container>
  );
}