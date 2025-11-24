import { Component, inject, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginObj ={
    username: '',
    password: ''
  }
  router = inject(Router);

  login(){
    if(this.loginObj.username=='admin' && this.loginObj.password=='admin'){
      alert('Login Successful');
      localStorage.setItem("LoggedIn","name");
      this.router.navigateByUrl("/EnquiryList");
    }

  
  else{
      alert('Invalid Credentials');
  }
}
}
