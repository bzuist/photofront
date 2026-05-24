import { Component, Input } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-photographer-card',

  standalone: true,

  imports: [CommonModule],

  templateUrl: './photographer-card.component.html',

  styleUrls: ['./photographer-card.component.scss']
})
export class PhotographerCardComponent {

  @Input()
  photographer: any;
}
