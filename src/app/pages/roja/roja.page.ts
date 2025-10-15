import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-roja',
  templateUrl: './roja.page.html',
  styleUrls: ['./roja.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton] // ✅ Páginas standalone necesitan importar los componentes de Ionic que uses
})
export class RojaPage {
  constructor(private router: Router) {}

  volverInicio() {
    this.router.navigate(['/']); // Navega a la página de inicio
  }
}
