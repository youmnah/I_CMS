import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonService } from '../common.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent implements OnInit {
  formGroup!: FormGroup;
  CustomerId: number = 0; 

  constructor(private formBuilder: FormBuilder,
    private router: Router,
    private commonService: CommonService) {
    if (this.commonService.CustomerId > 0) { 
      this.router.navigate(['/']);
    }    
  }

  ngOnInit(): void {
    this.formGroup = this.formBuilder.group({
      Username: ['', Validators.required],
      Password: ['', Validators.required]
    });
    localStorage.removeItem('CustomerId');
    localStorage.removeItem('basicAuth');
  }

  async onSubmit() {
    this.CustomerId = await this.commonService.login(this.formGroup.value.Username, this.formGroup.value.Password);
    if (this.CustomerId > 0 )
      this.router.navigate(['/Projects']);  
  }
}