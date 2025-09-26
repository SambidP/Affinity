// edit-dialog.component.ts
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LOCATIONS } from '../../../../../shared/constants/locations.constants';
import { INTERESTS } from '../../../../../shared/constants/interests.constants';
import { User } from '../../../../../shared/models/user.model';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.scss'],
})
export class EditDialogComponent {
  form: FormGroup;
  locations = LOCATIONS;
  hobbiesList = INTERESTS;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EditDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: User)  
      {
        this.form = this.fb.group({
          name: [data.name, Validators.required],
          location: [data.location],
          hobbies: this.buildHobbiesArray(data.hobbies),
          description: [data.description],
        });
      }

  private buildHobbiesArray(userHobbies: string[]): FormArray {
    return this.fb.array(
      this.hobbiesList.map((h) => this.fb.control(userHobbies.includes(h)))
    );
  }

  public save(): void {
    if (this.form.invalid) return;

    const { name, location, description, hobbies } = this.form.value;
    const selectedHobbies = (hobbies as boolean[])
      .map((checked, i) => (checked ? this.hobbiesList[i] : null))
      .filter((h) => h) as string[];

    const updated: Partial<User> = {
      id: this.data.id,
      name,
      location,
      hobbies: selectedHobbies,
      description,
    };

    this.dialogRef.close(updated);
  }

  public cancel(): void {
    this.dialogRef.close();
  }
}
