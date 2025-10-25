class Motocicleta {
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }

    descripcion() {
        return `Motocicleta | Marca: ${this.marca} | Modelo: ${this.modelo}`;
    }
}

class MotocicletaDeportiva extends Motocicleta {
    constructor(marca, modelo, anio) {
        super(marca, modelo);
        this.anio = anio;
    }

    propiedad() {
        return `${super.descripcion()} | Año: ${this.anio}`;
    }
}