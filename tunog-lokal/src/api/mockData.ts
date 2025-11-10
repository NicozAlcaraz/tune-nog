// src/api/mockData.ts
import { User, Artist, Track, Playlist, CollabPost } from '../types';

// Note: MockUser includes password, but our User type doesn't.
type MockUser = User & { password: string };

export const MOCK_USERS: MockUser[] = [
  { id: 'u1', name: 'Nico', email: 'nico@me.com', isArtist: true, password: '123' },
  { id: 'u2', name: 'Maria', email: 'maria@me.com', isArtist: false, password: '123' },
];

export const MOCK_ARTISTS: Artist[] = [
  {
    id: 'a1',
    userId: 'u1',
    stageName: 'Ang Mithi',
    location: 'Quezon City, NCR',
    genre: 'Indie Folk',
    bio: 'Music for the soul. 🎵 Based in QC, telling stories through song.',
    followers: 12840,
    monthlyListeners: 92300,
    profilePic: 'https://picsum.photos/seed/mithi/200/200',
    bannerPic: 'https://picsum.photos/seed/mithibanner/600/200',
  },
  // ... more artists
];

export const MOCK_TRACKS: Track[] = [
  {
    id: 't1',
    title: 'Tala',
    artistId: 'a1',
    artistName: 'Ang Mithi',
    album: 'Araw',
    duration: 210,
    coverArt: 'https://picsum.photos/seed/tala/300/300',
  },
  // ... more tracks
];

export const MOCK_PLAYLISTS: Playlist[] = [
  {
    id: 'p1',
    title: 'OPM Indie Favorites',
    owner: 'Tunog Lokal',
    trackCount: 25,
    coverArt: 'https://picsum.photos/seed/opm/300/300',
    tracks: [MOCK_TRACKS[0]],
  },
  // ... more playlists
];

export const MOCK_COLLABS: CollabPost[] = [
  {
    id: 'c1',
    title: 'Need vocalist for alt-rock track',
    artistId: 'a2',
    artistName: 'Rizal\'s Ghost',
    roleNeeded: 'Vocalist',
    genre: 'Alt-Rock',
    compensation: 'Rev Share',
    description: 'Looking for a powerful female vocalist...',
  },
  // ... more collabs
];