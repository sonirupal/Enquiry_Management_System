import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Login } from './Pages/login/login';
import { EnquiryStatus } from './Pages/enquiry-status/enquiry-status';
import { EnquiryCategory } from './Pages/enquiry-category/enquiry-category';
import { SubmitEnquiryForm } from './Pages/submit-enquiry-form/submit-enquiry-form';
import { EnquiryList } from './Pages/enquiry-list/enquiry-list';

export const routes: Routes = [
    {path : '' , component:Home ,pathMatch:"full"},
    {path:'home' , component:Home},
    {path:'login', component:Login},
    {path:'enquirystatus',component:EnquiryStatus},
    {path:'enquirycategory' , component:EnquiryCategory},
    {path:'submitenquiry' , component:SubmitEnquiryForm},
     {path:'EnquiryList' , component:EnquiryList}
];
