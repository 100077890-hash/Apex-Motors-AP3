import { Component, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent
} from '@ionic/angular';

import { Motion } from '@capacitor/motion';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';

import { LocationService } from '../../services/location.service';

@Component({
  selector: 'app-ubicacion',
  templateUrl: './ubicacion.page.html',
  styleUrls: ['./ubicacion.page.scss'],
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
  ],
})
export class UbicacionPage implements OnDestroy {

  // Datos de geolocalización
  latitude: number | null = null;
  longitude: number | null = null;
  accuracy: number | null = null;

  loading = false;
  locationError = '';

  // Datos de la geocerca
  referenceLatitude: number | null = null;
  referenceLongitude: number | null = null;
  geofenceRadius = 500;

  geofenceDistance: number | null = null;
  geofenceStatus: 'inside' | 'outside' | null = null;
  geofenceMessage = '';
  geofenceError = '';
  geofenceLoading = false;

  // Datos del acelerómetro
  acceleration = {
    x: 0,
    y: 0,
    z: 0
  };

  sensorActive = false;
  sensorError = '';

  private accelListener?: PluginListenerHandle;
  private motionHandler?: (event: DeviceMotionEvent) => void;

  constructor(
    private locationService: LocationService,
    private zone: NgZone
  ) {}

  // ==========================================
  // GEOLOCALIZACIÓN
  // ==========================================

