function primeNumbers(num, primos) {
    let inicio = primos.length > 0 ? primos[primos.length - 1] + 1 : 2;
    for (var i = inicio; i <= num; i++) {
        if (isPrime(i)){
        primos.push(i);
        }
    }
    return primos;
}

function isPrime(num) {
  for(let i = 2; i <num; i++)
    if(num % i === 0) {
        return false
    };
  return num > 1;
}

let primos = [];
primos = primeNumbers(13, primos);
console.log(primos)

primos = primeNumbers(15, primos);
console.log(primos)

primos = primeNumbers(17, primos);
console.log(primos)