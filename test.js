const { sum, fromEuroToDollar, fromDollarToYen, fromYenToPound } = require('./app.js');

test('adds 14 + 9 to equal 23', () => {
    let total = sum(14, 9);
    expect(total).toBe(23);
});

test('adds 10 + 9 to equal 19', () => {
    let total = sum(10, 9);
    expect(total).toBe(19);
});

test("Un Euro debería ser 1.07 dólares", function() {
    const dollars = fromEuroToDollar(3.5);
    expect(dollars).toBe(3.745); 
});

test("1.07 dólares deberían ser 156.5 yenes", function() {
    const yen = fromDollarToYen(1.07);
    expect(yen).toBe(156.5);
});

test("156.5 yenes deberían ser 0.87 libras", function() {
    const pounds = fromYenToPound(156.5);
    expect(pounds).toBe(0.87);
});