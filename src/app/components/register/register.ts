import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
 name = new FormControl('');
email = new FormControl('');
password = new FormControl('');
gender = new FormControl('');
onSubmit() {
  console.log('Name:', this.name.value);
  console.log('Email:', this.email.value);
  console.log('Password:', this.password.value);
  console.log('Gender:', this.gender.value);
}
}