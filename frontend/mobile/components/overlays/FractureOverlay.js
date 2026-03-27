import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import * as Speech from 'expo-speech';

/**
 * Fracture Overlay - Shows area to immobilize
 */
export default function FractureOverlay({ width, height, bodyPart = 'left_arm' }) {
  useEffect(() => {
    Speech.speak('Do not move this limb. Support it in the position found and keep still.',
      { language: 'en', pitch: 0.9, rate: 0.85 }
    );
  }, []);

  const getBodyPartCoordinates = () => {
    const positions = {
      left_arm: { x: 0.25, y: 0.35 },
      right_arm: { x: 0.75, y: 0.35 },
      left_leg: { x: 0.3, y: 0.7 },
      right_leg: { x: 0.7, y: 0.7 },
    };
    return positions[bodyPart] || positions.left_arm;
  };

  const coords = getBodyPartCoordinates();
  const cx = coords.x * width;
  const cy = coords.y * height;

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {/* Fracture area - large red X */}
        <Path d={`M ${cx - 60} ${cy - 60} L ${cx + 60} ${cy + 60}`}
          stroke="#FF6B6B" strokeWidth={4} strokeLinecap="round" />
        <Path d={`M ${cx + 60} ${cy - 60} L ${cx - 60} ${cy + 60}`}
          stroke="#FF6B6B" strokeWidth={4} strokeLinecap="round" />

        {/* Immobilization zone */}
        <Circle cx={cx} cy={cy} r={80} fill="none" stroke="rgba(255, 107, 107, 0.3)"
          strokeWidth={2} strokeDasharray="10,10" />
      </Svg>

      <View style={styles.instructionBox}>
        <Text style={styles.instructionTitle}>BONE FRACTURE</Text>
        <Text style={styles.instructionText}>Do not move this limb</Text>
        <View style={styles.steps}>
          <Text style={styles.step}>1. Do not move the broken limb</Text>
          <Text style={styles.step}>2. Support it in position found</Text>
          <Text style={styles.step}>3. Cover with cloth to keep warm</Text>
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
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    borderColor: 'rgba(255, 107, 107, 0.5)',
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
  },
  instructionTitle: { fontSize: 14, fontWeight: 'bold', color: '#FF6B6B', marginBottom: 5 },
  instructionText: { fontSize: 12, color: '#FF6B6B', marginBottom: 10 },
  steps: { gap: 6 },
  step: { fontSize: 11, color: 'rgba(255, 107, 107, 0.9)', lineHeight: 16 },
});
