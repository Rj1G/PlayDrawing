import { Alert } from 'react-native';
import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';

export async function shareImage(uri) {
  try {
    if (!(await Sharing.isAvailableAsync())) {
      Alert.alert('Sharing not available', 'Is device par sharing support nahi hai.');
      return false;
    }
    await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: 'Share my Ginni artwork' });
    return true;
  } catch (e) {
    Alert.alert('Could not share', String((e && e.message) || e));
    return false;
  }
}

// Phone ki gallery me save. Permission na mile to friendly message.
export async function saveToPhone(uri) {
  try {
    const perm = await MediaLibrary.requestPermissionsAsync(true);
    if (!perm.granted) {
      Alert.alert('Permission needed', 'Photos me save karne ke liye Settings me permission allow karo.');
      return false;
    }
    await MediaLibrary.saveToLibraryAsync(uri);
    return true;
  } catch (e) {
    Alert.alert('Could not save to phone', String((e && e.message) || e));
    return false;
  }
}
