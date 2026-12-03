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
import { SyncService } from './services/sync';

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

  isConnected$ = this.networkService.isConnected$;

  constructor(
    private networkService: NetworkService,
    private syncService: SyncService
  ) {
    this.networkService.startMonitoring();
    this.syncService.iniciarSincronizacion();
  }
}