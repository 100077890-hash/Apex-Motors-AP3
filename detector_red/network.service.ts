
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Network } from '@capacitor/network';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  // Estado inicial de la conexión
  private connectedSubject = new BehaviorSubject<boolean>(false);

  // Observable para informar a los componentes
  isConnected$ = this.connectedSubject.asObservable();

  // Evita registrar varias veces el listener
  private listenerRegistered = false;

  // Consulta el estado actual y escucha los cambios
  async startMonitoring(): Promise<void> {

    if (this.listenerRegistered) {
      return;
    }

    try {
      // Obtener el estado actual de la red
      const status = await Network.getStatus();
      this.connectedSubject.next(status.connected);

      // Detectar cambios en tiempo real
      await Network.addListener(
        'networkStatusChange',
        (status) => {
          this.connectedSubject.next(status.connected);
          console.log(
            status.connected ? 'En línea' : 'Sin conexión'
          );
        }
      );

      this.listenerRegistered = true;

    } catch (error) {
      console.error('Error al detectar la conexión:', error);
    }
  }
}
