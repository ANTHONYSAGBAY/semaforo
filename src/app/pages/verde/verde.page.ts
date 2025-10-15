import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-verde',
  templateUrl: './verde.page.html',
  styleUrls: ['./verde.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton]
})
export class VerdePage {
  constructor(private router: Router) {}

  volverInicio() {
    this.router.navigate(['/']); // Navega a la página de inicio
  }
}
