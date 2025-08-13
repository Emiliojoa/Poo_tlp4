class Arma {
    #tipo

    constructor(nombre_arma, tipo, danio, alcance, min_nivel) {
        this.nombre_arma = nombre_arma;
        this.#tipo = tipo;
        this.danio = danio;
        this.alcance = alcance;
        this.min_nivel = min_nivel;
    }

    sacarArma() {
        console.log(`Saca su ${this.nombre_arma}`);
    }

    guardarArma() {
        console.log(`Guarda su ${this.nombre_arma}`);
    }
}
class Personaje extends Inventario {
    #inventario

    constructor(inventario) {
        super();
        this.#inventario = inventario;
    }

}
class Personaje extends Arma {
    #vida
    #inventario

    constructor(nombre, vida, nivel, velocidad, fuerza, resistencia, magia, nombre_arma, tipo, danio, alcance, min_nivel,inventario) {
        super(nombre_arma, tipo, danio, alcance, min_nivel);
        this.nombre = nombre;
        this.#vida = vida;
        this.nivel = nivel;
        this.velocidad = velocidad;
        this.fuerza = fuerza;
        this.resistencia = resistencia;
        this.magia = magia;
        this.#inventario= inventario

    }

    get vida() {
        return this.#vida;
    }
    get obtenerInventario(){
        return this.#inventario
    }

    set vida(cantidadDanio) {
        this.#vida -= cantidadDanio;
        console.log(`${this.nombre} recibió ${cantidadDanio} puntos de daño.`);
        if (this.#vida <= 0) {
            this.morir();
        }
    }

    atacar(objetivo) {
        console.log(`${this.nombre} atacó a ${objetivo.nombre} con su ${this.nombre_arma}.`);
        objetivo.vida = this.danio;
    }

    esquivar() {
        console.log(`${this.nombre} esquivó.`);
    }

    morir() {
        console.log(`${this.nombre} murió en batalla.`);
    }

}
const mago = new Personaje("Merlín", 3000, 40, 10, 5, 5, 100, "Báculo sagrado", "Mágico", 800, "larga distancia", 30);
const guerrero = new Personaje("Conan", 5000, 35, 7, 20, 15, 0, "Espada legendaria", "Cuerpo a cuerpo", 600, "corta distancia", 20);


const elegirHeroe = prompt("Elige que personaje quieres ser")

