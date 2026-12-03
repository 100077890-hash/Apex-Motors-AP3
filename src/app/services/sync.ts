

import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { NetworkService } from './network.service';
import { Network } from '@capacitor/network';

@Injectable({
  providedIn: 'root'
})
export class SyncService {

  private storageReady!: Storage;
  private isSyncing = false;
  private yaIniciada = false;

  mensajeSincronizacion = '';

  constructor(
    private storageService: Storage,
    private networkService: NetworkService
  ) {}

  async iniciarSincronizacion(): Promise<void> {
    if (this.yaIniciada) {
      return;
    }

    try {
      this.storageReady = await this.storageService.create();
      this.yaIniciada = true;

      this.networkService.isConnected$.subscribe(async (connected) => {

        if (!connected) {
          this.mensajeSincronizacion =
            'Sin conexión. Sincronización pendiente.';

          await this.storageReady.set(
            'vehiculoOfflineEstado',
            'Pendiente'
          );

          return;
        }

        if (connected && !this.isSyncing) {
          await this.sincronizarDatos();
        }
      });

    } catch (error) {
      console.error('Error al iniciar la sincronización:', error);
    }
  }

  private async sincronizarDatos(): Promise<void> {
    if (this.isSyncing) {
      return;
    }

    this.isSyncing = true;

    try {
      const estadoRed = await Network.getStatus();

      if (!estadoRed.connected) {
        this.mensajeSincronizacion =
          'Sin conexión. Sincronización pendiente.';

        await this.storageReady.set(
          'vehiculoOfflineEstado',
          'Pendiente'
        );

        return;
      }

      const vehiculo = await this.storageReady.get('vehiculoOffline');

      if (vehiculo) {
        await this.storageReady.set(
          'vehiculoOfflineEstado',
          'Sincronizado'
        );

        await this.storageReady.set(
          'ultimaSincronizacion',
          new Date().toISOString()
        );

        this.mensajeSincronizacion =
          'Sincronización local completada: ' + vehiculo;

        console.log(this.mensajeSincronizacion);
      }

    } catch (error) {
      console.error('Error durante la sincronización:', error);

      this.mensajeSincronizacion =
        'No se pudo completar la sincronización.';

    } finally {
      this.isSyncing = false;
    }
  }
}