  async getLocation(): Promise<void> {

    if (this.loading) {
      return;
    }

    this.loading = true;
    this.locationError = '';

    try {

      const position =
        await this.locationService.getCurrentLocation();

      this.zone.run(() => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.accuracy = position.coords.accuracy;
      });

    } catch (error) {

      this.zone.run(() => {
        this.locationError =
          this.locationService.getErrorMessage(error);
      });

    } finally {

      this.zone.run(() => {
        this.loading = false;
      });

    }
  }

  // ==========================================
  // GEOFENCING - PARTICIPANTE 3
  // ==========================================

  // Modificar latitud del punto de referencia
  onReferenceLatitudeChange(event: Event): void {

    const value = (event.target as HTMLInputElement).value;

    this.referenceLatitude =
      value.trim() === '' ? null : Number(value);

    this.clearGeofenceResult();
  }

  // Modificar longitud del punto de referencia
  onReferenceLongitudeChange(event: Event): void {

    const value = (event.target as HTMLInputElement).value;

    this.referenceLongitude =
      value.trim() === '' ? null : Number(value);

    this.clearGeofenceResult();
  }

  // Modificar el radio de la geocerca
  onGeofenceRadiusChange(event: Event): void {

    const value = (event.target as HTMLInputElement).value;

    this.geofenceRadius =
      value.trim() === '' ? 0 : Number(value);

    this.clearGeofenceResult();
  }

  // Limpiar resultados anteriores cuando cambia la configuración
  private clearGeofenceResult(): void {

    this.geofenceDistance = null;
    this.geofenceStatus = null;
    this.geofenceMessage = '';
    this.geofenceError = '';
  }

  // Establecer la ubicación actual como punto de referencia
  async setReferenceToCurrentLocation(): Promise<void> {

    if (this.geofenceLoading) {
      return;
    }

    this.geofenceLoading = true;
    this.geofenceError = '';
    this.clearGeofenceResult();

    try {

      const position =
        await this.locationService.getCurrentLocation();

      this.zone.run(() => {

        this.referenceLatitude =
          Number(position.coords.latitude.toFixed(6));

        this.referenceLongitude =
          Number(position.coords.longitude.toFixed(6));

        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.accuracy = position.coords.accuracy;

        this.geofenceMessage =
          'Punto de referencia establecido correctamente.';

      });

    } catch (error) {

      this.zone.run(() => {
        this.geofenceError =
          this.locationService.getErrorMessage(error);
      });

    } finally {

      this.zone.run(() => {
        this.geofenceLoading = false;
      });

    }
  }

  // Comprobar si el usuario está dentro o fuera del área
  async checkGeofence(): Promise<void> {

    if (this.geofenceLoading) {
      return;
    }

    this.geofenceError = '';
    this.geofenceMessage = '';
    this.geofenceDistance = null;
    this.geofenceStatus = null;

    // Validar coordenadas del punto de referencia
    if (
      this.referenceLatitude === null ||
      this.referenceLongitude === null ||
      !Number.isFinite(this.referenceLatitude) ||
      !Number.isFinite(this.referenceLongitude)
    ) {
      this.geofenceError =
        'Establece las coordenadas del punto de referencia.';
      return;
    }

    if (
      this.referenceLatitude < -90 ||
      this.referenceLatitude > 90
    ) {
      this.geofenceError =
        'La latitud debe estar entre -90 y 90.';
      return;
    }

    if (
      this.referenceLongitude < -180 ||
      this.referenceLongitude > 180
    ) {
      this.geofenceError =
        'La longitud debe estar entre -180 y 180.';
      return;
    }

    if (
      !Number.isFinite(this.geofenceRadius) ||
      this.geofenceRadius <= 0 ||
      this.geofenceRadius > 20000000
    ) {
      this.geofenceError =
        'El radio debe ser mayor que cero y no superar 20,000,000 metros.';
      return;
    }

    this.geofenceLoading = true;

    try {

      // Obtener la posición real del dispositivo
      const position =
        await this.locationService.getCurrentLocation();

      const userLatitude = position.coords.latitude;
      const userLongitude = position.coords.longitude;

      // Actualizar los datos de ubicación
      this.latitude = userLatitude;
      this.longitude = userLongitude;
      this.accuracy = position.coords.accuracy;

      // Calcular distancia usando Haversine
      const distance = this.calculateHaversineDistance(
        userLatitude,
        userLongitude,
        this.referenceLatitude,
        this.referenceLongitude
      );

      this.geofenceDistance = distance;

      // Determinar si está dentro o fuera del radio
      this.geofenceStatus =
        distance <= this.geofenceRadius
          ? 'inside'
          : 'outside';

      if (this.geofenceStatus === 'inside') {

        this.geofenceMessage =
          'Estás DENTRO de la geocerca. Te encuentras dentro del área establecida.';

      } else {

        this.geofenceMessage =
          'Estás FUERA de la geocerca. Has superado el radio permitido.';

      }

    } catch (error) {

      this.geofenceError =
        this.locationService.getErrorMessage(error);

    } finally {

      this.geofenceLoading = false;
    }
  }

  // Fórmula de Haversine: distancia entre dos coordenadas terrestres
  private calculateHaversineDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {

    // Radio medio de la Tierra en metros
    const EARTH_RADIUS = 6371000;

    // Convertir grados a radianes
    const toRadians = (degrees: number): number => {
      return degrees * Math.PI / 180;
    };

    const latitudeDifference =
      toRadians(lat2 - lat1);

    const longitudeDifference =
      toRadians(lon2 - lon1);

    const latitude1 = toRadians(lat1);
    const latitude2 = toRadians(lat2);

    const a =
      Math.sin(latitudeDifference / 2) ** 2 +
      Math.cos(latitude1) *
      Math.cos(latitude2) *
      Math.sin(longitudeDifference / 2) ** 2;

    // Evitar pequeñas imprecisiones de redondeo
    const boundedA = Math.min(1, Math.max(0, a));

    const centralAngle =
      2 * Math.atan2(
        Math.sqrt(boundedA),
        Math.sqrt(1 - boundedA)
      );

    return EARTH_RADIUS * centralAngle;
  }

  // ==========================================
  // ACELERÓMETRO
  // ==========================================

  async startAccelerometer(): Promise<void> {

    if (this.sensorActive) {
      return;
    }

    this.sensorError = '';

    try {

      if (
        typeof DeviceMotionEvent !== 'undefined' &&
        'requestPermission' in DeviceMotionEvent
      ) {

        const motionApi = DeviceMotionEvent as unknown as {
          requestPermission: () =>
            Promise<'granted' | 'denied'>
        };

        const permission = await motionApi.requestPermission();

        if (permission !== 'granted') {
          throw new Error('Permiso del sensor denegado.');
        }
      }

      // Versión web
      if (Capacitor.getPlatform() === 'web') {

        this.motionHandler = (event: DeviceMotionEvent) => {

          const data =
            event.accelerationIncludingGravity ??
            event.acceleration;

          if (!data) {
            return;
          }

          this.zone.run(() => {
            this.acceleration = {
              x: data.x ?? 0,
              y: data.y ?? 0,
              z: data.z ?? 0
            };
          });

        };

        window.addEventListener(
          'devicemotion',
          this.motionHandler
        );

        this.sensorActive = true;
        return;
      }

      // Versión Android con Capacitor Motion
      this.accelListener = await Motion.addListener(
        'accel',
        (event) => {

          const data =
            event.accelerationIncludingGravity ??
            event.acceleration;

          this.zone.run(() => {
            this.acceleration = {
              x: data.x ?? 0,
              y: data.y ?? 0,
              z: data.z ?? 0
            };
          });

        }
      );

      this.sensorActive = true;

    } catch (error) {

      this.sensorError =
        error instanceof Error
          ? error.message
          : 'No se pudo acceder al acelerómetro.';

      console.error('Error del acelerómetro:', error);
    }
  }

  // Detener el acelerómetro
  async stopAccelerometer(): Promise<void> {

    if (this.motionHandler) {

      window.removeEventListener(
        'devicemotion',
        this.motionHandler
      );

      this.motionHandler = undefined;
    }

    if (this.accelListener) {

      await this.accelListener.remove();
      this.accelListener = undefined;
    }

    this.sensorActive = false;
  }

  // Limpiar listeners al salir de la página
  ngOnDestroy(): void {
    void this.stopAccelerometer();
  }

}



