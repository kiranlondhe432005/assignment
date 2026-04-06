import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Mock secret/algo for frontend simulation
const generateMockJWT = (payload) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const data = btoa(JSON.stringify({ ...payload, exp: Date.now() + 86400000 }));
  const signature = btoa("mock-signature-for-frontend");
  return `${header}.${data}.${signature}`;
};

const verifyMockJWT = (token) => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1]));
    if (payload.exp < Date.now()) return null; // Expired
    return payload;
  } catch(e) {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('finance_jwt_token');
    if (token) {
      const decodedUser = verifyMockJWT(token);
      if (decodedUser) {
        setUser(decodedUser);
      } else {
        localStorage.removeItem('finance_jwt_token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800)); // Simulate API Delay
    
    const users = JSON.parse(localStorage.getItem('finance_users') || '[]');
    const existingUser = users.find(u => u.email === email && u.password === password);
    
    if (existingUser) {
      const payload = { email: existingUser.email, role: existingUser.role || 'Admin', name: existingUser.name };
      const token = generateMockJWT(payload);
      localStorage.setItem('finance_jwt_token', token);
      setUser(payload);
      setLoading(false);
      return { success: true };
    }
    setLoading(false);
    return { success: false, message: 'Invalid credentials' };
  };

  const register = async (name, email, password) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    
    const users = JSON.parse(localStorage.getItem('finance_users') || '[]');
    if (users.find(u => u.email === email)) {
      setLoading(false);
      return { success: false, message: 'User already exists' };
    }
    
    const newUser = { name, email, password, role: 'Admin' };
    users.push(newUser);
    localStorage.setItem('finance_users', JSON.stringify(users));
    
    const payload = { email, role: 'Admin', name };
    const token = generateMockJWT(payload);
    localStorage.setItem('finance_jwt_token', token);
    setUser(payload);
    setLoading(false);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('finance_jwt_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
