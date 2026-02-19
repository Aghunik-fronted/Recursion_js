function pow(x, n) {
    if (n ==1){
        return x;
    } else {
        return x * pow(x, n - 1);
    }
}
console.log(pow(3, 3));

function divisor(a, b) {

    if (a < 0) a = -a;
    if (b < 0) b = -b;

    if (b === 0) {
         return a;
    }
    return divisor(b, a % b);
};
console.log(divisor(25, 10));


function maxNum(z, currentMax = 0) {
    if (z < 0) {
    z = -z;  
    }
    if (z === 0) {
        return (currentMax);
    } else {
        lastNum = z % 10;
        let nextMax;

        if (lastNum > currentMax) {
        nextMax = lastNum;
        } else {
        nextMax = currentMax;
        }

        return maxNum(Math.floor(z / 10), nextMax);
    }
};

console.log(maxNum(468)); 


function simpleDigit(c, number = 2) {
    if (c <= 1) {
        return false;
    } else if (number > Math.sqrt(c)) {
        return true;
    } else if (c % number === 0) {
        return false;
    } else {
        return simpleDigit(c, number + 1);
    }
}

console.log(simpleDigit(13)); 
console.log(simpleDigit(8)); 


function Fibonacci(m) {
    if ( m< 3) {
        return 1;
    }
    return Fibonacci(m - 1) + Fibonacci(m - 2);
}

console.log(Fibonacci(7));