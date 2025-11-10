import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import PagerView from 'react-native-pager-view';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import PrimaryButton from '../../components/common/PrimaryButton';
import OutlineButton from '../../components/common/OutlineButton';
import { OnboardingScreenProps } from '../../navigation/types';

// ... (slides array is the same)

const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>Tunog Lokal ☀️</Text>
      </View>
      {/* ... (PagerView with slides) ... */}
      <View style={styles.buttonContainer}>
        <PrimaryButton title="Sign Up" onPress={() => navigation.navigate('SignUp')} />
        <OutlineButton
          title="Log In"
          onPress={() => navigation.navigate('Login')}
          style={{ marginTop: SIZES.base }}
        />
      </View>
    </SafeAreaView>
  );
};

// ... (styles are the same)
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SIZES.padding,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: SIZES.base * 2,
    marginBottom: SIZES.base * 4,
  },
  logo: {
    ...FONTS.h1,
    color: COLORS.text,
  },
  buttonContainer: {
    marginTop: 'auto',
  },
});

export default OnboardingScreen;