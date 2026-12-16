"""La Cueva del Dragón: un mini juego de texto para aprender Python y GitHub.

Recorres 5 salas de una cueva. En cada una puede pasar algo distinto
(monstruo, tesoro, trampa o curandero). Al final te espera el dragón.
"""
import random

VIDA_MAXIMA = 20


def tirar_dado(caras=6):
    """Devuelve un número aleatorio entre 1 y 'caras'."""
    return random.randint(1, caras)


def pedir_opcion(pregunta, opciones):
    """Pregunta hasta que el jugador escriba una opción válida."""
    while True:
        respuesta = input(f"{pregunta} ({'/'.join(opciones)}): ").strip().lower()
        if respuesta in opciones:
            return respuesta
        print("  Opción no válida, prueba otra vez.")


def combate(jugador, monstruo):
    """Lucha por turnos. Devuelve 'ganado', 'huido' o 'muerto'."""
    print(f"\n¡Aparece {monstruo['nombre']}! (vida {monstruo['vida']})")

    while monstruo["vida"] > 0 and jugador["vida"] > 0:
        accion = pedir_opcion("¿Qué haces?", ["atacar", "pocion", "huir"])

        if accion == "atacar":
            dano = tirar_dado()
            monstruo["vida"] -= dano
            print(f"  Golpeas y haces {dano} de daño.")
        elif accion == "pocion":
            if jugador["pociones"] > 0:
                jugador["pociones"] -= 1
                jugador["vida"] = min(VIDA_MAXIMA, jugador["vida"] + 8)
                print(f"  Bebes una poción. Vida: {jugador['vida']}")
            else:
                print("  ¡No te quedan pociones!")
        elif accion == "huir":
            if tirar_dado() >= 4:
                print("  Escapas corriendo.")
                return "huido"
            print("  No consigues escapar.")

        if monstruo["vida"] > 0:
            dano = tirar_dado(monstruo["fuerza"])
            jugador["vida"] -= dano
            print(f"  {monstruo['nombre']} te hace {dano} de daño. "
                  f"Tu vida: {max(jugador['vida'], 0)}")

    return "ganado" if monstruo["vida"] <= 0 else "muerto"


def evento_sala(jugador):
    """Ocurre algo al azar al entrar en una sala."""
    evento = random.choice(["monstruo", "monstruo", "tesoro", "trampa", "curandero"])

    if evento == "monstruo":
        monstruo = random.choice([
            {"nombre": "un goblin", "vida": 6, "fuerza": 3},
            {"nombre": "un esqueleto", "vida": 8, "fuerza": 4},
            {"nombre": "un murciélago gigante", "vida": 5, "fuerza": 3},
        ])
        if combate(jugador, monstruo) == "ganado":
            oro = tirar_dado() * 10
            jugador["oro"] += oro
            print(f"  ¡Victoria! Encuentras {oro} monedas de oro.")
    elif evento == "tesoro":
        oro = tirar_dado() * 15
        jugador["oro"] += oro
        jugador["pociones"] += 1
        print(f"\nUn cofre: {oro} monedas de oro y una poción.")
    elif evento == "trampa":
        dano = tirar_dado(4)
        jugador["vida"] -= dano
        print(f"\n¡Una trampa de pinchos! Pierdes {dano} de vida.")
    else:
        jugador["vida"] = min(VIDA_MAXIMA, jugador["vida"] + 5)
        print(f"\nUn curandero te vende un remedio. Vida: {jugador['vida']}")


def jugar():
    """Bucle principal del juego."""
    jugador = {"vida": VIDA_MAXIMA, "oro": 0, "pociones": 2}
    print("=== LA CUEVA DEL DRAGÓN ===")

    for sala in range(1, 6):
        print(f"\n--- Sala {sala}/5 | Vida: {jugador['vida']} | "
              f"Oro: {jugador['oro']} | Pociones: {jugador['pociones']} ---")
        evento_sala(jugador)
        if jugador["vida"] <= 0:
            break

    if jugador["vida"] > 0:
        print("\nLa última sala... ¡un DRAGÓN guarda el tesoro!")
        dragon = {"nombre": "el dragón", "vida": 18, "fuerza": 5}
        if combate(jugador, dragon) == "ganado":
            jugador["oro"] += 200
            print("\n¡HAS DERROTADO AL DRAGÓN! +200 de oro.")

    if jugador["vida"] > 0:
        print(f"\nSales vivo de la cueva con {jugador['oro']} monedas. ¡Enhorabuena!")
    else:
        print(f"\nHas caído en la cueva... Oro acumulado: {jugador['oro']}.")


if __name__ == "__main__":
    jugar()
