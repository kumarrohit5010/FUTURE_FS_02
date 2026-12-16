
import { createContext, useContext, useState } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("leadflow_admin")) || null;
    } catch {
      return null;
    }
  });

  const login = async (email, password) => {

    // Debugging logs
     console.log("Calling login API...");

    const response = await API.post("/auth/login", {
      email,
      password,
    });


    // Debugging logs
      console.log("Login response:", response.data);

      
    localStorage.setItem("leadflow_token", response.data.token);
    localStorage.setItem(
      "leadflow_admin",
      JSON.stringify(response.data.admin)
    );

    setAdmin(response.data.admin);
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem("leadflow_token");
    localStorage.removeItem("leadflow_admin");
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
