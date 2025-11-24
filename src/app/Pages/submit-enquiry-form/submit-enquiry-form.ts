import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, NgForOf } from '@angular/common';

import { Enquiryservice } from '../../Core/Services/enquiryservice';
import { ICategory } from '../../Core/Modal/ICategory';
import { IStatus } from '../../Core/Modal/IStatus';

@Component({
  selector: 'app-submit-enquiry-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NgForOf],
  templateUrl: './submit-enquiry-form.html',
  styleUrl: './submit-enquiry-form.css'
})
export class SubmitEnquiryForm {

  categories: ICategory[] = [];
  statuses: IStatus[] = [];

  enquiryForm!: FormGroup;

  constructor(private enquiryService: Enquiryservice, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
    this.loadLookups();
  }

  createForm() {
    this.enquiryForm = this.fb.group({
      customerName: ['', Validators.required],
      customerEmail: ['', [Validators.required, Validators.email]],
      customerPhone: ['', Validators.required],
      enquiryType: ['', Validators.required],
      categoryId: ['', Validators.required],
      statusId: ['', Validators.required],
      followUpDate: ['', Validators.required],
      message: ['', Validators.required],
      feedback: [''],
    });
  }

  loadLookups() {
    this.enquiryService.getCategories().subscribe((res) => {
      this.categories = res.data;
    });

    this.enquiryService.getStatuses().subscribe((res) => {
      this.statuses = res.data;
    });
  }

  onSubmit() {
    if (this.enquiryForm.invalid) {
      this.enquiryForm.markAllAsTouched();
      return;
    }

    this.enquiryService.createEnquiry(this.enquiryForm.value).subscribe({
      next: (res) => {
        alert('Enquiry Created Successfully!');
        this.enquiryForm.reset();
      },
      error: (err) => {
        alert('Failed to create enquiry.');
        console.error(err);
      }
    });
  }
}
