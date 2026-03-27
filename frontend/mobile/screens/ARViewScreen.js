import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated, Alert } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { COLORS, FONTS } from '../theme';
import BottomNav from '../components/BottomNav';
import GuidancePanel from '../components/GuidancePanel';
import { Activity, ShieldAlert } from 'lucide-react-native';
import OverlayManager from '../../components/overlays/OverlayManager';
import apiService from '../services/api';
import { inferSceneTypeFromBase64Jpeg } from '../services/mlService';

export default function ARViewScreen({ navigation, route }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanAnim] = useState(new Animated.Value(0));
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [location, setLocation] = useState(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState(route?.params?.sessionId || null);
  const cameraRef = useRef(null);
  const sessionId = activeSessionId;

  useEffect(() => {
    // Request location permissions and get current location
    const getLocation = async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status === 'granted') {
          const loc = await Location.getCurrentPositionAsync({});
          setLocation(loc.coords);
        }
      } catch (error) {
        console.error('Error getting location:', error);
      }
    };

    getLocation();

    // Start animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scanAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(scanAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, []);

  useEffect(() => {
    // If navigation later provides a sessionId, adopt it.
    if (route?.params?.sessionId) {
      setActiveSessionId(route.params.sessionId);
    }
  }, [route?.params?.sessionId]);

  useEffect(() => {
    // Ensure we always have a sessionId, even if this screen is opened directly
    // (e.g. fast refresh, deep navigation, or state reset).
    let cancelled = false;

    const ensureSession = async () => {
      if (activeSessionId) return;
      try {
        const newSessionId = await apiService.startSession();
        if (!cancelled) setActiveSessionId(newSessionId);
      } catch (error) {
        console.error('Failed to start session in AR view:', error);
        if (!cancelled) setActiveSessionId(`fallback_${Date.now()}`);
      }
    };

    ensureSession();
    return () => {
      cancelled = true;
    };
  }, [activeSessionId]);

  const ensureSessionId = async () => {
    if (activeSessionId) return activeSessionId;
    try {
      const newSessionId = await apiService.startSession();
      setActiveSessionId(newSessionId);
      return newSessionId;
    } catch (error) {
      console.error('Failed to start session during capture:', error);
      const fallback = `fallback_${Date.now()}`;
      setActiveSessionId(fallback);
      return fallback;
    }
  };

  const captureAndAnalyze = async () => {
    if (!cameraRef.current || !cameraReady) {
      Alert.alert('Error', 'Camera is still starting. Please wait a moment and try again.');
      return;
    }

    try {
      setAnalyzing(true);

      const sid = await ensureSessionId();

      // Capture photo from camera
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        base64: true,
      });

      if (!photo.base64) {
        throw new Error('Failed to capture image');
      }

      // Run on-device ML first to pick the most likely scenario.
      // If ML is confident, request cached guidance from backend (fast, no Gemini call).
      // Otherwise, send the image for Gemini analysis.
      const { sceneType } = await inferSceneTypeFromBase64Jpeg(photo.base64);

      const result = await apiService.analyzeScene(
        sid,
        sceneType || '',
        sceneType ? null : photo.base64,
        '',
        location?.latitude || 0,
        location?.longitude || 0
      );

      setAnalysisResult(result);
      console.log('Analysis result:', result);
    } catch (error) {
      console.error('Error analyzing scene:', error);
      Alert.alert('Analysis Error', error.message);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleEmergency = async () => {
    if (!sessionId) {
      Alert.alert('Error', 'Session not initialized');
      return;
    }

    try {
      const result = await apiService.triggerEmergencyAlert(
        sessionId,
        analysisResult?.condition_code || 'EMERGENCY',
        location?.latitude || 0,
        location?.longitude || 0,
        'Emergency triggered from LyfeLens AR View'
      );
      Alert.alert('Emergency Recorded', result.message);
    } catch (error) {
      console.error('Error triggering emergency:', error);
      Alert.alert('Error', 'Failed to record emergency');
    }
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>We need your permission to show the camera</Text>
        <TouchableOpacity style={styles.permissionBtn} onPress={requestPermission}>
          <Text style={styles.permissionBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const translateY = scanAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 100]
  });

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.permissionText}>We need your permission to show the camera</Text>
        <TouchableOpacity style={styles.permissionBtn} onPress={requestPermission}>
          <Text style={styles.permissionBtnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onCameraReady={() => setCameraReady(true)}
      />
      
      {/* AR Overlay - Shows condition-specific guidance */}
      {analysisResult && (
        <OverlayManager 
          condition={analysisResult.condition_code} 
          bodyPart={analysisResult.body_part}
        />
      )}

      {/* Dark overlay for AR contrast - only shown when no analysis yet */}
      {!analysisResult && <View style={styles.overlay} />}

      {/* Top HUD */}
      <View style={styles.topHud}>
        <View style={styles.statusBadge}>
          <Activity color={COLORS.primary} size={18} />
          <Text style={styles.statusText}>
            {analyzing ? 'ANALYZING...' : analysisResult ? analysisResult.condition_code : 'READY'}
          </Text>
        </View>
        <TouchableOpacity style={styles.closeBtn} onPress={() => navigation.navigate('Home')}>
          <ShieldAlert color={COLORS.error} size={24} />
        </TouchableOpacity>
      </View>

      {/* AR Reticle - shown when no analysis result yet */}
      {!analysisResult && (
        <View style={styles.reticleContainer}>
          <View style={styles.reticleBox}>
            <View style={[styles.corner, styles.tl]} />
            <View style={[styles.corner, styles.tr]} />
            <View style={[styles.corner, styles.bl]} />
            <View style={[styles.corner, styles.br]} />
          </View>
          <Animated.View style={[styles.scanLine, { transform: [{ translateY }] }]} />
        </View>
      )}

      {/* Slide up panel */}
      <GuidancePanel 
        analysisResult={analysisResult}
        onAnalyze={captureAndAnalyze}
        onEmergency={handleEmergency}
        analyzing={analyzing}
        analyzeDisabled={!cameraReady || !sessionId}
      />

      <BottomNav activeTab="analysis" onTabSelect={(tab) => {
        if(tab === 'home') navigation.navigate('Home');
        if(tab === 'emergency') handleEmergency();
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  permissionText: {
    ...FONTS.body,
    color: COLORS.onSurfaceVariant,
    textAlign: 'center',
    marginBottom: 20,
    fontSize: 16,
  },
  permissionBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 16,
  },
  permissionBtnText: {
    ...FONTS.headlineBold,
    color: COLORS.onPrimaryFixed,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  topHud: {
    position: 'absolute',
    top: 60,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    gap: 8,
  },
  statusText: {
    ...FONTS.label,
    color: COLORS.onSurface,
  },
  closeBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  reticleContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  reticleBox: {
    width: 250,
    height: 250,
    borderWidth: 1,
    borderColor: 'rgba(172, 199, 255, 0.2)',
    borderRadius: 40,
    position: 'relative',
  },
  corner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: COLORS.primary,
  },
  tl: { top: -2, left: -2, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 16 },
  tr: { top: -2, right: -2, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 16 },
  bl: { bottom: -2, left: -2, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 16 },
  br: { bottom: -2, right: -2, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 16 },
  scanLine: {
    position: 'absolute',
    width: 300,
    height: 2,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 5,
  }
});
