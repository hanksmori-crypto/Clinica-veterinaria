import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VeterinariaService } from '../../shared/services/veterinaria';
import { PacienteVeterinario } from '../../shared/models/veterinaria.models';

@Component({
  selector: 'app-registro-mascota',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registro-mascota.html',
  styleUrl: './registro-mascota.css'
})
export class RegistroMascotaComponent {
  mascotaForm: FormGroup;
  guardadoOk = false;

  constructor(private fb: FormBuilder, private vetService: VeterinariaService) {
    this.mascotaForm = this.fb.group({
      nombreMascota: ['', [Validators.required, Validators.minLength(2)]],
      especie: ['Perro', Validators.required],
      raza: ['', Validators.required],
      edad: [1, [Validators.required, Validators.min(0), Validators.max(30)]],
      nombreDueno: ['', [Validators.required, Validators.minLength(3)]],
      telefono: ['', [Validators.required, Validators.pattern('^[0-9]{9}$')]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  guardar(): void {
    if (this.mascotaForm.invalid) {
      this.mascotaForm.markAllAsTouched();
      return;
    }

    const v = this.mascotaForm.value;
    const nueva = new PacienteVeterinario(
      0,
      v.nombreMascota,
      v.especie,
      v.raza,
      v.edad,
      { id: Date.now(), nombre: v.nombreDueno, telefono: v.telefono, email: v.email }
    );

    this.vetService.registrarMascota(nueva);
    this.mascotaForm.reset({ especie: 'Perro', edad: 1 });
    this.guardadoOk = true;
  }
}