const {sumArray} = require('../code.js');


describe('Test 2', ()=>{   
    it('Check text', ()=>{
        let arr = [5,4,3];
        expect(sumArray(arr)).toBe(12);     
        arr = [2,2,3,3];   
        expect(sumArray(arr)).toBe(10);        
        expect(sumArray([])).toBe(0);        
    });

});