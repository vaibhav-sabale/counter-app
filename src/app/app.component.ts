import { Component } from '@angular/core';

import { Counter } from './counter/counter.component';

 

@Component({

  selector: 'app-root',

  standalone: true,

  imports: [Counter],

  templateUrl: './app.component.html',

  styleUrls: ['./app.component.css'],

})

export class App {}




