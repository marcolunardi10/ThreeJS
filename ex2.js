function triangulo(lado1, lado2, lado3){
    if (lado1 === lado2 && lado2 === lado3){
        console.log("Triangulo Equilatero")
        return
    }
    if(lado1 === lado2 || lado2 === lado3 || lado3 === lado1){
        console.log("Triangulo Isósceles")
        return
    }
    console.log("Triangulo Escaleno")
    return
}



triangulo(1,1,1)
triangulo(1,2,1)
triangulo(1,2,3)
triangulo(1,2,2)