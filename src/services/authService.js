import api from "./api";

export const loginByUsernameOrEmail = async (identifier, password) => {
  // json-server hỗ trợ query, nhưng để chắc ăn theo đề:
  // fetch all accounts rồi check ở FE
  const res = await api.get("/accounts");
  const accounts = res.data || [];

  const found = accounts.find(a =>
    (a.username?.toLowerCase() === identifier.toLowerCase() ||
     a.email?.toLowerCase() === identifier.toLowerCase()) &&
    a.password === password
  );

  return found || null;
};