let mobs = []
let usuario = null
let modo = ""

let equipo_1 = []
let equipo_2 = []
let activo_1 = 0
let activo_2 = 0
let turno = 1
let terminada = false
let listo = false

let partida = null
let soy_jugador = 1
let canal = null

let seccion_inicio = document.getElementById("seccion-login")
let seccion_menu = document.getElementById("seccion-menu")
let seccion_en_linea = document.getElementById("seccion-online")
let seccion_seleccion = document.getElementById("seccion-seleccion")
let seccion_preparacion = document.getElementById("seccion-preparacion")
let seccion_batalla = document.getElementById("seccion-batalla")

let campo_usuario = document.getElementById("input-usuario")
let campo_clave = document.getElementById("input-password")
let boton_entrar = document.getElementById("boton-login")
let boton_crear_cuenta = document.getElementById("boton-crear-cuenta")
let mensaje_inicio = document.getElementById("mensaje-login")

let etiqueta_id_menu = document.getElementById("etiqueta-id-menu")
let texto_bienvenida = document.getElementById("texto-bienvenida")
let nombre_steve = document.getElementById("nombre-steve")
let boton_modo_bot = document.getElementById("boton-modo-bot")
let boton_modo_en_linea = document.getElementById("boton-modo-online")
let boton_cerrar_sesion = document.getElementById("boton-cerrar-sesion")

let mi_id_en_linea = document.getElementById("mi-id-online")
let campo_id_rival = document.getElementById("input-id-rival")
let boton_retar = document.getElementById("boton-retar")
let boton_buscar_retos = document.getElementById("boton-buscar-retos")
let lista_retos = document.getElementById("lista-retos")
let mensaje_en_linea = document.getElementById("mensaje-online")
let boton_volver_menu_en_linea = document.getElementById("boton-volver-menu-online")

let instruccion_seleccion = document.getElementById("instruccion-seleccion")
let aviso_turno_seleccion = document.getElementById("aviso-turno-seleccion")
let selector_mobs = document.getElementById("selector-mobs")
let boton_elegir = document.getElementById("boton-elegir")
let boton_cancelar_seleccion = document.getElementById("boton-cancelar-seleccion")

let visor_mob = document.getElementById("visor-mob")
let mob_gif_previa = document.getElementById("mob-gif-previa")
let mob_nombre_previa = document.getElementById("mob-nombre-previa")
let mob_tipo_previa = document.getElementById("mob-tipo-previa")
let mob_vida_previa = document.getElementById("mob-vida-previa")
let mob_fuerza_previa = document.getElementById("mob-fuerza-previa")
let mob_dano_previa = document.getElementById("mob-daño-previa")

let titulo_resumen_j1 = document.getElementById("titulo-resumen-j1")
let titulo_resumen_j2 = document.getElementById("titulo-resumen-j2")
let lista_equipo_j1 = document.getElementById("lista-equipo-j1")
let lista_equipo_j2 = document.getElementById("lista-equipo-j2")

let lista_orden_propio = document.getElementById("lista-orden-propio")
let estado_listo_j1 = document.getElementById("estado-listo-j1")
let estado_listo_j2 = document.getElementById("estado-listo-j2")
let boton_listo = document.getElementById("boton-listo")
let boton_cancelar_preparacion = document.getElementById("boton-cancelar-preparacion")

let texto_turno_batalla = document.getElementById("texto-turno-batalla")
let mensaje_batalla = document.getElementById("mensaje-batalla")
let boton_atacar = document.getElementById("boton-atacar")
let boton_reiniciar = document.getElementById("boton-reiniciar")

let tarjeta_j1 = document.getElementById("tarjeta-j1")
let titulo_j1 = document.getElementById("titulo-j1")
let nombre_mob_j1 = document.getElementById("nombre-mob-j1")
let gif_j1 = document.getElementById("gif-j1")
let vida_texto_j1 = document.getElementById("vida-texto-j1")
let vida_max_j1 = document.getElementById("vida-max-j1")
let barra_vida_j1 = document.getElementById("barra-vida-j1")
let dano_j1 = document.getElementById("dano-j1")
let fuerza_j1 = document.getElementById("fuerza-j1")
let reserva_equipo_j1 = document.getElementById("reserva-equipo-j1")

let tarjeta_j2 = document.getElementById("tarjeta-j2")
let titulo_j2 = document.getElementById("titulo-j2")
let nombre_mob_j2 = document.getElementById("nombre-mob-j2")
let gif_j2 = document.getElementById("gif-j2")
let vida_texto_j2 = document.getElementById("vida-texto-j2")
let vida_max_j2 = document.getElementById("vida-max-j2")
let barra_vida_j2 = document.getElementById("barra-vida-j2")
let dano_j2 = document.getElementById("dano-j2")
let fuerza_j2 = document.getElementById("fuerza-j2")
let reserva_equipo_j2 = document.getElementById("reserva-equipo-j2")

let musica_fondo = document.getElementById("musica-fondo")
let boton_musica = document.getElementById("boton-musica")
let musica_sonando = false

// pongo o quito la musica de fondo
function cambiar_musica() {
    if (musica_sonando == false) {
        musica_fondo.play()
        musica_sonando = true
        boton_musica.textContent = "Música: ON"
    } else {
        musica_fondo.pause()
        musica_sonando = false
        boton_musica.textContent = "Música: OFF"
    }
}

// oculto todas las pantallas y dejo visible solo la que toca
function mostrar_pantalla(pantalla) {
    seccion_inicio.style.display = "none"
    seccion_menu.style.display = "none"
    seccion_en_linea.style.display = "none"
    seccion_seleccion.style.display = "none"
    seccion_preparacion.style.display = "none"
    seccion_batalla.style.display = "none"

    pantalla.style.display = "block"
}

// cargo mis datos en el menu y lo muestro
function ir_al_menu() {
    etiqueta_id_menu.textContent = "Tu ID de jugador: " + usuario.id
    texto_bienvenida.textContent = "Bienvenido, " + usuario.usuario
    nombre_steve.textContent = usuario.usuario
    mostrar_pantalla(seccion_menu)
}

// creo una cuenta nueva con lo que escribio el usuario
async function crear_cuenta() {
    let nombre = campo_usuario.ariaValueMax.trim()
    let clave = campo_clave.ariaValueMax.trim()

    if (nombre == "" || clave == "") {
        mensaje_inicio.textContent = "Escribe un usuario y una contraseña."
        return
    }

    let nuevo = await registrar_usuario(nombre, clave)

    if (nuevo != null) {
        mensaje_inicio.textContent = "Cuenta creada. Tu ID es " + nuevo.id + ". Ya puedes iniciar sesión."
        campo_clave.value = ""
    } else {
        mensaje_inicio.textContent = "No se pudo crear la cuenta (puede que ese usuario ya exista)."
    }
}

