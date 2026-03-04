import React, { createContext, useContext, useReducer } from "react";

const AuthStateContext = createContext(null);
const AuthDispatchContext = createContext(null);

const initial = {
  user: JSON.parse(localStorage.getItem("auth_user") || "null"),
};

function reducer(state, action) {
  switch (action.type) {
    case "LOGIN":
      return { ...state, user: action.payload };
    case "LOGOUT":
      return { ...state, user: null };
    default:
      return state;
  }
}

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initial);

  const login = (user) => {
    localStorage.setItem("auth_user", JSON.stringify(user));
    dispatch({ type: "LOGIN", payload: user });
  };

  const logout = () => {
    localStorage.removeItem("auth_user");
    dispatch({ type: "LOGOUT" });
  };

  return (
    <AuthStateContext.Provider value={state}>
      <AuthDispatchContext.Provider value={{ login, logout }}>
        {children}
      </AuthDispatchContext.Provider>
    </AuthStateContext.Provider>
  );
};

export const useAuthState = () => useContext(AuthStateContext);
export const useAuthActions = () => useContext(AuthDispatchContext);