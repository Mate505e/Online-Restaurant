import { Component } from '@angular/core';
import { Service } from '../service';
import { CookieService } from 'ngx-cookie-service';
import { FormControl, FormGroup,  ReactiveFormsModule,  Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

  constructor(public service: Service, public cookies: CookieService, private router: Router) { }


  registerInfo: FormGroup = new FormGroup({
    "firstName": new FormControl("", [Validators.required,]),
    "lastName": new FormControl("", [Validators.required,]),
    "age": new FormControl("", [Validators.required, Validators.min(18)]),
    "email": new FormControl("", [Validators.required, Validators.email]),
    "password": new FormControl("", [Validators.required, Validators.minLength(8)]),
    "address": new FormControl("", [Validators.required,]),
    "phone": new FormControl("+995", [Validators.required,]),
    "zipcode": new FormControl("", [Validators.required,]),
    "avatar": new FormControl("", [Validators.required,]),
    "gender": new FormControl("", [Validators.required,])
  })
  register() {
    this.service.registerLogic(this.registerInfo.value).subscribe((data: any) => {
      console.log(data);
      this.router.navigate(["/"])
    })
  }
}
