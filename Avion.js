class avion {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    descripcion() {
        return `Avion | Marca: ${this.marca} | Modelo: ${this.modelo}`;
    }
}

class AvionComercial extends avion {
    constructor(marca, modelo, anio) {
        super(marca, modelo);
        this.anio = anio;
    }

    propiedad() {
        return `${super.descripcion()} | Año: ${this.anio}`;
    }
}