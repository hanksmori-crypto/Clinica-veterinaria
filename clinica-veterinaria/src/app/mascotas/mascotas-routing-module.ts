import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegistroMascotaComponent } from './registro-mascota/registro-mascota';
import { HistorialMascotaComponent } from './historial-mascota/historial-mascota';

const routes: Routes = [
  { path: 'registro', component: RegistroMascotaComponent },
  { path: 'historial', component: HistorialMascotaComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MascotasRoutingModule {}