import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _user = signal<string>('');

  get user(): string {
    return this._user();
  }

  get isLoggedIn(): boolean {
    return this._user().trim() !== '';
  }

  login(name: string): void {
    this._user.set(name.trim());
  }

  logout(): void {
    this._user.set('');
  }

  readonly userSignal = this._user.asReadonly();
}