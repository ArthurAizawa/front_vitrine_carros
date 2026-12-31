import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../api';
import { CarroRequest, Carros } from '../models/carros';
import { Pagina } from '../models/pagina';

@Injectable({ providedIn: 'root' })
export class CarrosService {
  private http = inject(HttpClient);
  private url = `${API_URL}/carros`;

  listar(pagina = 0, tamanho = 12): Observable<Pagina<Carros>> {
    const params = new HttpParams().set('page', pagina).set('size', tamanho);
    return this.http.get<Pagina<Carros>>(this.url, { params });
  }

  meusCarros(pagina = 0, tamanho = 12): Observable<Pagina<Carros>> {
    const params = new HttpParams().set('page', pagina).set('size', tamanho);
    return this.http.get<Pagina<Carros>>(`${API_URL}/usuarios/me/carros`, { params });
  }

  buscarPorId(id: number): Observable<Carros> {
    return this.http.get<Carros>(`${this.url}/${id}`);
  }

  cadastrar(carro: CarroRequest): Observable<Carros> {
    return this.http.post<Carros>(this.url, carro);
  }

  atualizar(id: number, carro: CarroRequest): Observable<Carros> {
    return this.http.put<Carros>(`${this.url}/${id}`, carro);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}