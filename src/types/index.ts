export interface User {
  id: string;
  name: string;
  email: string;
  userType: 'client' | 'freelancer';
  avatar: string;
  headline: string;
  bio: string;
  city: string;
  rating: number;
  reviews: number;
  skills: string[];
  hourlyRate?: number;
  responseTime?: number;
  completedJobs?: number;
  verified: boolean;
  badge?: 'top_rated' | 'rising_talent';
  portfolio?: PortfolioProject[];
  followers?: number;
  following?: number;
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  image: string;
  thumbnail: string;
  category: string;
  completionDate: string;
  images: string[];
}

export interface Post {
  id: string;
  authorId: string;
  author?: User;
  postType: 'job_offer' | 'portfolio';
  title: string;
  description: string;
  category: string;
  images: string[];
  budgetMin?: number;
  budgetMax?: number;
  location: string;
  urgency?: 'today' | 'this_week' | 'flexible';
  skills?: string[];
  likesCount: number;
  commentsCount: number;
  bidsCount: number;
  allowComments: boolean;
  allowBids: boolean;
  expirationDate?: string;
  createdAt: string;
  liked?: boolean;
  comments?: Comment[];
  bids?: Bid[];
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  author?: User;
  content: string;
  suggestedPrice?: number;
  likesCount: number;
  createdAt: string;
}

export interface Bid {
  id: string;
  postId: string;
  bidderId: string;
  bidder?: User;
  bidAmount: number;
  deliveryTime: number;
  description: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Match {
  id: string;
  freelancerId: string;
  freelancer: User;
  compatibilityScore: number;
  swipeAction: 'right' | 'left';
  isMutual: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  messageType: 'text' | 'image' | 'voice';
  mediaUrl?: string;
  readAt?: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  participantIds: string[];
  participants: User[];
  lastMessage?: Message;
  lastMessageAt?: string;
  unreadCount: number;
  createdAt: string;
}

export interface Story {
  id: string;
  creatorId: string;
  creator?: User;
  media: string;
  mediaType: 'image' | 'video';
  caption?: string;
  visibility: 'followers' | 'public';
  viewsCount: number;
  expiresAt: string;
  createdAt: string;
  viewed?: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  triggeredById: string;
  triggeredBy?: User;
  notificationType: 'new_bid' | 'new_comment' | 'match' | 'message' | 'story' | 'follower' | 'post_expired' | 'review';
  title: string;
  description?: string;
  relatedId?: string;
  isRead: boolean;
  createdAt: string;
}

export interface AuthContext {
  currentUser: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, userData: Partial<User>) => Promise<void>;
  logout: () => Promise<void>;
}
