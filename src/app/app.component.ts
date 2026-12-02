import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';

import {
  IonApp,
  IonRouterOutlet,
  IonMenu,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle
} from '@ionic/angular';

import { OpcionesNavegacionComponent } from './opciones-navegacion/opciones-navegacion.component';
import { NetworkService } from './services/network.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    AsyncPipe,
    IonApp,
    IonRouterOutlet,
    IonMenu,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    OpcionesNavegacionComponent
  ],
})
export class AppComponent {

  // Estado de conexión disponible para la interfaz
  isConnected$ = this.networkService.isConnected$;

  constructor(private networkService: NetworkService) {

    // Iniciar la detección de red al abrir la aplicación
    this.networkService.startMonitoring();

  }
}
