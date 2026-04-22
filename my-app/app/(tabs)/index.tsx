import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Dimensions,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
// --- Global Constants & Layout ---
const { width: SCREEN_WIDTH } = Dimensions.get('window');

const THEME = {
  primary: '#1e40af',
  secondary: '#3b82f6',
  accent: '#10b981',
  darkBg: '#020617',
  darkCard: '#0f172a',
  lightBg: '#f8fafc',
  lightCard: '#ffffff',
  textGray: '#64748b',
};

const TRANSLATIONS: any = {
  en: {
    home: 'Home', tests: 'Tests', solver: 'AI Solver', notes: 'Notes', profile: 'Profile',
    welcome: 'Hello, Student 👋', search: 'Search Exams...', currentAffairs: 'CURRENT AFFAIRS',
    quickAccess: 'QUICK ACCESS', startTest: 'Start Exam', back: 'Back', language: 'Language',
    solve: 'Solve', placeholder: 'Ask AI or take a photo...'
  },
  hi: {
    home: 'होम', tests: 'टेस्ट', solver: 'AI सॉल्वर', notes: 'नोट्स', profile: 'प्रोफ़ाइल',
    welcome: 'नमस्ते, विद्यार्थी 👋', search: 'परीक्षाएं खोजें...', currentAffairs: 'करेंट अफेयर्स',
    quickAccess: 'त्वरित पहुँच', startTest: 'परीक्षा शुरू करें', back: 'वापस', language: 'भाषा',
    solve: 'हल करें', placeholder: 'AI से पूछें या फोटो लें...'
  }
};

// --- App Entry point ---
export default function App() {
  return (
    <SafeAreaProvider>
      <TestAcademyApp />
    </SafeAreaProvider>
  );
}

function TestAcademyApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [language, setLanguage] = useState<'en' | 'hi'>('en');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [user, setUser] = useState({ name: 'Ajay Student', email: 'ajayking1075@gmail.com', isAdmin: true });
  
  const insets = useSafeAreaInsets();
  const isDark = theme === 'dark';
  const t = TRANSLATIONS[language];

  // Logic Wrapper for styles
  const UI = isDark ? darkStyles : lightStyles;

  // --- Sub Component: Custom Header ---
  const Header = ({ title, subtitle, showBack, onBack }: any) => (
    <View style={[UI.header, { paddingTop: 20 }]}>
      <View style={shared.flexRowBetween}>
        <View style={shared.flexRow}>
          {showBack && (
            <TouchableOpacity onPress={onBack} style={{ marginRight: 15 }}>
              <Ionicons name="arrow-back" size={24} color={isDark ? 'white' : '#1e293b'} />
            </TouchableOpacity>
          )}
          <View>
            <Text style={UI.headerTitle}>{title || t.welcome}</Text>
            {subtitle && <Text style={UI.headerSubtitle}>{subtitle}</Text>}
          </View>
        </View>
        <TouchableOpacity 
          onPress={() => setLanguage(l => l === 'en' ? 'hi' : 'en')}
          style={UI.langBadge}
        >
          <Text style={UI.langBadgeText}>{language === 'en' ? 'हिं' : 'EN'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // --- View: Home ---
  const HomeView = () => (
    <ScrollView style={UI.container} showsVerticalScrollIndicator={false}>
      <Header subtitle="Ready to study today?" />
      
      <View style={shared.content}>
        {/* Search Bar */}
        <View style={UI.searchBar}>
          <Ionicons name="search" size={20} color={isDark ? '#64748b' : '#94a3b8'} />
          <TextInput 
            placeholder={t.search} 
            placeholderTextColor={isDark ? '#475569' : '#cbd5e1'}
            style={UI.searchInput}
          />
        </View>

        {/* Current Affairs Carousel */}
        <View style={shared.sectionRow}>
          <Text style={UI.sectionTitle}>{t.currentAffairs}</Text>
          <View style={shared.liveTag}><Text style={shared.liveText}>LIVE</Text></View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={shared.hScroll}>
          {[1, 2, 3].map(i => (
            <TouchableOpacity key={i} style={UI.newsCard}>
              <Text style={shared.newsType}>EXAM ALERT</Text>
              <Text style={UI.newsTitle}>New SSC CGL 2024 Schedule Released Today!</Text>
              <View style={shared.newsFooter}>
                <Ionicons name="time-outline" size={12} color="#94a3b8" />
                <Text style={shared.newsDate}>2h ago</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Quick Grid */}
        <Text style={[UI.sectionTitle, { marginTop: 25 }]}>{t.quickAccess}</Text>
        <View style={shared.grid}>
          {[
            { id: 'tests', label: t.tests, icon: 'book', color: '#3b82f6', bg: '#eff6ff' },
            { id: 'ai', label: t.solver, icon: 'flash', color: '#1e40af', bg: '#f0f9ff' },
            { id: 'notes', label: t.notes, icon: 'create', color: '#10b981', bg: '#ecfdf5' },
            { id: 'profile', label: 'Admin', icon: 'shield-checkmark', color: '#8b5cf6', bg: '#f5f3ff' },
          ].map(item => (
            <TouchableOpacity key={item.id} style={UI.gridItem} onPress={() => setActiveTab(item.id)}>
              <View style={[shared.iconBox, { backgroundColor: item.bg }]}>
                <Ionicons name={item.icon as any} size={24} color={item.color} />
              </View>
              <Text style={UI.gridLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
  );

  // --- View: Tests ---
  const TestsView = () => {
    const exams = [
      { id: '1', name: 'SSC CGL 2024 Mock', q: 100, time: '60 Mins', cat: 'SSC' },
      { id: '2', name: 'NDA II Practice Set', q: 120, time: '150 Mins', cat: 'Defence' },
      { id: '3', name: 'CTET Paper-I Quiz', q: 150, time: '150 Mins', cat: 'Teaching' },
    ];

    return (
      <View style={UI.container}>
        <Header title={t.tests} subtitle="Boost your percentile" />
        <FlatList 
          data={exams}
          contentContainerStyle={shared.content}
          renderItem={({ item }) => (
            <TouchableOpacity style={UI.examCard}>
              <View style={shared.flexRow}>
                <View style={shared.examIconBox}><FontAwesome5 name="medal" size={20} color="#1e40af" /></View>
                <View style={{ flex: 1, marginLeft: 15 }}>
                  <Text style={UI.examName}>{item.name}</Text>
                  <Text style={shared.examMeta}>{item.cat} • {item.q} Qns • {item.time}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#94a3b8" />
              </View>
            </TouchableOpacity>
          )}
        />
      </View>
    );
  };

  // --- View: AI Solver ---
  const AISolverView = () => {
    const [msg, setMsg] = useState('');
    return (
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={UI.container}>
        <Header title={t.solver} subtitle="Snap & Solve Bilingual" />
        <ScrollView contentContainerStyle={[shared.content, { flex: 1, justifyContent: 'center', alignItems: 'center' }]}>
          <View style={UI.aiWelcome}>
            <Ionicons name="sparkles" size={50} color={THEME.secondary} />
            <Text style={UI.aiText}>Ask any Math, Physics or GK question. I explain in English & Hindi.</Text>
          </View>
        </ScrollView>
        <View style={[UI.inputArea, { marginBottom: 100 }]}>
           <TouchableOpacity style={shared.p10}><Ionicons name="camera" size={24} color="#64748b" /></TouchableOpacity>
           <TextInput 
             style={UI.textInput} 
             placeholder={t.placeholder} 
             placeholderTextColor="#94a3b8"
             value={msg}
             onChangeText={setMsg}
             multiline
           />
           <TouchableOpacity style={shared.sendBtn}><Ionicons name="send" size={18} color="white" /></TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  };

  // --- View: Profile & Settings ---
  const ProfileView = () => (
    <ScrollView style={UI.container}>
      <Header title={t.profile} />
      <View style={shared.content}>
        <View style={shared.avatarSection}>
          <View style={shared.avatar}><Text style={shared.avatarChar}>A</Text></View>
          <Text style={UI.userName}>{user.name}</Text>
          <Text style={shared.userEmail}>{user.email}</Text>
        </View>

        <TouchableOpacity style={UI.menuRow} onPress={() => setTheme(t => t === 'light' ? 'dark' : 'light')}>
          <View style={shared.flexRow}>
            <Ionicons name={isDark ? "moon" : "sunny"} size={22} color={THEME.secondary} />
            <Text style={UI.menuLabel}>Dark Mode</Text>
          </View>
          <Ionicons name={isDark ? "toggle" : "toggle-outline"} size={28} color={THEME.secondary} />
        </TouchableOpacity>

        <TouchableOpacity style={UI.menuRow} onPress={() => setLanguage(l => l === 'en' ? 'hi' : 'en')}>
          <View style={shared.flexRow}>
            <Ionicons name="language" size={22} color={THEME.accent} />
            <Text style={UI.menuLabel}>Change Language ({language.toUpperCase()})</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={[UI.menuRow, { marginTop: 40 }]}>
          <Text style={{ color: '#ef4444', fontWeight: 'bold' }}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );

  return (
    <View style={UI.screen}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      {/* Current View Switcher */}
      <View style={{ flex: 1 }}>
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'tests' && <TestsView />}
        {activeTab === 'ai' && <AISolverView />}
        {activeTab === 'notes' && <View style={UI.container}><Header title="Your Notes" /></View>}
        {activeTab === 'profile' && <ProfileView />}
      </View>

      {/* Bottom Navigation Tab Bar */}
      <View style={[UI.tabBar, { paddingBottom: Math.max(insets.bottom, 15) }]}>
        {[
          { id: 'home', icon: 'home' },
          { id: 'tests', icon: 'book' },
          { id: 'ai', icon: 'sparkles' },
          { id: 'notes', icon: 'document-text' },
          { id: 'profile', icon: 'person' },
        ].map(tab => (
          <TouchableOpacity 
            key={tab.id} 
            onPress={() => setActiveTab(tab.id)} 
            style={shared.tabBtn}
          >
            <Ionicons 
              name={(activeTab === tab.id ? tab.icon : `${tab.icon}-outline`) as any} 
              size={24} 
              color={activeTab === tab.id ? THEME.primary : '#94a3b8'} 
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

// --- Dynamic Stylesheets ---

const shared = StyleSheet.create({
  flexRow: { flexDirection: 'row', alignItems: 'center' },
  flexRowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  content: { padding: 20 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15 },
  liveTag: { backgroundColor: '#fee2e2', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  liveText: { color: '#ef4444', fontSize: 10, fontWeight: '900' },
  hScroll: { marginTop: 15 },
  newsType: { color: '#0369a1', fontSize: 9, fontWeight: '900', marginBottom: 8 },
  newsFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  newsDate: { color: '#94a3b8', fontSize: 11, marginLeft: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 15 },
  iconBox: { width: 50, height: 50, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  tabBtn: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  examIconBox: { width: 45, height: 45, backgroundColor: '#eff6ff', borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  examMeta: { fontSize: 12, color: '#64748b', marginTop: 2 },
  avatarSection: { alignItems: 'center', marginVertical: 30 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: THEME.primary, justifyContent: 'center', alignItems: 'center' },
  avatarChar: { color: 'white', fontSize: 32, fontWeight: '900' },
  userEmail: { color: '#94a3b8', fontSize: 13, marginTop: 4 },
  p10: { padding: 10 },
  sendBtn: { backgroundColor: THEME.primary, width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' }
});

const lightStyles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: THEME.lightBg },
  container: { flex: 1 },
  header: { paddingHorizontal: 20, paddingBottom: 15, backgroundColor: '#fff' },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#111827' },
  headerSubtitle: { fontSize: 13, color: '#64748b' },
  langBadge: { backgroundColor: '#f1f5f9', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  langBadgeText: { fontSize: 12, fontWeight: '800', color: THEME.primary },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 16, marginTop: -25, marginHorizontal: 20, shadowOpacity: 0.05, shadowRadius: 10, elevation: 5 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#1e293b' },
  sectionTitle: { fontSize: 15, fontWeight: '900', color: '#334155', letterSpacing: 1 },
  newsCard: { width: SCREEN_WIDTH * 0.7, backgroundColor: '#fff', padding: 15, borderRadius: 20, marginRight: 15, shadowOpacity: 0.04, shadowRadius: 5, elevation: 3 },
  newsTitle: { color: '#1e293b', fontWeight: '800', fontSize: 15 },
  gridItem: { width: '48%', backgroundColor: '#fff', padding: 20, borderRadius: 20, marginBottom: 15, alignItems: 'center', elevation: 2 },
  gridLabel: { fontWeight: '800', color: '#334155', fontSize: 12 },
  examCard: { backgroundColor: '#fff', padding: 15, borderRadius: 15, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: THEME.primary },
  examName: { fontSize: 16, fontWeight: '800', color: '#1e293b' },
  userName: { fontSize: 20, fontWeight: '900', color: '#111827', marginTop: 12 },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, backgroundColor: '#fff', borderRadius: 16, marginBottom: 10 },
  menuLabel: { marginLeft: 15, fontSize: 15, fontWeight: '700', color: '#334155' },
  aiWelcome: { padding: 40, alignItems: 'center' },
  aiText: { textAlign: 'center', color: '#64748b', fontSize: 16, fontWeight: '700', marginTop: 20 },
  inputArea: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', margin: 15, padding: 8, borderRadius: 24, elevation: 10 },
  textInput: { flex: 1, marginHorizontal: 10, maxHeight: 100 },
  tabBar: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#f1f5f9', height: 80 }
});

const darkStyles = StyleSheet.create({
  ...lightStyles,
  screen: { flex: 1, backgroundColor: THEME.darkBg },
  header: { paddingHorizontal: 20, paddingBottom: 15, backgroundColor: THEME.darkCard },
  headerTitle: { fontSize: 24, fontWeight: '900', color: '#fff' },
  langBadge: { backgroundColor: '#1e293b', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  langBadgeText: { fontSize: 12, fontWeight: '800', color: THEME.secondary },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.darkCard, paddingHorizontal: 15, paddingVertical: 12, borderRadius: 16, marginTop: -25, marginHorizontal: 20 },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#fff' },
  sectionTitle: { fontSize: 15, fontWeight: '900', color: '#94a3b8', letterSpacing: 1 },
  newsCard: { width: SCREEN_WIDTH * 0.7, backgroundColor: THEME.darkCard, padding: 15, borderRadius: 20, marginRight: 15 },
  newsTitle: { color: '#fff', fontWeight: '800', fontSize: 15 },
  gridItem: { width: '48%', backgroundColor: THEME.darkCard, padding: 20, borderRadius: 20, marginBottom: 15, alignItems: 'center' },
  gridLabel: { fontWeight: '800', color: '#fff', fontSize: 12 },
  examCard: { backgroundColor: THEME.darkCard, padding: 15, borderRadius: 15, marginBottom: 12, borderLeftWidth: 4, borderLeftColor: THEME.secondary },
  examName: { fontSize: 16, fontWeight: '800', color: '#fff' },
  userName: { fontSize: 20, fontWeight: '900', color: '#fff', marginTop: 12 },
  menuRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 18, backgroundColor: THEME.darkCard, borderRadius: 16, marginBottom: 10 },
  menuLabel: { marginLeft: 15, fontSize: 15, fontWeight: '700', color: '#fff' },
  inputArea: { flexDirection: 'row', alignItems: 'center', backgroundColor: THEME.darkCard, margin: 15, padding: 8, borderRadius: 24 },
  tabBar: { flexDirection: 'row', backgroundColor: THEME.darkBg, borderTopWidth: 1, borderTopColor: '#1e293b', height: 80 }
});