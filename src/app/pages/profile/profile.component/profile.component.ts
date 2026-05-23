import { Component, OnInit } from '@angular/core';
import { PhotographerService } from '../../core/services/photographer.service';
import { Photographer } from '../../models/photographer.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {

  photographer: Photographer = {} as Photographer;

  constructor(private photographerService: PhotographerService) {}

  ngOnInit(): void {
    this.photographerService.getMyProfile().subscribe(p => this.photographer = p);
  }

  save() {
    this.photographerService.update(this.photographer).subscribe(p => this.photographer = p);
  }
  upload(event: any) {
  const file = event.target.files[0];
  this.photographerService.uploadFile(file).subscribe(fileName => {
    this.photographer.portfolioImages.push(fileName);
  });
}
}
