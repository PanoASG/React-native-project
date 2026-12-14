import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import * as ImagePicker from 'expo-image-picker';

const MAX_WIDTH = 900;
// A Firestore document can hold at most 1 MB, so the photo must stay well below that.
const MAX_PHOTO_LENGTH = 800_000;

export class PermissionDeniedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PermissionDeniedError';
  }
}

// Lets the user take a photo or pick one from the gallery, then shrinks and compresses it.
// Returns a data URI that can be stored directly in the trip document, or null if cancelled.
export async function pickTripPhoto(source: 'camera' | 'library'): Promise<string | null> {
  const options: ImagePicker.ImagePickerOptions = {
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 1,
  };

  let result: ImagePicker.ImagePickerResult;
  if (source === 'camera') {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      throw new PermissionDeniedError('Camera access is needed to take a photo. You can allow it in Settings.');
    }
    result = await ImagePicker.launchCameraAsync(options);
  } else {
    // The system photo picker does not need a separate permission.
    result = await ImagePicker.launchImageLibraryAsync(options);
  }

  if (result.canceled || !result.assets?.length) {
    return null;
  }
  return compressPhoto(result.assets[0]);
}

async function compressPhoto(asset: ImagePicker.ImagePickerAsset): Promise<string> {
  const context = ImageManipulator.manipulate(asset.uri);
  if (asset.width > MAX_WIDTH) {
    context.resize({ width: MAX_WIDTH, height: null });
  }
  const image = await context.renderAsync();
  const saved = await image.saveAsync({ compress: 0.6, format: SaveFormat.JPEG, base64: true });

  if (!saved.base64) {
    throw new Error('Could not process the photo.');
  }
  const dataUri = `data:image/jpeg;base64,${saved.base64}`;
  if (dataUri.length > MAX_PHOTO_LENGTH) {
    throw new Error('This photo is too large. Please choose a different one.');
  }
  return dataUri;
}