// intento iniciar sesion y si va bien paso al menu
async function entrar() {
    let nombre = campo_usuario.value.trim()
    let clave = campo_clave.value.trim()
    if (nombre == "" || clave == "") {
        mensaje_inicio.textContent = "Escribe tu usuario y contraseña."
        return
    }
    let encontrado = await iniciar_sesion(nombre, clave)
    if (encontrado != null) {
        usuario = encontrado
        sessionStorage.setItem("miUsuario", JSON.stringify(encontrado))
        mensaje_inicio.textContent = ""
        campo_usuario.value = ""
        campo_clave.value = ""
    if (musica_sonando == false) {
        musica_fondo.play().catch(function () { })
        musica_sonando = true
        boton_musica.textContent = "Música: ON"
    }
        ir_al_menu()
    }
    else {
        mensaje_inicio.textContent = "Usuario o contraseña incorrectos."
    }
}

// borro la sesion guardada y vuelvo al inicio
function cerrar_sesion() {
    salir_canal(canal)
    canal = null
    partida = null
    usuario = null
    sessionStorage.removeItem("miUsuario")
    mostrar_pantalla(seccion_inicio)
}
// hago una copia del mob para no modificar el original
function copiar_mob(mob) {
    return {
        id: mob.id,
        nombre: mob.nombre,
        tipo: mob.tipo,
        vida: mob.vida,
        vidaMaxima: mob.vida,
        fuerza: mob.fuerza,
        daño: mob.daño,
        gif_idle: mob.gif_idle,
        gif_atacar: mob.gif_atacar,
        gif_dano: mob.gif_dano
    }
}
// miro si un mob ya lo eligio alguno de los dos equipos
function esta_repetido(id_mob) {
    for (let i = 0; i < equipo_1.length; i = i + 1) {
        if (equipo_1[i].id == id_mob) {
            return true
        }
    }
    for (let i = 0; i < equipo_2.length; i = i + 1) {
        if (equipo_2[i].id == id_mob) {
            return true
        }
    }
    return false
}
// relleno el desplegable solo con los mobs que quedan libres
function cargar_selector() {
    selector_mobs.innerHTML = '<option value="" disabled selected>-- Elige un mob disponible --</option>'

    for (let i = 0; i < mobs.length; i = i + 1) {
        let mob = mobs[i]
        if (esta_repetido(mob.id) == false) {
            let opcion = document.createElement("option")
            opcion.value = i
            opcion.textContent = mob.nombre + " (Vida: " + mob.vida + " | Daño: " + mob.daño + ")"
            selector_mobs.appendChild(opcion)
        }
    }
}
// muestro la vista previa del mob seleccionado
function ver_mob(posicion) {
    let mob = mobs[posicion]
    if (mob != undefined) {
        visor_mob.style.display = "inline-block"
        mob_gif_previa.src = mob.gif_idle
        mob_gif_previa.alt = mob.nombre
        mob_nombre_previa.textContent = mob.nombre
        mob_tipo_previa.textContent = mob.tipo
        mob_vida_previa.textContent = mob.vida
        mob_fuerza_previa.textContent = mob.fuerza
        mob_dano_previa.textContent = mob.daño
    }
}
// actualizo las listas y contadores de los dos equipos
function pintar_equipos() {
    let contador_1 = document.getElementById("contador-j1")
    let contador_2 = document.getElementById("contador-j2")
    if (contador_1 != null) {
        contador_1.textContent = equipo_1.length
    }
    if (contador_2 != null) {
        contador_2.textContent = equipo_2.length
    }

    if (equipo_1.length == 0) {
        lista_equipo_j1.innerHTML = "<li><em>Ningún mob elegido aún</em></li>"
    }
    else {
        lista_equipo_j1.innerHTML = ""
        for (let i = 0; i < equipo_1.length; i = i + 1) {
            let elemento = document.createElement("li")
            elemento.textContent = (i + 1) + ". " + equipo_1[i].nombre + " (Vida: " + equipo_1[i].vida + ")"
            lista_equipo_j1.appendChild(elemento)
        }
    }
    if (equipo_2.length == 0) {
        lista_equipo_j2.innerHTML = "<li><em>Ningún mob elegido aún</em></li>"
    }
    else {
        lista_equipo_j2.innerHTML = ""
        for (let i = 0; i < equipo_2.length; i = i + 1) {
            let elemento = document.createElement("li")
            elemento.textContent = (i + 1) + ". " + equipo_2[i].nombre + " (Vida: " + equipo_2[i].vida + ")"
            lista_equipo_j2.appendChild(elemento)
        }
    }
}
// preparo una partida nueva contra la maquina
function jugar_bot() {
    modo = "bot"
    equipo_1 = []
    equipo_2 = []
    activo_1 = 0
    activo_2 = 0
    turno = 1
    terminada = false
    titulo_resumen_j1.innerHTML = usuario.usuario + ' (<span id="contador-j1">0</span>/3)'
    titulo_resumen_j2.innerHTML = 'Máquina Bot (<span id="contador-j2">0</span>/3)'
    cargar_selector()
    pintar_equipos()
    visor_mob.style.display = "none"
    instruccion_seleccion.textContent = "Elección por turnos contra la Máquina (1 a 1)"
    mostrar_pantalla(seccion_seleccion)
    // sorteo para ver quien elige el primer mob
    if (Math.random() < 0.5) {
        selector_mobs.disabled = false
        boton_elegir.disabled = false
        aviso_turno_seleccion.textContent = "¡Ganaste el sorteo! Elige tu mob 1 de 3"
        aviso_turno_seleccion.className = "aviso-turno mi-turno"
    }
    else {
        selector_mobs.disabled = true
        boton_elegir.disabled = true
        aviso_turno_seleccion.textContent = "La Máquina ganó el sorteo y está eligiendo su primer mob..."
        aviso_turno_seleccion.className = "aviso-turno esperando"
        setTimeout(function () {
            bot_elige()
        }, 800)
    }
}
// el bot escoge un mob al azar de los que quedan
function bot_elige() {
    let libres = []
    for (let i = 0; i < mobs.length; i = i + 1) {
        if (esta_repetido(mobs[i].id) == false) {
            libres.push(mobs[i])
        }
    }
    if (libres.length > 0 && equipo_2.length < 3) {
        let azar = Math.floor(Math.random() * libres.length)
        let elegido = libres.splice(azar, 1)[0]
        equipo_2.push(copiar_mob(elegido))
    }
    cargar_selector()
    pintar_equipos()
    if (equipo_1.length == 3 && equipo_2.length == 3) {
        ir_a_ordenar()
        return
    }
    selector_mobs.disabled = false
    boton_elegir.disabled = false
    aviso_turno_seleccion.textContent = "¡Te toca! Elige tu mob " + (equipo_1.length + 1) + " de 3"
    aviso_turno_seleccion.className = "aviso-turno mi-turno"
}
// guardo el mob que acabo de elegir y paso el turno
async function elegir_mob() {
    let valor = selector_mobs.value

    if (valor == "") {
        alert("Por favor selecciona un mob primero.")
        return
    }
    let mob = copiar_mob(mobs[valor])
    visor_mob.style.display = "none"
    if (modo == "bot") {
        equipo_1.push(mob)
        cargar_selector()
        pintar_equipos()
        if (equipo_1.length == 3 && equipo_2.length == 3) {
            ir_a_ordenar()
            return
        }
        if (equipo_2.length < 3) {
            selector_mobs.disabled = true
            boton_elegir.disabled = true
            aviso_turno_seleccion.textContent = "Turno de la Máquina para elegir su mob..."
            aviso_turno_seleccion.className = "aviso-turno esperando"
            setTimeout(function () {
                bot_elige()
            }, 700)
        }
        return
    }
    // en online van uno a uno
    if (partida.turno_seleccion != soy_jugador) {
        return
    }
    boton_elegir.disabled = true
    selector_mobs.disabled = true
    if (soy_jugador == 1) {
        equipo_1.push(mob)
    }
    else {
        equipo_2.push(mob)
    }
    let siguiente_turno = 1
    if (soy_jugador == 1) {
        siguiente_turno = 2
    }
    if (siguiente_turno == 1 && equipo_1.length >= 3) {
        siguiente_turno = 2
    }
    if (siguiente_turno == 2 && equipo_2.length >= 3) {
        siguiente_turno = 1
    }
    let datos = {
        equipo1: equipo_1,
        equipo2: equipo_2,
        turno_seleccion: siguiente_turno
    }
    if (equipo_1.length == 3 && equipo_2.length == 3) {
        datos.estado = "preparando"
        datos.listo1 = false
        datos.listo2 = false
    }
    await guardar_partida(partida.id, datos)
}
// paso a la pantalla para ordenar el equipo antes de pelear
function ir_a_ordenar() {
    listo = false
    boton_listo.disabled = false
    boton_listo.textContent = "¡Estoy Listo!"
    mostrar_pantalla(seccion_preparacion)
    pintar_orden()
}
// subo o bajo un mob en el orden de salida
function mover_mob(posicion, direccion) {
    if (listo == true) {
        return
    }
    let mi_equipo = equipo_1
    if (modo == "online" && soy_jugador == 2) {
        mi_equipo = equipo_2
    }
    let nueva_posicion = posicion + direccion
    if (nueva_posicion < 0 || nueva_posicion >= mi_equipo.length) {
        return
    }
    let temporal = mi_equipo[posicion]
    mi_equipo[posicion] = mi_equipo[nueva_posicion]
    mi_equipo[nueva_posicion] = temporal
    pintar_orden()
}
// dibujo la lista del equipo con las flechas para ordenarlo
function pintar_orden() {
    let mi_equipo = equipo_1
    if (modo == "online" && soy_jugador == 2) {
        mi_equipo = equipo_2
    }
    lista_orden_propio.innerHTML = ""
    for (let i = 0; i < mi_equipo.length; i = i + 1) {
        let mob = mi_equipo[i]
        let elemento = document.createElement("li")
        let texto = document.createElement("span")
        texto.textContent = (i + 1) + "º en salir: " + mob.nombre + " (Vida: " + mob.vida + " | Daño: " + mob.daño + ")"
        let flechas = document.createElement("div")
        let boton_subir = document.createElement("button")
        boton_subir.textContent = "↑"
        boton_subir.className = "btn-orden"
        if (listo == true || i == 0) {
            boton_subir.disabled = true
        }
        boton_subir.addEventListener("click", function () {
            mover_mob(i, -1)
        })
        let boton_bajar = document.createElement("button")
        boton_bajar.textContent = "↓"
        boton_bajar.className = "btn-orden"
        if (listo == true || i == mi_equipo.length - 1) {
            boton_bajar.disabled = true
        }
        boton_bajar.addEventListener("click", function () {
            mover_mob(i, 1)
        })
        flechas.appendChild(boton_subir)
        flechas.appendChild(boton_bajar)
        elemento.appendChild(texto)
        elemento.appendChild(flechas)
        lista_orden_propio.appendChild(elemento)
    }
    if (modo == "bot") {
        if (listo == true) {
            estado_listo_j1.textContent = usuario.usuario + ": ¡Listo!"
        }
        else {
            estado_listo_j1.textContent = usuario.usuario + ": Eligiendo orden..."
        }
        estado_listo_j2.textContent = "Máquina (Bot): ¡Listo!"
    } else if (partida != null) {
        if (partida.listo1 == true) {
            estado_listo_j1.textContent = partida.jugador1_nombre + ": ¡Listo!"
        }
        else {
            estado_listo_j1.textContent = partida.jugador1_nombre + ": Eligiendo orden..."
        }
        if (partida.listo2 == true) {
            estado_listo_j2.textContent = partida.jugador2_nombre + ": ¡Listo!"
        }
        else {
            estado_listo_j2.textContent = partida.jugador2_nombre + ": Eligiendo orden..."
        }
    }
}
// marco que ya estoy listo y arranco si el rival tambien lo esta
async function pulsar_listo() {
    if (listo == true) {
        return
    }
    listo = true
    boton_listo.disabled = true
    boton_listo.textContent = "Esperando al rival..."
    pintar_orden()
    if (modo == "bot") {
        if (Math.random() < 0.5) {
            turno = 1
        }
        else {
            turno = 2
        }
        empezar_pelea()
        return
    }
    let cambios = {}
    if (soy_jugador == 1) {
        cambios.equipo1 = equipo_1
        cambios.listo1 = true
    }
    else {
        cambios.equipo2 = equipo_2
        cambios.listo2 = true
    }
    let nueva = await guardar_partida(partida.id, cambios)
    if (nueva != null && nueva.listo1 == true && nueva.listo2 == true) {
        let empieza = 1
        let nombre_empieza = nueva.jugador1_nombre
        if (Math.random() >= 0.5) {
            empieza = 2
            nombre_empieza = nueva.jugador2_nombre
        }
        await guardar_partida(partida.id, {
            estado: "batalla",
            turno: empieza,
            indice1: 0,
            indice2: 0,
            mensaje: "¡Sorteo realizado! Empieza atacando " + nombre_empieza + "."
        })
    }
}
// calculo cuanto dano hace un mob al atacar
function sacar_dano(mob) {
    if (mob.daño > 0) {
        return mob.daño
    }
    if (mob.fuerza > 0) {
        return mob.fuerza
    }
    return 5
}
// preparo la arena y arranco el combate
function empezar_pelea() {
    mostrar_pantalla(seccion_batalla)
    if (modo == "bot") {
        titulo_j1.textContent = usuario.usuario + " (Tú)"
        titulo_j2.textContent = "Máquina (Bot)"
        activo_1 = 0
        activo_2 = 0
        terminada = false

        if (turno == 1) {
            mensaje_batalla.textContent = "¡Sorteo realizado! Empiezas tú atacando."
        }
        else {
            mensaje_batalla.textContent = "¡Sorteo realizado! Empieza atacando la Máquina."
        }
    }
    else {
        titulo_j1.textContent = partida.jugador1_nombre + " (J1)"
        titulo_j2.textContent = partida.jugador2_nombre + " (J2)"
    }
    boton_atacar.style.display = "inline-block"
    boton_reiniciar.style.display = "none"
    actualizar_batalla()
    if (modo == "bot" && turno == 2) {
        setTimeout(function () {
            ataca_bot()
        }, 1000)
    }
}
// refresco vidas, barras, reservas y de quien es el turno
function actualizar_batalla() {
    let mob_1 = equipo_1[activo_1]
    let mob_2 = equipo_2[activo_2]
    if (mob_1 != undefined) {
        nombre_mob_j1.textContent = mob_1.nombre
        gif_j1.src = mob_1.gif_idle
        vida_texto_j1.textContent = mob_1.vida
        vida_max_j1.textContent = mob_1.vidaMaxima
        dano_j1.textContent = mob_1.daño
        fuerza_j1.textContent = mob_1.fuerza

        let porcentaje_1 = (mob_1.vida / mob_1.vidaMaxima) * 100
        if (porcentaje_1 < 0) {
            porcentaje_1 = 0
        }
        barra_vida_j1.style.width = porcentaje_1 + "%"
    }
    if (mob_2 != undefined) {
        nombre_mob_j2.textContent = mob_2.nombre
        gif_j2.src = mob_2.gif_idle
        vida_texto_j2.textContent = mob_2.vida
        vida_max_j2.textContent = mob_2.vidaMaxima
        dano_j2.textContent = mob_2.daño
        fuerza_j2.textContent = mob_2.fuerza
        let porcentaje_2 = (mob_2.vida / mob_2.vidaMaxima) * 100
        if (porcentaje_2 < 0) {
            porcentaje_2 = 0
        }
        barra_vida_j2.style.width = porcentaje_2 + "%"
    }
    reserva_equipo_j1.innerHTML = ""
    for (let i = 0; i < equipo_1.length; i = i + 1) {
        let mob = equipo_1[i]
        let elemento = document.createElement("li")
        if (i < activo_1) {
            elemento.textContent = "[Derrotado] " + mob.nombre
            elemento.className = "mob-derrotado"
        }
        else if (i == activo_1) {
            elemento.textContent = "[En combate] " + mob.nombre + " (Vida: " + mob.vida + ")"
            elemento.style.fontWeight = "bold"
        }
        else {
            elemento.textContent = "[En reserva] " + mob.nombre + " (Vida: " + mob.vida + ")"
        }
        reserva_equipo_j1.appendChild(elemento)
    }
    reserva_equipo_j2.innerHTML = ""
    for (let i = 0; i < equipo_2.length; i = i + 1) {
        let mob = equipo_2[i]
        let elemento = document.createElement("li")
        if (i < activo_2) {
            elemento.textContent = "[Derrotado] " + mob.nombre
            elemento.className = "mob-derrotado"
        }
        else if (i == activo_2) {
            elemento.textContent = "[En combate] " + mob.nombre + " (Vida: " + mob.vida + ")"
            elemento.style.fontWeight = "bold"
        }
        else {
            elemento.textContent = "[En reserva] " + mob.nombre + " (Vida: " + mob.vida + ")"
        }
        reserva_equipo_j2.appendChild(elemento)
    }
    if (terminada == true) {
        boton_atacar.style.display = "none"
        boton_reiniciar.style.display = "inline-block"
        return
    }

    if (modo == "bot") {
        if (turno == 1) {
            texto_turno_batalla.textContent = "Tu turno (Ataca " + mob_1.nombre + ")"
            tarjeta_j1.classList.add("turno-activo")
            tarjeta_j2.classList.remove("turno-activo")
            boton_atacar.disabled = false
        }
        else {
            texto_turno_batalla.textContent = "Turno de la Máquina (Ataca " + mob_2.nombre + ")"
            tarjeta_j2.classList.add("turno-activo")
            tarjeta_j1.classList.remove("turno-activo")
            boton_atacar.disabled = true
        }
    }
    else {
        if (turno == 1) {
            texto_turno_batalla.textContent = "Turno de " + partida.jugador1_nombre + " (Ataca " + mob_1.nombre + ")"
            tarjeta_j1.classList.add("turno-activo")
            tarjeta_j2.classList.remove("turno-activo")
        }
        else {
            texto_turno_batalla.textContent = "Turno de " + partida.jugador2_nombre + " (Ataca " + mob_2.nombre + ")"
            tarjeta_j2.classList.add("turno-activo")
            tarjeta_j1.classList.remove("turno-activo")
        }
        if (turno == soy_jugador) {
            boton_atacar.disabled = false
        }
        else {
            boton_atacar.disabled = true
        }
    }
}
// ejecuto mi ataque contra el mob del bot
function atacar_bot() {
    if (terminada == true || turno != 1) {
        return
    }
    boton_atacar.disabled = true
    let mob_1 = equipo_1[activo_1]
    let mob_2 = equipo_2[activo_2]
    let dano = sacar_dano(mob_1)
    gif_j1.src = mob_1.gif_atacar
    gif_j1.classList.add("animacion-ataque")
    gif_j2.src = mob_2.gif_dano
    gif_j2.classList.add("animacion-dano")
    mob_2.vida = mob_2.vida - dano
    if (mob_2.vida < 0) {
        mob_2.vida = 0
    }
    mensaje_batalla.textContent = "¡" + mob_1.nombre + " ataca y quita " + dano + " de vida a " + mob_2.nombre + "!"
    setTimeout(function () {
        gif_j1.classList.remove("animacion-ataque")
        gif_j2.classList.remove("animacion-dano")

        if (mob_2.vida == 0) {
            activo_2 = activo_2 + 1

            if (activo_2 >= 3) {
                terminada = true
                texto_turno_batalla.textContent = "¡HAS GANADO A LA MÁQUINA!"
                mensaje_batalla.textContent = "¡Felicidades " + usuario.usuario + "! Derrotaste a los 3 mobs del Bot."
                actualizar_batalla()
                return
            }
            else {
                mensaje_batalla.textContent = "¡" + mob_2.nombre + " cayó derrotado! La Máquina saca a " + equipo_2[activo_2].nombre
            }
        }
        turno = 2
        actualizar_batalla()

        setTimeout(function() {
            ataca_bot()
        }, 1000)
    },1200)
}
// dibujo la lista del equipo con las flechas para ordenarlo
function pintar_orden() {
    let mi_equipo = equipo_1
    if (modo == "online" && soy_jugador == 2) {
        mi_equipo = equipo_2
    }
    lista_orden_propio.innerHTML = ""
    for (let i = 0; i < mi_equipo.length; i = i + 1) {
        let mob = mi_equipo[i]
        let elemento = document.createElement("li")
        let texto = document.createElement("span")
        texto.textContent = (i + 1) + "º en salir: " + mob.nombre + " (Vida: " + mob.vida + " | Daño: " + mob.daño + ")"
        let flechas = document.createElement("div")
        let boton_subir = document.createElement("button")
        boton_subir.textContent = "↑"
        boton_subir.className = "btn-orden"
        if (listo == true || i == 0) {
            boton_subir.disabled = true
        }
        boton_subir.addEventListener("click", function () {
            mover_mob(i, -1)
        })
        let boton_bajar = document.createElement("button")
        boton_bajar.textContent = "↓"
        boton_bajar.className = "btn-orden"
        if (listo == true || i == mi_equipo.length - 1) {
            boton_bajar.disabled = true
        }
        boton_bajar.addEventListener("click", function () {
            mover_mob(i, 1)
        })
        flechas.appendChild(boton_subir)
        flechas.appendChild(boton_bajar)
        elemento.appendChild(texto)
        elemento.appendChild(flechas)
        lista_orden_propio.appendChild(elemento)
    }
    if (modo == "bot") {
        if (listo == true) {
            estado_listo_j1.textContent = usuario.usuario + ": ¡Listo!"
        }
        else {
            estado_listo_j1.textContent = usuario.usuario + ": Eligiendo orden..."
        }
        estado_listo_j2.textContent = "Máquina (Bot): ¡Listo!"
    } else if (partida != null) {
        if (partida.listo1 == true) {
            estado_listo_j1.textContent = partida.jugador1_nombre + ": ¡Listo!"
        }
        else {
            estado_listo_j1.textContent = partida.jugador1_nombre + ": Eligiendo orden..."
        }
        if (partida.listo2 == true) {
            estado_listo_j2.textContent = partida.jugador2_nombre + ": ¡Listo!"
        }
        else {
            estado_listo_j2.textContent = partida.jugador2_nombre + ": Eligiendo orden..."
        }
    }
}
// marco que ya estoy listo y arranco si el rival tambien lo esta
async function pulsar_listo() {
    if (listo == true) {
        return
    }
    listo = true
    boton_listo.disabled = true
    boton_listo.textContent = "Esperando al rival..."
    pintar_orden()
    if (modo == "bot") {
        if (Math.random() < 0.5) {
            turno = 1
        }
        else {
            turno = 2
        }
        empezar_pelea()
        return
    }
    let cambios = {}
    if (soy_jugador == 1) {
        cambios.equipo1 = equipo_1
        cambios.listo1 = true
    }
    else {
        cambios.equipo2 = equipo_2
        cambios.listo2 = true
    }
    let nueva = await guardar_partida(partida.id, cambios)
    if (nueva != null && nueva.listo1 == true && nueva.listo2 == true) {
        let empieza = 1
        let nombre_empieza = nueva.jugador1_nombre
        if (Math.random() >= 0.5) {
            empieza = 2
            nombre_empieza = nueva.jugador2_nombre
        }
        await guardar_partida(partida.id, {
            estado: "batalla",
            turno: empieza,
            indice1: 0,
            indice2: 0,
            mensaje: "¡Sorteo realizado! Empieza atacando " + nombre_empieza + "."
        })
    }
}
// calculo cuanto dano hace un mob al atacar
function sacar_dano(mob) {
    if (mob.daño > 0) {
        return mob.daño
    }
    if (mob.fuerza > 0) {
        return mob.fuerza
    }
    return 5
}
// preparo la arena y arranco el combate
function empezar_pelea() {
    mostrar_pantalla(seccion_batalla)
    if (modo == "bot") {
        titulo_j1.textContent = usuario.usuario + " (Tú)"
        titulo_j2.textContent = "Máquina (Bot)"
        activo_1 = 0
        activo_2 = 0
        terminada = false

        if (turno == 1) {
            mensaje_batalla.textContent = "¡Sorteo realizado! Empiezas tú atacando."
        }
        else {
            mensaje_batalla.textContent = "¡Sorteo realizado! Empieza atacando la Máquina."
        }
    }
    else {
        titulo_j1.textContent = partida.jugador1_nombre + " (J1)"
        titulo_j2.textContent = partida.jugador2_nombre + " (J2)"
    }
    boton_atacar.style.display = "inline-block"
    boton_reiniciar.style.display = "none"
    actualizar_batalla()
    if (modo == "bot" && turno == 2) {
        setTimeout(function () {
            ataca_bot()
        }, 1000)
    }
}
// refresco vidas, barras, reservas y de quien es el turno
function actualizar_batalla() {
    let mob_1 = equipo_1[activo_1]
    let mob_2 = equipo_2[activo_2]
    if (mob_1 != undefined) {
        nombre_mob_j1.textContent = mob_1.nombre
        gif_j1.src = mob_1.gif_idle
        vida_texto_j1.textContent = mob_1.vida
        vida_max_j1.textContent = mob_1.vidaMaxima
        dano_j1.textContent = mob_1.daño
        fuerza_j1.textContent = mob_1.fuerza

        let porcentaje_1 = (mob_1.vida / mob_1.vidaMaxima) * 100
        if (porcentaje_1 < 0) {
            porcentaje_1 = 0
        }
        barra_vida_j1.style.width = porcentaje_1 + "%"
    }
    if (mob_2 != undefined) {
        nombre_mob_j2.textContent = mob_2.nombre
        gif_j2.src = mob_2.gif_idle
        vida_texto_j2.textContent = mob_2.vida
        vida_max_j2.textContent = mob_2.vidaMaxima
        dano_j2.textContent = mob_2.daño
        fuerza_j2.textContent = mob_2.fuerza
        let porcentaje_2 = (mob_2.vida / mob_2.vidaMaxima) * 100
        if (porcentaje_2 < 0) {
            porcentaje_2 = 0
        }
        barra_vida_j2.style.width = porcentaje_2 + "%"
    }
    reserva_equipo_j1.innerHTML = ""
    for (let i = 0; i < equipo_1.length; i = i + 1) {
        let mob = equipo_1[i]
        let elemento = document.createElement("li")
        if (i < activo_1) {
            elemento.textContent = "[Derrotado] " + mob.nombre
            elemento.className = "mob-derrotado"
        }
        else if (i == activo_1) {
            elemento.textContent = "[En combate] " + mob.nombre + " (Vida: " + mob.vida + ")"
            elemento.style.fontWeight = "bold"
        }
        else {
            elemento.textContent = "[En reserva] " + mob.nombre + " (Vida: " + mob.vida + ")"
        }
        reserva_equipo_j1.appendChild(elemento)
    }
    reserva_equipo_j2.innerHTML = ""
    for (let i = 0; i < equipo_2.length; i = i + 1) {
        let mob = equipo_2[i]
        let elemento = document.createElement("li")
        if (i < activo_2) {
            elemento.textContent = "[Derrotado] " + mob.nombre
            elemento.className = "mob-derrotado"
        }
        else if (i == activo_2) {
            elemento.textContent = "[En combate] " + mob.nombre + " (Vida: " + mob.vida + ")"
            elemento.style.fontWeight = "bold"
        }
        else {
            elemento.textContent = "[En reserva] " + mob.nombre + " (Vida: " + mob.vida + ")"
        }
        reserva_equipo_j2.appendChild(elemento)
    }
    if (terminada == true) {
        boton_atacar.style.display = "none"
        boton_reiniciar.style.display = "inline-block"
        return
    }

    if (modo == "bot") {
        if (turno == 1) {
            texto_turno_batalla.textContent = "Tu turno (Ataca " + mob_1.nombre + ")"
            tarjeta_j1.classList.add("turno-activo")
            tarjeta_j2.classList.remove("turno-activo")
            boton_atacar.disabled = false
        }
        else {
            texto_turno_batalla.textContent = "Turno de la Máquina (Ataca " + mob_2.nombre + ")"
            tarjeta_j2.classList.add("turno-activo")
            tarjeta_j1.classList.remove("turno-activo")
            boton_atacar.disabled = true
        }
    }
    else {
        if (turno == 1) {
            texto_turno_batalla.textContent = "Turno de " + partida.jugador1_nombre + " (Ataca " + mob_1.nombre + ")"
            tarjeta_j1.classList.add("turno-activo")
            tarjeta_j2.classList.remove("turno-activo")
        }
        else {
            texto_turno_batalla.textContent = "Turno de " + partida.jugador2_nombre + " (Ataca " + mob_2.nombre + ")"
            tarjeta_j2.classList.add("turno-activo")
            tarjeta_j1.classList.remove("turno-activo")
        }
        if (turno == soy_jugador) {
            boton_atacar.disabled = false
        }
        else {
            boton_atacar.disabled = true
        }
    }
}
// ejecuto mi ataque contra el mob del bot
function atacar_bot() {
    if (terminada == true || turno != 1) {
        return
    }
    boton_atacar.disabled = true
    let mob_1 = equipo_1[activo_1]
    let mob_2 = equipo_2[activo_2]
    let dano = sacar_dano(mob_1)
    gif_j1.src = mob_1.gif_atacar
    gif_j1.classList.add("animacion-ataque")
    gif_j2.src = mob_2.gif_dano
    gif_j2.classList.add("animacion-dano")
    mob_2.vida = mob_2.vida - dano
    if (mob_2.vida < 0) {
        mob_2.vida = 0
    }
    mensaje_batalla.textContent = "¡" + mob_1.nombre + " ataca y quita " + dano + " de vida a " + mob_2.nombre + "!"
    setTimeout(function () {
        gif_j1.classList.remove("animacion-ataque")
        gif_j2.classList.remove("animacion-dano")

        if (mob_2.vida == 0) {
            activo_2 = activo_2 + 1

            if (activo_2 >= 3) {
                terminada = true
                texto_turno_batalla.textContent = "¡HAS GANADO A LA MÁQUINA!"
                mensaje_batalla.textContent = "¡Felicidades " + usuario.usuario + "! Derrotaste a los 3 mobs del Bot."
                actualizar_batalla()
                return
            }
            else {
                mensaje_batalla.textContent = "¡" + mob_2.nombre + " cayó derrotado! La Máquina saca a " + equipo_2[activo_2].nombre
            }
        }

        turno = 2
        actualizar_batalla()

        setTimeout(function () {
            ataca_bot()
        }, 1000)
    }, 1200)
}

