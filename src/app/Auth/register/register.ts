import { Component } from '@angular/core';
import {
  ReactiveFormsModule,
  FormArray,
  Validators,
  AbstractControl,
  FormGroup,
  FormControl
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
reset() {
throw new Error('Method not implemented.');
}

  constructor() {}

  
  registerForm = new FormGroup(
    {
      fullName: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ]),

      email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)
      ]),

      password: new FormControl('', [
        Validators.required,
        Validators.minLength(6)
      ]),

      confirmPassword: new FormControl('', [
        Validators.required
      ]),
      mobiles: new FormArray([
      new FormControl('', [
        Validators.required,
        Validators.pattern(/^01[0-9]{9}$/)
      ])
    ])
    },
    this.passwordMatchValidator.bind(this)
  );

 
  passwordMatchValidator(group: AbstractControl) {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;

    return password === confirm ? null : { mismatch: true };
  }

  get mobiles(): FormArray {
  return this.registerForm.get('mobiles') as FormArray;
}
addMobile() {
  this.mobiles.push(
    new FormControl('', [
      Validators.required,
      Validators.pattern(/^01[0-9]{9}$/)
    ])
  );
}

removeMobile(index: number) {
  if (this.mobiles.length > 1) {
    this.mobiles.removeAt(index);
  }
}
submit() {
  if (this.registerForm.valid) {
    console.log(this.registerForm.value);

    alert('Registered Successfully');

    this.registerForm.reset();
  }
}

}