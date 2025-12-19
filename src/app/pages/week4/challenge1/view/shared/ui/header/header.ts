import { Component } from '@angular/core';
import { Nav } from '../nav/nav';
import { Avatar } from '../avatar/avatar';
import { StatsOverview } from '../stats-overview/stats-overview';

@Component({
  selector: 'app-header',
  imports: [Nav, Avatar, StatsOverview],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

}
