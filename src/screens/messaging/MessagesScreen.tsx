import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Image, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { mockConversations } from '../../data/mockData';
import { Conversation } from '../../types';

export const MessagesScreen: React.FC<any> = ({ navigation }) => {
  const [conversations, setConversations] = useState(mockConversations);
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);

  const renderConversation = ({ item }: { item: Conversation }) => (
    <TouchableOpacity
      style={[styles.conversationCard, selectedConversationId === item.id && styles.conversationCardActive]}
      onPress={() => setSelectedConversationId(item.id)}
    >
      <Image
        source={{ uri: item.participants[0].avatar }}
        style={styles.conversationAvatar}
      />
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName}>{item.participants[0].name}</Text>
          <Text style={styles.conversationTime}>
            {new Date(item.lastMessageAt || item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <Text style={styles.conversationPreview} numberOfLines={1}>
          {item.lastMessage?.content || 'No messages yet'}
        </Text>
      </View>
      {item.unreadCount > 0 && (
        <View style={styles.unreadBadge}>
          <Text style={styles.unreadText}>{item.unreadCount}</Text>
        </View>
      )}
    </TouchableOpacity>
  );

  if (selectedConversationId) {
    const conversation = conversations.find((c) => c.id === selectedConversationId);
    if (conversation) {
      return (
        <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
          <View style={styles.chatHeader}>
            <TouchableOpacity onPress={() => setSelectedConversationId(null)}>
              <Text style={styles.backButton}>← Back</Text>
            </TouchableOpacity>
            <View>
              <Text style={styles.chatName}>{conversation.participants[0].name}</Text>
              <Text style={styles.chatSubtitle}>Online</Text>
            </View>
          </View>

          <View style={styles.messagesContainer}>
            <View style={styles.messageGroup}>
              <Image
                source={{ uri: conversation.participants[0].avatar }}
                style={styles.messageAvatar}
              />
              <View style={styles.messageBubble}>
                <Text style={styles.messageText}>{conversation.lastMessage?.content}</Text>
                <Text style={styles.messageTime}>2 hours ago</Text>
              </View>
            </View>
          </View>

          <View style={styles.inputArea}>
            <TextInput
              style={styles.messageInput}
              placeholder="Type a message..."
              placeholderTextColor="#666"
            />
            <TouchableOpacity style={styles.sendButton}>
              <Text style={styles.sendText}>📤</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      );
    }
  }

  return (
    <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
      </View>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        renderItem={renderConversation}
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
  },
  list: {
    paddingHorizontal: 12,
    paddingBottom: 80,
  },
  conversationCard: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00d4ff15',
  },
  conversationCardActive: {
    borderColor: '#00d4ff',
    backgroundColor: '#00d4ff10',
  },
  conversationAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  conversationName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  conversationTime: {
    color: '#aaa',
    fontSize: 11,
  },
  conversationPreview: {
    color: '#aaa',
    fontSize: 12,
  },
  unreadBadge: {
    backgroundColor: '#00d4ff',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadText: {
    color: '#1a1a2e',
    fontWeight: 'bold',
    fontSize: 12,
  },
  chatHeader: {
    backgroundColor: '#0f3460',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#00d4ff15',
  },
  backButton: {
    color: '#00d4ff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  chatName: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  chatSubtitle: {
    color: '#aaa',
    fontSize: 11,
  },
  messagesContainer: {
    flex: 1,
    padding: 16,
  },
  messageGroup: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  messageAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  messageBubble: {
    backgroundColor: '#0f3460',
    borderRadius: 12,
    padding: 12,
    maxWidth: '70%',
    borderWidth: 1,
    borderColor: '#00d4ff20',
  },
  messageText: {
    color: '#fff',
    fontSize: 13,
  },
  messageTime: {
    color: '#aaa',
    fontSize: 10,
    marginTop: 4,
  },
  inputArea: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#00d4ff15',
  },
  messageInput: {
    flex: 1,
    backgroundColor: '#0f3460',
    color: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#00d4ff30',
    fontSize: 13,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#00d4ff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendText: {
    fontSize: 20,
  },
});
