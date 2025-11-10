import { User } from '../types';
import { MOCK_USERS } from './mockData';

// Note: MOCK_USERS includes password. We return User without password.
export const login = async (email: string, password: string): Promise<User> => {
  const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
  if (!found) {
    throw new Error('Invalid credentials');
  }
  const { password: _pw, ...user } = found;
  return user;
};

export const signUp = async (
  name: string,
  email: string,
  password: string,
  wantsArtist: boolean
): Promise<User> => {
  const exists = MOCK_USERS.some((u) => u.email === email);
  if (exists) {
    throw new Error('Email already in use');
  }
  const id = `u${Date.now()}`;
  const newUser = { id, name, email, isArtist: wantsArtist, password };
  MOCK_USERS.push(newUser);
  const { password: _pw, ...user } = newUser;
  return user;
};
