import { Component, input, OnInit } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { CarInterface } from '../../interfaces/car.interface';

@Component({
  selector: 'app-car-item',
  imports: [MatCardModule, MatButtonModule],

  templateUrl: './car-item.html',
  styleUrl: './car-item.scss',
})
export class CarItem {

  car = input<CarInterface>();


}
