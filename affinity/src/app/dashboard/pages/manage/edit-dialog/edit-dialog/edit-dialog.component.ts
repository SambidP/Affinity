import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { User } from '../../../../../shared/models/user.model';

@Component({
  selector: 'app-edit-dialog',
  templateUrl: './edit-dialog.component.html',
  styleUrls: ['./edit-dialog.component.scss'],
})
export class EditDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EditDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: User
  ) {
    this.form = this.fb.group({
      name: [data.name, Validators.required],
      age: [data.age, Validators.required],
      location: [data.location],
      hobbies: [data.hobbies.join(', ')],
      description: [data.description],
    });
  }

  save(): void {
    if (this.form.invalid) {
      return;
    }
    const value = this.form.value;
    const updated: Partial<User> = {
      id: this.data.id,
      ...value,
      hobbies: value.hobbies
        ? value.hobbies.split(',').map((h: string) => h.trim())
        : [],
    };
    this.dialogRef.close(updated);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
