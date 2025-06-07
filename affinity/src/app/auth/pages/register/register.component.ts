// register.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      age: [''],
      gender: [''],
      preference: [''],
      hobbies: [[]],
      location: [''],
    });
  }

  step = 1;

  registerForm: FormGroup;

  selectedGender: string = '';

  selectedInterests: string[] = [];

  locations: string[] = [
    'Jhamsikhel',
    'Baneshwor',
    'Pokhara',
    'Patan',
    'Satdobato',
    'Budhanilkantha',
    'Bhaktapur'
  ];

  interests: string[] = [
    'Photography',
    'Reading',
    'Writing',
    'Yoga',
    'Cooking',
    'Fitness',
    'Hiking',
    'Swimming',
    'Art',
    'Traveling',
    'Shopping',
    'Music',
    'Gaming',
    'Volunteering',
  ];

  nextStep() {
    this.step++;
  }

  prevStep() {
    if (this.step > 1) this.step--;
  }

  skipStep() {
    this.nextStep();
  }

  toggleInterest(interest: string) {
    const index = this.selectedInterests.indexOf(interest);
    if (index >= 0) {
      this.selectedInterests.splice(index, 1);
    } else {
      this.selectedInterests.push(interest);
    }
  }

  onSubmit(): void {
    console.log('Form submitted:', this.registerForm.value);
  }

  uploadedPhotos: (string | null)[] = Array(5).fill(null);

  onPhotoSelected(event: Event, index: number) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.uploadedPhotos[index] = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  get uploadedPhotoCount(): number {
    return this.uploadedPhotos.filter((p) => !!p).length;
  }
}
