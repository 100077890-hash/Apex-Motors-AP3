

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Network } from '@capacitor/network';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  private connectedSubject = new BehaviorSubject<boolean>(false);

  isConnected$ = this.connectedSubject.asObservable();

  private listenerRegistered = false;

  async startMonitoring(): Promise<void> {

    if (this.listenerRegistered) {
      return;
    }

    try {
      // Consultar el estado inicial
      const status = await Network.getStatus();
      this.connectedSubject.next(status.connected);

      // Escuchar cambios de conectividad
      await Network.addListener(
        'networkStatusChange',
        (status) => {
          this.connectedSubject.next(status.connected);

          console.log(
            status.connected ? 'En línea' : 'Sin conexión'
          );
        }
      );

      // Comprobar periódicamente el estado de la red
      setInterval(async () => {
        try {
          const currentStatus = await Network.getStatus();
          this.connectedSubject.next(currentStatus.connected);
        } catch (error) {
          console.error('Error al consultar la red:', error);
        }
      }, 5000);

      this.listenerRegistered = true;

    } catch (error) {
      console.error('Error al detectar la conexión:', error);
    }
  }
}
