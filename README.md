# ⚔️ Batalla de Mobs por Turnos

Juego web de combate estratégico por turnos con estética pixel/Minecraft, desarrollado en **HTML, CSS y JavaScript puro** junto con **Supabase** para la base de datos, almacenamiento de recursos y sincronización multijugador en tiempo real.

Cada jugador forma un equipo de **3 mobs** (sin repetir) mediante un *draft* alterno 1 a 1, decide su orden de salida y combate por turnos hasta derrotar a los 3 mobs del rival, ya sea **contra la Máquina (Bot)** o **Multijugador Online**.

---

## 📁 Estructura del proyecto

```text
├── index.html      # Estructura SPA con las 6 pantallas del juego y el reproductor de música
├── styles.css      # Estilos pixel art (Pixelify Sans), tarjetas de combate, barras de vida y animaciones
├── supabase.js     # Conexión a Supabase y funciones CRUD + suscripción en tiempo real
├── main.js         # Lógica completa del juego, estados, turnos, IA del Bot y sincronización Online
└── README.md       # Documentación técnica y guía de uso
```

---

## 🛠️ Cómo está hecho el código en JavaScript

El proyecto está organizado en dos módulos principales en el navegador (`supabase.js` y `main.js`), sin necesidad de *bundlers* ni servidor propio:

### 1. Capa de datos y tiempo real ([`supabase.js`](supabase.js))
Usa el cliente oficial `@supabase/supabase-js@2` (`window.supabase.createClient`) con la clave pública (`publishable key`) para comunicarse directamente con Supabase:

- **`cargar_mobs()`**: obtiene el catálogo completo de la tabla `mobs` ordenado por `id` y normaliza sus propiedades (`vida`, `fuerza`, `daño`, `gif_idle`, `gif_atacar`, `gif_dano`).
- **`registrar_usuario(nombre, clave)` / `iniciar_sesion(nombre, clave)`**: gestionan el alta y validación contra la tabla `usuarios`, devolviendo `id` y `usuario`.
- **`buscar_usuario(id_usuario)`**: localiza a otro jugador por su `id` para poder enviarle un reto.
- **`crear_partida(jugador_1, jugador_2)`**: inserta una fila en `partidas` con estado inicial `"esperando"`.
- **`ver_retos(mi_id)`**: consulta las partidas en estado `"esperando"` donde `jugador2_id` coincide con el usuario actual.
- **`guardar_partida(id_partida, datos)`**: actualiza cualquier campo de la partida (equipos, turnos, índices activos, estado, mensaje o ganador).
- **`escuchar_partida(id_partida, al_cambiar)` / `salir_canal(canal)`**: abre y cierra una suscripción Realtime (`postgres_changes` al evento `UPDATE` de la tabla `partidas` filtrado por `id`), ejecutando la actualización de interfaz al instante en ambos navegadores.

### 2. Lógica de juego e interfaz ([`main.js`](main.js))

- **Navegación SPA (`mostrar_pantalla`)**: todas las vistas viven en `index.html` y se muestran/ocultan dinámicamente alternando `display: none` / `block`.
- **Persistencia de sesión (`arrancar`)**: al cargar la página revisa `sessionStorage` (`miUsuario`). Si había sesión iniciada, entra directo al menú; mientras tanto, carga los mobs en segundo plano.
- **Clonado de mobs (`copiar_mob`)**: cada mob elegido se copia con su `vidaMaxima` original para que el daño recibido en combate no modifique la plantilla base de `mobs`.
- **Draft sin repetidos (`esta_repetido`, `cargar_selector`)**: comprueba ambos equipos (`equipo_1` y `equipo_2`) para rellenar el `<select>` únicamente con los mobs que siguen disponibles.
- **Cálculo de daño (`sacar_dano`)**: usa `mob.daño` si es mayor que `0`; si no, usa `mob.fuerza`; y como respaldo final devuelve `5`.
- **Motor de combate y animaciones (`atacar_bot`, `ataca_bot`, `atacar_en_linea`, `actualizar_batalla`)**:
  - Cambia el `src` de los GIFs a `gif_atacar` y `gif_dano` y aplica las clases CSS `animacion-ataque` y `animacion-dano` durante `1200 ms`.
  - Calcula el porcentaje de vida para actualizar el ancho de la barra (`.barra-vida-progreso`), evitando valores negativos.
  - Cuando un mob llega a `0` de vida, incrementa `activo_1` o `activo_2` para sacar automáticamente al siguiente mob en reserva. Si llega a `3`, marca `terminada = true` y declara al ganador.
