import { CurrencyPipe } from '@angular/common';
import { Component, input, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Carros } from '../../models/carros';

@Component({
  imports: [CurrencyPipe, MatCardModule, MatButtonModule],
  selector: 'app-carro-card',
  styleUrl: './carro-card.scss',
  templateUrl: './carro-card.html',
})
export class CarroCard {
  carro = input.required<Carros>();
  imagemFalhou = signal(false);
}