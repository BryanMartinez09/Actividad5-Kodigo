class cabeceraPage{
    private titulo:string;
    private color:string;
    private fuente:string;
    private alineation:"izquierda"|"centro"|"derecha";

    constructor(){
        this.titulo="";
        this.color="";
        this.fuente="";
        this.alineation="izquierda";
    }

    setPropiedades(titulo:string,color:string,fuente:string):void{
        this.titulo=titulo;
        this.color=color;
        this.fuente=fuente;
    }

    setAlineation(alineation:"izquierda"|"centro"|"derecha"):void{
        this.alineation=alineation;
    }


    show():void{
        console.log(`Titulo: ${this.titulo}`);
        console.log(`Color: ${this.color}`);
        console.log(`Fuente: ${this.fuente}`);
        console.log(`Alineacion: ${this.alineation}`);
    }

    
}

const cabecera = new cabeceraPage();
    cabecera.setPropiedades("Pagina web","Rojo","Cambria");
    cabecera.setAlineation("centro");
    cabecera.show();