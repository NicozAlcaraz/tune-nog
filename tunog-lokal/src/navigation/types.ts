import { NavigatorScreenParams } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';

// --- Auth Stack ---
export type AuthStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  SignUp: undefined;
  ArtistSetup: undefined;
};

// --- Tab Stacks (Nested) ---
export type HomeStackParamList = {
  Home: undefined;
  ArtistProfile: { artistId: string };
  PlaylistDetail: { playlistId: string };
};

export type SearchStackParamList = {
  Search: undefined;
  ArtistProfile: { artistId: string };
  PlaylistDetail: { playlistId: string };
};

export type CollabStackParamList = {
  CollabHub: undefined;
  CollabDetail: { postId: string };
  ArtistProfile: { artistId: string };
};

export type LibraryStackParamList = {
  Library: undefined;
  PlaylistDetail: { playlistId: string };
};

export type ProfileStackParamList = {
  Profile: undefined;
  Settings: undefined;
  UploadTrack: undefined;
  ArtistProfile: { artistId: string };
};

// --- Main Bottom Tab Navigator ---
export type MainTabParamList = {
  HomeStack: NavigatorScreenParams<HomeStackParamList>;
  SearchStack: NavigatorScreenParams<SearchStackParamList>;
  CollabStack: NavigatorScreenParams<CollabStackParamList>;
  LibraryStack: NavigatorScreenParams<LibraryStackParamList>;
  ProfileStack: NavigatorScreenParams<ProfileStackParamList>;
};

// --- Root Stack (MainTabs + Modals) ---
export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  Player: undefined; // Player reads from context, no params needed
};

// --- Props for specific screens ---
// Auth
export type OnboardingScreenProps = StackScreenProps<AuthStackParamList, 'Onboarding'>;
export type LoginScreenProps = StackScreenProps<AuthStackParamList, 'Login'>;
export type SignUpScreenProps = StackScreenProps<AuthStackParamList, 'SignUp'>;
export type ArtistSetupScreenProps = StackScreenProps<AuthStackParamList, 'ArtistSetup'>;

// Main
export type HomeScreenProps = StackScreenProps<HomeStackParamList, 'Home'>;
export type ArtistProfileScreenProps = StackScreenProps<HomeStackParamList, 'ArtistProfile'>; // Can be from any stack
export type PlayerScreenProps = StackScreenProps<RootStackParamList, 'Player'>;