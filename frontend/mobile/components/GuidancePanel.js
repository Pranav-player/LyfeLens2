import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { COLORS, FONTS } from '../theme';
import { Stethoscope, Play, AlertTriangle } from 'lucide-react-native';

export default function GuidancePanel({ 
  analysisResult = null, 
  onAnalyze = () => {}, 
  onEmergency = () => {},
  analyzing = false,
  analyzeDisabled = false
}) {
  const [stepIndex, setStepIndex] = useState(0);

  // Sample guidance steps - can be replaced with data from backend
  const steps = analysisResult?.guidance_steps || [
    { step: 1, title: 'Ensure Scene Safety', description: 'Check for hazards and make the environment safe before approaching.' },
    { step: 2, title: 'Check Responsiveness', description: 'Tap and shout to check if the person is conscious.' },
    { step: 3, title: 'Check for Breathing', description: 'Tilt head back gently. Look, listen, and feel for normal breathing.' },
    { step: 4, title: 'Call Emergency Services', description: 'Call 112 immediately and inform them of the situation.' },
    { step: 5, title: 'Begin CPR', description: 'Place hands on chest and perform chest compressions at 100-120 bpm.' },
    { step: 6, title: 'Use AED', description: 'If available, apply AED pads and follow voice prompts.' },
  ];

  const currentStep = steps[stepIndex];
  const condition = analysisResult?.condition_code || 'Analyzing...';
  const confidence = analysisResult?.confidence || 0;

  const handleNextStep = () => {
    if (stepIndex < steps.length - 1) {
      setStepIndex(stepIndex + 1);
    }
  };

  const handlePrevStep = () => {
    if (stepIndex > 0) {
      setStepIndex(stepIndex - 1);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.handle} />
      
      {/* Analysis Result Display */}
      {analysisResult && (
        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>Analysis Result</Text>
          <View style={styles.resultContent}>
            <Text style={styles.conditionCode}>{condition}</Text>
            <View style={styles.confidenceBar}>
              <View 
                style={[
                  styles.confidenceProgress,
                  { width: `${confidence}%` }
                ]}
              />
            </View>
            <Text style={styles.confidenceText}>Confidence: {Math.round(confidence)}%</Text>
          </View>
        </View>
      )}

      <View style={styles.headerRow}>
        <View style={styles.iconBox}>
          <Stethoscope color={COLORS.primary} size={32} />
        </View>
        <View style={styles.headerTextCol}>
          <Text style={styles.stepCount}>Step {currentStep.step} of {steps.length}</Text>
          <Text style={styles.title}>{currentStep.title}</Text>
        </View>
      </View>

      <View style={styles.instructionsBox}>
        <Text style={styles.instructionsText}>
          {currentStep.description}
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: 'rgba(255,255,255,0.1)' }]} 
          onPress={onAnalyze}
          disabled={analyzing || analyzeDisabled}
        >
          {analyzing ? (
            <ActivityIndicator color={COLORS.primary} size="small" />
          ) : (
            <>
              <Text style={[styles.actionText, { color: COLORS.primary }]}>Analyze</Text>
              <Play color={COLORS.primary} size={20} />
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, { backgroundColor: COLORS.error }]} 
          onPress={onEmergency}
        >
          <AlertTriangle color={COLORS.onPrimaryFixed} size={20} />
          <Text style={styles.actionText}>Emergency</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navigationContainer}>
        <TouchableOpacity 
          style={[styles.navButton, stepIndex === 0 && styles.navButtonDisabled]}
          onPress={handlePrevStep}
          disabled={stepIndex === 0}
        >
          <Text style={styles.navButtonText}>← Previous</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navButton, stepIndex === steps.length - 1 && styles.navButtonDisabled]}
          onPress={handleNextStep}
          disabled={stepIndex === steps.length - 1}
        >
          <Text style={styles.navButtonText}>Next →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 120, // above bottom nav
    left: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 32,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  handle: {
    width: 48,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(172, 199, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(172, 199, 255, 0.3)',
  },
  headerTextCol: {
    flex: 1,
  },
  stepCount: {
    ...FONTS.label,
    color: COLORS.primary,
    marginBottom: 4,
  },
  title: {
    ...FONTS.headlineBlack,
    fontSize: 24,
    color: COLORS.onSurface,
  },
  instructionsBox: {
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 16,
    borderRadius: 16,
    marginTop: 20,
    marginBottom: 20,
  },
  instructionsText: {
    ...FONTS.body,
    color: COLORS.onSurfaceVariant,
    fontSize: 16,
    lineHeight: 24,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    height: 60,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    flex: 1,
  },
  actionText: {
    ...FONTS.headlineBold,
    color: COLORS.background,
    fontSize: 18,
  },
  resultBox: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.3)',
  },
  resultLabel: {
    ...FONTS.label,
    color: COLORS.secondary,
    marginBottom: 8,
    fontSize: 12,
  },
  resultContent: {
    gap: 8,
  },
  conditionCode: {
    ...FONTS.headlineBold,
    color: COLORS.onSurface,
    fontSize: 18,
  },
  confidenceBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  confidenceProgress: {
    height: '100%',
    backgroundColor: COLORS.secondary,
    borderRadius: 3,
  },
  confidenceText: {
    ...FONTS.body,
    color: COLORS.onSurfaceVariant,
    fontSize: 12,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  navigationContainer: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  navButton: {
    flex: 1,
    backgroundColor: 'rgba(172, 199, 255, 0.15)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(172, 199, 255, 0.3)',
    alignItems: 'center',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navButtonText: {
    ...FONTS.body,
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  }
});
