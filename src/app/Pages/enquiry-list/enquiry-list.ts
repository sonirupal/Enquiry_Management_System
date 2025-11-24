// import { Component, OnInit } from '@angular/core';

import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, NgClass, NgForOf } from '@angular/common';
import { Enquiryservice } from '../../Core/Services/enquiryservice';
import { IEnquiry } from '../../Core/Modal/IEnquirystatus';

@Component({
  selector: 'app-enquiry-list',
  standalone: true,
  imports: [CommonModule, NgForOf, DatePipe, NgClass],
   templateUrl: './enquiry-list.html',
  styleUrl: './enquiry-list.css',
})
export class EnquiryList implements OnInit {
  enquiries: IEnquiry[] = [];

  constructor(private enquiryService: Enquiryservice) {}

  ngOnInit(): void {
    this.loadEnquiries();
  }

  loadEnquiries() {
    this.enquiryService.getEnquiries().subscribe((res) => {
      console.log("API Response", res);
      this.enquiries = res.data;
    });
  }
}
