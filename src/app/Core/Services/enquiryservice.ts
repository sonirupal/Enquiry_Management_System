import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { IEnquiry } from '../Modal/IEnquirystatus';
import { Observable } from 'rxjs';
import { ICategory } from '../Modal/ICategory';
import { IStatus } from '../Modal/IStatus';

@Injectable({
  providedIn: 'root',
})
export class Enquiryservice {
 
  private apiUrl = 'https://api.freeprojectapi.com/api/Enquiry';

  constructor(private http: HttpClient) {}

  getEnquiries(): Observable<{ data: IEnquiry[] }> {
    return this.http.get<{ data: IEnquiry[] }>(`${this.apiUrl}/get-enquiries`);
  }


  createEnquiry(payload: any) {
  return this.http.post(`${this.apiUrl}/create-enquiry`, payload);
    
  
}


  getCategories(): Observable<{ data: ICategory[] }> {
  return this.http.get<{ data: ICategory[] }>(
    'https://api.freeprojectapi.com/api/Enquiry/get-categories'
  );
}

getStatuses(): Observable<{ data: IStatus[] }> {
  return this.http.get<{ data: IStatus[] }>(
    'https://api.freeprojectapi.com/api/Enquiry/get-statuses'
  );
}

}
