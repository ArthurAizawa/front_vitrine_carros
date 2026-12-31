
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/AuthService';

export const authGuard: CanActivateFn = (_rota, estado) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.tokenAtual()
    ? true
    : router.createUrlTree(['/login'], { queryParams: { retorno: estado.url } });
};