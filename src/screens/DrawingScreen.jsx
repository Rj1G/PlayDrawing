import React from 'react';
import StudioView from '../components/StudioView';

export default function DrawingScreen({ navigation, route }) {
  const { templateId = null, drawingId = null } = route.params || {};
  return <StudioView navigation={navigation} templateId={templateId} drawingId={drawingId} />;
}
