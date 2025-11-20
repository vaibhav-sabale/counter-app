import { TestBed } from '@angular/core/testing';

import { App } from './app.component';

import { Counter } from './counter/counter.component';

 

describe('App', () => {

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [App, Counter]

    }).compileComponents();

  });

 

  it('should create the App component', () => {

    const fixture = TestBed.createComponent(App);

    const app = fixture.componentInstance;

    expect(app).toBeTruthy();

  });

 

  it('should render title', () => {

    const fixture = TestBed.createComponent(App);

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

 

    //  FIXED: matches your real HTML title

    expect(compiled.querySelector('h1')?.textContent)

      .toContain('Welcome to Signal Counter App');

  });

});




