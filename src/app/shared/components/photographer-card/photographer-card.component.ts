import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PhotographerDto } from '../../../models/photographer.model';

@Component({
  selector: 'app-photographer-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './photographer-card.component.html',
  styleUrls: ['./photographer-card.component.scss']
})
export class PhotographerCardComponent {
  @Input() photographer!: PhotographerDto;
  @Output() openPortfolio = new EventEmitter<PhotographerDto>();

  get cover(): string {
    const img = this.photographer.portfolioImages?.[0];
    if (!img) return 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600';
    return img.startsWith('http') ? img : `http://localhost:8080/uploads/${img}`;
  }
}
