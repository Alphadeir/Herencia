class Barco {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    descripcion() {
        return `Barco | Marca: ${this.marca} | Modelo: ${this.modelo}`;
    }
}

class BarcoDeCarga extends Barco {
    constructor(marca, modelo, capacidad) {
        super(marca, modelo);
        this.capacidad = capacidad;
    }

    propiedad() {
        return `${super.descripcion()} | Capacidad: ${this.capacidad} toneladas`;
    }
}