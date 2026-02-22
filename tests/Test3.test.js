const {nega} = require('../code.js');


describe('Test 3', ()=>{   
    it('Check negative', ()=>{
        expect(nega(5)).toBe('Valid number!');
        expect(nega(3)).toBe('Valid number!');
        expect(nega(0)).toBe('Valid number!');
        expect(nega(-2)).toBe('Negative!');
        expect(nega(-342)).toBe('Negative!');
    });
});