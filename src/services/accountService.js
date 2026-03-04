import api from "./api";

export const fetchAccounts = async () => {
  const res = await api.get("/accounts");
  return res.data;
};

export const updateAccountStatus = async (id, status) => {
  // PATCH để chỉ update status (json-server sẽ ghi vào db.json)
  const res = await api.patch(`/accounts/${id}`, { status });
  return res.data;
};

export const getAccountById = async (id) => {
  const res = await api.get(`/accounts/${id}`);
  return res.data;
};