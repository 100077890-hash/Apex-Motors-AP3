
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Network } from '@capacitor/network';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  // Estado de conexión compartido con la aplicación
  private connectedSubject = new BehaviorSubject<boolean>(false);

  // Observable que permite consultar el estado de la red
  isConnected$ = this.connectedSubject.asObservable();

  private listenerRegistered = false;

  // Consulta el estado inicial y escucha los cambios de conexión
  async startMonitoring(): Promise<void> {

    if (this.listenerRegistered) {
      return;
    }

    try {
      const status = await Network.getStatus();
      this.connectedSubject.next(status.connected);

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
