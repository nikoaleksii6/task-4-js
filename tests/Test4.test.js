const {name} = require('../code.js');


describe('Test 4', ()=>{   
    it('Check name', ()=>{
        expect(name({fname: 'John', lname: 'Doe'})).toBe('John Doe');
        expect(name({fname: 'Lisa', lname: 'Simpson'})).toBe('Lisa Simpson');
        expect(name({fname: '', lname: ''})).toBe(' ');
    });
});