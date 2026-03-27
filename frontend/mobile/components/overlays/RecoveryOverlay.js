import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Path, Circle, G } from 'react-native-svg';
import * as Speech from 'expo-speech';

export default function RecoveryOverlay({ width, height }) {
  useEffect(() => {
    Speech.speak('Person is unconscious but breathing. Roll gently onto their left side. Tilt head back to keep airway open.',
      { language: 'en', pitch: 0.9, rate: 0.85 }
    );
  }, []);

  const centerX = width / 2;
  const centerY = height / 2.2;

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {/* Draw simple person figure in recovery position */}
        <G>
          {/* Head */}
          <Circle cx={centerX - 60} cy={centerY - 40} r={20} fill="rgba(0, 255, 136, 0.3)"
            stroke="#00FF88" strokeWidth={2} />

          {/* Body - elongated for side position */}
          <Path d={`M ${centerX - 40} ${centerY - 15} L ${centerX + 40} ${centerY}`}
            stroke="#00FF88" strokeWidth={3} />

          {/* Left arm (supporting) */}
          <Path d={`M ${centerX - 40} ${centerY} L ${centerX - 60} ${centerY + 30}`}
            stroke="#00FF88" strokeWidth={3} />

          {/* Right arm (bent) */}
          <Path d={`M ${centerX + 15} ${centerY} L ${centerX + 30} ${centerY - 20}`}
            stroke="#00FF88" strokeWidth={3} />

          {/* Legs */}
          <Path d={`M ${centerX + 35} ${centerY + 5} L ${centerX + 40} ${centerY + 50}`}
            stroke="#00FF88" strokeWidth={3} />
          <Path d={`M ${centerX + 25} ${centerY + 5} L ${centerX + 20} ${centerY + 50}`}
            stroke="#00FF88" strokeWidth={3} />

          {/* Airway indicator - arrow from mouth */}
          <Path d={`M ${centerX - 65} ${centerY - 35} L ${centerX - 85} ${centerY - 35}`}
            stroke="#00FF88" strokeWidth={2} markerEnd="url(#arrowhead)" />
        </G>
      </Svg>

      <View style={styles.instructionBox}>
        <Text style={styles.instructionTitle}>RECOVERY POSITION</Text>
        <Text style={styles.instructionText}>Unconscious but breathing</Text>
        <View style={styles.steps}>
          <Text style={styles.step}>1. Tilt head back to open airway</Text>
          <Text style={styles.step}>2. Roll onto left side gently</Text>
          <Text style={styles.step}>3. Monitor breathing every minute</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  instructionBox: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
    borderColor: 'rgba(0, 255, 136, 0.5)',
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
  },
  instructionTitle: { fontSize: 14, fontWeight: 'bold', color: '#00FF88', marginBottom: 5 },
  instructionText: { fontSize: 12, color: '#00FF88', marginBottom: 10 },
  steps: { gap: 6 },
  step: { fontSize: 11, color: 'rgba(0, 255, 136, 0.9)', lineHeight: 16 },
});
