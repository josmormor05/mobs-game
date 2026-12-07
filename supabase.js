let url_supabase = "https://mavfxaunsrfhfqbhqbza.supabase.co"
let clave_supabase = "sb_publishable_7F28talWtYz-2kWdz5rhvg_0O7KA5mp"

let conexion = window.supabase.createClient(url_supabase, clave_supabase)

// saco todos los mobs de la base de datos
async function cargar_mobs() {
    let respuesta = await conexion
        .from("mobs")
        .select("*")
        .order("id", { ascending: true })

    if (respuesta.error) {
        console.log("fallo al cargar mobs:", respuesta.error.message)
        return []
    }

    let lista_mobs = []
    for (let i = 0; i < respuesta.data.length; i = i + 1) {
        let mob = respuesta.data[i]
        lista_mobs.push({
            id: mob.id,
            nombre: mob.nombre,
            tipo: mob.tipo,
            vida: mob.vida,
            fuerza: mob.fuerza,
            daño: mob.dano,
            gif_idle: mob.gif_idle,
            gif_atacar: mob.gif_atacar,
            gif_dano: mob.gif_dano
        })
    }

    return lista_mobs
}



// guardo un usuario nuevo en la tabla
async function registrar_usuario(nombre, clave) {
    let respuesta = await conexion
        .from("usuarios")
        .insert([
            {
                usuario: nombre,
                password: clave
            }
        ])
        .select("id, usuario")

    if (respuesta.error) {
        console.log("no se pudo crear:", respuesta.error.message)
        return null
    }

    return respuesta.data[0]
}


// compruebo si el usuario y la clave coinciden
async function iniciar_sesion(nombre, clave) {
    let respuesta = await conexion
        .from("usuarios")
        .select("id, usuario")
        .eq("usuario", nombre)
        .eq("password", clave)
        .maybeSingle()

    if (respuesta.error) {
        console.log("fallo en login:", respuesta.error.message)
        return null
    }

    return respuesta.data
}




// busco un jugador por su id para poder retarlo
async function buscar_usuario(id_usuario) {
    let respuesta = await conexion
        .from("usuarios")
        .select("id, usuario")
        .eq("id", id_usuario)
        .maybeSingle()

    if (respuesta.error) {
        console.log("no encuentro ese id:", respuesta.error.message)
        return null
    }

    return respuesta.data
}

// creo la partida en supabase esperando a que acepte el rival
async function crear_partida(jugador_1, jugador_2) {
    let respuesta = await conexion
        .from("partidas")
        .insert([
            {
                jugador1_id: jugador_1.id,
                jugador2_id: jugador_2.id,
                jugador1_nombre: jugador_1.usuario,
                jugador2_nombre: jugador_2.usuario,
                estado: "esperando"
            }
        ])
        .select()
        .single()

    if (respuesta.error) {
        console.log("error creando partida:", respuesta.error.message)
        return null
    }

    return respuesta.data
}


// traigo los retos pendientes que me hayan mandado
async function ver_retos(mi_id) {
    let respuesta = await conexion
        .from("partidas")
        .select("*")
        .eq("jugador2_id", mi_id)
        .eq("estado", "esperando")
        .order("id", { ascending: false })

    if (respuesta.error) {
        console.log("error viendo retos:", respuesta.error.message)
        return []
    }

    return respuesta.data
}



// actualizo los datos de la partida en la base de datos
async function guardar_partida(id_partida, datos) {
    let respuesta = await conexion
        .from("partidas")
        .update(datos)
        .eq("id", id_partida)
        .select()
        .single()

    if (respuesta.error) {
        console.log("error guardando partida:", respuesta.error.message)
        return null
    }

    return respuesta.data
}

// escucha en tiempo real si el otro jugador cambia algo
function escuchar_partida(id_partida, al_cambiar) {
    let canal = conexion
        .channel("partida-" + id_partida)
        .on(
            "postgres_changes",
            {
                event: "UPDATE",
                schema: "public",
                table: "partidas",
                filter: "id=eq." + id_partida
            },
            function (cambio) {
                al_cambiar(cambio.new)
            }
        )
        .subscribe()

    return canal
}


// cierro la conexion en tiempo real cuando ya no hace falta
function salir_canal(canal) {
    if (canal != null) {
        conexion.removeChannel(canal)
    }
}
