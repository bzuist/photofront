import { Component, OnInit } from '@angular/core';
import { PhotographerService } from '../../../core/services/photographer.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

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
