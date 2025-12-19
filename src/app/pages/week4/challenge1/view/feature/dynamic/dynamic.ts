import { Component, signal } from '@angular/core';
import { DynamicItem } from '../dynamic-item/dynamic-item';

@Component({
  selector: 'app-dynamic',
  imports: [DynamicItem],
  templateUrl: './dynamic.html',
  styleUrl: './dynamic.scss',
})
export class Dynamic {

  items = signal([
    {
      image: 'https://placehold.co/50',
      title: `Qu Lili in <a href="javascript:;">high force grid-day mission</a>, the design of new projects <a href="javascript:;">iteration June</a>`,
      time: '2 days ago',
    },
    {
      image: 'https://placehold.co/50',
      title: `Pay litle in <a href="javascript:;">high force grid-day mission</a>, the design of new projects <a href="javascript:;">iteration June</a>`,
      time: '2 days ago',
    },
    {
      image: 'https://placehold.co/50',
      title: `Lin Dongdong in <a href="javascript:;">the two girls group</a> New Project <a href="javascript:;">iteration June</a>`,
      time: '2 days ago',
    },
    {
      image: 'https://placehold.co/50',
      title: `Stars of the week will be <span>May incentive routine</span> update to a published state`,
      time: '2 days ago',
    },
    {
      image: 'https://placehold.co/50',
      title: `Zhu-right in <a href="javascript:;">project performance</a> has released <a href="javascript:;">a message</a>`,
      time: '2 days ago',
    },
    {
      image: 'https://placehold.co/50',
      title: `Lok in <a href="javascript:;">programmer daily</a> New Project <a href="javascript:;">brand iteration</a>`,
      time: '2 days ago',
    },
  ]);

}
