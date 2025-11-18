'use client';

import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';

const SkillmatchLanding = () => {
  return (
    <div style={styles.container}>
      <div style={styles.gradient}>
        <div style={styles.content}>
          <div style={styles.header}>
            <h1 style={styles.title}>Skillmatch</h1>
            <p style={styles.subtitle}>Tinder × Upwork Marketplace App</p>
          </div>

          <div style={styles.infoSection}>
            <h2 style={styles.sectionTitle}>React Native App - Complete Build</h2>
            <p style={styles.description}>
              This is a fully-functional React Native mobile application. The preview environment is web-based, 
              but the complete source code is ready for mobile deployment.
            </p>
          </div>

          <div style={styles.featuresGrid}>
            <div style={styles.featureCard}>
              <span style={styles.featureIcon}>💫</span>
              <h3 style={styles.featureTitle}>Discover</h3>
              <p style={styles.featureDesc}>Tinder-style swiping with compatibility scoring</p>
            </div>

            <div style={styles.featureCard}>
              <span style={styles.featureIcon}>👥</span>
              <h3 style={styles.featureTitle}>Browse</h3>
              <p style={styles.featureDesc}>Search & filter freelancers by skills</p>
            </div>

            <div style={styles.featureCard}>
              <span style={styles.featureIcon}>📋</span>
              <h3 style={styles.featureTitle}>Jobs</h3>
              <p style={styles.featureDesc}>Job posts with bidding & comments</p>
            </div>

            <div style={styles.featureCard}>
              <span style={styles.featureIcon}>💬</span>
              <h3 style={styles.featureTitle}>Messaging</h3>
              <p style={styles.featureDesc}>Real-time chat between users</p>
            </div>

            <div style={styles.featureCard}>
              <span style={styles.featureIcon}>📸</span>
              <h3 style={styles.featureTitle}>Stories</h3>
              <p style={styles.featureDesc}>Instagram-style temporary content</p>
            </div>

            <div style={styles.featureCard}>
              <span style={styles.featureIcon}>👤</span>
              <h3 style={styles.featureTitle}>Profiles</h3>
              <p style={styles.featureDesc}>Complete freelancer portfolios</p>
            </div>
          </div>

          <div style={styles.techStack}>
            <h2 style={styles.sectionTitle}>Tech Stack</h2>
            <div style={styles.techList}>
              <span style={styles.techBadge}>React Native</span>
              <span style={styles.techBadge}>Expo</span>
              <span style={styles.techBadge}>React Navigation</span>
              <span style={styles.techBadge}>TypeScript</span>
              <span style={styles.techBadge}>Context API</span>
              <span style={styles.techBadge}>Static Mock Data</span>
            </div>
          </div>

          <div style={styles.getStarted}>
            <h2 style={styles.sectionTitle}>Get Started</h2>
            <div style={styles.codeBlock}>
              <pre style={styles.code}>
{`# Install dependencies
npm install

# Start the app
npm start

# Run on iOS
npm run ios

# Run on Android  
npm run android

# Run on Web (experimental)
npm run web`}
              </pre>
            </div>
          </div>

          <div style={styles.testCredentials}>
            <h2 style={styles.sectionTitle}>Test Credentials</h2>
            <div style={styles.credentialBox}>
              <p><strong>Email:</strong> you@example.com</p>
              <p><strong>Password:</strong> password</p>
              <p style={styles.note}>Auto-login enabled for demo purposes</p>
            </div>
          </div>

          <div style={styles.features}>
            <h2 style={styles.sectionTitle}>Key Features</h2>
            <ul style={styles.featureList}>
              <li>✅ Complete authentication flow (login/signup)</li>
              <li>✅ Tinder-style profile swiping with compatibility scores</li>
              <li>✅ Browse talent with advanced filters and sorting</li>
              <li>✅ Job marketplace with posts, comments, and bidding</li>
              <li>✅ Real-time messaging between clients and freelancers</li>
              <li>✅ Instagram-style stories (temporary content, followers-only)</li>
              <li>✅ Complete freelancer profiles with portfolios and reviews</li>
              <li>✅ Notification system with activity tracking</li>
              <li>✅ Follow/unfollow system for providers</li>
              <li>✅ Fully static with mock data (no backend needed)</li>
              <li>✅ Dark theme with modern cyan/blue design</li>
              <li>✅ Smooth animations and polished interactions</li>
            </ul>
          </div>

          <div style={styles.mockData}>
            <h2 style={styles.sectionTitle}>Included Mock Data</h2>
            <div style={styles.dataGrid}>
              <div style={styles.dataItem}>
                <strong>6 Freelancers</strong>
                <p>Photographers, designers, developers, videographers, writers, marketers</p>
              </div>
              <div style={styles.dataItem}>
                <strong>4 Job Posts</strong>
                <p>Portfolio pieces and job offers with complete details</p>
              </div>
              <div style={styles.dataItem}>
                <strong>2 Conversations</strong>
                <p>Sample messages between clients and freelancers</p>
              </div>
              <div style={styles.dataItem}>
                <strong>2 Stories</strong>
                <p>Sample stories from freelancers with views</p>
              </div>
              <div style={styles.dataItem}>
                <strong>3 Notifications</strong>
                <p>Bids, messages, and follower notifications</p>
              </div>
              <div style={styles.dataItem}>
                <strong>Full Interactions</strong>
                <p>All features fully functional with local state management</p>
              </div>
            </div>
          </div>

          <div style={styles.codeStructure}>
            <h2 style={styles.sectionTitle}>Project Structure</h2>
            <div style={styles.structureBox}>
              <pre style={styles.code}>
{`src/
├── screens/
│   ├── auth/
│   │   ├── LoginScreen.tsx
│   │   └── SignupScreen.tsx
│   ├── discover/
│   │   └── DiscoverScreen.tsx (Swipe interface)
│   ├── browse/
│   │   └── BrowseScreen.tsx (Search & filter)
│   ├── posts/
│   │   └── PostsScreen.tsx (Job marketplace)
│   ├── messaging/
│   │   └── MessagesScreen.tsx (Chat)
│   └── profile/
│       ├── ProfileScreen.tsx (User profile)
│       └── FreelancerProfileScreen.tsx
├── context/
│   └── AuthContext.tsx
├── types/
│   └── index.ts
└── data/
    └── mockData.ts

App.tsx (Main app with navigation)
app.json (Configuration)
package.json (Dependencies)`}
              </pre>
            </div>
          </div>

          <div style={styles.nextSteps}>
            <h2 style={styles.sectionTitle}>Next Steps</h2>
            <ol style={styles.stepsList}>
              <li>Download the code or clone from GitHub</li>
              <li>Run <code style={styles.inline}>npm install</code> to install dependencies</li>
              <li>Run <code style={styles.inline}>npm start</code> to start Expo</li>
              <li>Use Expo Go app on your phone or run in iOS/Android simulator</li>
              <li>Login automatically (already connected)</li>
              <li>Explore all features: swipe, browse, post jobs, message, view stories</li>
              <li>Replace mock data with real API calls as needed</li>
            </ol>
          </div>

          <div style={styles.footer}>
            <p style={styles.footerText}>
              Skillmatch - A modern marketplace connecting clients with top freelance talent
            </p>
            <p style={styles.footerSubtext}>
              Built with React Native, Expo, and TypeScript
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    width: '100%',
    background: '#1a1a2e',
  },
  gradient: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
    padding: '40px 20px',
  },
  content: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '60px',
    paddingTop: '20px',
  },
  title: {
    fontSize: '56px',
    fontWeight: 'bold',
    color: '#00d4ff',
    margin: 0,
    marginBottom: '12px',
    textShadow: '0 0 20px rgba(0, 212, 255, 0.3)',
  },
  subtitle: {
    fontSize: '24px',
    color: '#aaa',
    margin: 0,
  },
  infoSection: {
    backgroundColor: '#0f346030',
    borderLeft: '4px solid #00d4ff',
    padding: '24px',
    borderRadius: '8px',
    marginBottom: '48px',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: '20px',
    marginTop: 0,
  },
  description: {
    color: '#ccc',
    fontSize: '16px',
    lineHeight: '24px',
    margin: 0,
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
    marginBottom: '60px',
  },
  featureCard: {
    backgroundColor: '#0f3460',
    borderRadius: '12px',
    padding: '24px',
    textAlign: 'center' as const,
    border: '1px solid #00d4ff15',
    transition: 'all 0.3s ease',
  },
  featureIcon: {
    fontSize: '40px',
    display: 'block',
    marginBottom: '12px',
  },
  featureTitle: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#00d4ff',
    margin: 0,
    marginBottom: '8px',
  },
  featureDesc: {
    color: '#aaa',
    fontSize: '14px',
    margin: 0,
  },
  techStack: {
    marginBottom: '60px',
  },
  techList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
  },
  techBadge: {
    display: 'inline-block',
    backgroundColor: '#00d4ff15',
    border: '1px solid #00d4ff40',
    color: '#00d4ff',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
  },
  getStarted: {
    marginBottom: '60px',
  },
  codeBlock: {
    backgroundColor: '#0f3460',
    borderRadius: '8px',
    border: '1px solid #00d4ff30',
    overflow: 'hidden',
  },
  code: {
    color: '#00d4ff',
    fontSize: '13px',
    fontFamily: '"Courier New", monospace',
    margin: 0,
    padding: '20px',
    lineHeight: '1.6',
  },
  testCredentials: {
    marginBottom: '60px',
  },
  credentialBox: {
    backgroundColor: '#0f3460',
    border: '1px solid #00d4ff30',
    borderRadius: '8px',
    padding: '20px',
  },
  note: {
    color: '#00d4ff',
    fontSize: '13px',
    marginTop: '12px',
    marginBottom: 0,
  },
  features: {
    marginBottom: '60px',
  },
  featureList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  mockData: {
    marginBottom: '60px',
  },
  dataGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '16px',
  },
  dataItem: {
    backgroundColor: '#0f3460',
    border: '1px solid #00d4ff15',
    borderRadius: '8px',
    padding: '16px',
  },
  codeStructure: {
    marginBottom: '60px',
  },
  structureBox: {
    backgroundColor: '#0f3460',
    borderRadius: '8px',
    border: '1px solid #00d4ff30',
    overflow: 'hidden',
  },
  nextSteps: {
    marginBottom: '60px',
  },
  stepsList: {
    color: '#ccc',
    fontSize: '15px',
    lineHeight: '28px',
  },
  inline: {
    backgroundColor: '#00d4ff15',
    color: '#00d4ff',
    padding: '2px 6px',
    borderRadius: '4px',
    fontFamily: '"Courier New", monospace',
    fontSize: '13px',
  },
  footer: {
    textAlign: 'center' as const,
    borderTop: '1px solid #00d4ff15',
    paddingTop: '40px',
  },
  footerText: {
    color: '#fff',
    fontSize: '16px',
    margin: 0,
    marginBottom: '8px',
  },
  footerSubtext: {
    color: '#aaa',
    fontSize: '13px',
    margin: 0,
  },
} as const;

export default SkillmatchLanding;
