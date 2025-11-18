import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, TextInput as RNTextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { mockUsers, mockMatches } from '../../data/mockData';
import { User, Match } from '../../types';
import Swiper from 'react-native-swiper';

export const DiscoverScreen: React.FC<any> = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [displayCards, setDisplayCards] = useState(mockUsers.filter(u => u.id !== 'current-user'));
  const [swiped, setSwiped] = useState<string[]>([]);
  const [liked, setLiked] = useState<string[]>([]);

  const handleSwipe = (direction: 'left' | 'right', userId: string) => {
    setSwiped([...swiped, userId]);
    setLiked(direction === 'right' ? [...liked, userId] : liked);

    if (currentIndex < displayCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setDisplayCards([]);
    }
  };

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    const filtered = mockUsers.filter(
      (u) =>
        u.id !== 'current-user' &&
        (u.name.toLowerCase().includes(text.toLowerCase()) ||
          u.skills.some((s) => s.toLowerCase().includes(text.toLowerCase())))
    );
    setDisplayCards(filtered);
  };

  if (displayCards.length === 0 && swiped.length > 0) {
    return (
      <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>You've swiped through all profiles!</Text>
          <Text style={styles.emptySubtitle}>Liked {liked.length} professionals</Text>
          <TouchableOpacity
            style={styles.resetButton}
            onPress={() => {
              setSwiped([]);
              setLiked([]);
              setCurrentIndex(0);
              setDisplayCards(mockUsers.filter(u => u.id !== 'current-user'));
            }}
          >
            <LinearGradient colors={['#00d4ff', '#0099ff']} style={styles.gradientButton}>
              <Text style={styles.buttonText}>Discover Again</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  const currentUser = displayCards[currentIndex];

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Discover Talent</Text>
          <View style={styles.searchContainer}>
            <RNTextInput
              style={styles.searchInput}
              placeholder="Search by name or skill..."
              value={searchQuery}
              onChangeText={handleSearch}
              placeholderTextColor="#666"
            />
          </View>
        </View>

        {currentUser && (
          <View style={styles.cardContainer}>
            <View style={styles.card}>
              <Image
                source={{ uri: currentUser.avatar }}
                style={styles.cardImage}
              />
              <LinearGradient
                colors={['transparent', '#1a1a2e']}
                style={styles.cardOverlay}
              >
                <View style={styles.cardContent}>
                  <View style={styles.cardHeader}>
                    <View>
                      <Text style={styles.cardName}>{currentUser.name}</Text>
                      <Text style={styles.cardHeadline}>{currentUser.headline}</Text>
                    </View>
                    {currentUser.verified && (
                      <Text style={styles.badge}>✓</Text>
                    )}
                  </View>

                  <View style={styles.statsContainer}>
                    <View style={styles.stat}>
                      <Text style={styles.statValue}>{currentUser.rating}</Text>
                      <Text style={styles.statLabel}>Rating</Text>
                    </View>
                    <View style={styles.stat}>
                      <Text style={styles.statValue}>{currentUser.reviews}</Text>
                      <Text style={styles.statLabel}>Reviews</Text>
                    </View>
                    <View style={styles.stat}>
                      <Text style={styles.statValue}>{currentUser.completedJobs}</Text>
                      <Text style={styles.statLabel}>Jobs</Text>
                    </View>
                  </View>

                  <View style={styles.skillsContainer}>
                    {currentUser.skills.slice(0, 3).map((skill, idx) => (
                      <View key={idx} style={styles.skill}>
                        <Text style={styles.skillText}>{skill}</Text>
                      </View>
                    ))}
                  </View>

                  <Text style={styles.cardBio}>{currentUser.bio}</Text>

                  <View style={styles.locationPrice}>
                    <Text style={styles.locationText}>📍 {currentUser.city}</Text>
                    {currentUser.hourlyRate && (
                      <Text style={styles.priceText}>${currentUser.hourlyRate}/hr</Text>
                    )}
                  </View>
                </View>
              </LinearGradient>
            </View>

            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.rejectButton}
                onPress={() => handleSwipe('left', currentUser.id)}
              >
                <Text style={styles.buttonIcon}>✕</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.detailsButton}
                onPress={() => navigation.navigate('FreelancerProfile', { userId: currentUser.id })}
              >
                <Text style={styles.detailsText}>View Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.acceptButton}
                onPress={() => handleSwipe('right', currentUser.id)}
              >
                <Text style={styles.buttonIcon}>❤</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.progress}>
              <Text style={styles.progressText}>
                {currentIndex + 1} / {displayCards.length}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  searchContainer: {
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: '#0f3460',
    color: '#fff',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00d4ff30',
    fontSize: 14,
  },
  cardContainer: {
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  card: {
    height: 600,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#0f3460',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: 20,
  },
  cardContent: {
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  cardHeadline: {
    fontSize: 14,
    color: '#00d4ff',
    marginTop: 4,
  },
  badge: {
    color: '#00d4ff',
    fontSize: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    color: '#00d4ff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 4,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginVertical: 4,
  },
  skill: {
    backgroundColor: '#00d4ff15',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#00d4ff40',
  },
  skillText: {
    color: '#00d4ff',
    fontSize: 11,
    fontWeight: '600',
  },
  cardBio: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 18,
  },
  locationPrice: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  locationText: {
    color: '#aaa',
    fontSize: 12,
  },
  priceText: {
    color: '#00d4ff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 20,
  },
  rejectButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ff1744',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailsButton: {
    flex: 1,
    backgroundColor: '#0f3460',
    borderRadius: 12,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00d4ff30',
  },
  detailsText: {
    color: '#00d4ff',
    fontWeight: '600',
  },
  acceptButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00d4ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonIcon: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  progress: {
    alignItems: 'center',
    marginTop: 20,
  },
  progressText: {
    color: '#aaa',
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#aaa',
    marginBottom: 32,
    textAlign: 'center',
  },
  resetButton: {
    borderRadius: 12,
    overflow: 'hidden',
    width: '80%',
  },
  gradientButton: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
