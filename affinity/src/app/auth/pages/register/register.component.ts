import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  step = 1;

  registerForm: FormGroup;

  selectedInterests: string[] = [];

  selectedGender: string = '';

  selectedPreference = '';

  maxDate: Date;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {

    this.maxDate = new Date();

    this.registerForm = this.fb.group
    ({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      dob: [null, Validators.required], // Angular Material Datepicker
      age: [18, Validators.required],
      gender: ['', Validators.required],
      preference: ['', Validators.required],
      hobbies: [[]],
      location: [''],
      description: ['', Validators.required],
    });
  }

  locations: string[] = [
    'Jhamsikhel',
    'Baneshwor',
    'Pokhara',
    'Patan',
    'Satdobato',
    'Budhanilkantha',
    'Bhaktapur',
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
    if (this.step === 4) {
      const dob = this.registerForm.get('dob')?.value;
      if (dob) {
        const age = this.calculateAge(dob);
        this.registerForm.patchValue({ age });
      }
    }

    this.step++;
  }

    calculateAge(dob: Date): number {
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    return age;
  }

  onGenderSelected() {
    this.registerForm.patchValue({ gender: this.selectedGender });
    this.nextStep();
  }

  onPreferenceSelected() {
    this.registerForm.patchValue({ preference: this.selectedPreference });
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
  photoFiles: (File | null)[] = Array(5).fill(null);
  uploadedPhotos: (string | null)[] = Array(5).fill(null);

  onPhotoSelected(event: Event, index: number) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.photoFiles[index] = file;

      //preview image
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

  onSubmit(): void {
    const formData = new FormData();
    formData.append('name', this.registerForm.get('name')?.value);
    formData.append('email', this.registerForm.get('email')?.value);
    formData.append('password', this.registerForm.get('password')?.value);
    formData.append('age', this.registerForm.get('age')?.value);
    formData.append('gender', this.selectedGender);
    formData.append('preference', this.registerForm.get('preference')?.value);
    formData.append('location', this.registerForm.get('location')?.value);
    formData.append('hobbies', JSON.stringify(this.selectedInterests));
    formData.append('description', this.registerForm.get('description')?.value);

    this.photoFiles.forEach((file, index) => {
      if (file) {
        formData.append('photos', file);
      }
    });

    this.http.post('http://localhost:3000/api/register', formData).subscribe({
      next: () => {
        alert('Registration successful!');
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        alert('Registration failed: ' + err.error?.message);
      },
    });
  }
}
