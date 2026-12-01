import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Cita, Mascota, PacienteVeterinario } from '../models/veterinaria.models';

@Injectable({
  providedIn: 'root'
})
export class VeterinariaService {
  private mascotasData: Mascota[] = [
    new PacienteVeterinario(1, 'Max', 'Perro', 'Labrador', 3, {
      id: 101,
      nombre: 'Carlos Pérez',
      telefono: '987654321',
      email: 'carlos@mail.com'
    }),
    new PacienteVeterinario(2, 'Luna', 'Gato', 'Siamés', 2, {
      id: 102,
      nombre: 'Ana Gómez',
      telefono: '912345678',
      email: 'ana@mail.com'
    })
  ];

  private citasData: Cita[] = [
    {
      id: 1,
      mascotaId: 1,
      mascotaNombre: 'Max',
      fecha: new Date().toISOString().split('T')[0],
      hora: '10:00',
      motivo: 'Vacunación anual',
      diagnostico: 'Paciente sano, vacuna aplicada.',
      estado: 'ATENDIDA'
    },
    {
      id: 2,
      mascotaId: 2,
      mascotaNombre: 'Luna',
      fecha: new Date().toISOString().split('T')[0],
      hora: '16:30',
      motivo: 'Revisión dental',
      estado: 'PENDIENTE'
    }
  ];

  private mascotasSubject = new BehaviorSubject<Mascota[]>(this.mascotasData);
  private citasSubject = new BehaviorSubject<Cita[]>(this.citasData);

  getMascotas(): Observable<Mascota[]> {
    return this.mascotasSubject.asObservable();
  }

  getCitas(): Observable<Cita[]> {
    return this.citasSubject.asObservable();
  }

  registrarMascota(nuevaMascota: Mascota): void {
    nuevaMascota.id = this.mascotasData.length + 1;
    this.mascotasData.push(nuevaMascota);
    this.mascotasSubject.next([...this.mascotasData]);
  }

  agendarCita(nuevaCita: Omit<Cita, 'id' | 'estado'>): boolean {
    const existeCruce = this.citasData.some(
      (c) =>
        c.fecha === nuevaCita.fecha &&
        c.hora === nuevaCita.hora &&
        c.estado !== 'CANCELADA'
    );
    if (existeCruce) {
      return false;
    }

    const citaCompleta: Cita = {
      ...nuevaCita,
      id: this.citasData.length + 1,
      estado: 'PENDIENTE'
    };
    this.citasData.push(citaCompleta);
    this.citasSubject.next([...this.citasData]);
    return true;
  }

  atenderCita(idCita: number, diagnostico: string): void {
    const cita = this.citasData.find((c) => c.id === idCita);
    if (cita) {
      cita.estado = 'ATENDIDA';
      cita.diagnostico = diagnostico;
      this.citasSubject.next([...this.citasData]);
    }
  }
}