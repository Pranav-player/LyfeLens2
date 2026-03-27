import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { Phone, Navigation, Activity } from 'lucide-react-native';

export default function BottomNav({ activeTab, onTabSelect }) {
  return (
    <View style={styles.container}>
      {/* Guidance Tab */}
      <TouchableOpacity 
        style={[styles.tab, activeTab === 'guidance' && styles.activeTab]} 
        onPress={() => onTabSelect('guidance')}
        activeOpacity={0.8}
      >
        <Navigation size={24} color={activeTab === 'guidance' ? COLORS.background : COLORS.onSurface} />
        <Text style={[styles.text, activeTab === 'guidance' && styles.activeText]}>Guidance</Text>
      </TouchableOpacity>

      {/* Emergency Call Tab */}
      <TouchableOpacity 
        style={[styles.tab, activeTab === 'emergency' && styles.activeTab]} 
        onPress={() => onTabSelect('emergency')}
        activeOpacity={0.8}
      >
        <Phone size={24} color={activeTab === 'emergency' ? COLORS.background : COLORS.onSurface} strokeWidth={activeTab === 'emergency' ? 3 : 2} />
        <Text style={[styles.text, activeTab === 'emergency' && styles.activeText]}>Call Help</Text>
      </TouchableOpacity>

      {/* Analysis Tab */}
      <TouchableOpacity 
        style={[styles.tab, activeTab === 'analysis' && styles.activeTab]} 
        onPress={() => onTabSelect('analysis')}
        activeOpacity={0.8}
      >
        <Activity size={24} color={activeTab === 'analysis' ? COLORS.background : COLORS.onSurface} />
        <Text style={[styles.text, activeTab === 'analysis' && styles.activeText]}>Analysis</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 32, // Safe area inset approx
    backgroundColor: 'rgba(17,19,24,0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  tab: {
    flex: 1,
    height: 72,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  activeTab: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  text: {
    ...FONTS.label,
    color: COLORS.onSurfaceVariant,
    marginTop: 6,
  },
  activeText: {
    color: COLORS.background,
    fontWeight: '900',
  }
});
