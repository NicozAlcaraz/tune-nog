import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, SafeAreaView, TouchableOpacity, Image } from 'react-native';
// import { getNewReleases, getTrending, getFeaturedArtist } from '../../api/trackService';
import { COLORS, FONTS, SIZES } from '../../constants/theme';
import TrackCard from '../../components/shared/TrackCard';
import SectionHeader from '../../components/shared/SectionHeader';
import Icon from 'react-native-vector-icons/Feather';
import { Track, Artist } from '../../types';
import { HomeScreenProps } from '../../navigation/types';
import { MOCK_TRACKS, MOCK_ARTISTS } from '../../api/mockData';

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [newReleases, setNewReleases] = useState<Track[]>([]);
  const [trending, setTrending] = useState<Track[]>([]);
  const [featuredArtist, setFeaturedArtist] = useState<Artist | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      // Replace missing service with mock data
      setNewReleases(MOCK_TRACKS.slice(0, 10));
      setTrending(MOCK_TRACKS.slice(0, 10));
      setFeaturedArtist(MOCK_ARTISTS[0] || null);
    };
    fetchData();
  }, []);

  const renderFeaturedArtist = () => (
    featuredArtist && (
      <TouchableOpacity
        style={styles.featuredCard}
        onPress={() => navigation.navigate('ArtistProfile', { artistId: featuredArtist.id })}
      >
        <Image source={{ uri: featuredArtist.bannerPic }} style={styles.featuredImage} />
        <View style={styles.featuredOverlay}>
          <Text style={styles.featuredSubtitle}>Featured Filipino Artist</Text>
          <Text style={styles.featuredTitle}>{featuredArtist.stageName}</Text>
        </View>
      </TouchableOpacity>
    )
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.logo}>Tunog Lokal ☀️</Text>
          <Icon name="bell" size={24} color={COLORS.text} />
        </View>

        {renderFeaturedArtist()}

        <SectionHeader title="Bagong Labas" onSeeAll={() => {}} />
        <FlatList
          data={newReleases}
          renderItem={({ item }) => <TrackCard track={item} />}
          keyExtractor={(item) => item.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
        />
        {/* ... (Other sections) ... */}
      </ScrollView>
    </SafeAreaView>
  );
};

// ... (styles are the same)
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  container: {
    paddingHorizontal: SIZES.padding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SIZES.base * 2,
  },
  logo: {
    ...FONTS.h2,
    color: COLORS.text,
  },
  featuredCard: {
    height: 160,
    borderRadius: SIZES.radius,
    overflow: 'hidden',
    marginBottom: SIZES.base * 2,
    backgroundColor: COLORS.border,
  },
  featuredImage: {
    width: '100%',
    height: '100%',
  },
  featuredOverlay: {
    position: 'absolute',
    left: SIZES.padding,
    bottom: SIZES.padding,
  },
  featuredSubtitle: {
    ...FONTS.body,
    color: COLORS.white,
  },
  featuredTitle: {
    ...FONTS.h2,
    color: COLORS.white,
    marginTop: 4,
  },
  carousel: {
    paddingVertical: SIZES.base,
  },
});

export default HomeScreen;