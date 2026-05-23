import { Component, Input } from '@angular/core';
import { Photographer } from '../../models/photographer.model';

@Component({
  selector: 'app-photographer-card',
  templateUrl: './photographer-card.component.html'
})
export class PhotographerCardComponent {
  @Input() photographer!: Photographer;
}
