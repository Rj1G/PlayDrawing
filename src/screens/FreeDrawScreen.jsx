import React from 'react';
import StudioView from '../components/StudioView';

export default function FreeDrawScreen({ navigation, route }) {
  const { drawingId = null } = route.params || {};
  return <StudioView navigation={navigation} drawingId={drawingId} />;
}
