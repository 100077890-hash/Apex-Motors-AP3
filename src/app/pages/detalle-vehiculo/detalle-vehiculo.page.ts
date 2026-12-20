import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

import {
  IonHeader,
  IonToolbar,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonBadge
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  arrowBackOutline,
  speedometerOutline,
  calendarOutline,
  settingsOutline,
  waterOutline,
  shieldCheckmarkOutline,
  cashOutline,
  carSportOutline
} from 'ionicons/icons';

// Información de cada vehículo
interface Vehiculo {
  nombre: string;
  marca: string;
  categoria: string;
  descripcion: string;
  motor: string;
  transmision: string;
  precio: string;
  imagen: string;
}

@Component({
  selector: 'app-detalle-vehiculo',
  templateUrl: './detalle-vehiculo.page.html',
  styleUrls: ['./detalle-vehiculo.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonGrid,
    IonRow,
    IonCol,
    IonBadge
  ]
})
export class DetalleVehiculoPage implements OnDestroy {

  // Vehículo seleccionado
  vehiculo: Vehiculo | null = null;

  private routeSubscription?: Subscription;

  // Variables para los gestos
  escala = 1;
  distanciaInicial = 0;
  escalaInicial = 1;

  temporizadorLongPress: ReturnType<typeof setTimeout> | undefined;
  mostrarInfo = false;

  posicionInicialX = 0;
  posicionInicialY = 0;

  // Catálogo de vehículos
  private vehiculos: Record<string, Vehiculo> = {

    porsche: {
      nombre: 'Porsche 911 Carrera',
      marca: 'PORSCHE',
      categoria: 'DEPORTIVO',
      descripcion: 'Ingeniería deportiva y elegancia alemana.',
      motor: '3.0L Boxer',
      transmision: 'Automática',
      precio: 'US$ 135,000',
      imagen: 'https://hips.hearstapps.com/hmg-prod/images/2020-porsche-911-carrera-s-402-1578950942.jpg?resize=1800:*'
    },

    bmw: {
      nombre: 'BMW M4 Competition',
      marca: 'BMW',
      categoria: 'DEPORTIVO',
      descripcion: 'Potencia, tecnología y diseño deportivo.',
      motor: '3.0L Twin Turbo',
      transmision: 'Automática',
      precio: 'US$ 98,000',
      imagen: 'https://hips.hearstapps.com/hmg-prod/images/2021-bmw-m4-manual-110-1619673992.jpg?crop=1.00xw:0.358xh;0,0.317xh&resize=1800:*'
    },

    mercedes: {
      nombre: 'Mercedes-AMG GT',
      marca: 'MERCEDES',
      categoria: 'LUJO',
      descripcion: 'Diseño exclusivo y carácter deportivo.',
      motor: '4.0L V8',
      transmision: 'Automática',
      precio: 'US$ 160,000',
      imagen: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900'
    },

    ferrari: {
      nombre: 'Ferrari 296 GTB',
      marca: 'FERRARI',
      categoria: 'SUPERDEPORTIVO',
      descripcion: 'Innovación híbrida y alto rendimiento.',
      motor: 'V6 Híbrido',
      transmision: 'Automática',
      precio: 'US$ 350,000',
      imagen: 'https://cdn.motor1.com/images/mgl/Rq6lOw/749:0:3000:3000/ferrari-296-gtb-by-novitec.webp'
    }
  };

  constructor(private route: ActivatedRoute) {

    addIcons({
      arrowBackOutline,
      speedometerOutline,
      calendarOutline,
      settingsOutline,
      waterOutline,
      shieldCheckmarkOutline,
      cashOutline,
      carSportOutline
    });

    // Leer el identificador del vehículo desde la ruta
    this.routeSubscription = this.route.paramMap.subscribe(params => {

      const id = params.get('id') ?? '';

      this.vehiculo = this.vehiculos[id] ?? null;

      // Restablecer los gestos al cambiar de vehículo
      this.escala = 1;
      this.mostrarInfo = false;

    });
  }

  // Iniciar gestos táctiles
  iniciarGestos(event: TouchEvent) {

    if (event.touches.length === 2) {

      this.cancelarPulsacion();

      this.distanciaInicial = this.calcularDistancia(
        event.touches[0],
        event.touches[1]
      );

      this.escalaInicial = this.escala;

    } else if (event.touches.length === 1) {

      this.posicionInicialX = event.touches[0].clientX;
      this.posicionInicialY = event.touches[0].clientY;

      this.temporizadorLongPress = setTimeout(() => {
        this.mostrarInfo = true;
      }, 700);

    }
  }

  // Detectar movimiento y zoom
  moverGestos(event: TouchEvent) {

    if (event.touches.length === 2) {

      this.cancelarPulsacion();

      const distanciaActual = this.calcularDistancia(
        event.touches[0],
        event.touches[1]
      );

      if (this.distanciaInicial > 0) {

        const nuevaEscala =
          this.escalaInicial *
          (distanciaActual / this.distanciaInicial);

        this.escala = Math.min(2.5, Math.max(1, nuevaEscala));
      }

    } else if (event.touches.length === 1) {

      const movimientoX = Math.abs(
        event.touches[0].clientX - this.posicionInicialX
      );

      const movimientoY = Math.abs(
        event.touches[0].clientY - this.posicionInicialY
      );

      if (movimientoX > 12 || movimientoY > 12) {
        this.cancelarPulsacion();
      }
    }
  }

  finalizarGestos() {
    this.cancelarPulsacion();
    this.distanciaInicial = 0;
  }

  calcularDistancia(touch1: Touch, touch2: Touch): number {

    const diferenciaX = touch2.clientX - touch1.clientX;
    const diferenciaY = touch2.clientY - touch1.clientY;

    return Math.sqrt(
      diferenciaX * diferenciaX +
      diferenciaY * diferenciaY
    );
  }

  cancelarPulsacion() {

    if (this.temporizadorLongPress) {
      clearTimeout(this.temporizadorLongPress);
      this.temporizadorLongPress = undefined;
    }
  }

  cerrarInfo() {
    this.mostrarInfo = false;
  }

  cotizarVehiculo() {
    console.log('Vehículo seleccionado:', this.vehiculo?.nombre);
  }

  ngOnDestroy() {
    this.cancelarPulsacion();
    this.routeSubscription?.unsubscribe();
  }
}