// el bot me ataca cuando le toca su turno
function ataca_bot() {
    if (terminada == true || turno != 2) {
        return
    }

    let mob_1 = equipo_1[activo_1]
    let mob_2 = equipo_2[activo_2]
    let dano = sacar_dano(mob_2)

    gif_j2.src = mob_2.gif_atacar
    gif_j2.classList.add("animacion-ataque")
    gif_j1.src = mob_1.gif_dano
    gif_j1.classList.add("animacion-dano")

    mob_1.vida = mob_1.vida - dano
    if (mob_1.vida < 0) {
        mob_1.vida = 0
    }

    mensaje_batalla.textContent = "¡" + mob_2.nombre + " (Bot) ataca y quita " + dano + " de vida a " + mob_1.nombre + "!"

    setTimeout(function () {
        gif_j2.classList.remove("animacion-ataque")
        gif_j1.classList.remove("animacion-dano")

        if (mob_1.vida == 0) {
            activo_1 = activo_1 + 1

            if (activo_1 >= 3) {
                terminada = true
                texto_turno_batalla.textContent = "¡LA MÁQUINA HA GANADO!"
                mensaje_batalla.textContent = "El Bot derrotó a tus 3 mobs. ¡Inténtalo de nuevo!"
                actualizar_batalla()
                return
            }
            else {
                mensaje_batalla.textContent = "¡" + mob_1.nombre + " cayó derrotado! Sacas a " + equipo_1[activo_1].nombre
            }
        }

        turno = 1
        actualizar_batalla()
    }, 1200)
}

