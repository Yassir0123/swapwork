import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Image, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { mockUsers } from '../../data/mockData';
import { User } from '../../types';

export const BrowseScreen: React.FC<any> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'rating' | 'price' | 'recent'>('rating');

  const allSkills = Array.from(new Set(mockUsers.flatMap((u) => u.skills)));

  let filtered = mockUsers.filter((u) => u.id !== 'current-user');

  if (searchQuery) {
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.headline.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  if (selectedSkill) {
    filtered = filtered.filter((u) => u.skills.includes(selectedSkill));
  }

  filtered = filtered.sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price') return (a.hourlyRate || 0) - (b.hourlyRate || 0);
    return new Date(b.id).getTime() - new Date(a.id).getTime();
  });

  const renderFreelancer = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('FreelancerProfile', { userId: item.id })}
    >
      <Image source={{ uri: item.avatar }} style={styles.avatar} />
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.name}>{item.name}</Text>
          {item.badge && <Text style={styles.badge}>{item.badge === 'top_rated' ? '⭐' : '🚀'}</Text>}
        </View>
        <Text style={styles.headline}>{item.headline}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>★ {item.rating}</Text>
          <Text style={styles.reviews}>({item.reviews})</Text>
        </View>
        <View style={styles.skillsRow}>
          {item.skills.slice(0, 2).map((skill, idx) => (
            <View key={idx} style={styles.skillTag}>
              <Text style={styles.skillTagText}>{skill}</Text>
            </View>
          ))}
          {item.skills.length > 2 && (
            <Text style={styles.moreSkills}>+{item.skills.length - 2}</Text>
          )}
        </View>
        <View style={styles.footer}>
          <Text style={styles.location}>📍 {item.city}</Text>
          {item.hourlyRate && <Text style={styles.price}>${item.hourlyRate}/hr</Text>}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Browse Talent</Text>

        <View style={styles.searchBox}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search freelancers..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor="#666"
          />
        </View>

        <View style={styles.filters}>
          <TouchableOpacity
            style={[styles.filterButton, sortBy === 'rating' && styles.filterButtonActive]}
            onPress={() => setSortBy('rating')}
          >
            <Text style={[styles.filterText, sortBy === 'rating' && styles.filterTextActive]}>Top Rated</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, sortBy === 'price' && styles.filterButtonActive]}
            onPress={() => setSortBy('price')}
          >
            <Text style={[styles.filterText, sortBy === 'price' && styles.filterTextActive]}>Budget</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={allSkills}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.skillFilter, selectedSkill === item && styles.skillFilterActive]}
              onPress={() => setSelectedSkill(selectedSkill === item ? null : item)}
            >
              <Text style={[styles.skillFilterText, selectedSkill === item && styles.skillFilterTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
          style={styles.skillFilters}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderFreelancer}
        contentContainerStyle={styles.list}
        scrollEnabled={true}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  searchBox: {
    marginBottom: 16,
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
  filters: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#00d4ff30',
    backgroundColor: 'transparent',
  },
  filterButtonActive: {
    backgroundColor: '#00d4ff20',
    borderColor: '#00d4ff',
  },
  filterText: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#00d4ff',
  },
  skillFilters: {
    marginBottom: 12,
  },
  skillFilter: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#0f3460',
    borderWidth: 1,
    borderColor: '#00d4ff30',
    marginRight: 8,
  },
  skillFilterActive: {
    backgroundColor: '#00d4ff20',
    borderColor: '#00d4ff',
  },
  skillFilterText: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '600',
  },
  skillFilterTextActive: {
    color: '#00d4ff',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#00d4ff15',
    flexDirection: 'row',
  },
  avatar: {
    width: 100,
    height: 120,
  },
  cardContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  badge: {
    fontSize: 14,
  },
  headline: {
    fontSize: 12,
    color: '#00d4ff',
    marginTop: 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    color: '#ffd700',
    fontSize: 12,
    fontWeight: 'bold',
  },
  reviews: {
    color: '#aaa',
    fontSize: 11,
  },
  skillsRow: {
    flexDirection: 'row',
    gap: 4,
    flexWrap: 'wrap',
    marginTop: 6,
  },
  skillTag: {
    backgroundColor: '#00d4ff15',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  skillTagText: {
    color: '#00d4ff',
    fontSize: 10,
  },
  moreSkills: {
    color: '#aaa',
    fontSize: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  location: {
    color: '#aaa',
    fontSize: 11,
  },
  price: {
    color: '#00d4ff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
