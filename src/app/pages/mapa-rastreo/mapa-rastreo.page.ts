
import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton,
  IonCard,
  IonCardContent
} from '@ionic/angular';

import * as L from 'leaflet';
import { Geolocation } from '@capacitor/geolocation';

@Component({
  selector: 'app-mapa-rastreo',
  templateUrl: './mapa-rastreo.page.html',
  styleUrls: ['./mapa-rastreo.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonCard,
    IonCardContent,
    CommonModule,
    FormsModule
  ],
})
export class MapaRastreoPage {

  @ViewChild('mapElement') mapElement!: ElementRef;

  private map!: L.Map;
  private marcador!: L.CircleMarker;
  private watchId: string | null = null;

  latitud: number | null = null;
  longitud: number | null = null;
  precision: number | null = null;

  estado = 'Esperando ubicación...';
  rastreando = false;

  ionViewDidEnter() {
    this.inicializarMapa();
    this.obtenerUbicacion();
  }

  private inicializarMapa() {
    if (this.map || !this.mapElement) {
      return;
    }

    this.map = L.map(this.mapElement.nativeElement).setView(
      [19.0, -70.7],
      8
    );

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);
  }

  async obtenerUbicacion() {
    try {
      this.estado = 'Obteniendo ubicación...';

      const posicion = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000
      });

      this.actualizarUbicacion(
        posicion.coords.latitude,
        posicion.coords.longitude,
        posicion.coords.accuracy
      );

      this.estado = 'Ubicación obtenida correctamente';

    } catch (error) {
      console.error('Error al obtener ubicación:', error);
      this.estado = 'No se pudo obtener la ubicación. Verifica los permisos del dispositivo.';
    }
  }

  async iniciarRastreo() {
    if (this.rastreando) {
      return;
    }

    try {
      this.estado = 'Iniciando rastreo...';

      this.watchId = await Geolocation.watchPosition(
        {
          enableHighAccuracy: true,
          timeout: 15000
        },
        (posicion, error) => {

          if (error) {
            console.error('Error durante el rastreo:', error);
            this.estado = 'Error al actualizar la ubicación';
            return;
          }

          if (posicion) {
            this.actualizarUbicacion(
              posicion.coords.latitude,
              posicion.coords.longitude,
              posicion.coords.accuracy
            );

            this.estado = 'Rastreo activo';
          }
        }
      );

      this.rastreando = true;

    } catch (error) {
      console.error('No se pudo iniciar el rastreo:', error);
      this.estado = 'No se pudo iniciar el rastreo';
    }
  }

  async detenerRastreo() {
    if (this.watchId !== null) {
      await Geolocation.clearWatch({ id: this.watchId });
      this.watchId = null;
    }

    this.rastreando = false;
    this.estado = 'Rastreo detenido';
  }

  private actualizarUbicacion(
    lat: number,
    lng: number,
    accuracy: number
  ) {
    this.latitud = lat;
    this.longitud = lng;
    this.precision = accuracy;

    const coordenadas: L.LatLngExpression = [lat, lng];

    if (!this.marcador) {
      this.marcador = L.circleMarker(coordenadas, {
        radius: 10,
        color: '#ffffff',
        fillColor: '#1769ff',
        fillOpacity: 1,
        weight: 3
      }).addTo(this.map);

    } else {
      this.marcador.setLatLng(coordenadas);
    }

    this.map.setView(coordenadas, 16);
  }

  async ionViewWillLeave() {
    await this.detenerRastreo();

    if (this.map) {
      this.map.remove();
      this.map = undefined as any;
      this.marcador = undefined as any;
    }
  }
}