// hago mi ataque en linea y guardo el resultado en supabase
async function atacar_en_linea() {
    if (terminada == true || turno != soy_jugador) {
        return
    }

    boton_atacar.disabled = true

    let mob_1 = equipo_1[activo_1]
    let mob_2 = equipo_2[activo_2]
    let mensaje = ""
    let estado = "batalla"
    let ganador = null
    let siguiente_turno = 1

    if (turno == 1) {
        siguiente_turno = 2
        let dano = sacar_dano(mob_1)
        gif_j1.src = mob_1.gif_atacar
        gif_j1.classList.add("animacion-ataque")
        gif_j2.src = mob_2.gif_dano
        gif_j2.classList.add("animacion-dano")

        mob_2.vida = mob_2.vida - dano
        if (mob_2.vida < 0) {
            mob_2.vida = 0
        }
        mensaje = "¡" + mob_1.nombre + " atacó y quitó " + dano + " de vida a " + mob_2.nombre + "!"

        if (mob_2.vida == 0) {
            activo_2 = activo_2 + 1
            if (activo_2 >= 3) {
                estado = "terminada"
                ganador = partida.jugador1_id
                mensaje = "¡" + partida.jugador1_nombre + " ha ganado la partida!"
            }
            else {
                mensaje = "¡" + mob_2.nombre + " cayó! Entra " + equipo_2[activo_2].nombre
            }
        }
    }
    else {
        siguiente_turno = 1
        let dano = sacar_dano(mob_2)
        gif_j2.src = mob_2.gif_atacar
        gif_j2.classList.add("animacion-ataque")
        gif_j1.src = mob_1.gif_dano
        gif_j1.classList.add("animacion-dano")

        mob_1.vida = mob_1.vida - dano
        if (mob_1.vida < 0) {
            mob_1.vida = 0
        }
        mensaje = "¡" + mob_2.nombre + " atacó y quitó " + dano + " de vida a " + mob_1.nombre + "!"

        if (mob_1.vida == 0) {
            activo_1 = activo_1 + 1
            if (activo_1 >= 3) {
                estado = "terminada"
                ganador = partida.jugador2_id
                mensaje = "¡" + partida.jugador2_nombre + " ha ganado la partida!"
            }
            else {
                mensaje = "¡" + mob_1.nombre + " cayó! Entra " + equipo_1[activo_1].nombre
            }
        }
    }

    setTimeout(async function () {
        gif_j1.classList.remove("animacion-ataque")
        gif_j2.classList.remove("animacion-ataque")
        gif_j1.classList.remove("animacion-dano")
        gif_j2.classList.remove("animacion-dano")

        await guardar_partida(partida.id, {
            equipo1: equipo_1,
            equipo2: equipo_2,
            indice1: activo_1,
            indice2: activo_2,
            turno: siguiente_turno,
            estado: estado,
            mensaje: mensaje,
            ganador_id: ganador
        })
    }, 1200)
}

