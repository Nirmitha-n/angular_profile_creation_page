import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  defaultImage = "https://t3.ftcdn.net/jpg/06/33/54/78/360_F_633547842_AugYzexTpMJ9z1YcpTKUBoqBF0CUCk10.jpg"
  profileImage: string | ArrayBuffer | null = null;

  profileForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],
      emergency: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],
      blood: ['', Validators.required],
      address: ['', Validators.required]
    });


  }

  onSubmit() {
    console.log("submit clicked");

    // Object.keys(this.profileForm.controls).forEach(key => {
    //   const control = this.profileForm.get(key);
    //   console.log(key, control?.errors);
    // });

    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
      alert("profile saved");
    } else {
      console.log("form invalid");
      alert("please fill all the fields");
    }
   }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.profileImage = reader.result;
      };
      reader.readAsDataURL(file);


    }
  }
}
