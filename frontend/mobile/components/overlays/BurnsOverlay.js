import React, { useEffect, useMemo } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import * as Speech from 'expo-speech';

export default function BurnsOverlay({ width, height, bodyPart = 'left_arm' }) {
  useEffect(() => {
    Speech.speak('Pour cool water on the burn for 10 minutes. Do not use ice or butter.',
      { language: 'en', pitch: 0.9, rate: 0.85 }
    );
  }, []);

  const getBodyPartCoordinates = () => {
    const positions = {
      left_arm: { x: 0.25, y: 0.35 },
      right_arm: { x: 0.75, y: 0.35 },
      left_leg: { x: 0.3, y: 0.7 },
      right_leg: { x: 0.7, y: 0.7 },
      chest: { x: 0.5, y: 0.45 },
    };
    return positions[bodyPart] || positions.left_arm;
  };

  const coords = getBodyPartCoordinates();
  const cx = coords.x * width;
  const cy = coords.y * height;

  // Generate deterministic positions based on width/height instead of random
  const droplets = useMemo(() => {
    return Array.from({ length: 5 }, (_, i) => ({
      id: i,
      offsetX: (i * 0.25 - 0.5) * 60,
      offsetY: (i * 0.3 - 0.5) * 60,
    }));
  }, []);

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {/* Burn area - gradient effect */}
        <Circle cx={cx} cy={cy} r={35} fill="rgba(255, 140, 0, 0.4)"
          stroke="#FF8C00" strokeWidth={3} />

        {/* Water droplets flowing */}
        {droplets.map((droplet) => (
          <Circle key={droplet.id}
            cx={cx + droplet.offsetX}
            cy={cy + droplet.offsetY}
            r={4}
            fill="rgba(100, 200, 255, 0.6)"
          />
        ))}
      </Svg>

      <View style={styles.instructionBox}>
        <Text style={styles.instructionTitle}>BURN INJURY</Text>
        <Text style={styles.instructionText}>Pour cool water for 10 minutes</Text>
        <View style={styles.steps}>
          <Text style={styles.step}>1. Run cool water for 10 minutes</Text>
          <Text style={styles.step}>2. Remove clothing near burn gently</Text>
          <Text style={styles.step}>3. Cover loosely with clean cloth</Text>
          <Text style={styles.warning}>⚠️ Do not use ice or butter</Text>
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
    backgroundColor: 'rgba(255, 140, 0, 0.1)',
    borderColor: 'rgba(255, 140, 0, 0.5)',
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
  },
  instructionTitle: { fontSize: 14, fontWeight: 'bold', color: '#FF8C00', marginBottom: 5 },
  instructionText: { fontSize: 12, color: '#FF8C00', marginBottom: 10 },
  steps: { gap: 6 },
  step: { fontSize: 11, color: 'rgba(255, 140, 0, 0.9)', lineHeight: 16 },
  warning: { fontSize: 11, color: '#FF4444', fontWeight: 'bold', marginTop: 6 },
});
