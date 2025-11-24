import { Component, OnInit } from '@angular/core';
import * as Highcharts from 'highcharts';

import { IEnquiry } from '../../Core/Modal/IEnquirystatus';
import { ICategory } from '../../Core/Modal/ICategory';
import { IStatus } from '../../Core/Modal/IStatus';

import { Enquiryservice } from '../../Core/Services/enquiryservice';

import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  NgIf,
  NgForOf,
  NgClass,
  DatePipe,
  CommonModule
} from '@angular/common';

@Component({
  selector: 'app-enquiry-status',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgIf,
    NgForOf,
    NgClass,
    DatePipe,
    CommonModule
  ],
  templateUrl: './enquiry-status.html',
  styleUrl: './enquiry-status.css',
})
export class EnquiryStatus implements OnInit {

  enquiries: IEnquiry[] = [];
  categories: ICategory[] = [];
  statuses: IStatus[] = [];

  enquiryForm!: FormGroup;
  showForm = false;

  constructor(
    private enquiryService: Enquiryservice,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
     this.loadEnquiries();
    this.createForm();
    this.loadLookups();
   
  }

  createForm() {
    this.enquiryForm = this.fb.group({
      customerName: ['', Validators.required],
      customerEmail: ['', [Validators.required, Validators.email]],
      customerPhone: ['', Validators.required],
      message: ['', Validators.required],
      categoryId: ['', Validators.required],
      statusId: ['', Validators.required],
      enquiryType: ['', Validators.required],
      followUpDate: ['', Validators.required],
      feedback: ['']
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

  loadEnquiries() {
    this.enquiryService.getEnquiries().subscribe((res) => {
      debugger
      console.log("Enquiry API Response:", res);
      this.enquiries = res.data;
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
        this.showForm = false;
        this.enquiryForm.reset();
        this.loadEnquiries();
      },
      error: (err) => {
        alert('Failed to create enquiry.');
        console.error(err);
      },
    });
  }
}
