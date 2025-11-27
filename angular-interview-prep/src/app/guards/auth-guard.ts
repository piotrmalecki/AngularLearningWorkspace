import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

// Simple authentication state (in real app, use a service)
let isAuthenticated = false;

export function login() {
  isAuthenticated = true;
}

export function logout() {
  isAuthenticated = false;
}

export function isLoggedIn() {
  return isAuthenticated;
}

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  if (isAuthenticated) {
    return true;
  }

  alert('Access denied! Please login first.');
  router.navigate(['/']);
  return false;
};
