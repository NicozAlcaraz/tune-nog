import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Feather';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import { usePlayer } from '../../hooks/usePlayer';
import { Track } from '../../types';
import { RootStackParamList } from '../../navigation/types'; // Use Root for modal/cross-stack navigation

type TrackCardNavigationProp = StackNavigationProp<RootStackParamList>;

interface TrackCardProps {
  track: Track;
  containerStyle?: ViewStyle;
}

const TrackCard: React.FC<TrackCardProps> = ({ track, containerStyle }) => {
  const navigation = useNavigation<TrackCardNavigationProp>();
  const { playTrack } = usePlayer();

  const onPlay = () => {
    playTrack(track);
  };

  const onGoToArtist = () => {
    // We navigate on the root stack, but to a screen inside a nested stack
    // This requires 'navigate' to have the stack name first.
    navigation.navigate('MainTabs', {
      screen: 'HomeStack', // Or whichever stack is appropriate
      params: {
        screen: 'ArtistProfile',
        params: { artistId: track.artistId },
      },
    });
  };

  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity onPress={onPlay} style={styles.imageContainer}>
        <Image source={{ uri: track.coverArt }} style={styles.image} />
        <View style={styles.playOverlay}>
          <Icon name="play-circle" size={36} color={COLORS.white} />
        </View>
      </TouchableOpacity>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={1}>{track.title}</Text>
        <TouchableOpacity onPress={onGoToArtist}>
          <Text style={styles.artist} numberOfLines={1}>{track.artistName}</Text>
        </TouchableOpacity>
      </View>
      {/* ... (Menu button) ... */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 160,
    marginRight: SIZES.base * 2,
  },
  imageContainer: {
    width: 160,
    height: 160,
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    backgroundColor: COLORS.border,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    position: 'absolute',
    right: SIZES.base,
    bottom: SIZES.base,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 999,
  },
  info: {
    marginTop: SIZES.base,
  },
  title: {
    ...FONTS.h3,
    color: COLORS.text,
  },
  artist: {
    ...FONTS.body,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
});

export default TrackCard;