import { DecimalPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule, DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  quantity = signal<number>(0);

  qtyAvailable = signal<number[]>([1, 2, 3, 4, 5, 6]);

  onQuantitySelected(qty: number) {
    this.quantity.set(qty);
  }

  selectedVehicle = signal<Vehicle>({ id: 1, name: 'AT-AT', price: 10000 });

  vehicles = signal<Vehicle[]>([]);

  exPrice = computed(() => this.selectedVehicle().price * this.quantity());

  appliedDiscount = signal<boolean>(false);

  setDiscount() {
    this.selectedVehicle.update((v) => {
      const discount = (v.price / 100) * 10;
      return {
        ...v,
        price: (v.price = v.price - discount),
      };
    });

    // il metodo .mutate() dei Signal è stato deprecato
    // this.selectedVehicle.mutate((v) => {
    //   const discount = (v.price / 100) * 10;
    //   return (v.price = v.price - discount);
    // });

    this.appliedDiscount.set(true);
  }
}

export interface Vehicle {
  id: number;
  name: string;
  price: number;
}
