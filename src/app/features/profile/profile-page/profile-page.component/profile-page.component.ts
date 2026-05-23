import { Component } from '@angular/core';
import { PhotographerService } from '../../../../core/services/photographer.service';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.scss']
})
export class ProfilePageComponent {

  form;

  constructor(
    private fb: FormBuilder,
    private photographerService: PhotographerService
  ) {

    this.form = this.fb.group({
      city: [''],
      description: [''],
      price: ['']
    });
  }

  save() {

    this.photographerService.update(this.form.value)
      .subscribe();
  }
}