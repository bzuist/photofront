import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PhotographerService } from '../../core/services/photographer.service';
import { PhotographerCardComponent } from '../../shared/components/photographer-card/photographer-card.component';
import { PhotographerDto } from '../../models/photographer.model';
import { PortfolioModalComponent } from '../../shared/components/portfolio-modal/portfolio-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, PhotographerCardComponent, PortfolioModalComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  photographers: PhotographerDto[] = [];
  selected: PhotographerDto | null = null;
  loading = true;

  constructor(private svc: PhotographerService) {}

  ngOnInit() {
    this.svc.getAll(0, 8).subscribe(page => {
      this.photographers = page.content;
      this.loading = false;
    });
  }
}
