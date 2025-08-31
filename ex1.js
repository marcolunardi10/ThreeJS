function fatorial(n){
    if(n == 1 || n == 0){
        return 1
    }
    return fatorial (n - 1) * n
}


console.log(fatorial(10))
console.log(fatorial(5))
console.log(fatorial(4))