function sum(num) {
    if (typeof num !== 'number' || num % 1 !== 0) {
        return "The value passed is not a number";
    }

    let total = 0;
    for (let i = 0; i <= num; i++) {
        total += i;
    }
    return total;
}

console.log(sum(5));
console.log(sum(5.5));
console.log(sum("hello"));

function factorial(num) {
    if (num < 0) return;
    
    let result = 1;
    for (let i = num; i > 0; i--) {
        result *= i;
    }
    console.log(result);
}
factorial(4);
factorial(5);

function funkyMath() {
    let count = arguments.length;

    if (count === 2) {
        return arguments[1] - arguments[0];
    } 
    else if (count === 3) {
        return arguments[0] + arguments[1] + arguments[2];
    } 
    else if (count === 4) {
        let firstGroup = arguments[0] + arguments[1];
        let secondGroup = arguments[2] + arguments[3];
        return firstGroup / secondGroup;
    }
}

console.log(funkyMath(5, 12));
console.log(funkyMath(1, 2, 3));
console.log(funkyMath(8, 2, 3, 5));

let currentArray = [1, 2, 33, 45, 6, 44];
let oddArray = [];

for (let i = 0; i < currentArray.length; i++) {
    if (currentArray[i] % 2 !== 0) {
        oddArray.push(currentArray[i]);
    }
}

oddArray.sort(function(a, b) {
    return a - b;
});

console.log(oddArray);


let me = {
    firstName: "Muhammad Qasim",
    lastName: "Moos",
    age: 19,
    favouriteColour: "vantablack",
    dreamCar: "BMW M3 GTR",
};

me.favouriteFood = "seafood paella";
delete me.age;
console.log(me);