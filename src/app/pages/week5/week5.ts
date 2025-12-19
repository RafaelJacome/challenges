import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Tabs } from '../../shared/tabs/tabs';

@Component({
  selector: 'app-week5',
  imports: [ RouterOutlet, Tabs],
  templateUrl: './week5.html',
  styleUrl: './week5.scss',
})
export default class Week5 {

}
