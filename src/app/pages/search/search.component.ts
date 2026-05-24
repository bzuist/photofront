import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { PhotographerService } from '../../core/services/photographer.service';

import { PhotographerCardComponent } from '../../shared/components/photographer-card/photographer-card.component';

@Component({
  selector: 'app-search',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    PhotographerCardComponent
  ],

  templateUrl: './search.component.html',

  styleUrls: ['./search.component.scss']
})
export class SearchComponent {

  photographers: any[] = [];

  city: string = '';

  price: number | null = null;

  constructor(
    private photographerService: PhotographerService
  ) {}

  search() {

    this.photographerService.search({

      city: this.city,

      price: this.price || undefined

    }).subscribe((res: any) => {

      this.photographers = res.content;
    });
  }
}
