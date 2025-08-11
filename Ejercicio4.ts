class Cuenta{

    name:string;
    cantidad:number;
    cuenta:string;
    numerCuenta:string;


    constructor(name:string,cantidad:number,cuenta:string,numeroCuenta:string){
        this.name=name;
        this.cantidad=cantidad;
        this.cuenta=cuenta;
        this.numerCuenta=numeroCuenta;

    }

    deposita():void {
        if(this.cantidad <5){
            console.log("EL valor debe ser mayor a 5 pesitos")

        }else{
            console.log(`Se ha depositado: $${this.cantidad}`);
        }
    }

    retirar(valor:number):void{
         if(valor <=5){
            console.log("EL valor debe ser mayor a 5 pesitos")

        }else if(valor > this.cantidad){
            console.log(`Se ha depositado: $${this.cantidad}`);
        }else{
            this.cantidad -= valor;
            console.log(`Has retirado $${valor}.Saldo actual: $${this.cantidad}`)
        }
    }

    Mostrar():void{
        console.log(`Nombre: ${this.name}`);
        console.log(`Tipo de cuenta: ${this.cuenta}`);
        console.log(`Numero de ceunta: ${this.numerCuenta}`);

    }

   
}
 const cuenta = new Cuenta("Jairo",100,"Ahorro","121323123");
    cuenta.deposita();
    cuenta.retirar(20);
    cuenta.Mostrar();