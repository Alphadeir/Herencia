class Vehiculo {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    descripcion() {
        return `Vehículo | Marca: ${this.marca} | Modelo: ${this.modelo}`;
    }
}

class Carro extends Vehiculo {
    constructor(marca, modelo, anio) {
        super(marca, modelo);
        this.anio = anio;
    }

    propiedad() {
        return `${super.descripcion()} | Año: ${this.anio}`;
    }
}