
import { Component, OnInit } from '@angular/core';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Storage } from '@ionic/storage-angular';
import { NetworkService } from '../../services/network.service';
import { SyncService } from '../../services/sync';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from '@ionic/angular';

@Component({
  selector: 'app-modo-offline',
  templateUrl: './modo-offline.page.html',
  styleUrls: ['./modo-offline.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    AsyncPipe,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton
  ]
})
export class ModoOfflinePage implements OnInit {

  mensaje = '';
  vehiculoGuardado = '';

  private storage!: Storage;

constructor(
  private storageService: Storage,
  public syncService: SyncService,
  public networkService: NetworkService
) {}

  async ngOnInit() {
    try {
      this.storage = await this.storageService.create();

      const dato = await this.storage.get('vehiculoOffline');

      if (dato) {
        this.vehiculoGuardado = dato;
      }

    } catch (error) {
      console.error('Error al iniciar Ionic Storage:', error);
    }
  }

  async guardarDato() {
    try {
      await this.storage.set(
        'vehiculoOffline',
        'BMW M4 Competition'
      );

      this.vehiculoGuardado = 'BMW M4 Competition';

      this.mensaje =
        '¡Datos guardados localmente correctamente!';

    } catch (error) {
      console.error('Error al guardar el dato:', error);

      this.mensaje =
        'No se pudo guardar el dato localmente.';
    }
  }
}
