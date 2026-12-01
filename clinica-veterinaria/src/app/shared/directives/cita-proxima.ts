import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';
import { Cita } from '../models/veterinaria.models';

@Directive({
  selector: '[appCitaProxima]',
  standalone: true
})
export class CitaProximaDirective implements OnInit {
  @Input('appCitaProxima') cita!: Cita;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    const hoy = new Date().toISOString().split('T')[0];
    if (this.cita && this.cita.fecha === hoy && this.cita.estado === 'PENDIENTE') {
      this.renderer.setStyle(this.el.nativeElement, 'background-color', '#e8f5e9');
      this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #2e7d32');
    }
  }
}