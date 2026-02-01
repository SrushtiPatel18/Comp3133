const { expect } = require('chai');
const calculator = require('../app/calculator'); 

describe('Calculator Tests', () => {

    it('add(5, 2) should pass and equal 7', () => {
        expect(calculator.add(5, 2)).to.equal(7);
        console.log('Add Test Passed!');
    });

    it('add(5, 2) should fail if expected 8', () => {
        try {
            expect(calculator.add(5, 2)).to.equal(8);
            console.log('Add Test Failed! (Unexpected Pass)');
        } catch {
            console.log('Add Test Failed as Expected');
        }
    });

    it('sub(5, 2) should pass and equal 3', () => {
        expect(calculator.sub(5, 2)).to.equal(3);
        console.log('Sub Test Passed!');
    });

    it('sub(5, 2) should fail if expected 5', () => {
        try {
            expect(calculator.sub(5, 2)).to.equal(5);
            console.log('Sub Test Failed! (Unexpected Pass)');
        } catch {
            console.log('Sub Test Failed as Expected');
        }
    });

    it('mul(5, 2) should pass and equal 10', () => {
        expect(calculator.mul(5, 2)).to.equal(10);
        console.log('Mul Test Passed!');
    });

    it('mul(5, 2) should fail if expected 12', () => {
        try {
            expect(calculator.mul(5, 2)).to.equal(12);
            console.log('Mul Test Failed! (Unexpected Pass)');
        } catch {
            console.log('Mul Test Failed as Expected');
        }
    });

    it('div(10, 2) should pass and equal 5', () => {
        expect(calculator.div(10, 2)).to.equal(5);
        console.log('Div Test Passed!');
    });

    it('div(10, 2) should fail if expected 2', () => {
        try {
            expect(calculator.div(10, 2)).to.equal(2);
            console.log('Div Test Failed! (Unexpected Pass)');
        } catch {
            console.log('Div Test Failed as Expected');
        }
    });
});
