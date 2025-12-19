import { Component, input, OnInit, signal } from '@angular/core';
import { CarItem } from '../car-item/car-item';

import { faChevronDown, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FaIconLibrary, FaIconComponent } from '@fortawesome/angular-fontawesome';
import { CarInterface } from '../../interfaces/car.interface';

@Component({
  selector: 'app-car-list',
  imports: [CarItem, FaIconComponent],
  templateUrl: './car-list.html',
  styleUrl: './car-list.scss',
})
export class CarList implements OnInit {

  cars = input<CarInterface[]>();
  title = input();
  collapse = signal<boolean>(true);

  constructor(private library: FaIconLibrary) {
    this.library.addIcons(
      faChevronDown,
      faChevronRight
    );
  }

  ngOnInit(): void {
    console.log("Cars by category: ", this.cars());
  }


  toogleAccordion(): void {
    if(this.collapse()) {
      this.collapse.set(false);
    } else {
      this.collapse.set(true);
    }
  }

}
