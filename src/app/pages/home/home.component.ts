import { Component, OnInit } from '@angular/core';
import { PhotographerService } from '../../core/services/photographer.service';

import { PhotographerCardComponent } from '../../shared/components/photographer-card/photographer-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    PhotographerCardComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  photographers: any[] = [];

  constructor(
    private photographerService: PhotographerService
  ) {}

  ngOnInit(): void {

    this.photographerService.getAll()
      .subscribe((res: any) => {

        this.photographers = res.content;
      });
  }
}