- **Máquina de estados Online (`al_cambiar_partida`)**: reacciona a cada cambio recibido por Realtime según el campo `estado` de la partida:
  - `"eligiendo"` → sincroniza los equipos elegidos y el turno de selección.
  - `"preparando"` → pasa a la pantalla de ordenar el equipo y muestra quién ha pulsado listo (`listo1` / `listo2`).
  - `"batalla"` → actualiza vidas, índices activos, turno, mensaje y dispara una breve animación de daño (`500 ms`) en el mob que acaba de recibir el golpe.
  - `"terminada"` → muestra el resultado final (victoria o derrota) y cierra el canal Realtime.

---

## 🎮 Cómo se juega (guía completa de la interfaz y casuísticas)

### 🔊 Control de música
En la esquina superior derecha hay un botón fijo (**`Música: OFF`** / **`Música: ON`**) para activar o pausar la música de fondo en bucle en cualquier momento. Al iniciar sesión correctamente, si la música estaba apagada, intenta activarse automáticamente.

---

### 1. Inicio de sesión y registro
Al abrir el juego por primera vez aparece la pantalla de **Iniciar Sesión o Crear Cuenta**:

- **Campos vacíos**: si pulsas *Iniciar Sesión* o *Crear Cuenta* sin rellenar usuario y contraseña, muestra un aviso pidiendo ambos datos.
- **Crear Cuenta**: registra el usuario en Supabase y muestra en pantalla **tu ID numérico asignado** (por ejemplo: *"Cuenta creada. Tu ID es 12. Ya puedes iniciar sesión"*), limpiando la contraseña para que puedas entrar. Si el nombre ya existe o hay error, te avisa.
- **Iniciar Sesión**: si las credenciales coinciden, guarda tu sesión en la pestaña actual (`sessionStorage`) y te lleva al Menú Principal. Si fallan, muestra *"Usuario o contraseña incorrectos"*.

---

### 2. Menú Principal
Desde aquí puedes ver tu **ID de jugador** (necesario si quieres que te reten online), tu saludo personalizado y tu personaje **Steve** con tu nombre:

- **`Jugar contra la Máquina (Bot)`**: inicia una partida individual inmediata.
- **`Jugar Multijugador Online`**: abre la sala de retos en tiempo real.
- **`Cerrar Sesión`**: desconecta cualquier canal activo, borra la sesión guardada y regresa al login.

---

### 3. Sala Multijugador Online
En esta pantalla tienes tu **ID visible** arriba para pasárselo a un amigo, y dos bloques:

- **Retar a un jugador por su ID**:
  - Si el campo está vacío o el número es `<= 0` → *"Escribe un ID válido."*
  - Si escribes tu propio ID → *"No puedes retarte a ti mismo."*
  - Si el ID no corresponde a ningún usuario → *"No existe ningún usuario con el ID X."*
  - Si el jugador existe → crea la partida en estado `"esperando"`, muestra *"Reto enviado a [rival]. Esperando a que acepte..."* y queda escuchando en tiempo real hasta que el rival acepte.
- **Retos recibidos**:
  - Al entrar a la sala se cargan automáticamente, y puedes refrescarlos cuando quieras con **`Buscar mis retos`**.
  - Si no tienes retos pendientes, lo indica en la lista.
  - Si tienes retos, aparece cada uno con el nombre e ID del retador y un botón **`Aceptar`**. Al aceptarlo, el sistema sortea aleatoriamente qué jugador elige mob primero y ambos pasan automáticamente a la pantalla de selección.
- **`Volver al Menú`**: cancela la espera y regresa al menú principal.

---

### 4. Selección de equipo (1 a 1 sin repetir)
Ambos jugadores forman un equipo de **3 mobs** alternándose de uno en uno. **Un mob elegido por un jugador desaparece de la lista para el otro.**

- **Sorteo inicial**:
  - En modo **Bot**, hay un 50% de probabilidad de que empieces tú o empiece la Máquina (si empieza el Bot, elige automáticamente tras `800 ms`).
  - En modo **Online**, el turno inicial viene decidido desde que se aceptó el reto.
