export type EstadoCita = 'PENDIENTE' | 'ATENDIDA' | 'CANCELADA';

export interface Dueno {
  id: number;
  nombre: string;
  telefono: string;
  email: string;
}

export interface Mascota {
  id: number;
  nombre: string;
  especie: 'Perro' | 'Gato' | 'Otro';
  raza: string;
  edad: number;
  dueno: Dueno;
}

export interface Cita {
  id: number;
  mascotaId: number;
  mascotaNombre: string;
  fecha: string; // Formato YYYY-MM-DD
  hora: string;  // Formato HH:mm
  motivo: string;
  diagnostico?: string;
  estado: EstadoCita;
}

export class PacienteVeterinario implements Mascota {
  constructor(
    public id: number,
    public nombre: string,
    public especie: 'Perro' | 'Gato' | 'Otro',
    public raza: string,
    public edad: number,
    public dueno: Dueno
  ) {}

  obtenerResumen(): string {
    return `${this.nombre} (${this.especie} - ${this.raza}) - Dueño: ${this.dueno.nombre}`;
  }
}