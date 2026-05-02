import { createContext, useContext, useState } from "react";
import { getUser, setUser, removeUser, getUsers, saveUsers } from "../utils/storage";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(getUser());

  const login = (email, password) => {
    const users = getUsers();
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return false;
    setUser(found);
    setUserState(found);
    return true;
  };

  const signup = (name, email, password) => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) return false;
    const newUser = { id: Date.now().toString(), name, email, password };
    saveUsers([...users, newUser]);
    setUser(newUser);
    setUserState(newUser);
    return true;
  };

  const logout = () => {
    removeUser();
    setUserState(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);