- **Vista previa del mob**: al seleccionar un mob en el desplegable, aparece una tarjeta con su **GIF animado**, **Tipo**, **Vida**, **Fuerza** y **Daño** antes de confirmarlo.
- **Confirmar elección**:
  - Si pulsas **`Confirmar y Añadir`** sin haber seleccionado nada en el desplegable, salta un aviso para que elijas uno primero.
  - Mientras es turno del rival (Bot o jugador Online), el desplegable y el botón se bloquean y el banner superior cambia de color indicando que estás esperando.
  - En los cuadros inferiores ves en todo momento el resumen y contador (`0/3` hasta `3/3`) de ambos equipos.
- **Transición automática**: en cuanto los dos equipos llegan a `3/3`, el juego pasa solo a la pantalla de **Preparación**.
- **`Volver al Menú`**: permite cancelar la selección y salir.

---

### 5. Preparación: ordenar el equipo
Antes de empezar la pelea puedes decidir en qué orden saldrán tus 3 mobs (`1º en salir`, `2º en salir`, `3º en salir`):

- Usa los botones **`↑`** y **`↓`** junto a cada mob para subirlo o bajarlo de posición (la flecha `↑` del primero y la `↓` del último están deshabilitadas).
- Cuando estés seguro, pulsa **`¡Estoy Listo!`**:
  - Las flechas se bloquean para que no puedas cambiar el orden después de confirmar.
  - **Contra el Bot**: la Máquina ya figura como *¡Listo!*, se sortea quién ataca primero (50/50) y comienza la batalla al instante.
  - **En Online**: el botón cambia a *"Esperando al rival..."* y el marcador inferior muestra en tiempo real qué jugador falta por confirmar. En cuanto ambos pulsan *¡Estoy Listo!*, se sortea automáticamente el primer turno y ambos entran a la arena.
- **`Volver al Menú`**: permite cancelar antes de entrar al combate.

---

### 6. Arena de Batalla
La pantalla principal de combate muestra un mensaje de estado arriba, el turno actual y dos tarjetas enfrentadas:

- **Información en cada tarjeta**:
  - Nombre del jugador y nombre del mob activo.
  - GIF animado del mob (reposo, ataque o recibiendo daño).
  - Vida actual / máxima y **barra de vida** visual.
  - Estadísticas de **Daño** y **Fuerza**.
  - **Lista de equipo completo** indicando el estado de cada mob: `[En combate]`, `[En reserva]` o `[Derrotado]`.
- **Indicador de turno**:
  - La tarjeta del jugador que tiene el turno se resalta visualmente (`.turno-activo`).
  - El botón **`¡Atacar!`** solo está habilitado cuando es tu turno.
- **Desarrollo de cada turno**:
  1. Pulsas **`¡Atacar!`** → el botón se desactiva al instante para evitar dobles clics.
  2. Se reproducen las animaciones de ataque y daño durante `1,2 s` y se descuenta el daño de la vida del mob defensor.
  3. Si el mob defensor sobrevive, pasa el turno al rival (en modo Bot, la Máquina contraataca automáticamente tras `1 s`).
  4. Si el mob defensor llega a `0` de vida y le quedan compañeros, entra automáticamente el siguiente mob de su reserva.
  5. Si caen los **3 mobs** de un equipo, la batalla termina, se oculta **`¡Atacar!`**, se anuncia el ganador y aparece el botón **`Volver al Menú`**.

---

## 🗄️ Requisitos de Supabase

El proyecto utiliza las siguientes tablas y buckets en Supabase:

- **Tabla `mobs`**: `id`, `nombre`, `tipo`, `vida`, `fuerza`, `dano`, `gif_idle`, `gif_atacar`, `gif_dano`.
- **Tabla `usuarios`**: `id`, `usuario`, `password`.
- **Tabla `partidas`** *(con **Realtime** activado para `UPDATE`)*: `id`, `jugador1_id`, `jugador2_id`, `jugador1_nombre`, `jugador2_nombre`, `estado`, `turno_seleccion`, `equipo1`, `equipo2`, `listo1`, `listo2`, `turno`, `indice1`, `indice2`, `mensaje`, `ganador_id`.
- **Storage**: buckets públicos `mobs-imagenes` (fondo y avatar de Steve) y `musica` (`musica_fondo.mp3`).
