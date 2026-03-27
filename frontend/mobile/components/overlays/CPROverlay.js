import React, { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse } from 'react-native-svg';
import * as Speech from 'expo-speech';
import { COLORS, FONTS } from '../../theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedEllipse = Animated.createAnimatedComponent(Ellipse);

export default function CPROverlay({ width, height }) {
  const pulse = useSharedValue(28);

  const CHEST = { x: 0.5, y: 0.42 };

  useEffect(() => {
    // Pulsing animation for chest compression guides
    pulse.value = withRepeat(
      withTiming(38, { duration: 300 }),
      -1,
      true
    );

    // Text-to-speech guidance
    Speech.speak('Place both hands on the center of the chest and press down firmly at 100-120 compressions per minute', {
      language: 'en',
      pitch: 0.9,
      rate: 0.85,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const animProps = useAnimatedProps(() => ({
    r: pulse.value,
    opacity: 1.2 - pulse.value / 30,
  }));

  const cx = CHEST.x * width;
  const cy = CHEST.y * height;

  return (
    <View style={styles.container}>
      <Svg width={width} height={height}>
        {/* Left Hand Position */}
        <Ellipse
          cx={cx - 14}
          cy={cy}
          rx={18}
          ry={10}
          fill="rgba(0, 255, 136, 0.6)"
          stroke="#00FF88"
          strokeWidth={2}
        />

        {/* Right Hand Position */}
        <Ellipse
          cx={cx + 14}
          cy={cy}
          rx={18}
          ry={10}
          fill="rgba(0, 255, 136, 0.6)"
          stroke="#00FF88"
          strokeWidth={2}
        />

        {/* Chest Shadow */}
        <Ellipse
          cx={cx + 4}
          cy={cy + 5}
          rx={26}
          ry={12}
          fill="rgba(0, 0, 0, 0.3)"
        />

        {/* Pulsing Compression Circle */}
        <AnimatedCircle
          cx={cx}
          cy={cy}
          stroke="#00FF88"
          strokeWidth={2}
          fill="none"
          animatedProps={animProps}
        />
      </Svg>

      {/* Instruction Overlay */}
      <View style={styles.instructionBox}>
        <Text style={styles.instructionTitle}>CPR - CHEST COMPRESSIONS</Text>
        <Text style={styles.instructionText}>100-120 compressions per minute</Text>
        <View style={styles.compressionCounter}>
          <Text style={styles.counterLabel}>Depth: 5-6 cm</Text>
          <Text style={styles.counterLabel}>Hand Position: Center of chest</Text>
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
    backgroundColor: 'rgba(0, 255, 136, 0.1)',
    borderColor: 'rgba(0, 255, 136, 0.5)',
    borderWidth: 2,
    borderRadius: 12,
    padding: 15,
  },
  instructionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00FF88',
    marginBottom: 5,
  },
  instructionText: {
    fontSize: 12,
    color: '#00FF88',
    marginBottom: 10,
  },
  compressionCounter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  counterLabel: {
    fontSize: 11,
    color: 'rgba(0, 255, 136, 0.8)',
  },
});
