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
    path: 'detalle-vehiculo/:id',
    loadComponent: () =>
      import('./pages/detalle-vehiculo/detalle-vehiculo.page')
        .then((m) => m.DetalleVehiculoPage),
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
    path: 'ubicacion',
    loadComponent: () => import('./pages/ubicacion/ubicacion.page').then((m) => m.UbicacionPage),
  },
];
