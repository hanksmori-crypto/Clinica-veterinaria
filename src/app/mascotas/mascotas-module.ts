import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { MascotasRoutingModule } from './mascotas-routing-module';
import { RegistroMascotaComponent } from './registro-mascota/registro-mascota';
import { HistorialMascotaComponent } from './historial-mascota/historial-mascota';

@NgModule({
  declarations: [],
  imports: [
    SharedModule,
    MascotasRoutingModule,
    RegistroMascotaComponent,
    HistorialMascotaComponent
  ]
})
export class MascotasModule {}