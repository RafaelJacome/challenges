import { Component } from '@angular/core';

import { Header } from './shared/ui/header/header';
import { OngoingProject } from './feature/ongoing-project/ongoing-project';
import { Dynamic } from './feature/dynamic/dynamic';
import { Graphic } from './feature/graphic/graphic';
import { Team } from './feature/team/team';

@Component({
  selector: 'app-view',
  imports: [Header, OngoingProject, Dynamic, Graphic, Team],
  templateUrl: './view.html',
  styleUrl: './view.scss',
})
export default class View {

}
