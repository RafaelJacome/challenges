import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-salad',
  imports: [],
  templateUrl: './salad.html',
  styleUrl: './salad.scss',
})

export class Salad {
  index = input<number>(5);
  delete = output<number>();

  removeItem():void {
    this.delete.emit(this.index());
  }
}
