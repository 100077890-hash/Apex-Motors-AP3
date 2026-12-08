
import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonIcon,
  IonBadge,
  IonItem,
  IonLabel
} from '@ionic/angular';

@Component({
  selector: 'app-nfc-vehiculo',
  templateUrl: './nfc-vehiculo.page.html',
  styleUrls: ['./nfc-vehiculo.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonIcon,
    IonBadge,
    IonItem,
    IonLabel,
    CommonModule,
    FormsModule
  ],
})
export class NfcVehiculoPage {

  escaneando = false;
  vehiculoEncontrado = false;
  mensaje = 'Acerca una etiqueta NFC para identificar un vehículo.';

  vehiculo = {
    codigo: 'APEX-BMW-001',
    marca: 'BMW',
    modelo: 'M4 Competition',
    anio: 2025,
    motor: '3.0L TwinPower Turbo',
    potencia: '510 HP',
    color: 'Negro metálico'
  };

  constructor(private cdr: ChangeDetectorRef) {}

  simularEscaneo() {
    this.escaneando = true;
    this.vehiculoEncontrado = false;
    this.mensaje = 'Leyendo etiqueta NFC...';
    this.cdr.detectChanges();

    setTimeout(() => {
      this.escaneando = false;
      this.vehiculoEncontrado = true;
      this.mensaje = '¡Vehículo identificado correctamente!';
      this.cdr.detectChanges();
    }, 1500);
  }

  reiniciarEscaneo() {
    this.vehiculoEncontrado = false;
    this.mensaje = 'Acerca una etiqueta NFC para identificar un vehículo.';
  }

}
