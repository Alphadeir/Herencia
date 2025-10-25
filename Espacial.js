class Espacial {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    descripcion() {
        return `Espacial | Marca: ${this.marca} | Modelo: ${this.modelo}`;
    }
}

class CarroEspacial extends Espacial {
    constructor(marca, modelo, anio) {
        super(marca, modelo);
        this.anio = anio;
    }

    propiedad() {
        return `${super.descripcion()} | Año: ${this.anio}`;
    }
}