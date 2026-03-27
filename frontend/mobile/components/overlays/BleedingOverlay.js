import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import * as Speech from 'expo-speech';
import { COLORS } from '../../theme';

export default function BleedingOverlay({ width, height, bodyPart = 'left_arm' }) {
  useEffect(() => {
    Speech.speak('Apply direct pressure to the wound. Keep pressing without lifting', {
      language: 'en',
      pitch: 0.9,
      rate: 0.85,
    });
  }, []);

  const getBodyPartCoordinates = () => {
    const positions = {
      left_arm: { x: 0.25, y: 0.35 },
      right_arm: { x: 0.75, y: 0.35 },
      left_leg: { x: 0.3, y: 0.7 },
      right_leg: { x: 0.7, y: 0.7 },
      head: { x: 0.5, y: 0.15 },
    };
    return positions[bodyPart] || positions.left_arm;
  };

  const coords = getBodyPartCoordinates();
  const cx = coords.x * width;
  const cy = coords.y * height;

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {/* Bleeding wound marker */}
        <Circle
          cx={cx}
          cy={cy}
          r={40}
          fill="rgba(255, 0, 0, 0.2)"
          stroke="#FF0000"
          strokeWidth={3}
        />
        
        {/* Direction arrows for pressure */}
        <Path d={`M ${cx - 50} ${cy} L ${cx - 30} ${cy}`} stroke="#FF4444" strokeWidth={3} />
        <Path d={`M ${cx + 50} ${cy} L ${cx + 30} ${cy}`} stroke="#FF4444" strokeWidth={3} />
        <Path d={`M ${cx} ${cy - 50} L ${cx} ${cy - 30}`} stroke="#FF4444" strokeWidth={3} />
        <Path d={`M ${cx} ${cy + 50} L ${cx} ${cy + 30}`} stroke="#FF4444" strokeWidth={3} />
      </Svg>

      {/* Instruction Overlay */}
      <View style={styles.instructionBox}>
        <Text style={styles.instructionTitle}>SEVERE BLEEDING</Text>
        <Text style={styles.instructionText}>Apply firm continuous pressure</Text>
        <View style={styles.steps}>
          <Text style={styles.step}>1. Press firmly with cloth or hand</Text>
          <Text style={styles.step}>2. Keep pressing - do not check wound</Text>
          <Text style={styles.step}>3. Raise limb above heart level</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructionBox: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 0, 0, 0.1)',
    borderColor: 'rgba(255, 0, 0, 0.5)',
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
  },
  instructionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF4444',
    marginBottom: 5,
  },
  instructionText: {
    fontSize: 12,
    color: '#FF4444',
    marginBottom: 10,
  },
  steps: {
    gap: 6,
  },
  step: {
    fontSize: 11,
    color: 'rgba(255, 68, 68, 0.9)',
    lineHeight: 16,
  },
});
