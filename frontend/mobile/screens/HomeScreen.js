import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { COLORS, FONTS } from '../theme';
import BottomNav from '../components/BottomNav';
import EmergencyButton from '../components/EmergencyButton';
import { CheckCircle2, Navigation, Activity } from 'lucide-react-native';
import apiService from '../services/api';

export default function HomeScreen({ navigation }) {
  const [sessionId, setSessionId] = useState(null);
  const [sessionLoading, setSessionLoading] = useState(true);

  useEffect(() => {
    // Start a new session when app loads
    const initializeSession = async () => {
      try {
        setSessionLoading(true);
        const newSessionId = await apiService.startSession();
        setSessionId(newSessionId);
        console.log('Session started:', newSessionId);
      } catch (error) {
        console.error('Failed to start session:', error);
        Alert.alert('Connection Error', 'Could not connect to backend. Make sure the server is running.');
        // Set a fallback sessionId for offline mode
        setSessionId(`fallback_${Date.now()}`);
      } finally {
        setSessionLoading(false);
      }
    };

    initializeSession();
  }, []);

  const handleNavigateToAR = () => {
    if (sessionId) {
      navigation.navigate('ARView', { sessionId });
    } else {
      Alert.alert('Error', 'Session not initialized. Please try again.');
    }
  };
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <Activity color={COLORS.primary} size={28} />
          <Text style={styles.logoText}>LyeLens</Text>
        </View>
        <Text style={styles.subtext}>Augmented Intelligence for critical medical intervention.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Session Status Indicator */}
        {sessionLoading && (
          <View style={[styles.statusBox, { backgroundColor: 'rgba(255, 193, 7, 0.1)' }]}>
            <Text style={[styles.statusLabel, { color: '#FFC107' }]}>Connecting...</Text>
            <Text style={styles.statusTitle}>Initializing Session</Text>
          </View>
        )}

        {/* Environment Status Element */}
        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>Current Status</Text>
          <Text style={styles.statusTitle}>Environment Scan</Text>
          <View style={styles.statusDetailRow}>
            <CheckCircle2 color={COLORS.secondary} size={16} />
            <Text style={styles.statusDetailText}>Safe Zone Confirmed</Text>
          </View>
          <View style={styles.statusMetrics}>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>GPS</Text>
              <Text style={styles.metricValue}>Active Lock</Text>
            </View>
            <View style={styles.metric}>
              <Text style={styles.metricLabel}>Network</Text>
              <Text style={styles.metricValue}>5G High</Text>
            </View>
          </View>
        </View>

        {/* Primary Action */}
        <View style={styles.actionContainer}>
          <Text style={styles.sectionTitle}>Action Center</Text>
          <EmergencyButton onPress={handleNavigateToAR} sessionId={sessionId} loading={sessionLoading} />
        </View>

        {/* Practice Mode Card */}
        <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={handleNavigateToAR}>
          <View style={styles.cardIcon}>
            <Navigation color={COLORS.primary} size={24} />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Practice Mode</Text>
            <Text style={styles.cardSubtitle}>Run simulated emergency scenarios with AR guidance.</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      <BottomNav activeTab="home" onTabSelect={(tab) => {
        if(tab === 'analysis' || tab === 'emergency') handleNavigateToAR();
      }} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    ...FONTS.headlineBlack,
    fontSize: 24,
    color: COLORS.primary,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  subtext: {
    ...FONTS.body,
    fontSize: 14,
    color: COLORS.onSurfaceVariant,
    marginTop: 8,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 120, // space for bottom nav
  },
  statusBox: {
    backgroundColor: COLORS.surfaceHigh,
    borderRadius: 24,
    padding: 24,
    marginTop: 16,
  },
  statusLabel: {
    ...FONTS.label,
    color: COLORS.onSurfaceVariant,
    marginBottom: 4,
  },
  statusTitle: {
    ...FONTS.headlineBold,
    fontSize: 22,
    color: COLORS.onSurface,
    marginBottom: 12,
  },
  statusDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 20,
  },
  statusDetailText: {
    ...FONTS.body,
    fontSize: 14,
    color: COLORS.onSurface,
  },
  statusMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
    paddingTop: 16,
  },
  metric: {
    flex: 1,
  },
  metricLabel: {
    ...FONTS.label,
    color: COLORS.onSurfaceVariant,
    fontSize: 9,
    marginBottom: 4,
  },
  metricValue: {
    ...FONTS.headlineBold,
    fontSize: 15,
    color: COLORS.onSurface,
  },
  actionContainer: {
    marginTop: 32,
  },
  sectionTitle: {
    ...FONTS.label,
    color: COLORS.onSurfaceVariant,
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.liquidGlassBg,
    borderRadius: 24,
    padding: 20,
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: COLORS.liquidGlassBorder,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(172, 199, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    ...FONTS.headlineBold,
    fontSize: 18,
    color: COLORS.onSurface,
    marginBottom: 4,
  },
  cardSubtitle: {
    ...FONTS.body,
    fontSize: 13,
    color: COLORS.onSurfaceVariant,
    lineHeight: 18,
  }
});
