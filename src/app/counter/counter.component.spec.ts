import { Counter } from './counter.component';

 

describe('Signal Testing: Counter Component', () => {

  it('should increment and decrement using signals', () => {

    const comp = new Counter();

 

    expect(comp.count()).toBe(0); // Initial value 0

 

    comp.increment();

    expect(comp.count()).toBe(1); // After increment 1

 

    comp.decrement();

    expect(comp.count()).toBe(0); // Back to 0

  });

});




