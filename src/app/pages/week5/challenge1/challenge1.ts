import { Component, inject, signal } from '@angular/core';
import { Top } from './top/top';
import { Bottom } from './bottom/bottom';
import { Meat } from './meat/meat';
import { Cheese } from './cheese/cheese';
import { Salad } from './salad/salad';
import { faBurger, faCirclePlus, faClockRotateLeft } from '@fortawesome/free-solid-svg-icons';
import { FaIconLibrary, FaIconComponent } from '@fortawesome/angular-fontawesome';
import Swal from 'sweetalert2';
import { Amburguer } from './services/amburguer';

@Component({
  selector: 'app-challenge1',
  imports: [Top, Bottom, Meat, Cheese, Salad, FaIconComponent ],
  templateUrl: './challenge1.html',
  styleUrl: './challenge1.scss',
})


export default class Challenge1 {

  amburguerService = inject(Amburguer);
  amburguer = this.amburguerService.amburguer;
  history = this.amburguerService.history;

  currency = signal<string>('USD $');
  total = signal<number>(1);
  detail = signal<string>(``);



  constructor(private library: FaIconLibrary) {
    this.library.addIcons(
      faCirclePlus,
      faBurger,
      faClockRotateLeft
    );
  }

  addMeat() {
    this.amburguer.update(prev => [...prev, 'meet']);
    this.getDetails();
    console.log(this.amburguer());
  }

  addSalad() {
    this.amburguer.update(prev => [...prev, 'salad']);
    this.getDetails();
  }

  addCheese() {
    this.amburguer.update(prev => [...prev, 'cheese']);
    this.getDetails();
  }

  getDetails() {
    this.detail.set(``);
    let meatCount = 0;
    let saladCount = 0;
    let cheeseCount = 0;
    this.total.set(1);

    this.amburguer().forEach(item => {
      if (item === 'meet') {
        meatCount++;
        this.total.update(total => total + 1.50);
      } else if (item === 'salad') {
        saladCount++;
        this.total.update(total => total + 0.25);
      } else if (item === 'cheese') {
        cheeseCount++;
        this.total.update(total => total + 0.50);
      }

      this.detail.set(`Meat: ${meatCount}   ${this.currency()}${(meatCount*1.5).toFixed(2)}<br><br>
      Salad: ${saladCount}   ${this.currency()}${(saladCount*0.25).toFixed(2)}<br><br>
      Cheese: ${cheeseCount}   ${this.currency()}${(cheeseCount*0.5).toFixed(2)}`)
    });
  }

  buyAmburguer() {
    this.history.update( item => [...item, this.amburguer()]);
    this.amburguerService.saveAmburguerLS();
    this.amburguer.set([]);
    this.total.set(1);
    this.detail.set('');

    Swal.fire({
      title: 'Success',
      text: 'Thank you for purchase',
      icon: 'success',
    });
  }

  resetAmburguer() {
    this.amburguer.set([]);
    this.total.set(1);
    this.detail.set('');
  }

  getAmburguer(index:number) {
    Swal.fire({
      title: `Amburguesa #${index+1}`,
      text: `Estas viendo la amburguesa #${index+1}`,
      icon: 'success',
    });

    this.amburguer.set(this.history()[index]);
    this.getDetails();
  }

  removeItem(index:number) {
    //alert(index);
    this.amburguer.update( amburger => amburger.filter((_, i) => i !== index));
    this.getDetails();
  }

  deleteHistory() {
    this.history.set([]);
    localStorage.removeItem('orderHistory');
  }

  changeCurrency(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.currency.set(value);
    this.getDetails();

  }
}
