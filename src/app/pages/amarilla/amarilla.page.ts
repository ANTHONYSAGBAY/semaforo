import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-amarilla',
  templateUrl: './amarilla.page.html',
  styleUrls: ['./amarilla.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton]
})
export class AmarillaPage {
  constructor(private router: Router) {}

  volverInicio() {
    this.router.navigate(['/']); // Navega a la página de inicio
  }
}
