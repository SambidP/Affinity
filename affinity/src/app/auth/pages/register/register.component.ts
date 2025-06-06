// register.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  step = 1;
  registerForm: FormGroup;

  hobbies: string[] = [
    'Reading',
    'Traveling',
    'Cooking',
    'Gaming',
    'Sports',
    'Music',
    'Drawing',
    'Photography',
    'Dancing',
    'Writing',
  ];

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      age: [''],
      gender: [''],
      preference: [''],
      hobbies: [[]], // can be ignored for now
    });
  }

  nextStep(): void {
    if (this.step < 3) {
      this.step++;
    }
  }

  prevStep(): void {
    if (this.step > 1) {
      this.step--;
    }
  }

  onSubmit(): void {
    console.log('Form submitted:', this.registerForm.value);
    // Handle submission here (can be left empty for frontend-only demo)
  }
}
