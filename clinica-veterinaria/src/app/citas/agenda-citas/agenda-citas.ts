import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VeterinariaService } from '../../shared/services/veterinaria';
import { Cita, Mascota } from '../../shared/models/veterinaria.models';
import { EstadoCitaPipe } from '../../shared/pipes/estado-cita-pipe';
import { CitaProximaDirective } from '../../shared/directives/cita-proxima';

@Component({
  selector: 'app-agenda-citas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, EstadoCitaPipe, CitaProximaDirective],
  templateUrl: './agenda-citas.html',
  styleUrl: './agenda-citas.css'
})
export class AgendaCitasComponent implements OnInit {
  citaForm: FormGroup;
  mascotas: Mascota[] = [];
  citas: Cita[] = [];
  horarioOcupado = false;

  constructor(private fb: FormBuilder, private vetService: VeterinariaService) {
    this.citaForm = this.fb.group({
      mascotaId: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['09:00', Validators.required],
      motivo: ['', [Validators.required, Validators.minLength(4)]]
    });
  }

  ngOnInit(): void {
    this.vetService.getMascotas().subscribe((m) => (this.mascotas = m));
    this.vetService.getCitas().subscribe((c) => (this.citas = c));
  }

  agendar(): void {
    if (this.citaForm.invalid) return;

    const v = this.citaForm.value;
    const mascota = this.mascotas.find((m) => m.id === Number(v.mascotaId));
    if (!mascota) return;

    const ok = this.vetService.agendarCita({
      mascotaId: mascota.id,
      mascotaNombre: mascota.nombre,
      fecha: v.fecha,
      hora: v.hora,
      motivo: v.motivo
    });

    this.horarioOcupado = !ok;
    if (ok) {
      this.citaForm.reset({ hora: '09:00' });
    }
  }

  marcarAtendida(cita: Cita): void {
    const diag = prompt(`Diagnóstico para ${cita.mascotaNombre}:`);
    if (diag && diag.trim()) {
      this.vetService.atenderCita(cita.id, diag.trim());
    }
  }
}