import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { login as apiLogin, signUp as apiSignUp } from '../api/authService';
// import { getArtistProfile } from '../api/artistService';
import { User, Artist } from '../types';
import { MOCK_ARTISTS } from '../api/mockData';

interface AuthContextType {
  user: User | null;
  isArtist: boolean;
  artistProfile: Artist | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signUp: (
    name: string,
    email: string,
    password: string,
    wantsArtist: boolean
  ) => Promise<'success' | 'artist_setup_required' | 'error'>;
  logout: () => void;
  completeArtistSetup: (profileData: Omit<Artist, 'id' | 'userId' | 'followers' | 'monthlyListeners'>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isArtist, setIsArtist] = useState(false);
  const [artistProfile, setArtistProfile] = useState<Artist | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const userData = await apiLogin(email, password);
      setUser(userData);
      if (userData.isArtist) {
        setIsArtist(true);
        // Resolve artist profile from mock data by userId
        const profile = MOCK_ARTISTS.find((a) => a.userId === userData.id) || null;
        setArtistProfile(profile);
      }
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  const signUp = async (
    name: string,
    email: string,
    password: string,
    wantsArtist: boolean
  ): Promise<'success' | 'artist_setup_required' | 'error'> => {
    try {
      const userData = await apiSignUp(name, email, password, wantsArtist);
      setUser(userData);
      if (wantsArtist) {
        return 'artist_setup_required';
      }
      return 'success';
    } catch (error) {
      console.error(error);
      return 'error';
    }
  };

  const completeArtistSetup = (profileData: Omit<Artist, 'id' | 'userId' | 'followers' | 'monthlyListeners'>) => {
    if (!user) return;
    // Mock: In real app, this would be a POST/PUT to backend and return a full Artist object
    const newProfile: Artist = {
      ...profileData,
      id: `a-${user.id}`,
      userId: user.id,
      followers: 0,
      monthlyListeners: 0,
      profilePic: 'https://picsum.photos/seed/newartist/200/200', // Mock
      bannerPic: 'https://picsum.photos/seed/newbanner/600/200', // Mock
    };
    setArtistProfile(newProfile);
    setIsArtist(true);
    setUser((prev) => (prev ? { ...prev, isArtist: true } : null));
  };

  const logout = () => {
    setUser(null);
    setIsArtist(false);
    setArtistProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isArtist,
        artistProfile,
        isLoading,
        login,
        signUp,
        logout,
        completeArtistSetup,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;