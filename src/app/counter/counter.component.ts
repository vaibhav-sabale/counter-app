import { Component, signal } from '@angular/core';

@Component({

  selector: 'app-counter',

  standalone: true,

  templateUrl: './counter.component.html',

  styleUrls: ['./counter.component.css'],

})

export class Counter {

  // Signal state

  count = signal(0);

  increment() {

    this.count.update(v => v + 1);

    console.log('Current count(+):', this.count());

  }

  decrement() {

    this.count.update(v => v - 1);
    console.log('Current count(-):', this.count());

  }

}




