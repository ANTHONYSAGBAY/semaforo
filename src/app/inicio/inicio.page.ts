import { Component } from '@angular/core';
import { IonContent, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [IonContent, IonButton],
})
export class InicioPage {
  constructor(private router: Router) {}

  irColor(color: string) {
    this.router.navigate([`/${color}`]);
  }
}