// decido si el ataque es contra el bot o en linea
function atacar() {
    if (modo == "bot") {
        atacar_bot()
    }
    else {
        atacar_en_linea()
    }
}

// abro la sala en linea y cargo mis retos pendientes
function abrir_en_linea() {
    mi_id_en_linea.textContent = "Tu ID para que te reten: " + usuario.id
    mensaje_en_linea.textContent = ""
    campo_id_rival.value = ""
    mostrar_pantalla(seccion_en_linea)
    cargar_retos()
}

// actualizo la pantalla de seleccion segun de quien sea el turno
function refrescar_seleccion_en_linea() {
    let rival = partida.jugador1_nombre
    if (soy_jugador == 1) {
        rival = partida.jugador2_nombre
    }

    cargar_selector()
    pintar_equipos()

    if (partida.turno_seleccion == soy_jugador) {
        aviso_turno_seleccion.textContent = "¡Te toca elegir 1 mob!"
        aviso_turno_seleccion.className = "aviso-turno mi-turno"
        selector_mobs.disabled = false
        boton_elegir.disabled = false
    }
    else {
        aviso_turno_seleccion.textContent = "Turno de " + rival + " para elegir su mob..."
        aviso_turno_seleccion.className = "aviso-turno esperando"
        selector_mobs.disabled = true
        boton_elegir.disabled = true
    }
}

