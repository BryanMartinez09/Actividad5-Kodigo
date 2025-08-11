class Cancion{
    titulo:string;
    genero:string;
    private autor:string;


    constructor(titulo:string,genero:string){
        this.titulo=titulo;
        this.genero=genero;
        this.autor="";

    }

    setAutor(autor:string):void{
        this.autor=autor;


    }

    getAutor():string{
        return this.autor;
    }

    mostrar():void{
        console.log(`Titulo: ${this.titulo}`);
        console.log(`Genero: ${this.genero}`);
        console.log(`Autor: ${this.autor}`);
    }


}

const cancion = new Cancion("Runnin","Pop");
cancion.setAutor("AdanLamber");
cancion.mostrar();

