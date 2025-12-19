import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-cheese',
  imports: [],
  templateUrl: './cheese.html',
  styleUrl: './cheese.scss',
})

export class Cheese {
  index = input<number>(5);
  delete = output<number>();

  removeItem():void {
    this.delete.emit(this.index());
  }
}
