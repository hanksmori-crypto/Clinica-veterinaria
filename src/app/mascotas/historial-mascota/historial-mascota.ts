import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VeterinariaService } from '../../shared/services/veterinaria';
import { Cita, Mascota } from '../../shared/models/veterinaria.models';
import { EstadoCitaPipe } from '../../shared/pipes/estado-cita-pipe';

@Component({
  selector: 'app-historial-mascota',
  standalone: true,
  imports: [CommonModule, FormsModule, EstadoCitaPipe],
  templateUrl: './historial-mascota.html',
  styleUrl: './historial-mascota.css'
})
export class HistorialMascotaComponent implements OnInit {
  mascotas: Mascota[] = [];
  citas: Cita[] = [];
  mascotaIdSeleccionada = 0;

  constructor(private vetService: VeterinariaService) {}

  ngOnInit(): void {
    this.vetService.getMascotas().subscribe((m) => (this.mascotas = m));
    this.vetService.getCitas().subscribe((c) => (this.citas = c));
  }

  get citasFiltradas(): Cita[] {
    const id = Number(this.mascotaIdSeleccionada);
    if (id === 0) return this.citas;
    return this.citas.filter((c) => c.mascotaId === id);
  }
}