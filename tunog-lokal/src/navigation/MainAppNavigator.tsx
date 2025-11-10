import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { createStackNavigator, StackScreenProps } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Feather';

import {
  RootStackParamList,
  MainTabParamList,
  HomeStackParamList,
  SearchStackParamList,
  CollabStackParamList,
  LibraryStackParamList,
  ProfileStackParamList,
} from './types';

// Stacks
import HomeScreen from '../screens/main/HomeScreen';
import SearchScreen from '../screens/main/SearchScreen';
import CollabHubScreen from '../screens/main/CollabHubScreen';
import LibraryScreen from '../screens/main/LibraryScreen';
import ProfileScreen from '../screens/main/ProfileScreen';

// Detail/Modal Screens
import PlayerScreen from '../screens/player/PlayerScreen';
import ArtistProfileScreen from '../screens/main/ArtistProfileScreen';
import PlaylistDetailScreen from '../screens/main/PlaylistDetailScreen';
import CollabDetailScreen from '../screens/main/CollabDetailScreen';
import SettingsScreen from '../screens/main/SettingsScreen';
import UploadTrackScreen from '../screens/main/UploadTrackScreen';

import MiniPlayer from '../components/shared/MiniPlayer';
import { COLORS, SIZES } from '../constants/theme';
import { usePlayer } from '../hooks/usePlayer';

const Tab = createBottomTabNavigator<MainTabParamList>();
const RootStack = createStackNavigator<RootStackParamList>();

// --- Individual Tab Stacks ---
const HomeStackNav = createStackNavigator<HomeStackParamList>();
const HomeStack = () => (
  <HomeStackNav.Navigator screenOptions={{ headerShown: false }}>
    <HomeStackNav.Screen name="Home" component={HomeScreen} />
    <HomeStackNav.Screen name="ArtistProfile" component={ArtistProfileScreen} />
    <HomeStackNav.Screen name="PlaylistDetail" component={PlaylistDetailScreen} />
  </HomeStackNav.Navigator>
);

const SearchStackNav = createStackNavigator<SearchStackParamList>();
const SearchStack = () => (
  <SearchStackNav.Navigator screenOptions={{ headerShown: false }}>
    <SearchStackNav.Screen name="Search" component={SearchScreen} />
    {/* ... other screens ... */}
  </SearchStackNav.Navigator>
);

const CollabStackNav = createStackNavigator<CollabStackParamList>();
const CollabStack = () => (
  <CollabStackNav.Navigator screenOptions={{ headerShown: false }}>
    <CollabStackNav.Screen name="CollabHub" component={CollabHubScreen} />
    {/* ... other screens ... */}
  </CollabStackNav.Navigator>
);

const LibraryStackNav = createStackNavigator<LibraryStackParamList>();
const LibraryStack = () => (
  <LibraryStackNav.Navigator screenOptions={{ headerShown: false }}>
    <LibraryStackNav.Screen name="Library" component={LibraryScreen} />
    {/* ... other screens ... */}
  </LibraryStackNav.Navigator>
);

const ProfileStackNav = createStackNavigator<ProfileStackParamList>();
const ProfileStack = () => (
  <ProfileStackNav.Navigator screenOptions={{ headerShown: false }}>
    <ProfileStackNav.Screen name="Profile" component={ProfileScreen} />
    <ProfileStackNav.Screen name="Settings" component={SettingsScreen} />
    <ProfileStackNav.Screen name="UploadTrack" component={UploadTrackScreen} />
  </ProfileStackNav.Navigator>
);


// --- Bottom Tab Navigator Component ---
type MainTabsProps = StackScreenProps<RootStackParamList, 'MainTabs'>;

const MainTabs: React.FC<MainTabsProps> = ({ navigation }) => {
  const { currentTrack } = usePlayer();
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.white }}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => {
            let iconName = 'home';
            if (route.name === 'HomeStack') iconName = 'home';
            else if (route.name === 'SearchStack') iconName = 'search';
            else if (route.name === 'CollabStack') iconName = 'users';
            else if (route.name === 'LibraryStack') iconName = 'music';
            else if (route.name === 'ProfileStack') iconName = 'user';
            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: COLORS.accent,
          tabBarInactiveTintColor: COLORS.textSecondary,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabBarLabel,
        })}
      >
        <Tab.Screen name="HomeStack" component={HomeStack} options={{ title: 'Home' }} />
        <Tab.Screen name="SearchStack" component={SearchStack} options={{ title: 'Search' }} />
        <Tab.Screen name="CollabStack" component={CollabStack} options={{ title: 'Collab' }} />
        <Tab.Screen name="LibraryStack" component={LibraryStack} options={{ title: 'Library' }} />
        <Tab.Screen name="ProfileStack" component={ProfileStack} options={{ title: 'Profile' }} />
      </Tab.Navigator>

      {currentTrack && (
        <Pressable
          style={styles.miniPlayerContainer}
          onPress={() => navigation.navigate('Player')} // Correctly typed navigation
        >
          <MiniPlayer />
        </Pressable>
      )}
    </View>
  );
};

// --- Main App Navigator (Root Stack) ---
const MainAppNavigator = () => {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="MainTabs" component={MainTabs} />
      <RootStack.Screen
        name="Player"
        component={PlayerScreen}
        options={{
          presentation: 'modal',
          gestureDirection: 'vertical',
        }}
      />
    </RootStack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.white,
    borderTopColor: COLORS.border,
    paddingBottom: SIZES.base,
    paddingTop: SIZES.base,
    height: 60,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  miniPlayerContainer: {
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
    height: 60,
  }
});

export default MainAppNavigator;