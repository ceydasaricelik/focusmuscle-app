import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
  Animated,
  StatusBar,
  Dimensions,
  Image
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BookOpen, Brain, Activity, Code, MonitorPlay, Smartphone, IceCream, Gamepad2, Settings, ShoppingBag, Edit3, Dumbbell, Flame, BatteryWarning, BatteryMedium } from 'lucide-react-native';

const { width } = Dimensions.get('window');

// Palette based on "Organic Optimism" & "Soft Bloom"
const COLORS = {
  surface: '#fafaf5',
  surfaceContainerLow: '#f3f4ee',
  surfaceContainerHighest: '#e0e4dc',
  surfaceVariant: '#e0e4dc',
  primary: '#80CBC4', // Mint
  primaryContainer: 'rgba(128, 203, 196, 0.3)',
  onPrimaryContainer: '#005c57',
  secondary: '#FFCCBC', // Coral
  secondaryContainer: 'rgba(255, 204, 188, 0.4)',
  onSecondaryContainer: '#6d493d',
  onSurface: '#2f342e',
  onSurfaceVariant: '#5c605a',
};

// "Neon Glow" style
const NEON_GLOW = {
  textShadowColor: COLORS.primary,
  textShadowOffset: { width: 0, height: 0 },
  textShadowRadius: 10,
};

// Activities definitions
const GRIND_TASKS = [
  { id: 'g1', title: 'Deep Work', subtitle: '1 Hour', pts: 100, icon: Brain },
  { id: 'g2', title: 'Read Book', subtitle: '30m Session', pts: 50, icon: BookOpen },
  { id: 'g3', title: 'Exercise', subtitle: '30m Active', pts: 150, icon: Activity },
  { id: 'g4', title: 'Tech Article', subtitle: 'Sharpen Mind', pts: 40, icon: Code },
];

const BURN_TASKS = [
  { id: 'b1', title: 'Netflix', subtitle: '1 Episode', pts: -300, icon: MonitorPlay },
  { id: 'b2', title: 'Social Media', subtitle: '15m Scroll', pts: -150, icon: Smartphone },
  { id: 'b3', title: 'Treat Snack', subtitle: 'Sweet Indulgence', pts: -100, icon: IceCream },
  { id: 'b4', title: 'Gaming', subtitle: '30m Session', pts: -200, icon: Gamepad2 },
];

function ActionButton({ item, isGrind, onAction }) {
  const [disabled, setDisabled] = useState(false);
  const scale = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    if (disabled) return;
    
    // Animate scale 1.05x temporarily
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.05, duration: 150, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 150, useNativeDriver: true })
    ]).start();

    // Disable temporarily to prevent spam clicks
    setDisabled(true);
    setTimeout(() => setDisabled(false), 500);

    onAction(item);
  };

  const Icon = item.icon;
  const bgColor = isGrind ? COLORS.surfaceContainerLow : COLORS.surfaceContainerHighest;
  const iconBaseColor = isGrind ? COLORS.primaryContainer : COLORS.secondaryContainer;
  const iconColor = isGrind ? COLORS.onPrimaryContainer : COLORS.onSecondaryContainer;

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={handlePress} disabled={disabled}>
      <Animated.View style={[
        styles.card,
        { backgroundColor: bgColor, transform: [{ scale }] }
      ]}>
        <View style={styles.cardLeft}>
          <View style={[styles.iconContainer, { backgroundColor: iconBaseColor }]}>
            <Icon color={iconColor} size={24} />
          </View>
          <View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </View>
        </View>
        <View style={[
          styles.ptsBadge,
          { backgroundColor: isGrind ? COLORS.primary : COLORS.secondary }
        ]}>
          <Text style={styles.ptsText}>
            {item.pts > 0 ? `+${item.pts}` : item.pts} PTS
          </Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

