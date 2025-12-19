import { Component, input } from '@angular/core';

interface Info {
  image: string;
  title: string;
  time: string;
}

@Component({
  selector: 'app-dynamic-item',
  imports: [],
  templateUrl: './dynamic-item.html',
  styleUrl: './dynamic-item.scss',
})
export class DynamicItem {

  info = input.required<Info>();
}
