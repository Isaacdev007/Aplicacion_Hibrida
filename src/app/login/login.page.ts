import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  errorMessage = '';

  readonly loginForm = this.formBuilder.nonNullable.group({
    username: ['estudiante@demo.com', Validators.required],
    password: ['123456', Validators.required],
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  async submit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Completa todos los campos.';
      return;
    }

    const { username, password } = this.loginForm.getRawValue();
    const success = await this.authService.login(username, password);

    if (!success) {
      this.errorMessage = 'Credenciales invalidas. Usa estudiante@demo.com / 123456';
      return;
    }

    this.errorMessage = '';
    await this.router.navigateByUrl('/tabs/tab1', { replaceUrl: true });
  }
}
