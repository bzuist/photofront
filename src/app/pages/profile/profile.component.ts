import { Component, OnInit } from '@angular/core';
import { PhotographerService } from '../../core/services/photographer.service';
import { Photographer } from '../../models/photographer.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

 photographer: Photographer = {

  city: '',

  description: '',

  price: 0,

  services: [],

  portfolioImages: []
};

  constructor(private photographerService: PhotographerService) {}

  ngOnInit(): void {
  this.photographerService.getMyProfile().subscribe({
    next: (data) => {
      this.photographer = data;
    }
  });
  }

  save() {
    this.photographerService.update(this.photographer)
    .subscribe((p: Photographer) => this.photographer = p);;
  }
  upload(event: any) {
  const file = event.target.files[0];
  this.photographerService.uploadFile(file).subscribe((fileName: string) => {
    this.photographer.portfolioImages.push(fileName);
  });
}
}
