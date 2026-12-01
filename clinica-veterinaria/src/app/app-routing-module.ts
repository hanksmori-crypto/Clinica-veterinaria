import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'citas', pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth-module').then((m) => m.AuthModule)
  },
  {
    path: 'mascotas',
    loadChildren: () => import('./mascotas/mascotas-module').then((m) => m.MascotasModule)
  },
  {
    path: 'citas',
    loadChildren: () => import('./citas/citas-module').then((m) => m.CitasModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}