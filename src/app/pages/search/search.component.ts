import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PhotographerService } from '../../core/services/photographer.service';
import { PhotographerCardComponent } from '../../shared/components/photographer-card/photographer-card.component';
import { PortfolioModalComponent } from '../../shared/components/portfolio-modal/portfolio-modal.component';
import { PhotographerDto, Page } from '../../models/photographer.model';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule, PhotographerCardComponent, PortfolioModalComponent],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent {
  city = '';
  price: number | null = null;
  serviceType = '';

  photographers: PhotographerDto[] = [];
  page?: Page<PhotographerDto>;
  selected: PhotographerDto | null = null;
  loading = false;
  searched = false;

  constructor(private svc: PhotographerService) {}

  search(p = 0) {
    this.loading = true;
    this.svc.search(
      this.city || undefined,
      this.price ?? undefined,
      this.serviceType || undefined,
      p
    ).subscribe(res => {
      this.page = res;
      this.photographers = res.content;
      this.loading = false;
      this.searched = true;
    });
  }

  loadAll() {
    this.loading = true;
    this.svc.getAll(0, 20).subscribe(res => {
      this.page = res;
      this.photographers = res.content;
      this.loading = false;
      this.searched = true;
    });
  }

  goPage(n: number) {
    if (this.city || this.price || this.serviceType) this.search(n);
    else this.loadAll();
  }

  pageRange(): number[] {
    if (!this.page) return [];
    return Array.from({ length: this.page.totalPages }, (_, i) => i);
  }
}
