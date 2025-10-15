import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-color',
  templateUrl: './color.page.html',
  styleUrls: ['./color.page.scss'],
  standalone: true,
  imports: [IonContent],
})
export class ColorPage {
  color = '';

  constructor(private route: ActivatedRoute) {
    this.color = this.route.snapshot.paramMap.get('tipo') || 'white';
  }
}
