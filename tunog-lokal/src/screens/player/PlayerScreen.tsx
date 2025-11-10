import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, SafeAreaView, TouchableOpacity } from 'react-native';
import { usePlayer } from '../../hooks/usePlayer';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import Icon from 'react-native-vector-icons/Feather';
import Slider from '@react-native-community/slider';
import { PlayerScreenProps } from '../../navigation/types';
// import PrimaryButton from '../../components/common/PrimaryButton';

const PlayerScreen: React.FC<PlayerScreenProps> = ({ navigation }) => {
  const { currentTrack, isPlaying, pauseTrack, resumeTrack } = usePlayer();
  const [progress, setProgress] = useState(0.3); // Mock
  const [isLiked, setIsLiked] = useState(false);

  if (!currentTrack) {
    // This case should ideally not be reachable if player is launched
    return <SafeAreaView style={styles.container}><Text>Error</Text></SafeAreaView>;
  }

  const onPlayPause = () => {
    if (isPlaying) pauseTrack();
    else resumeTrack();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="chevron-down" size={26} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Now Playing</Text>
        <Icon name="more-horizontal" size={26} color={COLORS.text} />
      </View>

      <View style={styles.artworkContainer}>
        <Image source={{ uri: currentTrack.coverArt }} style={styles.artwork} />
      </View>

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{currentTrack.title}</Text>
        <Text style={styles.artist} numberOfLines={1}>{currentTrack.artistName}</Text>
      </View>

      <View style={styles.sliderContainer}>
        <Slider
          value={progress}
          onValueChange={setProgress}
          minimumValue={0}
          maximumValue={1}
          minimumTrackTintColor={COLORS.accent}
          maximumTrackTintColor={COLORS.border}
          thumbTintColor={COLORS.accent}
        />
        <View style={styles.timeRow}>
          <Text style={styles.timeText}>{formatTime(progress * currentTrack.duration)}</Text>
          <Text style={styles.timeText}>{formatTime(currentTrack.duration)}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <Icon name="skip-back" size={28} color={COLORS.text} />
        <TouchableOpacity onPress={onPlayPause} style={styles.playButton}>
          <Icon name={isPlaying ? 'pause' : 'play'} size={32} color={COLORS.white} />
        </TouchableOpacity>
        <Icon name="skip-forward" size={28} color={COLORS.text} />
      </View>

      <View style={styles.footerRow}>
        <TouchableOpacity onPress={() => setIsLiked((v) => !v)}>
          <Icon name={isLiked ? 'heart' : 'heart'} size={22} color={isLiked ? COLORS.accent : COLORS.text} />
        </TouchableOpacity>
        <Icon name="download" size={22} color={COLORS.text} />
        <Icon name="share-2" size={22} color={COLORS.text} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: SIZES.padding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SIZES.base * 2,
  },
  headerTitle: {
    ...FONTS.h3,
    color: COLORS.textSecondary,
  },
  artworkContainer: {
    alignItems: 'center',
    marginTop: SIZES.base * 2,
  },
  artwork: {
    width: '90%',
    aspectRatio: 1,
    borderRadius: SIZES.radius,
    backgroundColor: COLORS.border,
  },
  info: {
    alignItems: 'center',
    marginTop: SIZES.base * 2,
  },
  title: {
    ...FONTS.h2,
    color: COLORS.text,
  },
  artist: {
    ...FONTS.body,
    color: COLORS.textSecondary,
    marginTop: 4,
  },
  sliderContainer: {
    marginTop: SIZES.base * 2,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeText: {
    ...FONTS.body,
    color: COLORS.textSecondary,
  },
  controls: {
    marginTop: SIZES.base * 3,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  playButton: {
    backgroundColor: COLORS.accent,
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    marginTop: SIZES.base * 3,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});

export default PlayerScreen;