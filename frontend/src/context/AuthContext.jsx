import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [member, setMember] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem("token")
  );
  const [role, setRole] = useState(null);

  const login = (data) => {
    setMember(data.member);
    setToken(data.token);
    setRole(data.role);

    localStorage.setItem("token", data.token);
  };

  const logout = () => {
    setMember(null);
    setToken(null);
    setRole(null);

    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider
      value={{
        member,
        token,
        role,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};