export interface User {
  id: string;
  name: string;
  email: string;
  isArtist: boolean;
}

export interface Artist {
  id: string;
  userId: string;
  stageName: string;
  location: string;
  genre: string;
  bio: string;
  followers: number;
  monthlyListeners: number;
  profilePic: string;
  bannerPic: string;
}

export interface Track {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  album: string;
  duration: number; // seconds
  coverArt: string;
}

export interface Playlist {
  id: string;
  title: string;
  owner: string;
  trackCount: number;
  coverArt: string;
  tracks: Track[];
}

export interface CollabPost {
  id: string;
  title: string;
  artistId: string;
  artistName: string;
  roleNeeded: string;
  genre: string;
  compensation: 'Rev Share' | 'Paid' | 'Unpaid';
  description: string;
}