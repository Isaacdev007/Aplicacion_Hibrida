import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Preferences } from '@capacitor/preferences';

// Molde de datos para cada foto
export interface UserPhoto {
  filepath: string;
  webviewPath?: string;
}

@Injectable({ providedIn: 'root' })
export class PhotoService {

  public photos: UserPhoto[] = [];
  private PHOTO_STORAGE = 'photos';

  // Abre la cámara, guarda la foto y la agrega a la lista
  public async addNewToGallery() {
    const capturedPhoto = await Camera.getPhoto({
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera,
      quality: 100
    });

    const savedImage = await this.savePicture(capturedPhoto);
    this.photos.unshift(savedImage);

    // Guarda la lista completa para que persista al cerrar la app
    await Preferences.set({
      key: this.PHOTO_STORAGE,
      value: JSON.stringify(this.photos)
    });
  }

  // Convierte la foto a base64 y la escribe en el disco
  private async savePicture(photo: Photo): Promise<UserPhoto> {
    const response = await fetch(photo.webPath!);
    const blob = await response.blob();
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

    const fileName = Date.now() + '.jpeg';
    await Filesystem.writeFile({
      path: fileName,
      data: base64,
      directory: Directory.Documents
    });

    return { filepath: fileName, webviewPath: photo.webPath };
  }

  // Lee las fotos guardadas al abrir la app
  public async loadSaved() {
    const { value } = await Preferences.get({ key: this.PHOTO_STORAGE });
    this.photos = value ? JSON.parse(value) : [];

    for (let photo of this.photos) {
      const file = await Filesystem.readFile({
        path: photo.filepath,
        directory: Directory.Documents
      });
      photo.webviewPath = `data:image/jpeg;base64,${file.data}`;
    }
  }
}