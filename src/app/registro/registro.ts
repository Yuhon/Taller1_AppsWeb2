import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

  private formBuilder = inject(FormBuilder);

  profileForm = this.formBuilder.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    age: ['', [Validators.min(18)]],
    address: ['', [Validators.maxLength(20)]],
    telefono: ['', [Validators.required, Validators.maxLength(10), Validators.minLength(10)]],
    password: ['', [Validators.minLength(6)]]
  });

    enviar(){
    if(this.profileForm.valid){
      console.log(this.profileForm.value);
      alert("Datos enviados correctamente al servidor")
    }else{
      alert("Los valores ingresados no cumplen con el formato correcto")
    }
  }

  private formLogin = inject(FormBuilder);

  loginForm = this.formLogin.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.minLength(6)]]
  })

    enviarLogin(){
    if(this.profileForm.valid){
      console.log(this.profileForm.value);
      alert("Login exitoso")
    }else{
      alert("Error datos incorrectos")
    }
  }
}
