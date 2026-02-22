const {text,sum} = require('../code.js');


describe('Test 1', ()=>{   

    it('Check text', ()=>{
        expect(text()).toBe('Welcome!');        
    });

    it('Check sum', ()=>{
        expect(sum(3,4)).toBe(7);
        expect(sum(9,1)).toBe(10);
        expect(sum(3,-4)).toBe(-1);
    });

});