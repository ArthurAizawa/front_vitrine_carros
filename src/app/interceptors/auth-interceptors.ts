import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/AuthService';
import { inject } from '@angular/core';
import { API_URL } from '../api';
import { catchError, throwError } from 'rxjs';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const auth = inject(AuthService);

    const token = req.url.startsWith(API_URL) ? auth.tokenAtual() : null;
    const requisicao = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

    return next(requisicao).pipe(
        catchError((erro: HttpErrorResponse) => {
            if (erro.status === 401 && token && !req.url.includes('/auth/')) {
                auth.logout();
            }
            return throwError(() => erro);
        }),
    );
};