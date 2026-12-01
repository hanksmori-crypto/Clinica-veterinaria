import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { CitasRoutingModule } from './citas-routing-module';
import { AgendaCitasComponent } from './agenda-citas/agenda-citas';

@NgModule({
  declarations: [],
  imports: [
    SharedModule,
    CitasRoutingModule,
    AgendaCitasComponent
  ]
})
export class CitasModule {}