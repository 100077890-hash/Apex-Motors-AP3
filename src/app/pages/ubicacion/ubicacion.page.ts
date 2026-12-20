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

  // Datos de la ubicación
  latitude: number | null = null;
  longitude: number | null = null;
  accuracy: number | null = null;

  loading = false;
  locationError = '';

  // Datos del acelerómetro
  acceleration = {
    x: 0,
    y: 0,
    z: 0
  };

  sensorActive = false;
  sensorError = '';

  // Listener de Capacitor
  private accelListener?: PluginListenerHandle;

  // Listener directo del navegador
  private motionHandler?: (event: DeviceMotionEvent) => void;

  constructor(
    private locationService: LocationService,
    private zone: NgZone
  ) {}

  // Obtener la ubicación actual
  async getLocation(): Promise<void> {

    if (this.loading) {
      return;
    }

    this.loading = true;
    this.locationError = '';

    try {

      console.log('Solicitando ubicación...');

      const position =
        await this.locationService.getCurrentLocation();

      this.zone.run(() => {

        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.accuracy = position.coords.accuracy;

        console.log('Ubicación recibida:', position.coords);

      });

    } catch (error) {

      console.error('Error completo de ubicación:', error);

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

  // Iniciar el acelerómetro
  async startAccelerometer(): Promise<void> {

    if (this.sensorActive) {
      return;
    }

    this.sensorError = '';

    try {

      // Solicitar permiso cuando el navegador lo requiere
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

      // Versión web: escuchar directamente devicemotion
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

        console.log('Acelerómetro web activado.');

        return;
      }

      // Versión Android: utilizar Capacitor Motion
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

      console.log('Acelerómetro de Capacitor activado.');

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

    // Detener listener web
    if (this.motionHandler) {

      window.removeEventListener(
        'devicemotion',
        this.motionHandler
      );

      this.motionHandler = undefined;
    }

    // Detener listener de Capacitor
    if (this.accelListener) {

      await this.accelListener.remove();

      this.accelListener = undefined;
    }

    this.sensorActive = false;

    console.log('Acelerómetro detenido.');
  }

  // Limpiar los listeners al salir de la página
  ngOnDestroy(): void {
    void this.stopAccelerometer();
  }

}



