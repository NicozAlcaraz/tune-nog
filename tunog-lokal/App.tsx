import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { AuthProvider } from './src/contexts/AuthContext';
import { PlayerProvider } from './src/contexts/PlayerContext';
import AppNavigator from './src/navigation/AppNavigator';
import { COLORS } from './src/constants/theme';

const App = () => {
  return (
    <NavigationContainer>
      <AuthProvider>
        <PlayerProvider>
          <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
          <AppNavigator />
        </PlayerProvider>
      </AuthProvider>
    </NavigationContainer>
  );
};

export default App;