// preparo la seleccion de equipos para jugar en linea
function ir_a_seleccion_en_linea() {
    modo = "online"
    if (partida.equipo1 != null) {
        equipo_1 = partida.equipo1
    }
    else {
        equipo_1 = []
    }
    if (partida.equipo2 != null) {
        equipo_2 = partida.equipo2
    }
    else {
        equipo_2 = []
    }
    activo_1 = 0
    activo_2 = 0
    turno = 1
    terminada = false

    titulo_resumen_j1.innerHTML = partida.jugador1_nombre + ' (<span id="contador-j1">0</span>/3)'
    titulo_resumen_j2.innerHTML = partida.jugador2_nombre + ' (<span id="contador-j2">0</span>/3)'
    instruccion_seleccion.textContent = "Elección por turnos (1 a 1 sin repetir)"
    visor_mob.style.display = "none"

    mostrar_pantalla(seccion_seleccion)
    refrescar_seleccion_en_linea()
}

// se ejecuta cada vez que la otra persona actualiza la partida en supabase
function al_cambiar_partida(nueva) {
    partida = nueva

    if (nueva.estado == "eligiendo") {
        if (nueva.equipo1 != null) {
            equipo_1 = nueva.equipo1
        }
        else {
            equipo_1 = []
        }
        if (nueva.equipo2 != null) {
            equipo_2 = nueva.equipo2
        }
        else {
            equipo_2 = []
        }

        if (seccion_seleccion.style.display == "none") {
            ir_a_seleccion_en_linea()
        }
        else {
            refrescar_seleccion_en_linea()
        }
        return
    }

    if (nueva.estado == "preparando") {
        if (nueva.equipo1 != null) {
            equipo_1 = nueva.equipo1
        }
        else {
            equipo_1 = []
        }
        if (nueva.equipo2 != null) {
            equipo_2 = nueva.equipo2
        }
        else {
            equipo_2 = []
        }

        if (seccion_preparacion.style.display == "none") {
            ir_a_ordenar()
        }
        else {
            pintar_orden()
        }
        return
    }

    if (nueva.estado == "batalla") {
        let turno_anterior = turno
        if (nueva.equipo1 != null) {
            equipo_1 = nueva.equipo1
        }
        else {
            equipo_1 = []
        }
        if (nueva.equipo2 != null) {
            equipo_2 = nueva.equipo2
        }
        else {
            equipo_2 = []
        }
        activo_1 = nueva.indice1
        activo_2 = nueva.indice2
        turno = nueva.turno
        terminada = false
        mensaje_batalla.textContent = nueva.mensaje

        if (seccion_batalla.style.display == "none") {
            empezar_pelea()
        }
        else {
            actualizar_batalla()
            if (turno_anterior == 1 && turno == 2) {
                gif_j2.classList.add("animacion-dano")
                setTimeout(function () {
                    gif_j2.classList.remove("animacion-dano")
                }, 500)
            }
            else if (turno_anterior == 2 && turno == 1) {
                gif_j1.classList.add("animacion-dano")
                setTimeout(function () {
                    gif_j1.classList.remove("animacion-dano")
                }, 500)
            }
        }
        return
    }

    if (nueva.estado == "terminada") {
        if (nueva.equipo1 != null) {
            equipo_1 = nueva.equipo1
        }
        else {
            equipo_1 = []
        }
        if (nueva.equipo2 != null) {
            equipo_2 = nueva.equipo2
        }
        else {
            equipo_2 = []
        }
        activo_1 = nueva.indice1
        activo_2 = nueva.indice2
        terminada = true
        mensaje_batalla.textContent = nueva.mensaje

        if (nueva.ganador_id == usuario.id) {
            texto_turno_batalla.textContent = "¡HAS GANADO LA PARTIDA!"
        }
        else {
            texto_turno_batalla.textContent = "HAS PERDIDO LA PARTIDA"
        }

        actualizar_batalla()
        salir_canal(canal)
        canal = null
    }
}

