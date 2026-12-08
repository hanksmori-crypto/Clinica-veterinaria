import { Pipe, PipeTransform } from '@angular/core';
import { EstadoCita } from '../models/veterinaria.models';

@Pipe({
  name: 'estadoCita',
  standalone: true
})
export class EstadoCitaPipe implements PipeTransform {
  transform(value: EstadoCita): string {
    if (value === 'PENDIENTE') return 'Pendiente';
    if (value === 'ATENDIDA') return 'Atendida';
    if (value === 'CANCELADA') return 'Cancelada';
    return value;
  }
}