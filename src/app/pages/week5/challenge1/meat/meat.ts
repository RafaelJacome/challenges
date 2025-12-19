import { Component, output, input, signal } from '@angular/core';

@Component({
  selector: 'app-meat',
  imports: [],
  templateUrl: './meat.html',
  styleUrl: './meat.scss',
})

export class Meat {

  index = input<number>(5);
  delete = output<number>();

  removeItem():void {
    this.delete.emit(this.index());
  }

}
