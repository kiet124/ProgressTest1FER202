import React, { createContext, useContext, useEffect, useReducer } from "react";
import { fetchAccounts, updateAccountStatus } from "../services/accountService";

const StateCtx = createContext(null);
const ActionCtx = createContext(null);

const initial = {
  accounts: [],
  loading: false,
  error: "",
  filters: {
    q: "",
    role: "all",
    status: "all",
    sort: "username_asc", // username_asc | username_desc | role | status
  },
};

function reducer(state, action) {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true, error: "" };
    case "SET_ACCOUNTS":
      return { ...state, loading: false, accounts: action.payload || [] };
    case "ERROR":
      return { ...state, loading: false, error: action.payload || "Error" };
    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case "UPDATE_STATUS_INPLACE":
      return {
        ...state,
        accounts: state.accounts.map(a =>
          a.id === action.payload.id ? { ...a, status: action.payload.status } : a
        ),
      };
    default:
      return state;
  }
}

export const AccountProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initial);

  const load = async () => {
    dispatch({ type: "LOADING" });
    try {
      const data = await fetchAccounts();
      dispatch({ type: "SET_ACCOUNTS", payload: data });
    } catch (e) {
      dispatch({ type: "ERROR", payload: e.message });
    }
  };

  useEffect(() => { load(); }, []);

  const setFilters = (partial) => dispatch({ type: "SET_FILTERS", payload: partial });

  const toggleLock = async (id, nextStatus) => {
    const updated = await updateAccountStatus(id, nextStatus);
    dispatch({ type: "UPDATE_STATUS_INPLACE", payload: { id: updated.id, status: updated.status } });
    return updated;
  };

  return (
    <StateCtx.Provider value={state}>
      <ActionCtx.Provider value={{ load, setFilters, toggleLock }}>
        {children}
      </ActionCtx.Provider>
    </StateCtx.Provider>
  );
};

export const useAccountState = () => useContext(StateCtx);
export const useAccountActions = () => useContext(ActionCtx);