import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Image, ScrollView, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { mockPosts, mockUsers } from '../../data/mockData';
import { Post, Comment, Bid } from '../../types';

export const PostsScreen: React.FC<any> = ({ navigation }) => {
  const [posts, setPosts] = useState<Post[]>(mockPosts);
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [bidAmount, setBidAmount] = useState('');
  const [activeTabPost, setActiveTabPost] = useState<string | null>(null);

  const toggleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          return {
            ...p,
            liked: !p.liked,
            likesCount: p.liked ? p.likesCount - 1 : p.likesCount + 1,
          };
        }
        return p;
      })
    );
  };

  const addComment = (postId: string) => {
    if (!commentText.trim()) return;

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const newComment: Comment = {
            id: `c${Date.now()}`,
            postId,
            authorId: 'current-user',
            author: mockUsers[0],
            content: commentText,
            likesCount: 0,
            createdAt: new Date().toISOString(),
          };
          return {
            ...p,
            comments: [...(p.comments || []), newComment],
            commentsCount: p.commentsCount + 1,
          };
        }
        return p;
      })
    );

    setCommentText('');
  };

  const addBid = (postId: string) => {
    if (!bidAmount.trim()) return;

    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId) {
          const newBid: Bid = {
            id: `b${Date.now()}`,
            postId,
            bidderId: 'current-user',
            bidder: mockUsers[0],
            bidAmount: parseFloat(bidAmount),
            deliveryTime: 5,
            description: 'I can deliver this on time',
            status: 'pending',
            createdAt: new Date().toISOString(),
          };
          return {
            ...p,
            bids: [...(p.bids || []), newBid],
            bidsCount: p.bidsCount + 1,
          };
        }
        return p;
      })
    );

    setBidAmount('');
  };

  const renderPost = ({ item }: { item: Post }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image source={{ uri: item.author?.avatar }} style={styles.authorAvatar} />
        <View style={styles.authorInfo}>
          <Text style={styles.authorName}>{item.author?.name}</Text>
          <Text style={styles.postTime}>
            {new Date(item.createdAt).toLocaleDateString()}
          </Text>
        </View>
        {item.postType === 'job_offer' && (
          <View style={styles.postTypeBadge}>
            <Text style={styles.postTypeText}>JOB</Text>
          </View>
        )}
      </View>

      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postDescription}>{item.description}</Text>

      {item.images && item.images.length > 0 && (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagesScroll}>
          {item.images.map((img, idx) => (
            <Image key={idx} source={{ uri: img }} style={styles.postImage} />
          ))}
        </ScrollView>
      )}

      {item.postType === 'job_offer' && (
        <View style={styles.jobDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Budget:</Text>
            <Text style={styles.detailValue}>${item.budgetMin} - ${item.budgetMax}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Urgency:</Text>
            <View style={styles.urgencyBadge}>
              <Text style={styles.urgencyText}>{item.urgency}</Text>
            </View>
          </View>
        </View>
      )}

      {item.skills && item.skills.length > 0 && (
        <View style={styles.skillsContainer}>
          {item.skills.map((skill, idx) => (
            <View key={idx} style={styles.skillBadge}>
              <Text style={styles.skillBadgeText}>{skill}</Text>
            </View>
          ))}
        </View>
      )}

      <View style={styles.interactions}>
        <TouchableOpacity
          style={styles.interactionButton}
          onPress={() => toggleLike(item.id)}
        >
          <Text style={styles.interactionIcon}>{item.liked ? '❤' : '🤍'}</Text>
          <Text style={styles.interactionCount}>{item.likesCount}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.interactionButton}
          onPress={() => setExpandedPostId(expandedPostId === item.id ? null : item.id)}
        >
          <Text style={styles.interactionIcon}>💬</Text>
          <Text style={styles.interactionCount}>{item.commentsCount}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.interactionButton}>
          <Text style={styles.interactionIcon}>🏷️</Text>
          <Text style={styles.interactionCount}>{item.bidsCount}</Text>
        </TouchableOpacity>
      </View>

      {expandedPostId === item.id && (
        <View style={styles.expandedSection}>
          {item.allowComments && (
            <View style={styles.commentSection}>
              <Text style={styles.sectionTitle}>Comments</Text>
              {item.comments && item.comments.length > 0 && (
                <View style={styles.commentsList}>
                  {item.comments.map((comment) => (
                    <View key={comment.id} style={styles.comment}>
                      <Image source={{ uri: comment.author?.avatar }} style={styles.commentAvatar} />
                      <View style={styles.commentContent}>
                        <Text style={styles.commentAuthor}>{comment.author?.name}</Text>
                        <Text style={styles.commentText}>{comment.content}</Text>
                        {comment.suggestedPrice && (
                          <Text style={styles.suggestedPrice}>Suggested: ${comment.suggestedPrice}</Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              )}

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.commentInput}
                  placeholder="Add a comment..."
                  value={commentText}
                  onChangeText={setCommentText}
                  placeholderTextColor="#666"
                  multiline
                />
                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={() => addComment(item.id)}
                >
                  <Text style={styles.sendButtonText}>Send</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {item.allowBids && (
            <View style={styles.bidsSection}>
              <Text style={styles.sectionTitle}>Bids</Text>
              {item.bids && item.bids.length > 0 && (
                <View style={styles.bidsList}>
                  {item.bids.map((bid) => (
                    <View key={bid.id} style={styles.bidCard}>
                      <View style={styles.bidHeader}>
                        <Image source={{ uri: bid.bidder?.avatar }} style={styles.bidAvatar} />
                        <View style={styles.bidInfo}>
                          <Text style={styles.bidderName}>{bid.bidder?.name}</Text>
                          <Text style={styles.bidAmount}>${bid.bidAmount}</Text>
                        </View>
                        <View style={styles.bidStatus}>
                          <Text style={styles.bidStatusText}>{bid.status}</Text>
                        </View>
                      </View>
                      <Text style={styles.bidDescription}>{bid.description}</Text>
                    </View>
                  ))}
                </View>
              )}

              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.bidInput}
                  placeholder="Enter your bid amount..."
                  value={bidAmount}
                  onChangeText={setBidAmount}
                  placeholderTextColor="#666"
                  keyboardType="decimal-pad"
                />
                <TouchableOpacity
                  style={styles.sendButton}
                  onPress={() => addBid(item.id)}
                >
                  <Text style={styles.sendButtonText}>Place Bid</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      )}
    </View>
  );

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <View style={styles.headerTop}>
        <Text style={styles.title}>Job Marketplace</Text>
        <TouchableOpacity
          style={styles.createButton}
          onPress={() => navigation.navigate('CreatePost')}
        >
          <Text style={styles.createButtonText}>+ Post</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  createButton: {
    backgroundColor: '#00d4ff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  createButtonText: {
    color: '#1a1a2e',
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 12,
    paddingBottom: 100,
  },
  postCard: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#00d4ff15',
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  authorAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 12,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  postTime: {
    color: '#aaa',
    fontSize: 11,
  },
  postTypeBadge: {
    backgroundColor: '#00d4ff15',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  postTypeText: {
    color: '#00d4ff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  postDescription: {
    color: '#ccc',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  imagesScroll: {
    marginBottom: 12,
  },
  postImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginRight: 8,
  },
  jobDetails: {
    backgroundColor: '#16213e',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    color: '#aaa',
    fontSize: 12,
  },
  detailValue: {
    color: '#00d4ff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  urgencyBadge: {
    backgroundColor: '#ff9800',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  urgencyText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  skillBadge: {
    backgroundColor: '#00d4ff15',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00d4ff40',
  },
  skillBadgeText: {
    color: '#00d4ff',
    fontSize: 11,
    fontWeight: '600',
  },
  interactions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#00d4ff15',
  },
  interactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  interactionIcon: {
    fontSize: 16,
  },
  interactionCount: {
    color: '#aaa',
    fontSize: 12,
  },
  expandedSection: {
    marginTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#00d4ff15',
    paddingTop: 16,
  },
  commentSection: {
    marginBottom: 16,
  },
  bidsSection: {
    marginBottom: 8,
  },
  sectionTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    marginBottom: 12,
  },
  commentsList: {
    marginBottom: 12,
  },
  comment: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  commentAuthor: {
    color: '#00d4ff',
    fontWeight: '600',
    fontSize: 12,
  },
  commentText: {
    color: '#ccc',
    fontSize: 12,
    marginTop: 4,
    lineHeight: 16,
  },
  suggestedPrice: {
    color: '#ffd700',
    fontSize: 11,
    marginTop: 4,
    fontWeight: '600',
  },
  bidsList: {
    marginBottom: 12,
  },
  bidCard: {
    backgroundColor: '#16213e',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
  },
  bidHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  bidAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  bidInfo: {
    flex: 1,
  },
  bidderName: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  bidAmount: {
    color: '#00d4ff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  bidStatus: {
    backgroundColor: '#ffc10730',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  bidStatusText: {
    color: '#ffc107',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bidDescription: {
    color: '#aaa',
    fontSize: 11,
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  commentInput: {
    flex: 1,
    backgroundColor: '#16213e',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
    fontSize: 12,
    borderWidth: 1,
    borderColor: '#00d4ff30',
  },
  bidInput: {
    flex: 1,
    backgroundColor: '#16213e',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
    fontSize: 12,
    borderWidth: 1,
    borderColor: '#00d4ff30',
  },
  sendButton: {
    backgroundColor: '#00d4ff',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'center',
  },
  sendButtonText: {
    color: '#1a1a2e',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