// busco al rival por su id y le mando un reto
async function enviar_reto() {
    let id_rival = Number(campo_id_rival.value)

    if (campo_id_rival.value == "" || id_rival <= 0) {
        mensaje_en_linea.textContent = "Escribe un ID válido."
        return
    }

    if (id_rival == usuario.id) {
        mensaje_en_linea.textContent = "No puedes retarte a ti mismo."
        return
    }

    let rival = await buscar_usuario(id_rival)
    if (rival == null) {
        mensaje_en_linea.textContent = "No existe ningún usuario con el ID " + id_rival + "."
        return
    }

    let nueva = await crear_partida(usuario, rival)
    if (nueva == null) {
        mensaje_en_linea.textContent = "Error al crear la partida."
        return
    }

    partida = nueva
    soy_jugador = 1
    mensaje_en_linea.textContent = "Reto enviado a " + rival.usuario + ". Esperando a que acepte..."

    salir_canal(canal)
    canal = escuchar_partida(nueva.id, al_cambiar_partida)
}
// pido mis retos pendientes y pinto el boton para aceptarlos
async function cargar_retos() {
    let retos = await ver_retos(usuario.id)
    lista_retos.innerHTML = ""

    if (retos.length == 0) {
        lista_retos.innerHTML = "<li><em>No tienes retos pendientes.</em></li>"
        return
    }

    for (let i = 0; i < retos.length; i = i + 1) {
        let reto = retos[i]
        let elemento = document.createElement("li")
        elemento.textContent = "Reto de " + reto.jugador1_nombre + " (ID: " + reto.jugador1_id + ")"

        let boton_aceptar = document.createElement("button")
        boton_aceptar.textContent = "Aceptar"
        boton_aceptar.className = "btn-exito"

        boton_aceptar.addEventListener("click", async function () {
            soy_jugador = 2
            let primero = 1
            if (Math.random() >= 0.5) {
                primero = 2
            }

            let iniciada = await guardar_partida(reto.id, {
                estado: "eligiendo",
                turno_seleccion: primero
            })

            if (iniciada != null) {
                partida = iniciada
                salir_canal(canal)
                canal = escuchar_partida(iniciada.id, al_cambiar_partida)
                ir_a_seleccion_en_linea()
            }
        })

        elemento.appendChild(boton_aceptar)
        lista_retos.appendChild(elemento)
    }
}
// salgo de la partida actual y vuelvo al menu
function volver_menu() {
    salir_canal(canal)
    canal = null
    partida = null
    ir_al_menu()
}
boton_crear_cuenta.addEventListener("click", function () {
    crear_cuenta()
})
boton_entrar.addEventListener("click", function () {
    entrar()
})
boton_cerrar_sesion.addEventListener("click", function () {
    cerrar_sesion()
})
boton_modo_bot.addEventListener("click", function () {
    jugar_bot()
})
boton_modo_en_linea.addEventListener("click", function () {
    abrir_en_linea()
})
boton_retar.addEventListener("click", function () {
    enviar_reto()
})
boton_buscar_retos.addEventListener("click", function () {
    cargar_retos()
})
boton_volver_menu_en_linea.addEventListener("click", function () {
    volver_menu()
})
boton_cancelar_seleccion.addEventListener("click", function () {
    volver_menu()
})
boton_cancelar_preparacion.addEventListener("click", function () {
    volver_menu()
})
boton_listo.addEventListener("click", function () {
    pulsar_listo()
})
selector_mobs.addEventListener("change", function (evento) {
    ver_mob(evento.target.value)
})
boton_elegir.addEventListener("click", function () {
    elegir_mob()
})
boton_atacar.addEventListener("click", function () {
    atacar()
})
boton_reiniciar.addEventListener("click", function () {
    volver_menu()
})
boton_musica.addEventListener("click", function () {
    cambiar_musica()
})
// miro si habia sesion guardada al abrir la pagina y cargo los mobs
async function arrancar() {
    let guardada = sessionStorage.getItem("miUsuario")
    if (guardada != null) {
        usuario = JSON.parse(guardada)
        ir_al_menu()
    }
    else {
        mostrar_pantalla(seccion_inicio)
    }
    mobs = await cargar_mobs()
}
arrancar()