function HomeScreen() {
  const [points, setPoints] = useState(2450); // Initial state

  const [activeTab, setActiveTab] = useState('Journal');

  useEffect(() => {
    // Load points on mount
    const loadPoints = async () => {
      try {
        const savedPoints = await AsyncStorage.getItem('user_points');
        if (savedPoints !== null) {
          setPoints(JSON.parse(savedPoints));
        }
      } catch (err) {
        console.error('Failed to load points', err);
      }
    };
    loadPoints();
  }, []);

  const updatePoints = async (newVal) => {
    try {
      setPoints(newVal);
      await AsyncStorage.setItem('user_points', JSON.stringify(newVal));
    } catch (err) {
      console.error('Failed to save points', err);
    }
  };

  const handleAction = (item) => {
    if (item.pts < 0 && points + item.pts < 0) {
      // Yetersiz puan
      Alert.alert("Yetersiz İrade Gücü! Önce biraz daha antrenman yapmalısın, şampiyon.");
      return;
    }

    const newPoints = points + item.pts;
    updatePoints(newPoints);
  };

  const getNaimStatus = () => {
    if (points < 2000) return { icon: BatteryWarning, text: "Yorgun", color: COLORS.secondary };
    if (points > 3000) return { icon: Flame, text: "Alevli/Kaslı", color: '#FF5722' };
    return { icon: BatteryMedium, text: "Dengeli", color: COLORS.onSurfaceVariant };
  };

  const status = getNaimStatus();
  const StatusIcon = status.icon;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.surface} />
      
      {/* Header */}
      <View style={styles.header}>
         <View style={styles.headerLogo}>
            <Dumbbell color={COLORS.primary} size={28} />
            <Text style={styles.headerTitle}>FocusMuscle</Text>
         </View>
         <View style={styles.avatar}>
           <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGZFxfrfR9P0hjHwLQKC_ZAzwJiMlcMw24sUGFKutbBwoxzBsFlIUw5V0R3mqP0udSB5GYxlxgySJyM1_M2lW9nKaRAHhCmDrqth71RytFqW0kTzQIQfwI8pnXLo2f6X-8uCbnQHLH_YhBK2rUwrjrEm4wE_WcbS9A36lIyTaDQXjhOS55nf5riP0k5QMvSs_sFgX7bZITjdmQdmMwUmzuzlvFNDjd9lySMkV59XlwADtXImIFtG0eGjGh2Gw8zvbTn_kivN-oR3Q' }}
              style={styles.avatarImg}
           />
         </View>
      </View>

      {activeTab === 'Journal' ? (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          <View style={styles.heroSection}>
            <View>
              <Text style={styles.greetingSub}>TODAY'S ENERGY</Text>
              <Text style={styles.greetingTitle}>G'day, Ceyda!</Text>
            </View>
            <View style={styles.naimStatusBadge}>
              <StatusIcon color={status.color} size={32} />
              <Text style={[styles.naimStatusText, { color: status.color }]}>{status.text}</Text>
            </View>
          </View>

          <View style={styles.willpowerContainer}>
            <View style={styles.willpowerCircle}>
               <Text style={styles.willpowerValue}>{points.toLocaleString()}</Text>
               <Text style={styles.willpowerLabel}>WILLPOWER POINTS</Text>
            </View>
            <View style={styles.willpowerHeaderTop}>
               <Text style={[styles.willpowerHeaderText, NEON_GLOW]}>
                 WILLPOWER: {points.toLocaleString()}
               </Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Daily Grind</Text>
            {GRIND_TASKS.map(task => (
              <ActionButton key={task.id} item={task} isGrind={true} onAction={handleAction} />
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Reward Shop</Text>
            {BURN_TASKS.map(task => (
              <ActionButton key={task.id} item={task} isGrind={false} onAction={handleAction} />
            ))}
          </View>

        </ScrollView>
      ) : (
        <View style={styles.placeholderContainer}>
           {activeTab === 'Muscle' && <Dumbbell color={COLORS.primary} size={64} />}
           {activeTab === 'Shop' && <ShoppingBag color={COLORS.secondary} size={64} />}
           {activeTab === 'Settings' && <Settings color={COLORS.onSurfaceVariant} size={64} />}
           <Text style={styles.placeholderTitle}>{activeTab}</Text>
           <Text style={styles.placeholderSub}>This section is currently resting.</Text>
        </View>
      )}

      <View style={styles.bottomNav}>
        <BottomTab icon={Edit3} label="Journal" active={activeTab === 'Journal'} onPress={() => setActiveTab('Journal')} />
        <BottomTab icon={Dumbbell} label="Muscle" active={activeTab === 'Muscle'} onPress={() => setActiveTab('Muscle')} />
        <BottomTab icon={ShoppingBag} label="Shop" active={activeTab === 'Shop'} onPress={() => setActiveTab('Shop')} />
        <BottomTab icon={Settings} label="Settings" active={activeTab === 'Settings'} onPress={() => setActiveTab('Settings')} />
      </View>
    </SafeAreaView>
  );
}

function BottomTab({ icon: Icon, label, active, onPress }) {
  return (
    <TouchableOpacity activeOpacity={0.7} onPress={onPress}>
      <View style={[styles.tabItem, active && styles.tabItemActive]}>
        <Icon color={active ? COLORS.primary : COLORS.onSurfaceVariant} size={24} />
        <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#005c57',
    marginLeft: 8,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primaryContainer,
    overflow: 'hidden',
  },
  avatarImg: {
    width: '100%',
    height: '100%',
  },
  scrollContent: {
    paddingBottom: 120,
    paddingHorizontal: 24,
  },
  heroSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 32,
    alignItems: 'flex-end',
  },
  greetingSub: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  greetingTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: COLORS.onSurface,
    marginTop: 4,
  },
  naimStatusBadge: {
    backgroundColor: COLORS.surfaceContainerHighest,
    padding: 12,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  naimStatusText: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  willpowerContainer: {
    backgroundColor: COLORS.surfaceContainerLow,
    borderRadius: 48,
    paddingVertical: 32,
    alignItems: 'center',
    marginBottom: 40,
    // Soft shadow (Ambient)
    shadowColor: 'rgba(47, 52, 46, 0.4)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 4,
  },
  willpowerHeaderTop: {
    position: 'absolute',
    top: 16,
  },
  willpowerHeaderText: {
    fontFamily: 'SpaceGrotesk-Bold', // Handled natively if font exists, fallback below
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 1,
  },
  willpowerCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 12,
    borderColor: COLORS.primaryContainer,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  willpowerValue: {
    fontSize: 48,
    fontWeight: '900',
    color: COLORS.onSurface,
  },
  willpowerLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.onSurfaceVariant,
    letterSpacing: 1.5,
    marginTop: 4,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.onSurface,
    marginBottom: 16,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderRadius: 32,
    marginBottom: 16,
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.onSurface,
  },
  cardSubtitle: {
    fontSize: 12,
    color: COLORS.onSurfaceVariant,
    marginTop: 4,
  },
  ptsBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  ptsText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#004844',
  },
  horizontalScroll: {
    paddingRight: 16,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(250, 250, 245, 0.9)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    paddingBottom: 32,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -8 },
    shadowOpacity: 0.05,
    shadowRadius: 24,
    elevation: 10,
  },
  tabItem: {
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 24,
  },
  tabItemActive: {
    backgroundColor: COLORS.surfaceContainerHighest,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
    color: COLORS.onSurfaceVariant,
    textTransform: 'uppercase',
  },
  tabLabelActive: {
    color: COLORS.primary,
  },
  placeholderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 100,
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.onSurface,
    marginTop: 16,
  },
  placeholderSub: {
    fontSize: 14,
    color: COLORS.onSurfaceVariant,
    marginTop: 8,
  },
});
