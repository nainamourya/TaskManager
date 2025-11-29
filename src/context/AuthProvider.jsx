import React, { createContext, useContext, useEffect } from "react";
import { useState } from "react";
import { getLoaclStorage, setLoaclStorage } from "../utils/LocalStorage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    setLoaclStorage();
    const { employee, admin } = getLoaclStorage();
    setUserData({ employee, admin });
  }, []);
  return (
    <AuthContext.Provider value={{ userData }}>{children}</AuthContext.Provider>
  );
};

const useAuth = () => {
  let context = null;
  if (!context) {
    context = useContext(AuthContext);
  }
  return context;
};

export default useAuth;
