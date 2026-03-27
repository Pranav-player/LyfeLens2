import React from 'react';
import { View, Dimensions } from 'react-native';
import CPROverlay from './CPROverlay';
import BleedingOverlay from './BleedingOverlay';
import FractureOverlay from './FractureOverlay';
import BurnsOverlay from './BurnsOverlay';
import RecoveryOverlay from './RecoveryOverlay';

const { width, height } = Dimensions.get('window');

/**
 * OverlayManager - Renders the appropriate overlay based on medical condition
 * Integrates all overlay components and manages their display
 */
export default function OverlayManager({ condition, bodyPart = 'chest_midpoint' }) {
  const renderOverlay = () => {
    switch (condition) {
      case 'CARDIAC_ARREST':
        return <CPROverlay width={width} height={height} />;

      case 'BLEEDING':
        return <BleedingOverlay width={width} height={height} bodyPart={bodyPart} />;

      case 'FRACTURE':
        return <FractureOverlay width={width} height={height} bodyPart={bodyPart} />;

      case 'BURNS':
        return <BurnsOverlay width={width} height={height} bodyPart={bodyPart} />;

      case 'UNCONSCIOUS_BREATHING':
      case 'RECOVERY_POSITION':
        return <RecoveryOverlay width={width} height={height} />;

      default:
        // Default to CPR if condition unknown
        return <CPROverlay width={width} height={height} />;
    }
  };

  return renderOverlay();
}
