import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Service } from '../service';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  constructor(public service: Service, public cookies: CookieService, private router: Router) { }


  loginSMS = signal<string>("")
  loginInfo: FormGroup = new FormGroup({
    "email": new FormControl("", [Validators.required, Validators.email]),
    "password": new FormControl("", [Validators.required, Validators.minLength(8)]),
  })

  login() {
    this.service.LoginLogic(this.loginInfo.value).subscribe({
      next: (data: any) => {
      this.cookies.set("user", data.access_token)
        console.log("warmatebuliaaaa");
        this.loginSMS.set("Successful")
        alert("login successful")
        this.router.navigate(["/"])
     },
      error: (errData:any) => {
        console.log(errData);
        console.log("warumatebelia");
        this.loginSMS.set(errData.error.errorKeys[0])
        
      }
    })

    setTimeout(() => {
      this.loginSMS.set("")
    }, 1000);
  }
}
