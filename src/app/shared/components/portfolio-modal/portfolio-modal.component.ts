import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PhotographerDto } from '../../../models/photographer.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-portfolio-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio-modal.component.html',
  styleUrls: ['./portfolio-modal.component.scss']
})
export class PortfolioModalComponent {
  @Input() photographer!: PhotographerDto;
  @Output() close = new EventEmitter<void>();

  activeIndex = 0;

  constructor(private auth: AuthService, private router: Router) {}

  imgUrl(raw: string): string {
    return raw.startsWith('http') ? raw : `http://localhost:8080/uploads/${raw}`;
  }

  startChat() {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }
    this.router.navigate(['/chat'], { queryParams: { userId: this.photographer.userId } });
    this.close.emit();
  }

  onBackdrop(e: MouseEvent) {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.close.emit();
    }
  }
}