import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class Amburguer {
  amburguer = signal<string[]>(['meat', 'meat']);
  history = signal<string[][]>(this.getOrders());

  saveAmburguerLS() {
    localStorage.setItem('orderHistory', JSON.stringify(this.history()));
  }

  getOrders() {
    const orders = localStorage.getItem('orderHistory');
    return orders ? JSON.parse(orders) : [];
  }
}
