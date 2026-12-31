import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Carros } from '../../models/carros';
import { CarrosService } from '../../services/CarroService';
import { CarroCard } from '../carro-card/carro-card';

@Component({
  selector: 'app-carros-list',
  imports: [CarroCard, MatFormFieldModule, MatInputModule, MatIconModule, MatProgressSpinnerModule],
  styleUrl: './carros-list.scss',
  templateUrl: './carros-list.html',
})
export class CarrosList implements OnInit {
  private service = inject(CarrosService);

  list = signal<Carros[]>([]);
  busca = signal('');
  carregando = signal(true);
  erro = signal(false);

  filtrados = computed(() => {
    const termo = this.busca().trim().toLowerCase();
    if (!termo) return this.list();
    return this.list().filter(
      (c) => c.nome.toLowerCase().includes(termo) || c.marca.toLowerCase().includes(termo),
    );
  });

  ngOnInit() {
    this.service.listar(0, 50).subscribe({
      next: (pagina) => {
        this.list.set(pagina.content);
        this.carregando.set(false);
      },
      error: () => {
        this.erro.set(true);
        this.carregando.set(false);
      },
    });
  }

  atualizarBusca(event: Event) {
    this.busca.set((event.target as HTMLInputElement).value);
  }
}