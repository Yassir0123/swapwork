import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { mockUsers } from '../../data/mockData';
import { User } from '../../types';

export const FreelancerProfileScreen: React.FC<any> = ({ route, navigation }) => {
  const { userId } = route.params;
  const freelancer = mockUsers.find((u) => u.id === userId);
  const [isFollowing, setIsFollowing] = useState(false);

  if (!freelancer) {
    return (
      <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
        <Text style={styles.errorText}>Freelancer not found</Text>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.profileSection}>
          <Image source={{ uri: freelancer.avatar }} style={styles.profileImage} />

          <View style={styles.profileHeader}>
            <View style={styles.nameSection}>
              <Text style={styles.name}>{freelancer.name}</Text>
              {freelancer.verified && <Text style={styles.verifiedBadge}>✓</Text>}
            </View>
            <Text style={styles.headline}>{freelancer.headline}</Text>
          </View>

          {freelancer.badge && (
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeText}>
                {freelancer.badge === 'top_rated' ? '⭐ Top Rated' : '🚀 Rising Talent'}
              </Text>
            </View>
          )}

          <View style={styles.statsContainer}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{freelancer.rating}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{freelancer.reviews}</Text>
              <Text style={styles.statLabel}>Reviews</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{freelancer.completedJobs}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>{freelancer.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.hireButton}
            onPress={() => navigation.navigate('Messages')}
          >
            <LinearGradient colors={['#00d4ff', '#0099ff']} style={styles.gradientButton}>
              <Text style={styles.hireText}>Message Now</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.followButton, isFollowing && styles.followButtonActive]}
            onPress={() => setIsFollowing(!isFollowing)}
          >
            <Text style={[styles.followText, isFollowing && styles.followTextActive]}>
              {isFollowing ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.bio}>{freelancer.bio}</Text>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Location:</Text>
            <Text style={styles.detailValue}>{freelancer.city}</Text>
          </View>

          {freelancer.hourlyRate && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Hourly Rate:</Text>
              <Text style={styles.detailValue}>${freelancer.hourlyRate}/hr</Text>
            </View>
          )}

          {freelancer.responseTime && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Response Time:</Text>
              <Text style={styles.detailValue}>{freelancer.responseTime} hours</Text>
            </View>
          )}
        </View>

        <View style={styles.skillsSection}>
          <Text style={styles.sectionTitle}>Skills</Text>
          <View style={styles.skillsList}>
            {freelancer.skills.map((skill, idx) => (
              <View key={idx} style={styles.skillBadge}>
                <Text style={styles.skillBadgeText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {freelancer.portfolio && freelancer.portfolio.length > 0 && (
          <View style={styles.portfolioSection}>
            <Text style={styles.sectionTitle}>Portfolio</Text>
            {freelancer.portfolio.map((project) => (
              <View key={project.id} style={styles.portfolioItem}>
                <Image
                  source={{ uri: project.image }}
                  style={styles.portfolioImage}
                />
                <View style={styles.portfolioContent}>
                  <Text style={styles.projectTitle}>{project.title}</Text>
                  <Text style={styles.projectDescription}>{project.description}</Text>
                  <View style={styles.projectMeta}>
                    <Text style={styles.projectCategory}>{project.category}</Text>
                    <Text style={styles.projectDate}>{project.completionDate}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={styles.reviewsSection}>
          <Text style={styles.sectionTitle}>Recent Reviews</Text>
          <View style={styles.reviewItem}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewAuthor}>Happy Client</Text>
              <Text style={styles.reviewRating}>⭐⭐⭐⭐⭐</Text>
            </View>
            <Text style={styles.reviewText}>
              Outstanding work! Professional, creative, and delivered exactly what we needed.
            </Text>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    paddingTop: 8,
  },
  backButton: {
    color: '#00d4ff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#00d4ff',
    marginBottom: 16,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },
  nameSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  verifiedBadge: {
    fontSize: 20,
    color: '#00d4ff',
  },
  headline: {
    color: '#00d4ff',
    fontSize: 14,
    marginTop: 8,
    fontWeight: '500',
  },
  badgeContainer: {
    backgroundColor: '#ffc10715',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#ffc10740',
  },
  badgeText: {
    color: '#ffc107',
    fontWeight: 'bold',
    fontSize: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
  },
  statBox: {
    alignItems: 'center',
  },
  statValue: {
    color: '#00d4ff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  hireButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  hireText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  followButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#00d4ff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  followButtonActive: {
    backgroundColor: '#00d4ff20',
  },
  followText: {
    color: '#00d4ff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  followTextActive: {
    color: '#00d4ff',
  },
  infoSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  bio: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#00d4ff10',
  },
  detailLabel: {
    color: '#aaa',
    fontSize: 13,
  },
  detailValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  skillsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  skillsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillBadge: {
    backgroundColor: '#00d4ff15',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#00d4ff40',
  },
  skillBadgeText: {
    color: '#00d4ff',
    fontSize: 12,
    fontWeight: '600',
  },
  portfolioSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  portfolioItem: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#00d4ff15',
  },
  portfolioImage: {
    width: '100%',
    height: 180,
  },
  portfolioContent: {
    padding: 12,
  },
  projectTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 4,
  },
  projectDescription: {
    color: '#ccc',
    fontSize: 12,
    marginBottom: 8,
    lineHeight: 16,
  },
  projectMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  projectCategory: {
    color: '#00d4ff',
    fontSize: 11,
    fontWeight: '600',
  },
  projectDate: {
    color: '#aaa',
    fontSize: 11,
  },
  reviewsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  reviewItem: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#00d4ff15',
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewAuthor: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  reviewRating: {
    fontSize: 12,
  },
  reviewText: {
    color: '#ccc',
    fontSize: 12,
    lineHeight: 16,
  },
  errorText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 20,
  },
});
