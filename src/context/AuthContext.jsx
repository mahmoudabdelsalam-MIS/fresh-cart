import { createContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext(null);

export default function AuthContextProvider({ children }) {
  const [authToken, setAuthToken] = useState(null);

  console.log("authcontect", authToken);
  useEffect(() => {
    if (localStorage.getItem("token")) {
      setAuthToken(localStorage.getItem("token")); // لو في قيمه ف التوكن خدها و حطها ف الset auth كدا لو عملت رفرش مش هي rest
      
    }
  }, []);

  return (
    <AuthContext.Provider value={{ authToken, setAuthToken }}>
      {children}
    </AuthContext.Provider>
  );
}
