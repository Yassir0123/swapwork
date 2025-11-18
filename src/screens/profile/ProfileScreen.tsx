import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ScrollView, FlatList } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../../context/AuthContext';
import { mockNotifications, mockStories } from '../../data/mockData';
import { Story, Notification } from '../../types';

export const ProfileScreen: React.FC<any> = ({ navigation }) => {
  const { currentUser, logout } = useAuth();
  const [selectedTab, setSelectedTab] = useState<'profile' | 'portfolio' | 'notifications'>('profile');
  const [stories] = useState<Story[]>(mockStories);
  const [notifications] = useState<Notification[]>(mockNotifications);

  if (!currentUser) {
    return (
      <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Not logged in</Text>
        </View>
      </LinearGradient>
    );
  }

  const renderStory = ({ item }: { item: Story }) => (
    <View style={styles.storyItem}>
      <Image source={{ uri: item.media }} style={styles.storyImage} />
      <View style={styles.storyOverlay}>
        <Text style={styles.storyCaption}>{item.caption}</Text>
        <Text style={styles.storyViews}>{item.viewsCount} views</Text>
      </View>
    </View>
  );

  const renderNotification = ({ item }: { item: Notification }) => (
    <View style={[styles.notificationItem, item.isRead && styles.notificationRead]}>
      <Image source={{ uri: item.triggeredBy?.avatar }} style={styles.notifAvatar} />
      <View style={styles.notifContent}>
        <Text style={styles.notifTitle}>{item.title}</Text>
        <Text style={styles.notifDescription}>{item.description}</Text>
        <Text style={styles.notifTime}>
          {new Date(item.createdAt).toLocaleTimeString()}
        </Text>
      </View>
    </View>
  );

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.headerSection}>
          <Image source={{ uri: currentUser.avatar }} style={styles.profileImage} />
          <View style={styles.profileInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{currentUser.name}</Text>
              {currentUser.verified && <Text style={styles.badge}>✓ Verified</Text>}
            </View>
            <Text style={styles.headline}>{currentUser.headline}</Text>
            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{currentUser.followers}</Text>
                <Text style={styles.statLabel}>Followers</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{currentUser.following}</Text>
                <Text style={styles.statLabel}>Following</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statValue}>{currentUser.rating}</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.bioSection}>
          <Text style={styles.bio}>{currentUser.bio}</Text>
          <Text style={styles.city}>📍 {currentUser.city}</Text>
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.editButton}>
            <LinearGradient colors={['#00d4ff', '#0099ff']} style={styles.gradientButton}>
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.shareButton}>
            <Text style={styles.shareButtonText}>Share</Text>
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {(['profile', 'portfolio', 'notifications'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, selectedTab === tab && styles.tabActive]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text style={[styles.tabText, selectedTab === tab && styles.tabTextActive]}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Profile Tab Content */}
        {selectedTab === 'profile' && (
          <View style={styles.tabContent}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Skills</Text>
              <View style={styles.skillsGrid}>
                {currentUser.skills.map((skill, idx) => (
                  <View key={idx} style={styles.skillItem}>
                    <Text style={styles.skillItemText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>About</Text>
              <Text style={styles.aboutText}>{currentUser.bio}</Text>
            </View>
          </View>
        )}

        {/* Portfolio Tab Content */}
        {selectedTab === 'portfolio' && (
          <View style={styles.tabContent}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Stories</Text>
              <FlatList
                data={stories}
                keyExtractor={(item) => item.id}
                renderItem={renderStory}
                scrollEnabled={false}
                nestedScrollEnabled={false}
              />
            </View>
          </View>
        )}

        {/* Notifications Tab Content */}
        {selectedTab === 'notifications' && (
          <View style={styles.tabContent}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
              <FlatList
                data={notifications}
                keyExtractor={(item) => item.id}
                renderItem={renderNotification}
                scrollEnabled={false}
                nestedScrollEnabled={false}
              />
            </View>
          </View>
        )}

        {/* Logout Button */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={async () => {
              await logout();
              navigation.replace('Login');
            }}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#fff',
    fontSize: 16,
  },
  headerSection: {
    flexDirection: 'row',
    padding: 20,
    paddingTop: 8,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
    borderWidth: 2,
    borderColor: '#00d4ff',
  },
  profileInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  badge: {
    color: '#00d4ff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  headline: {
    color: '#00d4ff',
    fontSize: 13,
    marginTop: 4,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 12,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  statLabel: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 2,
  },
  bioSection: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  bio: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 8,
  },
  city: {
    color: '#aaa',
    fontSize: 12,
  },
  actionButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  editButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  shareButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#00d4ff',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  shareButtonText: {
    color: '#00d4ff',
    fontWeight: 'bold',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#00d4ff15',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#00d4ff',
  },
  tabText: {
    color: '#aaa',
    fontSize: 12,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#00d4ff',
  },
  tabContent: {
    padding: 20,
    paddingBottom: 80,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillItem: {
    backgroundColor: '#00d4ff15',
    borderWidth: 1,
    borderColor: '#00d4ff40',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  skillItemText: {
    color: '#00d4ff',
    fontSize: 12,
    fontWeight: '600',
  },
  aboutText: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 18,
  },
  storyItem: {
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
  },
  storyImage: {
    width: '100%',
    height: '100%',
  },
  storyOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#00000040',
    justifyContent: 'flex-end',
    padding: 12,
  },
  storyCaption: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  storyViews: {
    color: '#ccc',
    fontSize: 11,
    marginTop: 4,
  },
  notificationItem: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#00d4ff30',
  },
  notificationRead: {
    opacity: 0.6,
    borderColor: '#00d4ff10',
  },
  notifAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  notifContent: {
    flex: 1,
  },
  notifTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
  },
  notifDescription: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 2,
  },
  notifTime: {
    color: '#666',
    fontSize: 10,
    marginTop: 4,
  },
  footer: {
    padding: 20,
  },
  logoutButton: {
    backgroundColor: '#ff1744',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
