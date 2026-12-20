import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { Geolocation, Position } from '@capacitor/geolocation';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private static requestCounter = 0;
  getErrorMessage(error: unknown): string {
    const err = (
      typeof error === 'object' && error !== null
    )
      ? error as { message?: string; code?: string | number }
      : {};

    if (
      err.message === 'PERMISSION_DENIED' ||
      err.message === 'User denied Geolocation' ||
      err.code === 1 ||
      err.code === 'OS-PLUG-GLOC-0003'
    ) {
      return 'Permiso de ubicación denegado. Debes permitir el acceso.';
    }

    if (err.code === 2) {
      return 'No se pudo determinar la ubicación. Comprueba la señal.';
    }

    if (
      err.code === 3 ||
      err.code === 'OS-PLUG-GLOC-0010'
    ) {
      return 'La ubicación tardó demasiado. Inténtalo nuevamente.';
    }

    if (err.message === 'GEOLOCATION_UNSUPPORTED') {
      return 'Este navegador no admite la geolocalización.';
    }

    return 'No se pudo obtener la ubicación. Comprueba el GPS y los permisos.';
  }

  async getCurrentLocation(): Promise<Position> {
    const requestId = ++LocationService.requestCounter;
    const currentPlatform = Capacitor.getPlatform();

    console.log(`[GPS #${requestId}] Plataforma:`, currentPlatform);

    // Geolocalización desde el navegador
    if (currentPlatform === 'web') {
      return new Promise<Position>((resolve, reject) => {
        if (!navigator.geolocation) {
          reject(new Error('GEOLOCATION_UNSUPPORTED'));
          return;
        }

        console.log(`[GPS #${requestId}] Solicitando ubicación...`);

        navigator.geolocation.getCurrentPosition(
          (position) => {
            console.log(`[GPS #${requestId}] Ubicación recibida:`, position.coords);
            resolve(position as unknown as Position);
          },
          (error) => {
            console.error(`[GPS #${requestId}] Error del navegador:`, {
            codigo: error.code,
            mensaje: error.message
            });
            reject(error);
          },
          {
            enableHighAccuracy: false,
            timeout: 15000,
            maximumAge: 60000
          }
        );
      });
    }

    // Geolocalización desde Android
    let permissionStatus = await Geolocation.checkPermissions();

    if (permissionStatus.location !== 'granted') {
      permissionStatus = await Geolocation.requestPermissions();
    }

    if (permissionStatus.location !== 'granted') {
      throw new Error('PERMISSION_DENIED');
    }

    return await Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 30000,
      maximumAge: 0
    });
  }
}
