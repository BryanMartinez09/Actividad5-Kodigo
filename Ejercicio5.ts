abstract class Person{
    name:string;
    apellido:string;
    direccion:string;
    telefono:string;
    edad:number;
    
    constructor(name:string,apellido:string,direccion:string,telefono:string,edad:number){
        this.name=name;
        this.apellido=apellido;
        this.direccion=direccion;
        this.telefono=telefono;
        this.edad=edad;
    }

    esMayor():void{
        if(this.edad >=18){
            console.log(`${this.name}es mayor de edad`);
        }else{
            console.log(`${this.name}es menor de edad`);
        }
    }
    abstract mostrarDatos():void;
    
}
class Empleado extends Person {
    sueldo: number;

    constructor(nombre: string, apellido: string, direccion: string, telefono: string, edad: number, sueldo: number) {
        super(nombre, apellido, direccion, telefono, edad);
        this.sueldo = sueldo;
    }

    cargarSueldo(sueldo: number): void {
        this.sueldo = sueldo;
    }

    imprimirSueldo(): void {
        console.log(`Sueldo: $${this.sueldo}`);
    }

    mostrarDatos(): void {
        console.log(`Nombre: ${this.name} ${this.apellido}`);
        console.log(`Dirección: ${this.direccion}`);
        console.log(`Teléfono: ${this.telefono}`);
        console.log(`Edad: ${this.edad}`);
        this.esMayor();
        this.imprimirSueldo();
    }
}
const empleado = new Empleado("Carlos", "López", "Av. Siempre Viva", "12345678", 25, 1200);
empleado.mostrarDatos();