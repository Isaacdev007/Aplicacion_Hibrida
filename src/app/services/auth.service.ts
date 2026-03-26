import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { BehaviorSubject, Observable } from 'rxjs';

import { UserSession } from '../models/user-session';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly storageKey = 'store_user_session';
  private readonly sessionSubject = new BehaviorSubject<UserSession | null>(null);
  private readonly initPromise: Promise<void>;

  readonly session$: Observable<UserSession | null> = this.sessionSubject.asObservable();

  constructor() {
    this.initPromise = this.restoreSession();
  }

  get isAuthenticated(): boolean {
    return this.sessionSubject.value !== null;
  }

  async checkAuth(): Promise<boolean> {
    await this.initPromise;
    return this.isAuthenticated;
  }

  async login(username: string, password: string): Promise<boolean> {
    const normalizedUser = username.trim().toLowerCase();
    const normalizedPassword = password.trim();

    if (!this.isValidCredential(normalizedUser, normalizedPassword)) {
      return false;
    }

    const session: UserSession = {
      username: normalizedUser,
      displayName: normalizedUser === 'admin@demo.com' ? 'Administrador Demo' : 'Estudiante Demo',
      loggedAt: new Date().toISOString(),
    };

    this.sessionSubject.next(session);
    await Preferences.set({
      key: this.storageKey,
      value: JSON.stringify(session),
    });

    return true;
  }

  async logout(): Promise<void> {
    this.sessionSubject.next(null);
    await Preferences.remove({ key: this.storageKey });
  }

  private async restoreSession(): Promise<void> {
    const { value } = await Preferences.get({ key: this.storageKey });

    if (!value) {
      return;
    }

    try {
      const session = JSON.parse(value) as UserSession;
      this.sessionSubject.next(session);
    } catch {
      await Preferences.remove({ key: this.storageKey });
    }
  }

  private isValidCredential(username: string, password: string): boolean {
    const validCredentials = [
      { username: 'admin@demo.com', password: '123456' },
      { username: 'estudiante@demo.com', password: '123456' },
    ];

    return validCredentials.some((cred) => cred.username === username && cred.password === password);
  }
}
