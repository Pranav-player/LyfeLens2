import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { PhoneCall } from 'lucide-react-native';

export default function EmergencyButton({ 
  onPress, 
  title = "Start Emergency", 
  subtitle = "Call 112 & Start Vision",
  sessionId = null,
  loading = false
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handlePress = async () => {
    if (!sessionId) {
      console.warn('Session not initialized');
    }
    setIsLoading(true);
    try {
      await onPress?.();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.button, (isLoading || loading) && styles.buttonLoading]} 
      onPress={handlePress}
      activeOpacity={0.8}
      disabled={isLoading || loading}
    >
      {isLoading || loading ? (
        <ActivityIndicator color={COLORS.onPrimaryFixed} size="large" />
      ) : (
        <>
          <PhoneCall color={COLORS.onPrimaryFixed} size={28} />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    width: '100%',
  },
  buttonLoading: {
    opacity: 0.7,
  },
  title: {
    ...FONTS.headlineBlack,
    fontSize: 22,
    color: COLORS.onPrimaryFixed,
    marginTop: 12,
    textTransform: 'uppercase',
  },
  subtitle: {
    ...FONTS.body,
    fontSize: 14,
    color: COLORS.onPrimaryFixed,
    opacity: 0.8,
    marginTop: 4,
  }
});
