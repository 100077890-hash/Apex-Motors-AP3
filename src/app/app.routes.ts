import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'catalogo',
    loadComponent: () => import('./pages/catalogo/catalogo.page').then((m) => m.CatalogoPage),
  },
  {
    path: 'detalle-vehiculo',
    loadComponent: () => import('./pages/detalle-vehiculo/detalle-vehiculo.page').then((m) => m.DetalleVehiculoPage),
  },
  {
    path: 'perfil',
    loadComponent: () => import('./pages/perfil/perfil.page').then((m) => m.PerfilPage),
  },
  {
    path: 'configuracion',
    loadComponent: () => import('./pages/configuracion/configuracion.page').then((m) => m.ConfiguracionPage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'modo-offline',
    loadComponent: () => import('./pages/modo-offline/modo-offline.page').then((m) => m.ModoOfflinePage),
  },
  {
    path: 'nfc-vehiculo',
    loadComponent: () => import('./pages/nfc-vehiculo/nfc-vehiculo.page').then((m) => m.NfcVehiculoPage),
  },
  {
    path: 'mapa-rastreo',
    loadComponent: () => import('./pages/mapa-rastreo/mapa-rastreo.page').then((m) => m.MapaRastreoPage),
  },
];
