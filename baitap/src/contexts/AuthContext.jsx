import { createContext, useContext, useState, useEffect } from 'react';

const USERS_KEY = 'youtube_app_users';
const CURRENT_USER_KEY = 'current_user';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem(CURRENT_USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
      return [];
    }
  };

  const saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const register = (email, password) => {
    const users = getUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      throw new Error('Email đã tồn tại. Vui lòng dùng email khác.');
    }
    const newUser = { email, password, favorites: [] };
    saveUsers([...users, newUser]);
    return newUser;
  };

  const login = (email, password) => {
    const users = getUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!user) {
      throw new Error('Email hoặc mật khẩu không đúng.');
    }
    const session = { email: user.email };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(session));
    setCurrentUser(session);
    return user;
  };

  const logout = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentUser(null);
  };

  const getFavorites = () => {
    if (!currentUser) return [];
    const users = getUsers();
    const user = users.find((u) => u.email === currentUser.email);
    return user?.favorites || [];
  };

  const addFavorite = (video) => {
    if (!currentUser) return;
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === currentUser.email);
    if (idx === -1) return;
    const already = users[idx].favorites.some((f) => f.videoId === video.videoId);
    if (already) return;
    users[idx].favorites = [...users[idx].favorites, video];
    saveUsers(users);
  };

  const removeFavorite = (videoId) => {
    if (!currentUser) return;
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === currentUser.email);
    if (idx === -1) return;
    users[idx].favorites = users[idx].favorites.filter((f) => f.videoId !== videoId);
    saveUsers(users);
  };

  const isFavorite = (videoId) => {
    return getFavorites().some((f) => f.videoId === videoId);
  };

  return (
    <AuthContext.Provider
      value={{ currentUser, register, login, logout, getFavorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
