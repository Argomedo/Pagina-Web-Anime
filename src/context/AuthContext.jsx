import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const stored = localStorage.getItem('nekorank_user');
  const [user, setUser] = useState(stored ? JSON.parse(stored) : null);

  const _saveUser = (u) => {
    setUser(u);
    localStorage.setItem('nekorank_user', JSON.stringify(u));
  };

  const login = ({ email, password }) => {
    const existing = JSON.parse(localStorage.getItem('nekorank_users') || '[]');
    const found = existing.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('email_or_password_incorrect');
    const { password: _pw, ...safeUser } = found;
    _saveUser(safeUser);
    return safeUser;
  };

  const register = ({ username, email, password }) => {
    const existing = JSON.parse(localStorage.getItem('nekorank_users') || '[]');
    if (existing.find(u => u.email === email)) throw new Error('email_already_exists');
    const newUser = { id: Date.now(), username, email, password, avatar: null };
    existing.push(newUser);
    localStorage.setItem('nekorank_users', JSON.stringify(existing));
    const { password: _pw, ...safeUser } = newUser;
    _saveUser(safeUser);
    return safeUser;
  };

  const updateProfile = ({ username, email, avatar }) => {
    const users = JSON.parse(localStorage.getItem('nekorank_users') || '[]');
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) throw new Error('user_not_found');
    users[idx] = { ...users[idx], username, email, avatar: avatar ?? users[idx].avatar };
    localStorage.setItem('nekorank_users', JSON.stringify(users));
    const { password: _pw, ...safeUser } = users[idx];
    _saveUser(safeUser);
  };

  const updatePassword = ({ currentPassword, newPassword }) => {
    const users = JSON.parse(localStorage.getItem('nekorank_users') || '[]');
    const idx = users.findIndex(u => u.id === user.id);
    if (idx === -1) throw new Error('user_not_found');
    if (users[idx].password !== currentPassword) throw new Error('wrong_current_password');
    users[idx].password = newPassword;
    localStorage.setItem('nekorank_users', JSON.stringify(users));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nekorank_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, updatePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
