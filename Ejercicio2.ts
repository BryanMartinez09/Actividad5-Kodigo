class calculador{
    sumar(a:number,b:number):number{
        return a+b;
    }

    restar(a:number,b:number):number{
        return a-b;
    }

    mutiplicar(a:number,b:number):number{
        return a*b;
    }

    dividir(a:number,b:number):number{

        if(b==0) console.log("NO SE PUEDE DIVIDIR ENTRE 0 bro")
        return a/b;
    }

    potencia(base:number,exponente:number):number{
        return Math.pow(base,exponente);
    }

    factorial(n:number):number{

        if(n<0) throw new Error("No existe el factorial para numeros negativos");
        return n<=1 ?1:n* this.factorial(n-1);
    }



}


const calculo = new calculador();
console.log("Suma",calculo.sumar(5,45));

