import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EstadoCitaPipe } from './pipes/estado-cita-pipe';
import { CitaProximaDirective } from './directives/cita-proxima';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    EstadoCitaPipe,
    CitaProximaDirective
  ],
  exports: [
    CommonModule,
    EstadoCitaPipe,
    CitaProximaDirective
  ]
})
export class SharedModule {}