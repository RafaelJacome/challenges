import { Component, computed, inject, signal } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';


import { CarList } from './components/car-list/car-list';
import { CarService } from './services/car.service';
import { CarInterface } from './interfaces/car.interface';


@Component({
  selector: 'app-challenge2',
  imports: [MatCardModule, MatButtonModule, CarList],
  templateUrl: './challenge2.html',
  styleUrl: './challenge2.scss',
})
export default class Challenge2 {

  carService = inject(CarService);
  cars = this.carService.cars;

  categories = computed(() => {
    const set = new Set(this.cars().map(c => c.category));
    return Array.from(set);
  });

  carsByCategory = computed(() => {
    const map = new Map<string, CarInterface[]>();
    for (const car of this.cars()) {
      const arr = map.get(car.category) ?? [];
      arr.push(car);
      map.set(car.category, arr);
    }
    return map;
  });

  constructor() {

    console.log("Cars:", this.cars);
    console.log("Categories: ", this.categories());

  }



  getCarsByCategory(category:string) {
    const carsFiltered = this.cars().filter( car => car.category == category);
    return carsFiltered;
  }

}
