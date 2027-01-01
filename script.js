/* ===============================================
   31 DÍAS CONTIGO
   SISTEMA PRINCIPAL · DICIEMBRE 2026
   Tres calendarios · 93 regalos · Experiencia personalizada
========================================================= */

"use strict";


/* =========================================================
   01. CONFIGURACIÓN E IDENTIDAD
========================================================= */

const parametros = new URLSearchParams(window.location.search);

const destinatariaSolicitada = parametros.get("para") || "milena";
const demoEspecial = parametros.get("demo");

const calendarios = {

  milena: {
    nombre: "Milena",
    tema: "theme-milena",
    soundtrack: "MKHtXovAejs",

    edicion: "UNA AMISTAD, MUCHOS CAPÍTULOS",
    titulo: "31 capítulos de nosotros",
    subtitulo:
      "Desde el primer semestre hasta todas las historias que todavía nos quedan por vivir.",

    simbolo: "✦",
    detalle: "Un álbum de recuerdos",

    pie:
      "Los mejores recuerdos siempre encuentran la forma de quedarse.",

    mensajeFinal:
      "Por todos los capítulos que ya vivimos y los que todavía nos faltan."
  },

  laura: {
    nombre: "Laura",
    tema: "theme-laura",
    soundtrack: "3WsufJe4YN8",

    edicion: "PEQUEÑOS DETALLES, GRANDES RECUERDOS",
    titulo: "31 pequeñas casualidades",
    subtitulo:
      "Porque algunas personas hacen más bonito el camino.",

    simbolo: "❀",
    detalle: "Un diario de momentos especiales",

    pie:
      "A veces los momentos más sencillos terminan siendo los favoritos.",

    mensajeFinal:
      "Por más conversaciones, películas y planes que todavía nos esperan."
  },

  luisa: {
    nombre: "Cata",
    tema: "theme-luisa",
    soundtrack: "420h4EyO01w",

    edicion: "UN CAPÍTULO QUE SE VOLVIÓ NUESTRO",
    titulo: "31 capítulos contigo",
    subtitulo:
      "Desde abril, entre conversaciones, risas, miradas y recuerdos que no esperaba coleccionar.",

    simbolo: "✧",
    detalle: "Un álbum de lo que va naciendo",

    pie:
      "Algunas historias empiezan sin hacer ruido y terminan ocupando un lugar especial.",

    mensajeFinal:
      "Por lo que ya vivimos, por lo que estamos construyendo y por todo lo que todavía nos falta descubrir."
  }

};

const destinataria = Object.hasOwn(
  calendarios,
  destinatariaSolicitada
)
  ? destinatariaSolicitada
  : "milena";

const persona = calendarios[destinataria];


/* =========================================================
   02. REFERENCIAS HTML
========================================================= */

const $ = (selector) => document.querySelector(selector);

const welcome = $("#welcome");
const calendarScreen = $("#calendar-screen");

const loginForm = $("#login-form");
const passwordInput = $("#password");
const togglePassword = $("#toggle-password");
const loginMessage = $("#login-message");
const enterButton = $("#enter-button");

const coverArt = $("#cover-art");

const calendar = $("#calendar");
const calendarTitle = $("#calendar-title");
const calendarSubtitle = $("#calendar-subtitle");

const progressBar = $("#progress-bar");
const progressFill = $("#progress-fill");
const progressCount = $("#progress-count");
const progressLabel = $("#progress-label");

const musicButton = $("#music-button");
const musicButtonText = $("#music-button-text");
const musicStatus = $("#music-status");
const musicContainer = $("#music-player-container");

const modal = $("#surprise-modal");
const modalContent = $(".modal-content");
const closeModalButton = $("#close-modal");
const modalDay = $("#modal-day");
const modalTitle = $("#modal-title");
const modalBody = $("#modal-body");
const modalFooterMessage = $("#modal-footer-message");

const notification = $("#notification");


/* =========================================================
   03. VALIDACIÓN DE ELEMENTOS HTML
========================================================= */

const elementosObligatorios = [
  welcome,
  calendarScreen,
  loginForm,
  passwordInput,
  togglePassword,
  enterButton,
  coverArt,
  calendar,
  calendarTitle,
  calendarSubtitle,
  musicButton,
  musicStatus,
  musicContainer,
  modal,
  closeModalButton,
  modalDay,
  modalTitle,
  modalBody
];

if (elementosObligatorios.some(elemento => !elemento)) {
  throw new Error(
    "Faltan elementos HTML necesarios. Comprueba index.html."
  );
}


/* =========================================================
   04. IDENTIDAD VISUAL DE LA PERSONA
========================================================= */

document.body.classList.add(persona.tema);

document.title = `${persona.titulo} | Diciembre 2026`;

$("#edition").textContent = persona.edicion;
$("#main-title").textContent = persona.titulo;
$("#subtitle").textContent = persona.subtitulo;

coverArt.innerHTML = `
  <span class="cover-symbol">${persona.simbolo}</span>
  <span class="cover-detail">${persona.detalle}</span>
`;

$("#footer-message").textContent = persona.pie;

if (modalFooterMessage) {
  modalFooterMessage.textContent = persona.mensajeFinal;
}

calendarTitle.textContent = `Diciembre de ${persona.nombre}`;

calendarSubtitle.textContent =
  `${persona.detalle} · 31 días especiales`;

$("#login-title").textContent =
  `Un pequeño rincón para ti, ${persona.nombre}`;

$("#login-description").textContent =
  "Hemos preparado algo especial para acompañarte este diciembre.";



/* =========================================================
   05. MODO DE PRUEBA Y ACCESO
========================================================= */

/*
  IMPORTANTE:
  Este acceso con contraseña es una barrera visual básica.
  No cifra ni protege realmente el contenido del JavaScript.
  No incluyas información privada hasta implementar cifrado real.
*/

const CONFIG = {
  modoPrueba: false,
  anio: 2026,
  mes: 12,
  dias: 31
};

const accesos = {
  milena: {
    contrasena: "primersemestre",
    pista: "La etapa en la que comenzó esta amistad y todo lo que vino después."
  },
  laura: {
    contrasena: "Laurel",
    pista: "Apodo que te di y especie de planta."
  },
  luisa: {
    contrasena: "futurohipotetico",
    pista: "Una posibilidad imaginaria con demasiados capítulos por escribir."
  }
};

let calendarioAbierto = false;

function normalizarContrasena(texto) {
  return texto
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "");
}

function configurarAcceso() {
  const acceso = accesos[destinataria];

  passwordInput.disabled = false;
  passwordInput.required = true;
  passwordInput.type = "password";
  passwordInput.placeholder = "Escribe tu respuesta...";

  $("#password-label").textContent = "Resuelve la pista para entrar";
  $("#login-description").textContent = acceso.pista;

  togglePassword.hidden = false;
  enterButton.textContent = "Descubrir mi calendario";

  if (loginMessage) {
    loginMessage.textContent = "";
  }
}

loginForm.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const respuesta = normalizarContrasena(passwordInput.value);
  const correcta = normalizarContrasena(accesos[destinataria].contrasena);

  if (!respuesta) {
    loginMessage.textContent = "Primero debes resolver la pista.";
    return;
  }

  if (respuesta !== correcta) {
    loginMessage.textContent = "Esa no es la respuesta. Inténtalo otra vez.";
    passwordInput.value = "";
    passwordInput.focus();
    return;
  }

  loginMessage.textContent = "";
  abrirCalendario();
});

function abrirCalendario() {
  if (calendarioAbierto) return;

  calendarioAbierto = true;

  welcome.hidden = true;
  calendarScreen.hidden = false;

  actualizarProgreso();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  revisarCelebracionPorFecha();
}

configurarAcceso();


/* =========================================================
   06. FECHA Y HORA DE COLOMBIA
========================================================= */

function obtenerFechaColombia() {

  const partes = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "numeric",
    day: "numeric"
  }).formatToParts(new Date());

  const obtener = tipo =>
    Number(partes.find(parte => parte.type === tipo).value);

  return {
    anio: obtener("year"),
    mes: obtener("month"),
    dia: obtener("day")
  };
}

function diaDesbloqueado(dia) {

  if (CONFIG.modoPrueba) {
    return true;
  }

  const fecha = obtenerFechaColombia();

  if (fecha.anio > CONFIG.anio) {
    return true;
  }

  if (fecha.anio < CONFIG.anio) {
    return false;
  }

  if (fecha.mes > CONFIG.mes) {
    return true;
  }

  if (fecha.mes < CONFIG.mes) {
    return false;
  }

  return dia <= fecha.dia;
}


/* =========================================================
   07. CONTENIDO ORIGINAL DE LOS 93 REGALOS
========================================================= */

/*
  Cada persona tiene 31 mensajes diferentes.

  Los regalos se generan automáticamente combinando:
  - Mensajes
  - Cartas
  - Reflexiones
  - Cupones
  - Canciones
  - Videos
  - Enlaces

  Los textos son genéricos y se pueden personalizar.
*/


const mensajes = {

  milena: [

    "Hay amistades que empiezan como una casualidad y terminan convirtiéndose en parte de la historia de uno. Qué curioso que la nuestra comenzara en la universidad.",

    "No todas las personas conocen nuestras versiones buenas, malas, cansadas y dramáticas. Tú has conocido bastantes de las mías. Eso ya es bastante mérito.",

    "Si algo he aprendido de nuestra amistad es que no hace falta estar de acuerdo en todo para seguir estando presentes.",

    "Hay lugares que se sienten familiares por las personas que los acompañan. Algunas casas terminan siendo recuerdos que uno guarda con cariño.",

    "A veces me acuerdo de las conversaciones más absurdas que hemos tenido y me pregunto cómo logramos hablar de tantas cosas sin sentido.",

    "No sé si somos una amistad tranquila. Probablemente no. Pero aburrida, definitivamente, tampoco.",

    "Un pequeño recordatorio: no tienes que tener todo resuelto para estar haciendo las cosas bien.",

    "Me gusta pensar que dentro de unos años recordaremos esta etapa y tendremos muchas historias que contar.",

    "Hay personas con las que uno puede hablar de cualquier cosa. Y después estamos nosotros, que podemos pasar de un tema serio a una estupidez en segundos.",

    "Gracias por las veces que has estado, incluso cuando no había una solución sencilla ni una conversación perfecta.",

    "La universidad nos ha dejado tareas, desvelos y preocupaciones. Pero también nos dejó personas que valen la pena.",

    "Si alguna vez dudas de lo mucho que has avanzado, recuerda todo lo que has tenido que atravesar para llegar hasta aquí.",

    "Hay recuerdos que no necesitan fotografías. Basta con mencionar una frase para que vuelva toda una historia.",

    "No prometo dejar de molestarte. Sería una promesa poco realista. Pero sí espero seguir acompañándote en muchas etapas.",

    "Un día cualquiera puede convertirse en un recuerdo favorito sin que uno se dé cuenta. Ojalá tengamos muchos de esos.",

    "La amistad también consiste en poder desaparecer un rato, volver a hablar y sentir que no pasó nada.",

    "Espero que nunca pierdas esa capacidad de reírte incluso cuando las cosas se ponen complicadas.",

    "Hay personas que llegan a una etapa de la vida y terminan quedándose en muchas más. Me alegra que seas una de ellas.",

    "No todas las historias necesitan grandes acontecimientos. A veces basta con una tarde, una conversación y buena compañía.",

    "Si nuestra amistad fuera una asignatura, seguramente tendría demasiados créditos y un examen final bastante difícil.",

    "Ojalá nunca nos falten motivos para celebrar, lugares a los que ir y conversaciones que se alarguen más de lo previsto.",

    "Te deseo tranquilidad para los días difíciles, entusiasmo para los nuevos proyectos y paciencia para todo lo demás.",

    "Algunas personas conocen nuestras metas. Otras conocen también nuestros miedos. Las amistades importantes suelen conocer ambas cosas.",

    "La Navidad tiene algo bonito: hace que uno mire hacia atrás y recuerde a quienes hicieron más llevadero el año.",

    "No necesitas convertirte en otra persona para merecer cosas buenas. Sigue construyendo tu camino a tu manera.",

    "Me gustaría que dentro de muchos años sigamos teniendo anécdotas que probablemente no podamos contar delante de todo el mundo.",

    "Gracias por ser parte de una etapa que, con todo y sus complicaciones, también ha tenido momentos inolvidables.",

    "No sé qué nos espera después de la universidad, pero espero que la vida nos siga dando oportunidades para coincidir.",

    "Que nunca te falten motivos para sentir orgullo de ti misma, incluso por esas pequeñas cosas que nadie más ve.",

    "Si pudiera resumir esta amistad en una idea, sería esta: hemos tenido nuestras diferencias, pero también muchas razones para seguir aquí.",

    "Este último capítulo no es un final. Es simplemente una forma de agradecer por los anteriores y brindar por los que faltan."

  ],


  laura: [

    "Hay personas con las que conversar se siente fácil. No hace falta preparar el tema ni buscar demasiado las palabras. Simplemente sucede.",

    "A veces los mejores planes no son los más elaborados. Basta con salir, caminar un rato y tener buena compañía.",

    "Tengo la sospecha de que algunas películas se disfrutan más cuando uno va con la persona correcta.",

    "No sé si extraño más las películas o la costumbre de ir al cine contigo. Probablemente ambas cosas.",

    "Recordatorio amistoso: todavía tenemos salidas pendientes. No pienso dejar que todas se queden en planes.",

    "Hay amistades que no necesitan grandes explicaciones. Uno simplemente sabe que puede pasar un buen rato con esa persona.",

    "Ojalá nunca falten conversaciones espontáneas, risas inesperadas y planes que terminan siendo mejores de lo esperado.",

    "A veces una buena compañía hace que hasta el plan más sencillo termine siendo memorable.",

    "Hay personas que tienen una forma especial de hacer que los días normales se sientan un poquito mejores.",

    "No sé cuándo volveremos a tener nuestra próxima sesión de cine, pero espero que no tarde demasiado.",

    "Una pequeña misión para el futuro: encontrar una película que ambos queramos ver y hacer que el plan suceda.",

    "La vida universitaria puede ser bastante intensa. Por eso también hacen falta momentos para desconectarse y disfrutar.",

    "Espero que este mes te regale motivos para sonreír, descansar y hacer cosas que realmente disfrutes.",

    "Hay conversaciones que empiezan sin rumbo y terminan siendo las mejores. Esas son de mis favoritas.",

    "El patino de Cine Colombia sigue esperando su momento de gloria. No hemos olvidado ese asunto.",

    "Ojalá sigamos encontrando excusas para salir, comer algo rico y ponernos al día.",

    "No hace falta que cada salida sea un gran evento. A veces el mejor plan es simplemente coincidir.",

    "Espero que nunca te falten personas con las que puedas ser tú misma sin tener que pensar demasiado.",

    "Un día deberíamos hacer una lista de todas las películas que tenemos pendientes. Aunque probablemente terminemos discutiendo por la primera.",

    "Hay amistades que hacen más ligero el camino. Me alegra que esta sea una de ellas.",

    "Si este año tuvo días complicados, espero que también te haya dejado momentos que valga la pena recordar.",

    "Te deseo muchos planes espontáneos, buenas noticias y películas que realmente estén a la altura de las expectativas.",

    "Una amistad también se construye con pequeños detalles: preguntar cómo estás, compartir una risa o acordarse de un plan pendiente.",

    "La Navidad es una buena excusa para agradecer por las personas que hacen más agradable el año.",

    "No dejes que las obligaciones ocupen todo el espacio. También mereces tardes tranquilas y momentos divertidos.",

    "Espero que el próximo año nos encuentre con más tiempo para compartir y menos excusas para aplazar los planes.",

    "Hay recuerdos que se construyen sin darse cuenta. Una salida cualquiera puede terminar siendo uno de ellos.",

    "Que nunca falten los buenos lugares, las buenas películas y las personas con quienes disfrutarlos.",

    "Te dejo una invitación abierta: cuando quieras, recuperamos esa tradición cinematográfica.",

    "Al final, las mejores casualidades son las personas con las que uno tiene ganas de seguir coincidiendo.",

    "Este es el último día del calendario, pero no tiene por qué ser el último plan. Todavía tenemos mucho por compartir."

  ],


  luisa: [

    "Qué curioso que todo empezara en abril y que, sin planearlo demasiado, termináramos acumulando tantos pequeños momentos.",

    "Me gustan las conversaciones contigo: a veces empiezan en cualquier parte y terminan siendo lo mejor del día.",

    "Tienes esa combinación peligrosa de inteligencia, carácter y una forma de hablar que hace que uno quiera seguir escuchando.",

    "De las casualidades que me han pasado este año, conocerte está entre mis favoritas.",

    "No sé en qué momento una mirada, una risa o una tontería se convierten en recuerdos que uno quiere guardar. Pero aquí estamos.",

    "Me gusta que podamos molestarnos, reírnos y después seguir como si nada. Aunque admito que a veces me aprovecho un poquito.",

    "Hay algo bonito en descubrir a alguien por partes: sus gustos, sus manías, sus historias y hasta sus pequeñas contradicciones.",

    "Si alguien nos hubiera contado en abril que íbamos a llegar hasta aquí, probablemente habríamos pedido más contexto.",

    "No voy a fingir imparcialidad: me parece que tu sonrisa tiene bastante responsabilidad en que quiera repetir ciertos planes.",

    "Hay momentos que duran unos segundos y aun así se quedan dando vueltas en la cabeza. Tú sabes cuáles.",

    "Me gusta cómo piensas, cómo defiendes tus ideas y cómo puedes convertir una conversación sencilla en una discusión interesante.",

    "Deberíamos reconocer que hemos generado material suficiente para una pequeña colección de anécdotas. Y eso que todavía falta.",

    "No todo tiene que ser una ocasión especial. A veces basta con estar juntos, hablar de cualquier cosa y pasarla bien.",

    "Me encanta cuando te da pena algo y tratas de disimularlo. No siempre te sale, por cierto.",

    "Hay fotografías que guardan más que una imagen: una mirada, una risa, un instante que probablemente en ese momento parecía normal.",

    "También me gusta conocer las partes de tu vida que no giran alrededor de mí: tus personas, tus historias y lo que te importa.",

    "Admito que molestarte un poquito se ha convertido en una actividad bastante entretenida. Prometo evaluar mi comportamiento. No garantizo cambios.",

    "Lo bonito de esto es que no necesito inventarme una historia perfecta: me gustan los momentos reales que hemos ido compartiendo.",

    "Hay algo especialmente lindo en tomar una mano y notar que, por un instante, el resto del lugar deja de importar tanto.",

    "Nuestro futuro hipotético sigue teniendo un comité creativo muy activo. Por ahora, disfrutemos de los capítulos que sí existen.",

    "Me gusta que seas tú: con tus opiniones, tus ocurrencias, tu manera de expresarte y todo eso que te hace tan particular.",

    "Si nuestra historia tuviera escenas eliminadas, sospecho que varias serían de nosotros riéndonos por alguna bobada.",

    "Quiero seguir conociéndote sin convertir cada momento en una expectativa. Lo que estamos viviendo ya tiene valor por sí mismo.",

    "Hay personas con las que uno se siente cómodo siendo un poco ridículo. Gracias por permitir que esa versión mía aparezca contigo.",

    "Esta Navidad quería dejarte algo que no fuera solamente un regalo: un pequeño registro de lo bonito que ha sido coincidir contigo.",

    "No sé cuál de nuestras fotos terminará siendo tu favorita. La mía probablemente cambie cada vez que vea otra.",

    "Me gusta pensar que todavía nos quedan muchos planes por improvisar, lugares por conocer y conversaciones por alargar.",

    "Si algún día nuestros perros se conocieran, espero que se lleven mejor que nosotros cuando discutimos por una bobada.",

    "Gracias por cada momento de este año, incluso los más sencillos. A veces son justamente esos los que más se extrañan después.",

    "No tengo que adelantarme a lo que viene para decirte que me alegra mucho que estés en mi presente.",

    "Y hasta aquí este pequeño recorrido. No es una conclusión ni una promesa enorme: es una forma de decirte que me gusta lo que estamos construyendo. Continuará."

  ]

};


/* =========================================================
   08. TÍTULOS DE LOS REGALOS
========================================================= */

const titulos = {

  milena: [
    "El comienzo de nuestra historia",
    "Las pequeñas grandes cosas",
    "Una amistad poco convencional",
    "Un lugar entre los recuerdos",
    "Risas que no se olvidan",
    "Una amistad con carácter",
    "Un recordatorio necesario",
    "Lo que todavía nos espera",
    "Conversaciones sin sentido",
    "Estar cuando importa",
    "Lo bueno de coincidir",
    "Todo lo que has superado",
    "Recuerdos sin fotografía",
    "Una promesa realista",
    "Un día cualquiera",
    "La confianza de siempre",
    "No pierdas esa sonrisa",
    "Personas que se quedan",
    "Los planes sencillos",
    "Nuestra asignatura pendiente",
    "Más historias por contar",
    "Un deseo para ti",
    "Un pequeño archivo de recuerdos",
    "Tiempo de agradecer",
    "Una versión que sigue creciendo",
    "El futuro también cuenta",
    "Lo que nos ha dejado esta etapa",
    "Después de la universidad",
    "Un deseo sincero",
    "Una amistad que continúa",
    "Hasta el siguiente capítulo"
  ],

  laura: [
    "Una bonita casualidad",
    "La magia de conversar",
    "Una buena película",
    "Tradiciones pendientes",
    "Una salida pendiente",
    "La comodidad de coincidir",
    "Planes espontáneos",
    "Una buena compañía",
    "Los días más bonitos",
    "Nuestra próxima película",
    "Una pequeña misión",
    "Un descanso necesario",
    "Un deseo especial",
    "Conversaciones favoritas",
    "El patino nos espera",
    "Un plan sin complicaciones",
    "La próxima salida",
    "Ser uno mismo",
    "Nuestra lista de películas",
    "Una amistad agradable",
    "Un año para recordar",
    "Buenas noticias",
    "Pequeños detalles",
    "Un diciembre bonito",
    "Un momento para ti",
    "Más tiempo juntos",
    "Una historia cotidiana",
    "Buenos momentos",
    "Una invitación abierta",
    "Las mejores casualidades",
    "La siguiente salida"
  ],

  luisa: [
    "El abril que no sabíamos que recordaríamos",
    "Conversaciones que se alargan",
    "Una forma muy tuya de ser",
    "La casualidad tuvo buen timing",
    "Pequeños momentos, grandes recuerdos",
    "Una risa que reconozco",
    "Conocerte por partes",
    "Un plot twist bastante agradable",
    "Una sonrisa sospechosamente bonita",
    "Instantes que se quedan",
    "Me gusta cómo piensas",
    "Material para futuras anécdotas",
    "Un plan sin necesidad de excusas",
    "Tu cara de pena",
    "Un recuerdo en una fotografía",
    "También me interesa tu mundo",
    "Mi deporte: molestarte un poquito",
    "Lo bonito de lo real",
    "Una mano, muchas mariposas",
    "El comité del futuro hipotético",
    "Precisamente tú",
    "Escenas eliminadas",
    "Sin afanes, pero con ganas",
    "Permiso para ser ridículos",
    "Un diciembre contigo",
    "Una colección de instantes",
    "Los planes que todavía faltan",
    "Los integrantes peludos del equipo",
    "Lo sencillo también importa",
    "Me alegra coincidir contigo",
    "Continuará..."
  ]

};


/* =========================================================
   09. GENERADOR DE LOS 93 REGALOS
========================================================= */

function crearRegalos(personaId) {

  const listaMensajes = mensajes[personaId];
  const listaTitulos = titulos[personaId];

  return Object.fromEntries(

    Array.from({ length: 31 }, (_, indice) => {

      const dia = indice + 1;

      const elementos = [];

      const mensaje = listaMensajes[indice];

      // Días especiales
      if (dia === 24) {

        elementos.push({
          tipo: "carta",
          contenido:
            mensaje +
            "\n\nQue esta Navidad te encuentre rodeada de tranquilidad, cariño y motivos para sonreír."
        });

        elementos.push({
          tipo: "video",
          contenido: personaId === "milena"
            ? "https://www.youtube.com/watch?v=MKHtXovAejs"
            : personaId === "laura"
              ? "https://www.youtube.com/watch?v=3WsufJe4YN8"
              : "https://www.youtube.com/watch?v=420h4EyO01w"
        });

      }

      else if (dia === 31) {

        elementos.push({
          tipo: "carta",
          contenido:
            mensaje +
            "\n\nGracias por formar parte de este pequeño proyecto. Ojalá el año que viene nos regale nuevas historias."
        });

        elementos.push({
          tipo: "cupon",
          contenido: "Un plan pendiente",
          descripcion:
            personaId === "milena"
              ? "Una experiencia para compartir, reírnos y seguir acumulando recuerdos."
              : personaId === "laura"
                ? "Una salida, una buena película y una tarde para ponernos al día."
                : "Una conversación, un plan interesante y una nueva anécdota.",
          nota: "Canjeable sin fecha de vencimiento."
        });

      }

      // Cartas en días seleccionados
      else if ([1, 7, 14, 21, 28].includes(dia)) {

        elementos.push({
          tipo: "carta",
          contenido: mensaje
        });

        elementos.push({
          tipo: "texto",
          contenido:
            "No todos los regalos tienen que ser materiales. A veces unas palabras llegan en el momento indicado."
        });

      }

      // Cupones
      else if ([5, 10, 15, 20, 25, 30].includes(dia)) {

        elementos.push({
          tipo: "texto",
          contenido: mensaje
        });

        elementos.push({
          tipo: "cupon",
          contenido: obtenerCupon(personaId, dia),
          descripcion: obtenerDescripcionCupon(personaId, dia),
          nota: "Una invitación abierta para cuando ambos quieran."
        });

      }

      // Canciones
      else if ([3, 9, 18, 27].includes(dia)) {

        elementos.push({
          tipo: "texto",
          contenido: mensaje
        });

        elementos.push({
          tipo: "cancion",
          contenido: obtenerEnlaceCancion(personaId)
        });

      }

      // Días con reflexión y cita
      else if ([4, 12, 16, 22, 29].includes(dia)) {

        elementos.push({
          tipo: "texto",
          contenido: mensaje
        });

        elementos.push({
          tipo: "cita",
          contenido: obtenerCita(personaId, dia)
        });

      }

      // Regalos normales
      else {

        elementos.push({
          tipo: "texto",
          contenido: mensaje
        });

        if (dia % 2 === 0) {
          elementos.push({
            tipo: "texto",
            contenido: obtenerDetalleAdicional(personaId, dia)
          });
        }

      }

      return [
        dia,
        {
          titulo: dia === 24
            ? "Una Navidad especial"
            : dia === 31
              ? "El último capítulo del año"
              : listaTitulos[indice],

          elementos
        }
      ];

    })

  );

}

function obtenerCupon(personaId, dia) {

  const cupones = {

    milena: [
      "Una tarde de recuerdos",
      "Un café y una conversación",
      "Una salida sin mirar el reloj",
      "Una tarde de películas",
      "Una comida pendiente",
      "Una aventura improvisada"
    ],

    laura: [
      "Una tarde de cine",
      "Una salida para ponernos al día",
      "Una película y algo rico",
      "Una tarde de conversación",
      "Una nueva aventura cinematográfica",
      "Una salida sin excusas"
    ],

    luisa: [
  "Una conversación sin límite de tiempo",
  "Una salida interesante",
  "Una pizza en Jeno's",
  "Una tarde de risas",
  "Un plan inesperado",
  "Un paseo con Dobby"
]

  };

  return cupones[personaId][Math.floor(dia / 5) - 1] ||
    cupones[personaId][0];
}


function obtenerDescripcionCupon(personaId, dia) {

  if (personaId === "milena") {
    return "Un espacio para compartir, recordar historias y crear algunas nuevas.";
  }

  if (personaId === "laura") {
    return "Una invitación a recuperar nuestros planes y disfrutar de una buena compañía.";
  }

  if (personaId === "luisa" && dia === 15) {
    return "En Jeno's: pizza de pepperoni o de ibéricos. La elección queda para el antojo del día.";
  }

  if (personaId === "luisa" && dia === 30) {
    return "Una caminata con Dobby y tiempo para hablar de cualquier cosa, sin afanes.";
  }

  return "Una oportunidad para seguir conversando y descubrir qué otras coincidencias aparecen.";
}


function obtenerEnlaceCancion(personaId) {

  // Reutilizamos el soundtrack elegido para cada calendario.
  // Puedes reemplazarlo por un enlace Spotify Embed más adelante.

  return `https://www.youtube.com/watch?v=${calendarios[personaId].soundtrack}`;
}


function obtenerCita(personaId, dia) {

  const citas = {

    milena: [
      "Las buenas amistades también sobreviven a los días complicados.",
      "Los recuerdos más valiosos suelen ser los más sencillos.",
      "Crecer también significa aprender a agradecer a quienes estuvieron.",
      "Una amistad verdadera no necesita ser perfecta.",
      "Hay personas que hacen que una etapa valga la pena."
    ],

    laura: [
      "Los mejores planes empiezan con una buena compañía.",
      "Una conversación agradable puede cambiar un día entero.",
      "Las pequeñas casualidades también construyen historias.",
      "No hay mejor plan que disfrutar el momento.",
      "Algunos recuerdos comienzan con un simple: ¿vamos?"
    ],

    luisa: [
      "La curiosidad es una excelente forma de comenzar.",
      "No todas las posibilidades necesitan una respuesta inmediata.",
      "Las mejores conversaciones dejan preguntas interesantes.",
      "Una buena conexión también se construye con tranquilidad.",
      "A veces lo inesperado es lo más interesante."
    ]

  };

  return citas[personaId][Math.floor(dia / 6) % 5];
}


function obtenerDetalleAdicional(personaId, dia) {

  const detalles = {

    milena:
      "Y por si hoy necesitabas escucharlo: espero que estés orgullosa de todo lo que has conseguido, incluso de lo que todavía estás construyendo.",

    laura:
      "Ojalá hoy encuentres un motivo sencillo para sonreír. A veces eso basta para hacer que el día sea mejor.",

    luisa:
      "No pierdas esa curiosidad que te lleva a cuestionar, aprender y mirar las cosas desde perspectivas diferentes."

  };

  return detalles[personaId];
}


const regalos = {
  milena: crearRegalos("milena"),
  laura: crearRegalos("laura"),
  luisa: crearRegalos("luisa")
};



/* =========================================================
   09A. PERSONALIZACIÓN EXCLUSIVA DE CATA
========================================================= */

/*
  Todas las fotografías están dentro de:
  assets/luisa/

  Todas utilizan extensión .jpeg.
*/

const RUTA_LUISA = "assets/luisa";

function crearFotoLuisa(archivo, descripcion) {
  return {
    url: `${RUTA_LUISA}/${archivo}`,
    descripcion
  };
}

function establecerRegaloLuisa(dia, titulo, texto, tipoContenido) {
  regalos.luisa[dia] = {
    titulo,
    elementos: [
      {
        tipo: "texto",
        contenido: texto
      },
      tipoContenido
    ]
  };
}


/* =========================================================
   DÍA 1. ANTES DE ABRIR EL PRIMER CAPÍTULO
========================================================= */

regalos.luisa[1] = {
  titulo: "Antes de abrir el primer capítulo",

  elementos: [

    // 1. CARTA DE BIENVENIDA
    {
      tipo: "carta",
      contenido:
        "Hola, Cata.\n\n" +
        "No sabía muy bien cómo empezar esto, así que decidí hacerlo de una forma distinta: prepararte 31 pequeñas sorpresas para diciembre.\n\n" +
        "La idea nació porque, desde abril, hemos ido acumulando conversaciones, risas, planes, miradas y momentos que me pareció bonito guardar de alguna manera.\n\n" +
        "No es un intento de resumir lo que somos ni de adelantar lo que podríamos llegar a ser. Tampoco necesitas encontrarle un significado oculto a cada detalle. Simplemente quería hacer algo que fuera tuyo y que te recordara que disfruto mucho coincidir contigo.\n\n" +
        "Así que preparé este pequeño recorrido. Espero que te guste tanto descubrirlo como a mí me gustó pensarlo."
    },

    // 2. UNA FOTOGRAFÍA DE USTEDES
    {
      tipo: "foto",
      contenido: `${RUTA_LUISA}/Jesus-Luisa 12.jpeg`,
      descripcion: "Uno de esos primeros recuerdos que quise guardar contigo"
    },

    // 3. EXPLICACIÓN DEL RECORRIDO
    {
      tipo: "encabezado",
      contenido: "¿Qué encontrarás por aquí?"
    },
    {
      tipo: "texto",
      contenido:
        "Durante los próximos 31 días encontrarás un poquito de todo: fotografías, recuerdos, mensajes, canciones, pequeños detalles y algunos planes pendientes.\n\n" +
        "Hay días pensados para recordar momentos que ya vivimos; otros, para sacarte una sonrisa; y alguno que otro quizá te sorprenda un poquito.\n\n" +
        "No tienes que abrirlos todos de una vez. La gracia está en descubrir una pequeña parte de esta historia cada día."
    },

    // 4. FRASE FINAL
    {
      tipo: "cita",
      contenido:
        "Y si abril fue el comienzo de esta casualidad, diciembre puede ser una bonita forma de recordar cuánto nos hemos reído desde entonces."
    }

  ]
};



/* =========================================================
   DÍA 2. EXPEDIENTE: CATA
========================================================= */

regalos.luisa[2] = {
    titulo: "Expediente: Cata",
    elementos: [
        {
            tipo: "encabezado",
            contenido: "ARCHIVO CONFIDENCIAL · EXP. 002"
        },
        {
            tipo: "foto",
            contenido: `${RUTA_LUISA}/ficha-cata.png`,
            descripcion: "Retrato oficial del expediente de Cata"
        },
        {
            tipo: "texto",
            contenido: "NOMBRE: Cata\nCLASIFICACIÓN: Personaje extraordinario\nESTADO: Investigación en curso."
        },
        {
            tipo: "encabezado",
            contenido: "ATRIBUTOS DEL PERSONAJE"
        },
        {
            tipo: "texto",
            contenido:
                "Robarme la atención\n" +
                "■■■■■■■■■■ 100/100\n\n" +
                "Hacerme sonreír\n" +
                "■■■■■■■■■■ 100/100\n\n" +
                "Despertar curiosidad\n" +
                "■■■■■■■■■■ 100/100\n\n" +
                "Hacer especial lo cotidiano\n" +
                "■■■■■■■■■■ 100/100\n\n" +
                "Dejarme pensando\n" +
                "■■■■■■■■■■ 100/100"
        },
        {
            tipo: "encabezado",
            contenido: "HABILIDAD ESPECIAL DESBLOQUEADA"
        },
        {
            tipo: "cita",
            contenido: "EFECTO SORPRESA"
        },
        {
            tipo: "texto",
            contenido: "Puede convertir un momento aparentemente normal en un recuerdo que merece conservarse. No necesita condiciones especiales para activarse."
        },
        {
            tipo: "encabezado",
            contenido: "OBSERVACIÓN DEL INVESTIGADOR"
        },
        {
            tipo: "cita",
            contenido: "Se recomienda repetir los encuentros para obtener más información."
        },
        {
            tipo: "texto",
            contenido: "Después de revisar los resultados, hay algo que me queda claro: todavía me faltan muchas cosas por descubrir de ti.\n\nMe gusta conocer tus ocurrencias, compartir contigo y encontrar esos pequeños momentos que, sin planearlo, terminan significando bastante.\n\nAsí que el expediente seguirá abierto. Todavía quedan demasiadas cosas por descubrir.\n\nP. D. La investigación no tiene fecha de finalización."
        },
        {
            tipo: "encabezado",
            contenido: "RESULTADO FINAL"
        },
        {
            tipo: "cita",
            contenido: "PUNTO DÉBIL DEL INVESTIGADOR: CATA."
        },
        {
            tipo: "texto",
            contenido: "Diagnóstico: pérdida considerable de objetividad. Se descarta la posibilidad de cerrar el expediente."
        }
    ]
};



/* =========================================================
   DÍA 3. UNA FUTURA MÉDICA Y UN ANTOJO PENDIENTE
========================================================= */

regalos.luisa[3] = {
    titulo: "Una celebración para ti",
    elementos: [
        {
            tipo: "encabezado",
            contenido: "3 DE DICIEMBRE · DÍA DEL MÉDICO"
        },
        {
            tipo: "texto",
            contenido: "Hoy quiero hacer una pausa entre tantos turnos, pendientes, pacientes y días de estudio para celebrar algo importante: a ti."
        },
        {
            tipo: "foto",
            contenido: `${RUTA_LUISA}/feliz-dia-medico.jpeg`,
            descripcion: "Feliz Día del Médico, Cata 💜"
        },
        {
            tipo: "cita",
            contenido: "A la futura médica que ya está dejando huella."
        },
        {
            tipo: "texto",
            contenido: "Sé que el camino de Medicina no ha sido precisamente sencillo. Detrás de ese uniforme hay madrugadas, cansancio, sacrificios, aprendizajes y muchísimas cosas que probablemente solo tú sabes cuánto te han costado.\n\nEstás llegando al final de una etapa enorme: el internado. Y muy pronto comenzará otra aventura, el rural, con nuevos lugares, pacientes, retos y experiencias que seguramente te harán crecer muchísimo.\n\nNo quiero adelantarte todos los desafíos que vienen, pero sí recordarte que vale la pena reconocer todo lo que has conseguido hasta aquí.\n\nEspero que nunca pierdas esa curiosidad por aprender ni las ganas de convertirte en la médica que quieres ser.\n\nHoy la felicitación es para ti. Por todo lo que has recorrido y por todo lo que todavía te espera.\n\n¡Feliz Día del Médico, Cata! 💜"
        },
        {
            tipo: "encabezado",
            contenido: "Y PORQUE TODA CELEBRACIÓN MERECE ALGO DULCE..."
        },
        {
            tipo: "cita",
            contenido: "BONO DE RECUPERACIÓN POST-TURNO"
        },
        {
            tipo: "texto",
            contenido: "Indicación médica: hacer una pausa, olvidarse un rato de las obligaciones y disfrutar de algo rico."
        },
        {
            tipo: "cupon",
            contenido: "Un batido de fresa con bolitas de melocotón",
            descripcion: "Canjeable por una visita a T4 en Mallplaza. Tú eliges el día; yo pongo la compañía.",
            nota: "Válido cuando se nos antoje. No requiere fórmula médica."
        },
        {
            tipo: "texto",
            contenido: "P. D. Este tratamiento no tiene contraindicaciones conocidas, salvo que puede generar ganas de repetir."
        }
    ]
};

/* =========================================================
   DÍA 6. LA BIBLIOTECA
========================================================= */

regalos.luisa[6] = {
  titulo: "Entre libros y distracciones",
  elementos: [
    {
      tipo: "texto",
      contenido: "Una biblioteca, una selfie y alguien que aparentemente no quería salir en la foto. También cuenta como recuerdo, aunque te hayas escondido."
    },
    {
      tipo: "foto",
      contenido: `${RUTA_LUISA}/Jesus-Luisa 4.jpeg`,
      descripcion: "Un momento en la biblioteca"
    }
  ]
};


/* =========================================================
   DÍA 7. UNA LUZ POR NOSOTROS
   NOCHE DE LAS VELITAS · CATA
========================================================= */

regalos.luisa[7] = {
    titulo: "Una luz por nosotros",
    elementos: [

        {
            tipo: "velitas",

            subtitulo: "7 DE DICIEMBRE · NOCHE DE LAS VELITAS",

            titulo: "Tres luces, tres deseos",

            introduccion:
                "Esta noche quiero compartir contigo tres pequeños deseos. Enciende cada velita para descubrirlos.",

            deseos: [

                {
                    titulo: "Por tus sueños",
                    texto:
                        "Que nunca te falten motivos para perseguir todo eso que sueñas. Que cada esfuerzo te acerque a la persona que quieres ser."
                },

                {
                    titulo: "Por tu felicidad",
                    texto:
                        "Que tengas días tranquilos, personas bonitas cerca y muchas razones para sonreír. Incluso en los días difíciles, que nunca te falte una luz."
                },

                {
                    titulo: "Por nosotros",
                    texto:
                        "Que sigamos coincidiendo, compartiendo momentos y encontrando nuevas razones para disfrutar de esta historia."
                }

            ],

            tituloFinal: "Y un deseo para esta noche...",

            mensajeFinal:
                "Que te sientas bienvenida, querida y feliz de estar aquí. Me alegra poder compartir esta noche contigo y que también puedas compartirla con mi familia.",

            firma:
                "Feliz Día de las Velitas, Cata. 💜"

        }

    ]
};


/* =========================================================
   DÍA 9. LOS PERRITOS
========================================================= */

establecerRegaloLuisa(
  9,
  "La reunión de los representantes",
 "Antes de que esto se convierta en una historia demasiado seria, considero importante presentar a los integrantes peludos. Dos humanos, dos equipos perrunos y cuatro patas por cada uno: el comité familiar todavía está en evaluación.",
  {
    tipo: "galeria",
    fotos: [
      crearFotoLuisa("Pater 1.jpeg", "Uno de los integrantes de mi equipo"),
      crearFotoLuisa("Dobby 1.jpeg", "Otro integrante de mi equipo"),
      crearFotoLuisa("Pater 2.jpeg", "Uno de los integrantes de tu equipo"),
      crearFotoLuisa("Dobby 2.jpeg", "Otro integrante de tu equipo")
    ]
  }
);


/* =========================================================
   DÍA 11. LA CENA
========================================================= */

establecerRegaloLuisa(
  11,
  "Una cena y varias miradas",
  "De esa noche me gustan especialmente los momentos en los que una mano termina encontrando la otra. Y sí, también recuerdo tu cara de pena.",
  {
    tipo: "galeria",
    fotos: [
      crearFotoLuisa("Jesus-Luisa 7.jpeg", "Un recuerdo de aquella cena")
    ]
  }
);


/* =========================================================
   DÍA 18. OTRO RECUERDO DE LA CENA
========================================================= */

establecerRegaloLuisa(
  18,
  "De esas noches que uno guarda",
  "Algunas noches terminan convirtiéndose en recuerdos que vale la pena conservar. Esta es otra pequeña parte de una de ellas.",
  {
    tipo: "galeria",
    fotos: [
      crearFotoLuisa("Jesus-Luisa 6.jpeg", "Otro instante de aquella noche"),
      crearFotoLuisa("Jesus-Luisa 8.jpeg", "Un momento para guardar")
    ]
  }
);


/* =========================================================
   DÍA 25. NUESTRA VERSIÓN EN MINIATURA
========================================================= */

regalos.luisa[25] = {
  titulo: "Nuestra versión en miniatura",
  elementos: [
    {
      tipo: "texto",
      contenido: "Una versión chiquita de nosotros. No sé si nos representa con precisión, pero sí tiene algo que me gusta: parece el inicio de una pequeña aventura."
    },
    {
      tipo: "foto",
      contenido: `${RUTA_LUISA}/Chibi Jesus-Luisa.jpeg`,
      descripcion: "Ilustración chibi de nosotros"
    }
  ]
};

/* =========================================================
   DÍA 27. UN DETALLE FLORAL
========================================================= */

establecerRegaloLuisa(
  27,
  "Las flores correctas",
  "Hay detalles que se eligen mejor cuando uno presta atención. Este ya tiene una elección bastante clara.",
  {
    tipo: "cupon",
    contenido: "Unos tulipanes para ti",
    descripcion: "Un pequeño detalle para alegrarte el día, elegido pensando en tus flores favoritas.",
    nota: "Canjeable cuando quieras."
  }
);

/* =========================================================
   DÍA 28. LOS RECUERDOS FRENTE AL ESPEJO
========================================================= */

establecerRegaloLuisa(
  28,
  "Frente al espejo",
  "Dos fotografías, algunos momentos compartidos y una pequeña colección de recuerdos. Al final, lo bonito no es el espejo, sino quién aparece al otro lado.",
  {
    tipo: "galeria",
    fotos: [
      crearFotoLuisa("Jesus-Luisa 1.jpeg", "Un recuerdo frente al espejo"),
      crearFotoLuisa("Jesus-Luisa 3.jpeg", "Otro instante frente al espejo")
    ]
  }
);


/* =========================================================
   ESTILOS DE LAS GALERÍAS Y FOTOGRAFÍAS DE CATA
========================================================= */

const estilosFotosLuisa = document.createElement("style");

estilosFotosLuisa.textContent = `
  .gift-gallery {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    width: 100%;
    margin: 18px 0;
  }

  .gift-gallery img,
  .gift-photo {
    display: block;
    width: 100%;
    max-width: 100%;
    height: auto;
    object-fit: contain;
    border-radius: 14px;
    box-shadow: 0 8px 24px rgba(30, 20, 40, .12);
  }

  .gift-gallery img {
    aspect-ratio: auto;
  }

  .gift-photo {
    margin: 18px auto;
    max-height: 480px;
  }

  @media (max-width: 420px) {
    .gift-gallery {
      gap: 7px;
    }

    .gift-gallery img {
      border-radius: 10px;
    }
  }
`;

document.head.appendChild(estilosFotosLuisa);


/* =========================================================
   09B. PERSONALIZACIÓN EXCLUSIVA DE LAURA
========================================================= */

/*
  Todas las fotografías de Laura estarán dentro de:
  assets/laura/

  Utiliza la extensión real de cada fotografía.
*/

const RUTA_LAURA = "assets/laura";

function crearFotoLaura(archivo, descripcion) {
  return {
    url: `${RUTA_LAURA}/${archivo}`,
    descripcion
  };
}

function establecerRegaloLaura(dia, titulo, texto, tipoContenido) {
  regalos.laura[dia] = {
    titulo,
    elementos: [
      {
        tipo: "texto",
        contenido: texto
      },
      tipoContenido
    ]
  };
}


/* =========================================================
   DÍA 4. UNA TRADICIÓN DE CUATRO PATAS
========================================================= */

regalos.laura[4] = {
  titulo: "Una tradición de cuatro patas",
  elementos: [
    {
      tipo: "texto",
      contenido: "Creo que hay planes que no necesitan demasiado para convertirse en buenos recuerdos. A veces basta con salir a caminar, conversar un rato y tener a dos acompañantes que seguramente disfrutan más del paseo que nosotros."
    },
    {
      tipo: "foto",
      contenido: `${RUTA_LAURA}/caminata.jpeg`,
      descripcion: "Uno de esos lugares que ya forman parte de nuestros recuerdos"
    },
    {
      tipo: "cita",
      contenido: "Pater, Arthur y nosotros: un equipo bastante particular."
    },
    {
      tipo: "texto",
      contenido: "Me gusta recordar esas caminatas contigo. Entre conversaciones, vueltas sin demasiada prisa y nuestros dos compañeros de cuatro patas, terminamos teniendo una pequeña tradición que estaría bueno repetir."
    },
    {
      tipo: "encabezado",
      contenido: "TRADICIONES PENDIENTES"
    },
    {
      tipo: "cita",
      contenido: "Más caminatas, más conversaciones y más aventuras para Pater y Arthur."
    }
  ]
};

/* =========================================================
   DÍA 7. TRES LUCES, MUCHOS MOMENTOS
   NOCHE DE LAS VELITAS · LAURA
========================================================= */

regalos.laura[7] = {
    titulo: "Una noche para pedir deseos",

    elementos: [

        {
            tipo: "velitas",

            subtitulo: "7 DE DICIEMBRE · NOCHE DE LAS VELITAS",

            titulo: "Tres luces, tres deseos",

            introduccion:
                "A veces las personas llegan a nuestra vida de maneras inesperadas y terminan haciendo más bonitos algunos momentos. Hoy quiero dedicarte tres deseos.",

            deseos: [

                {
                    titulo: "Por tus sueños",
                    texto:
                        "Que tengas la oportunidad de cumplir todo eso que te propones. Que nunca te falten motivación, valentía y razones para sentirte orgullosa de lo que vas construyendo."
                },

                {
                    titulo: "Por los momentos felices",
                    texto:
                        "Que nunca falten los planes espontáneos, las buenas conversaciones, las películas, las caminatas y esos pequeños momentos que terminan convirtiéndose en grandes recuerdos."
                },

                {
                    titulo: "Por las personas que quieres",
                    texto:
                        "Que siempre tengas cerca personas que te quieran bonito, que te acompañen y que hagan más llevaderos los días difíciles. Y que Pater y Arthur sigan siendo protagonistas de muchas aventuras."
                }

            ],

            tituloFinal: "Y para cerrar esta noche...",

            mensajeFinal:
                "Espero que esta noche te recuerde que siempre hay motivos para agradecer, sonreír y esperar cosas bonitas. Me alegra haber coincidido contigo y espero que sigamos compartiendo muchos momentos especiales.",

            firma:
                "Feliz Día de las Velitas, Laura. ✨"

        }

    ]
};


/* =========================================================
   09C. PERSONALIZACIÓN EXCLUSIVA DE MILENA
========================================================= */

/*
  Todas las fotografías están dentro de:
  assets/milena/

  Todas utilizan extensión .jpeg.
*/

const RUTA_MILENA = "assets/milena";

function crearFotoMilena(archivo, descripcion) {
  return {
    url: `${RUTA_MILENA}/${archivo}`,
    descripcion
  };
}

function establecerRegaloMilena(dia, titulo, texto, tipoContenido) {
  regalos.milena[dia] = {
    titulo,
    elementos: [
      {
        tipo: "texto",
        contenido: texto
      },
      tipoContenido
    ]
  };
}


/* =========================================================
   DÍA 7. TRES LUCES, UNA AMISTAD
   NOCHE DE LAS VELITAS · MILENA
========================================================= */

regalos.milena[7] = {
  titulo: "Tres luces para nuestra historia",

  elementos: [

    {
      tipo: "velitas",

      subtitulo: "7 DE DICIEMBRE · NOCHE DE LAS VELITAS",

      titulo: "Tres luces, tres deseos",

      introduccion:
        "Hay amistades que terminan siendo parte importante de nuestra historia. Hoy quiero dedicarte tres pequeños deseos.",

      deseos: [

        {
          titulo: "Por todo lo que hemos vivido",
          texto:
            "Que nunca perdamos la capacidad de recordar con una sonrisa todo lo que comenzó en primer semestre. Hemos cambiado bastante desde entonces, y qué bonito haber coincidido en el camino."
        },

        {
          titulo: "Por todo lo que viene",
          texto:
            "Que se cumplan tus proyectos, que alcances tus metas y que nunca te falten fuerzas para afrontar lo que venga. Te esperan muchas cosas buenas."
        },

        {
          titulo: "Por nuestra amistad",
          texto:
            "Que sigamos acumulando historias, conversaciones, risas y anécdotas que algún día recordemos diciendo: ¿te acuerdas de cuando...? Ojalá esta amistad nos acompañe durante muchos años."
        }

      ],

      tituloFinal: "Un último deseo...",

      mensajeFinal:
        "Que esta noche esté llena de tranquilidad, alegría y buenos momentos. Gracias por ser parte de tantos capítulos de mi vida. Espero que la vida nos permita compartir muchos más.",

      firma:
        "Feliz Día de las Velitas, Milena. ✨"

    }

  ]
};



/* =========================================================
   10. ELEMENTOS DINÁMICOS DE LOS REGALOS
========================================================= */

function crearElemento(tag, clase, contenido) {

  const elemento = document.createElement(tag);

  if (clase) {
    elemento.className = clase;
  }

  if (contenido !== undefined) {
    elemento.textContent = contenido;
  }

  return elemento;
}


function crearReproductor(enlace, tipo) {

  try {

    const url = new URL(enlace);

    if (url.protocol !== "https:") {
      throw new Error("Solo se permiten enlaces HTTPS.");
    }

    let direccion = "";

    const esYouTube =
      url.hostname === "youtube.com" ||
      url.hostname === "www.youtube.com" ||
      url.hostname === "m.youtube.com" ||
      url.hostname === "youtu.be";

    if (esYouTube) {

      let videoId = "";

      if (url.hostname === "youtu.be") {
        videoId = url.pathname.split("/")[1] || "";
      }

      else if (url.pathname === "/watch") {
        videoId = url.searchParams.get("v") || "";
      }

      else if (
        url.pathname.startsWith("/embed/") ||
        url.pathname.startsWith("/shorts/")
      ) {
        videoId = url.pathname.split("/")[2] || "";
      }

      if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
        throw new Error("El identificador de YouTube no es válido.");
      }

      direccion =
        `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;

    }

    else if (
      tipo === "cancion" &&
      url.hostname === "open.spotify.com" &&
      url.pathname.startsWith("/embed/")
    ) {

      direccion = url.href;

    }

    else {
      throw new Error("Proveedor de contenido no compatible.");
    }

    const reproductor = document.createElement("iframe");

    reproductor.src = direccion;

    reproductor.title =
      tipo === "video"
        ? "Video de la sorpresa"
        : "Canción de la sorpresa";

    reproductor.className =
      tipo === "video"
        ? "gift-media video"
        : "gift-media";

    reproductor.allow =
      "autoplay; encrypted-media; picture-in-picture";

    reproductor.allowFullscreen = true;
    reproductor.loading = "lazy";

    if (tipo === "cancion") {
      reproductor.height = "152";
    }

    return reproductor;

  }

  catch (error) {

    console.warn("Error al crear reproductor:", error);

    return crearElemento(
      "p",
      "gift-text",
      "No pudimos cargar este contenido. Comprueba el enlace."
    );

  }

}



/* =========================================================
   11. RENDERIZADOR DE ELEMENTOS
========================================================= */


/* ---------------------------------------------------------
   EXPERIENCIA INTERACTIVA: DÍA DE LAS VELITAS
--------------------------------------------------------- */

function crearExperienciaVelitas(elemento) {

  // Agregar estilos una sola vez
  if (!document.getElementById("estilos-velitas")) {

    const estilos = document.createElement("style");
    estilos.id = "estilos-velitas";

    estilos.textContent = `
      .velitas-experiencia {
        width: 100%;
        box-sizing: border-box;
        padding: 28px 16px;
        margin: 20px 0;
        overflow: hidden;
        text-align: center;
        color: #f8edf8;
        border-radius: 22px;
        background:
          radial-gradient(ellipse at 50% 25%, rgba(151, 105, 178, .25), transparent 65%),
          linear-gradient(160deg, #171321, #24172e 65%, #171321);
        border: 1px solid rgba(220, 190, 235, .2);
        box-shadow: 0 12px 35px rgba(0, 0, 0, .2);
      }

      .velitas-superior {
        color: #e7c98d;
        font-size: .72rem;
        letter-spacing: 3px;
        text-transform: uppercase;
        margin-bottom: 12px;
      }

      .velitas-titulo {
        color: #fff5ff;
        font-family: inherit;
        font-size: clamp(1.5rem, 5vw, 2rem);
        margin: 0 0 12px;
      }

      .velitas-intro {
        max-width: 440px;
        margin: 0 auto 25px;
        color: #e2d6e8;
        line-height: 1.65;
        font-size: .95rem;
      }

      .velitas-instruccion {
        color: #d9bde7;
        font-size: .82rem;
        margin-bottom: 25px;
      }

      .velitas-escenario {
        display: flex;
        justify-content: center;
        align-items: flex-end;
        gap: clamp(14px, 5vw, 32px);
        padding: 15px 0 25px;
      }

      .velita-boton {
        appearance: none;
        border: 0;
        background: transparent;
        padding: 8px 5px;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        color: #eadced;
        min-width: 65px;
        transition: transform .25s ease, opacity .25s ease;
      }

      .velita-boton:disabled {
        cursor: default;
        opacity: .55;
      }

      .velita-boton:not(:disabled):hover {
        transform: translateY(-5px);
      }

      .velita-boton:focus-visible {
        outline: 2px solid #f2d69b;
        outline-offset: 5px;
        border-radius: 12px;
      }

      .velita-figura {
        position: relative;
        width: 43px;
        height: 91px;
        display: flex;
        justify-content: center;
        align-items: flex-end;
      }

      .velita-llama {
        position: absolute;
        top: -3px;
        width: 17px;
        height: 25px;
        opacity: 0;
        transform: scale(.2);
        border-radius: 70% 30% 60% 40%;
        background: linear-gradient(to top, #ff9b39, #ffe9a3 75%);
        box-shadow: 0 0 12px #ffbd59, 0 0 28px rgba(255, 174, 72, .7);
        transition: opacity .5s ease, transform .5s ease;
        transform-origin: bottom center;
      }

      .velita-llama::after {
        content: "";
        position: absolute;
        width: 7px;
        height: 12px;
        left: 5px;
        top: 7px;
        border-radius: 50%;
        background: #fff9dc;
      }

      .velita-cuerpo {
        width: 39px;
        height: 67px;
        position: relative;
        border-radius: 7px 7px 5px 5px;
        background: linear-gradient(90deg, #a98ac2, #e6cce9 48%, #9b78b3);
        box-shadow: inset 0 -5px 9px rgba(69, 39, 83, .2);
      }

      .velita-cuerpo::before {
        content: "";
        position: absolute;
        top: -3px;
        left: 0;
        width: 100%;
        height: 8px;
        border-radius: 50%;
        background: #e9d7ed;
      }

      .velita-cuerpo::after {
        content: "";
        position: absolute;
        top: -8px;
        left: 18px;
        width: 3px;
        height: 9px;
        border-radius: 3px;
        background: #554052;
      }

      .velita-boton.encendida .velita-llama {
        opacity: 1;
        transform: scale(1);
        animation: velita-bailar 1.5s ease-in-out infinite alternate;
      }

      .velita-boton.encendida {
        opacity: 1;
      }

      .velita-numero {
        font-size: .75rem;
        letter-spacing: 1px;
        color: #e5c8ed;
      }

      .velitas-deseo {
        display: none;
        max-width: 430px;
        margin: 8px auto 18px;
        padding: 19px 17px;
        border: 1px solid rgba(228, 194, 147, .25);
        border-radius: 15px;
        background: rgba(255, 255, 255, .055);
        animation: velita-aparecer .7s ease both;
      }

      .velitas-deseo.visible {
        display: block;
      }

      .velitas-deseo-titulo {
        color: #e9c995;
        font-size: .78rem;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin: 0 0 10px;
      }

      .velitas-deseo-texto {
        color: #fff4ff;
        font-size: .96rem;
        line-height: 1.7;
        margin: 0;
      }

      .velitas-progreso {
        color: #cbb5d5;
        font-size: .75rem;
        margin: 15px 0 0;
      }

      .velitas-final {
        display: none;
        margin: 25px auto 0;
        max-width: 440px;
        padding-top: 20px;
        border-top: 1px solid rgba(230, 201, 141, .3);
        animation: velita-aparecer 1.2s ease both;
      }

      .velitas-final.visible {
        display: block;
      }

      .velitas-final-titulo {
        color: #edce99;
        font-size: .8rem;
        letter-spacing: 2px;
        text-transform: uppercase;
        margin-bottom: 13px;
      }

      .velitas-final-texto {
        color: #fff5ff;
        font-size: 1.02rem;
        line-height: 1.8;
        margin: 0;
      }

      .velitas-firma {
        color: #e5c0ed;
        margin-top: 16px;
        font-size: .9rem;
      }

      @keyframes velita-bailar {
        from { transform: rotate(-5deg) scale(1); }
        to { transform: rotate(5deg) scale(1.08); }
      }

      @keyframes velita-aparecer {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @media (max-width: 380px) {
        .velitas-experiencia {
          padding: 24px 10px;
        }

        .velita-figura {
          transform: scale(.9);
        }

        .velitas-escenario {
          gap: 9px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .velita-boton,
        .velitas-deseo,
        .velitas-final,
        .velita-llama {
          animation: none !important;
          transition: none !important;
        }
      }
    `;

    document.head.appendChild(estilos);
  }


  // Contenedor principal
  const contenedor = document.createElement("section");
  contenedor.className = "velitas-experiencia";

  // Encabezado
  const superior = crearElemento(
    "div",
    "velitas-superior",
    elemento.subtitulo || "7 DE DICIEMBRE · NOCHE DE LAS VELITAS"
  );

  const titulo = crearElemento(
    "h2",
    "velitas-titulo",
    elemento.titulo || "Una luz por nosotros"
  );

  const introduccion = crearElemento(
    "p",
    "velitas-intro",
    elemento.introduccion ||
    "Esta noche quiero compartir contigo tres pequeños deseos. Enciende cada velita para descubrirlos."
  );

  const instruccion = crearElemento(
    "p",
    "velitas-instruccion",
    "Toca la primera velita para comenzar."
  );

  contenedor.appendChild(superior);
  contenedor.appendChild(titulo);
  contenedor.appendChild(introduccion);
  contenedor.appendChild(instruccion);


  // Escenario de las tres velitas
  const escenario = document.createElement("div");
  escenario.className = "velitas-escenario";

  // Área donde aparece cada deseo
  const areaDeseo = document.createElement("div");
  areaDeseo.className = "velitas-deseo";
  areaDeseo.setAttribute("aria-live", "polite");

  const deseoTitulo = crearElemento(
    "h3",
    "velitas-deseo-titulo",
    ""
  );

  const deseoTexto = crearElemento(
    "p",
    "velitas-deseo-texto",
    ""
  );

  areaDeseo.appendChild(deseoTitulo);
  areaDeseo.appendChild(deseoTexto);


  // Indicador de progreso
  const progreso = crearElemento(
    "p",
    "velitas-progreso",
    "0 de 3 velitas encendidas"
  );


  // Mensaje final
  const final = document.createElement("div");
  final.className = "velitas-final";
  final.setAttribute("aria-live", "polite");

  const finalTitulo = crearElemento(
    "div",
    "velitas-final-titulo",
    elemento.tituloFinal || "Un último deseo"
  );

  const finalTexto = crearElemento(
    "p",
    "velitas-final-texto",
    elemento.mensajeFinal || ""
  );

  const firma = crearElemento(
    "p",
    "velitas-firma",
    elemento.firma || "Feliz Noche de las Velitas, Cata. 💜"
  );

  final.appendChild(finalTitulo);
  final.appendChild(finalTexto);
  final.appendChild(firma);


  // Deseos configurados
  const deseos = elemento.deseos || [];

  let encendidas = 0;

  deseos.slice(0, 3).forEach((deseo, indice) => {

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "velita-boton";
    boton.disabled = indice !== 0;
    boton.setAttribute("aria-label", `Encender velita ${indice + 1}`);
    boton.setAttribute("aria-pressed", "false");

    const figura = document.createElement("span");
    figura.className = "velita-figura";
    figura.setAttribute("aria-hidden", "true");

    const llama = document.createElement("span");
    llama.className = "velita-llama";

    const cuerpo = document.createElement("span");
    cuerpo.className = "velita-cuerpo";

    figura.appendChild(llama);
    figura.appendChild(cuerpo);

    const numero = crearElemento(
      "span",
      "velita-numero",
      `VELITA ${indice + 1}`
    );

    boton.appendChild(figura);
    boton.appendChild(numero);

    boton.addEventListener("click", () => {

      if (indice !== encendidas) return;

      boton.classList.add("encendida");
      boton.disabled = true;
      boton.setAttribute("aria-pressed", "true");

      // Revelar el deseo correspondiente
      deseoTitulo.textContent = deseo.titulo || `Deseo ${indice + 1}`;
      deseoTexto.textContent = deseo.texto || "";

      areaDeseo.classList.remove("visible");

      // Reiniciar animación de entrada
      void areaDeseo.offsetWidth;

      areaDeseo.classList.add("visible");

      encendidas++;

      progreso.textContent =
        `${encendidas} de 3 velitas encendidas`;

      if (encendidas < 3) {

        instruccion.textContent =
          "Hay otro deseo esperando. Enciende la siguiente velita.";

        // Habilitar la siguiente vela
        const siguiente = escenario.children[encendidas];

        if (siguiente) {
          siguiente.disabled = false;
        }

      } else {

        instruccion.textContent =
          "Las tres luces ya están encendidas.";

        final.classList.add("visible");

        progreso.textContent =
          "Tres velitas, tres deseos y una noche especial.";

        final.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });

      }

    });

    escenario.appendChild(boton);

  });


  contenedor.appendChild(escenario);
  contenedor.appendChild(areaDeseo);
  contenedor.appendChild(progreso);
  contenedor.appendChild(final);

  return contenedor;
}


/* ---------------------------------------------------------
   RENDERIZADOR GENERAL
--------------------------------------------------------- */

function renderizarElemento(elemento) {

  switch (elemento.tipo) {

    case "carta": {

      const carta = crearElemento(
        "div",
        "gift-letter",
        elemento.contenido
      );

      return carta;

    }


    case "texto": {

      return crearElemento(
        "p",
        "gift-text",
        elemento.contenido
      );

    }


    case "encabezado": {

      return crearElemento(
        "h3",
        "gift-heading",
        elemento.contenido
      );

    }


    case "cita": {

      return crearElemento(
        "blockquote",
        "gift-quote",
        elemento.contenido
      );

    }


    case "foto": {

      const imagen = document.createElement("img");

      imagen.src = elemento.contenido;
      imagen.alt =
        elemento.descripcion || "Fotografía de la sorpresa";

      imagen.className = "gift-photo";
      imagen.loading = "lazy";

      imagen.addEventListener("error", () => {
        imagen.alt = "No se pudo cargar esta fotografía.";
        imagen.hidden = true;
      });

      return imagen;

    }


    case "galeria": {

      const galeria = crearElemento("div", "gift-gallery");

      elemento.fotos.forEach(foto => {

        const imagen = document.createElement("img");

        imagen.src = foto.url;
        imagen.alt = foto.descripcion || "Fotografía de la galería";
        imagen.loading = "lazy";

        imagen.addEventListener("error", () => {
          imagen.hidden = true;
        });

        galeria.appendChild(imagen);

      });

      return galeria;

    }


    case "cancion": {

      return crearReproductor(
        elemento.contenido,
        "cancion"
      );

    }


    case "video": {

      return crearReproductor(
        elemento.contenido,
        "video"
      );

    }


    case "cupon": {

      const cupon = crearElemento("div", "gift-coupon");

      const titulo = crearElemento(
        "h3",
        "",
        elemento.contenido
      );

      const descripcion = crearElemento(
        "p",
        "",
        elemento.descripcion || ""
      );

      cupon.appendChild(titulo);
      cupon.appendChild(descripcion);

      if (elemento.nota) {

        cupon.appendChild(
          crearElemento("small", "", elemento.nota)
        );

      }

      return cupon;

    }


    case "enlace": {

      try {

        const url = new URL(elemento.contenido);

        if (url.protocol !== "https:") {
          throw new Error("Enlace no seguro.");
        }

        const enlace = document.createElement("a");

        enlace.href = url.href;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";

        enlace.className = "gift-link";
        enlace.textContent =
          elemento.texto || "Descubrir sorpresa →";

        return enlace;

      }

      catch (error) {

        console.warn("Enlace inválido:", error);

        return crearElemento(
          "p",
          "gift-text",
          "Este enlace no está disponible."
        );

      }

    }


    /* NUEVO TIPO DE ELEMENTO */

    case "velitas": {

      return crearExperienciaVelitas(elemento);

    }


    default: {

      console.warn(
        "Tipo de regalo desconocido:",
        elemento.tipo
      );

      return null;

    }

  }

}



/* =========================================================
   12. APERTURA DE REGALOS
   Experiencia cinematográfica · Apertura y cierre
========================================================= */

let modalAnterior = null;
let modalEnCierre = false;
let temporizadorCierreModal = null;


/* ---------------------------------------------------------
   ABRIR REGALO
--------------------------------------------------------- */

function abrirSorpresa(dia) {

  // 1. Obtener el regalo correspondiente.
  const regalo = regalos[destinataria]?.[dia];

  // 2. Validar disponibilidad.
  if (!regalo) {
    mostrarNotificacion(
      "Esta sorpresa todavía no está disponible."
    );
    return;
  }

  // 3. Validar fecha de desbloqueo.
  if (!diaDesbloqueado(dia)) {
    mostrarNotificacion(
      "Todavía no ha llegado el día de esta sorpresa."
    );
    return;
  }

  // 4. Evitar aperturas duplicadas.
  if (!modal.hidden) return;

  // 5. Limpiar cualquier cierre pendiente.
  if (temporizadorCierreModal !== null) {
    window.clearTimeout(temporizadorCierreModal);
    temporizadorCierreModal = null;
  }

  modalEnCierre = false;

  // 6. Preparar encabezado.
  modalDay.textContent =
    `DÍA ${dia} · DICIEMBRE 2026`;

  modalTitle.textContent = regalo.titulo;

  // 7. Limpiar contenido anterior.
  modalBody.replaceChildren();

  // 8. Renderizar contenido del regalo.
  regalo.elementos.forEach(elemento => {

    const nodo = renderizarElemento(elemento);

    if (nodo) {
      modalBody.appendChild(nodo);
    }

  });

  // 9. Preparar mensaje final.
  if (modalFooterMessage) {
    modalFooterMessage.textContent =
      persona.mensajeFinal;
  }

  // 10. Guardar elemento que tenía el foco.
  modalAnterior = document.activeElement;

  // 11. Reiniciar estados visuales.
  modal.classList.remove(
    "is-opening",
    "is-closing"
  );

  // 12. Mostrar modal.
  modal.hidden = false;

  document.body.style.overflow = "hidden";

  // 13. Reiniciar desplazamiento.
  modal.scrollTop = 0;

  if (modalContent) {
    modalContent.scrollTop = 0;
  }

  modalBody.scrollTop = 0;

  // 14. Activar animación de apertura.
  requestAnimationFrame(() => {
    modal.classList.add("is-opening");
  });

  // 15. Llevar el foco al botón de cierre.
  closeModalButton.focus();

}


/* ---------------------------------------------------------
   CERRAR REGALO
--------------------------------------------------------- */

function cerrarSorpresa() {

  // 1. Evitar cierres innecesarios o duplicados.
  if (modal.hidden || modalEnCierre) return;

  modalEnCierre = true;

  // 2. Detener contenido multimedia.
  modalBody.querySelectorAll("iframe").forEach(iframe => {
    iframe.src = "about:blank";
  });

  // 3. Iniciar animación de cierre.
  modal.classList.remove("is-opening");
  modal.classList.add("is-closing");

  // 4. Esperar a que termine la transición.
  temporizadorCierreModal = window.setTimeout(() => {

    // 5. Ocultar modal.
    modal.hidden = true;

    // 6. Limpiar clases de animación.
    modal.classList.remove(
      "is-opening",
      "is-closing"
    );

    // 7. Restaurar desplazamiento de la página.
    document.body.style.overflow = "";

    // 8. Liberar estado de cierre.
    modalEnCierre = false;
    temporizadorCierreModal = null;

    // 9. Devolver el foco al elemento anterior.
    if (
      modalAnterior &&
      typeof modalAnterior.focus === "function"
    ) {
      modalAnterior.focus();
    }

    modalAnterior = null;

  }, 240);

}

/* =========================================================
   13. EVENTOS DEL MODAL
========================================================= */

closeModalButton.addEventListener(
  "click",
  cerrarSorpresa
);

modal.addEventListener("click", evento => {

  if (
    evento.target === modal ||
    evento.target.classList.contains("modal-backdrop")
  ) {
    cerrarSorpresa();
  }

});


document.addEventListener("keydown", evento => {

  if (modal.hidden) return;

  if (evento.key === "Escape") {
    cerrarSorpresa();
  }

  // Mantener el foco dentro de la ventana.
  if (evento.key === "Tab") {

    const controles = modal.querySelectorAll(
      'button:not([disabled]), a[href], iframe'
    );

    if (!controles.length) return;

    const primero = controles[0];
    const ultimo = controles[controles.length - 1];

    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    }

    else if (
      !evento.shiftKey &&
      document.activeElement === ultimo
    ) {
      evento.preventDefault();
      primero.focus();
    }

  }

});



/* =========================================================
   14. CREACIÓN DE LAS 31 PUERTAS
========================================================= */

function construirCalendario() {

  calendar.replaceChildren();

  for (let dia = 1; dia <= CONFIG.dias; dia++) {

    const puerta = document.createElement("button");

    puerta.type = "button";
    puerta.className = "door";

    if (dia === 25 || dia === 31) {
      puerta.classList.add("door-special");
      puerta.setAttribute(
        "aria-label",
        dia === 25 ? "Día 25, especial de Navidad" : "Día 31, cierre de año"
      );
    } else {
      puerta.setAttribute(
        "aria-label",
        `Día ${dia} de diciembre`
      );
    }

    puerta.textContent = dia;

    const disponible = diaDesbloqueado(dia);

    puerta.disabled = !disponible;

    if (disponible) {

      puerta.addEventListener("click", () => {
        abrirSorpresa(dia);
      });

    } else {

      puerta.setAttribute(
        "aria-label",
        `Día ${dia}, todavía bloqueado`
      );

    }

    calendar.appendChild(puerta);

  }

}

construirCalendario();


/* =========================================================
   14B. ENTRADA ANIMADA DE LAS PUERTAS
========================================================= */

function animarEntradaCalendario() {

  const puertas = calendar.querySelectorAll(".door");

  puertas.forEach((puerta, indice) => {

    puerta.style.setProperty("--door-index", indice);
    puerta.classList.add("door-reveal");

  });

}

animarEntradaCalendario();


/* =========================================================
   15. BARRA DE PROGRESO
========================================================= */

function actualizarProgreso() {

  const desbloqueados = Array.from(
    { length: CONFIG.dias },
    (_, indice) => indice + 1
  ).filter(dia => diaDesbloqueado(dia)).length;

  const porcentaje =
    (desbloqueados / CONFIG.dias) * 100;

  if (progressFill) {
    progressFill.style.width = `${porcentaje}%`;
  }

  if (progressCount) {
    progressCount.textContent =
      `${desbloqueados} de ${CONFIG.dias} días`;
  }

  if (progressBar) {

    progressBar.setAttribute(
      "aria-valuenow",
      String(desbloqueados)
    );

  }

  if (progressLabel) {

    progressLabel.textContent =
      desbloqueados === 31
        ? "¡Has completado el calendario!"
        : "Tu recorrido";

  }

}


/* =========================================================
   16. MÚSICA AMBIENTAL
========================================================= */

let musicaActiva = false;

function detenerMusica() {

  musicContainer.replaceChildren();

  musicaActiva = false;

  musicButton.setAttribute("aria-pressed", "false");

  musicButtonText.textContent = "Activar música";

  musicStatus.textContent =
    "La música está detenida. Puedes volver a escucharla cuando quieras.";

}


function activarMusica() {

  const videoId = persona.soundtrack;

  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {

    musicStatus.textContent =
      "No se encontró una banda sonora válida.";

    return;

  }

  const reproductor = document.createElement("iframe");

  reproductor.src =
    `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&controls=1&rel=0`;

  reproductor.title =
    `Banda sonora de ${persona.nombre}`;

  reproductor.width = "100%";
  reproductor.height = "180";

  reproductor.allow =
    "autoplay; encrypted-media; picture-in-picture";

  reproductor.allowFullscreen = true;
  reproductor.loading = "lazy";

  musicContainer.replaceChildren(reproductor);

  musicaActiva = true;

  musicButton.setAttribute("aria-pressed", "true");

  musicButtonText.textContent = "Detener música";

  musicStatus.textContent =
    "Tu banda sonora está lista para acompañarte.";

}


musicButton.addEventListener("click", () => {

  if (musicaActiva) {
    detenerMusica();
  }

  else {
    activarMusica();
  }

});


/* =========================================================
   17. MOSTRAR Y OCULTAR CONTRASEÑA
========================================================= */

togglePassword.addEventListener("click", () => {

  const mostrar = passwordInput.type === "password";

  passwordInput.type = mostrar ? "text" : "password";

  togglePassword.setAttribute(
    "aria-pressed",
    String(mostrar)
  );

  togglePassword.setAttribute(
    "aria-label",
    mostrar
      ? "Ocultar contraseña"
      : "Mostrar contraseña"
  );

});


/* =========================================================
   18. NOTIFICACIONES
========================================================= */

let temporizadorNotificacion = null;

function mostrarNotificacion(mensaje) {

  if (!notification) return;

  notification.textContent = mensaje;

  notification.hidden = false;

  if (temporizadorNotificacion) {
    clearTimeout(temporizadorNotificacion);
  }

  temporizadorNotificacion = setTimeout(() => {
    notification.hidden = true;
  }, 3500);

}


/* =========================================================
   19. ACTUALIZACIÓN DE FECHAS
========================================================= */

let fechaVista = JSON.stringify(obtenerFechaColombia());

function revisarFecha() {
  const hoy = JSON.stringify(obtenerFechaColombia());

  if (hoy !== fechaVista) {
    fechaVista = hoy;
    construirCalendario();
    actualizarProgreso();
  }

  revisarCelebracionPorFecha();
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) revisarFecha();
});

setInterval(revisarFecha, 15000);



/* =========================================================
   20. CELEBRACIONES ESPECIALES: NAVIDAD Y AÑO NUEVO
   Experiencia personalizada · 2026–2027
========================================================= */

/* ---------------------------------------------------------
   20.1. ESTILOS DE LAS CELEBRACIONES
--------------------------------------------------------- */

const estilosCelebracion = document.createElement("style");

estilosCelebracion.textContent = `
  .celebration-overlay {
    position: fixed;
    inset: 0;
    z-index: 99999;
    display: grid;
    place-items: center;
    padding: 22px;
    overflow: hidden;
    color: #fff8ef;
    background: radial-gradient(circle at 50% 35%, #68465f 0%, #17101f 72%);
    animation: celebrationFade .8s ease both;
  }

  .celebration-overlay.new-year {
    background: radial-gradient(circle at 50% 35%, #354a76 0%, #080d20 72%);
  }

  .celebration-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }

  .celebration-card {
    position: relative;
    z-index: 2;
    width: min(560px, 100%);
    max-height: 90vh;
    overflow-y: auto;
    padding: 38px 28px;
    text-align: center;
    border: 1px solid rgba(255,255,255,.28);
    border-radius: 24px;
    background: rgba(255,255,255,.10);
    box-shadow: 0 25px 90px rgba(0,0,0,.35);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    animation: celebrationRise 1s cubic-bezier(.2,.8,.2,1) both;
  }

  .celebration-ornament {
    margin: 0 0 20px;
    color: #f5d9a8;
    font-size: 23px;
    letter-spacing: .45em;
  }

  .celebration-kicker {
    margin: 0 0 16px;
    letter-spacing: .22em;
    font-size: 10px;
    text-transform: uppercase;
    opacity: .85;
  }

  .celebration-title {
    margin: 0 0 22px;
    font-family: Georgia, serif;
    font-size: clamp(38px, 10vw, 68px);
    line-height: 1.05;
    font-weight: 400;
  }

  .celebration-divider {
    width: 55px;
    height: 1px;
    margin: 0 auto 24px;
    background: rgba(255,255,255,.55);
  }

  .celebration-message {
    max-width: 430px;
    margin: 0 auto 18px;
    line-height: 1.8;
    font-size: 15px;
    font-weight: 400;
  }

  .celebration-message.secondary {
    margin-top: 22px;
    font-family: Georgia, serif;
    font-size: 16px;
    font-style: italic;
    opacity: .9;
  }

  .celebration-signature {
    margin: 24px 0 0;
    color: #f5d9a8;
    font-family: Georgia, serif;
    font-size: 14px;
    font-style: italic;
    letter-spacing: .04em;
  }

  .celebration-close {
    margin-top: 28px;
    padding: 12px 25px;
    border: 1px solid rgba(255,255,255,.6);
    border-radius: 999px;
    background: rgba(255,255,255,.13);
    color: #fff8ef;
    cursor: pointer;
    font: inherit;
    font-size: 13px;
    letter-spacing: .04em;
    transition: background .25s ease, transform .25s ease;
  }

  .celebration-close:hover {
    background: rgba(255,255,255,.24);
    transform: translateY(-2px);
  }

  .celebration-close:focus-visible {
    outline: 2px solid #f5d9a8;
    outline-offset: 4px;
  }

  .celebration-sparkle {
    position: absolute;
    z-index: 1;
    color: #f5d9a8;
    pointer-events: none;
    animation: sparkleFloat 3.5s ease-in-out infinite;
  }

  @keyframes celebrationFade {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes celebrationRise {
    from {
      opacity: 0;
      transform: translateY(24px) scale(.96);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes sparkleFloat {
    0%, 100% {
      opacity: 0;
      transform: translateY(12px) scale(.6) rotate(0);
    }
    45% { opacity: .9; }
    70% {
      opacity: .5;
      transform: translateY(-22px) scale(1.1) rotate(45deg);
    }
  }

  @media (max-width: 480px) {
    .celebration-overlay {
      padding: 14px;
    }

    .celebration-card {
      padding: 32px 21px;
      border-radius: 20px;
    }

    .celebration-message {
      font-size: 14px;
      line-height: 1.75;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .celebration-overlay,
    .celebration-card,
    .celebration-sparkle,
    .celebration-close {
      animation: none !important;
      transition: none !important;
    }
  }
`;

document.head.appendChild(estilosCelebracion);


/* ---------------------------------------------------------
   20.2. CONTROL GENERAL
--------------------------------------------------------- */

let celebracionActiva = false;
let animacionFuegos = null;

const celebracionesVistas = new Set();


/* ---------------------------------------------------------
   20.3. FUEGOS ARTIFICIALES
--------------------------------------------------------- */

function crearFuegosArtificiales(canvas) {
  const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (movimientoReducido) return () => {};

  const contexto = canvas.getContext("2d");
  if (!contexto) return () => {};

  const escala = Math.min(window.devicePixelRatio || 1, 2);

  let ancho = window.innerWidth;
  let alto = window.innerHeight;

  let activo = true;
  let cuadros = 0;

  const particulas = [];

  const colores = [
    "#f7d794",
    "#f5b7c8",
    "#d8c4ff",
    "#ffffff",
    "#a9d8ff",
    "#f3a683"
  ];

  function ajustarCanvas() {
    ancho = window.innerWidth;
    alto = window.innerHeight;

    canvas.width = Math.floor(ancho * escala);
    canvas.height = Math.floor(alto * escala);

    canvas.style.width = `${ancho}px`;
    canvas.style.height = `${alto}px`;

    contexto.setTransform(escala, 0, 0, escala, 0, 0);
  }

  ajustarCanvas();

  window.addEventListener("resize", ajustarCanvas);

  function lanzarExplosion() {
    const x = Math.random() * ancho;
    const y = alto * (0.15 + Math.random() * 0.45);

    const color = colores[
      Math.floor(Math.random() * colores.length)
    ];

    const cantidad = 65;

    for (let i = 0; i < cantidad; i++) {
      const angulo = (Math.PI * 2 * i) / cantidad;
      const velocidad = 1 + Math.random() * 3.5;

      particulas.push({
        x,
        y,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad,
        vida: 65 + Math.random() * 40,
        vidaMaxima: 105,
        radio: 1 + Math.random() * 2,
        color
      });
    }
  }

  function dibujar() {
    if (!activo) return;

    contexto.clearRect(0, 0, ancho, alto);

    cuadros++;

    if (cuadros % 38 === 0) {
      lanzarExplosion();
    }

    for (let i = particulas.length - 1; i >= 0; i--) {
      const p = particulas[i];

      p.x += p.vx;
      p.y += p.vy;

      p.vy += 0.018;
      p.vx *= 0.992;
      p.vy *= 0.992;

      p.vida--;

      contexto.globalAlpha = Math.max(
        0,
        p.vida / p.vidaMaxima
      );

      contexto.fillStyle = p.color;

      contexto.beginPath();
      contexto.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
      contexto.fill();

      if (p.vida <= 0) {
        particulas.splice(i, 1);
      }
    }

    contexto.globalAlpha = 1;

    animacionFuegos = requestAnimationFrame(dibujar);
  }

  lanzarExplosion();
  lanzarExplosion();

  dibujar();

  return () => {
    activo = false;

    if (animacionFuegos) {
      cancelAnimationFrame(animacionFuegos);
    }

    animacionFuegos = null;

    window.removeEventListener("resize", ajustarCanvas);

    contexto.clearRect(0, 0, ancho, alto);
  };
}


/* ---------------------------------------------------------
   20.4. MENSAJES PERSONALIZADOS
--------------------------------------------------------- */

const mensajesCelebracion = {
  milena: {
    navidad: {
      principal:
        "Milena, después de tantos semestres, conversaciones y momentos compartidos, me alegra poder decir que la universidad también me dejó una amistad como la tuya. Espero que esta Navidad esté llena de tranquilidad, cariño y tiempo con las personas que quieres.",

      secundario:
        "Que nunca nos falten motivos para recordar lo que hemos vivido y para seguir construyendo nuevas historias."
    },

    "ano-nuevo": {
      principal:
        "Milena, comienza otro año y seguramente vendrán nuevos retos, cambios y muchas cosas por resolver. Me alegra que nuestros caminos se hayan cruzado desde aquel primer semestre. Te deseo un año lleno de oportunidades, aprendizajes y momentos que valga la pena recordar.",

      secundario:
        "Ojalá el futuro nos siga encontrando con muchas historias que contar."
    }
  },

  laura: {
    navidad: {
      principal:
        "Laura, espero que esta Navidad te regale días tranquilos, momentos bonitos y tiempo para disfrutar de las personas y las cosas que quieres. Gracias por las conversaciones, las películas, los planes y todos esos pequeños momentos que terminan convirtiéndose en recuerdos.",

      secundario:
        "Todavía quedan películas por ver, planes por cumplir y muchas historias pendientes. Feliz Navidad."
    },

    "ano-nuevo": {
      principal:
        "Laura, otro año comienza y con él llegan nuevas oportunidades para vivir cosas distintas. Espero que este año venga cargado de buenas noticias, proyectos que te emocionen y momentos que te hagan feliz.",

      secundario:
        "Que no nos falten las películas, los parches y esos planes que siempre terminan siendo mejores de lo esperado. Y, por supuesto, que Pater y Arthur sigan siendo parte de las historias."
    }
  },

  luisa: {
    navidad: {
      principal:
        "Cata, quería que esta Navidad también tuviera un pequeño recuerdo de nosotros. Me alegra mucho haberte conocido, compartir conversaciones contigo y descubrir poco a poco esa complicidad que hemos ido construyendo. Espero que hoy estés rodeada de cariño, tranquilidad y cosas bonitas.",

      secundario:
        "Me gusta lo que hemos compartido y me ilusiona pensar en todos esos momentos que todavía podríamos vivir. Feliz Navidad."
    },

    "ano-nuevo": {
      principal:
        "Cata, empieza un año nuevo y me alegra que una parte de este camino haya sido coincidir contigo. Espero que vengan oportunidades, experiencias bonitas y muchos motivos para sonreír. También espero que podamos seguir compartiendo momentos, conversaciones y planes, incluso los que surgen sin organizarlos demasiado.",

      secundario:
        "No sé exactamente qué traerá el futuro, pero sí sé que me gusta la posibilidad de seguir conociéndote y descubrirlo."
    }
  }
};





/* ---------------------------------------------------------
   20.5. CELEBRACIÓN + MINIJUEGO DE CAPTURA DE GENGAR
--------------------------------------------------------- */
/* ---------------------------------------------------------
   20.4.9. GENGAR ACOMPAÑANTE PERMANENTE
--------------------------------------------------------- */

function claveGengarCapturado() {
  return `gengar-capturado-${destinataria}`;
}

function gengarEstaCapturado() {
  try {
    return localStorage.getItem(claveGengarCapturado()) === "true";
  } catch (error) {
    return false;
  }
}

function guardarCapturaGengar() {
  try {
    localStorage.setItem(claveGengarCapturado(), "true");
  } catch (error) {
    console.warn("No se pudo guardar la captura de Gengar.", error);
  }
}

function crearAcompananteGengar() {
  if (!gengarEstaCapturado()) return;

  if (document.querySelector(".gengar-companion")) return;

  const acompanante = document.createElement("div");
  acompanante.className = "gengar-companion";

  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "gengar-companion-button";
  boton.setAttribute("aria-label", "Hablar con Gengar");
  boton.setAttribute("aria-expanded", "false");

  const imagen = document.createElement("img");
  imagen.src = "assets/gengar.gif";
  imagen.alt = "Gengar";
  imagen.draggable = false;

  imagen.onerror = () => {
    console.warn("No se pudo cargar assets/gengar.gif");
  };

  boton.appendChild(imagen);

  const dialogo = document.createElement("div");
  dialogo.className = "gengar-companion-dialog";
  dialogo.setAttribute("role", "status");
  dialogo.setAttribute("aria-live", "polite");

  const mensaje = document.createElement("strong");
  mensaje.textContent = "¡Geng-ge-ge-ge-geng!";

  const subtitulo = document.createElement("span");
  subtitulo.textContent = "(¡Feliz Navidad, humano! 💜)";

  dialogo.append(mensaje, subtitulo);
  acompanante.append(boton, dialogo);

  boton.addEventListener("click", () => {
    const abierto = acompanante.classList.toggle("is-speaking");
    boton.setAttribute("aria-expanded", String(abierto));
  });

  document.body.appendChild(acompanante);
}

/* Restaurar a Gengar cuando se carga el calendario. */

document.addEventListener("DOMContentLoaded", () => {
  crearAcompananteGengar();
});


function mostrarCelebracion(tipo) {
  if (celebracionActiva) return;

  celebracionActiva = true;

  const esNavidad = tipo === "navidad";

  const overlay = document.createElement("section");
  overlay.className = `celebration-overlay${esNavidad ? "" : " new-year"}`;
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute(
    "aria-label",
    esNavidad ? "Celebración de Navidad" : "Celebración de Año Nuevo"
  );

  const canvas = document.createElement("canvas");
  canvas.className = "celebration-canvas";
  overlay.appendChild(canvas);

  const card = document.createElement("div");
  card.className = "celebration-card";

  const ornament = crearElemento(
    "p",
    "celebration-ornament",
    esNavidad ? "✧ ❄ ✧" : "✧ ✦ ✧"
  );

  const kicker = crearElemento(
    "p",
    "celebration-kicker",
    esNavidad
      ? "25 DE DICIEMBRE · UNA NOCHE ESPECIAL"
      : "1 DE ENERO · UN NUEVO COMIENZO"
  );

  const title = crearElemento(
    "h2",
    "celebration-title",
    esNavidad ? "Feliz Navidad" : "Feliz Año Nuevo"
  );

  const divider = crearElemento("div", "celebration-divider", "");

  const mensajesPersona = mensajesCelebracion[destinataria];
  const mensajesTipo = mensajesPersona
    ? mensajesPersona[tipo]
    : null;

  const mensajePrincipal = mensajesTipo
    ? mensajesTipo.principal
    : `${persona.nombre}, espero que esta fecha esté llena de tranquilidad, cariño y momentos bonitos.`;

  const mensajeSecundario = mensajesTipo
    ? mensajesTipo.secundario
    : esNavidad
      ? "Que esta noche esté llena de calma, cariño y momentos que merezcan quedarse."
      : persona.mensajeFinal;

  const message = crearElemento(
    "p",
    "celebration-message",
    mensajePrincipal
  );

  const extra = crearElemento(
    "p",
    "celebration-message secondary",
    mensajeSecundario
  );

  const firma = crearElemento(
    "p",
    "celebration-signature",
    "Con cariño."
  );

  const cerrar = crearElemento(
    "button",
    "celebration-close",
    esNavidad
      ? "Guardar este momento"
      : "Comenzar el nuevo capítulo"
  );

  cerrar.type = "button";

  card.append(ornament, kicker, title, divider);

  if (!esNavidad) {
    card.append(message, extra, firma, cerrar);
  }

const JUEGOS = { luisa: "juego.html", laura: "laura.html", milena: "milena.html" };

if (!esNavidad) {
  const marco = document.createElement("iframe");
  marco.src = JUEGOS[destinataria];
  marco.title = "Juego de año nuevo";
  marco.style.cssText =
    "width:100%;height:calc(90vh - 90px);border:0;border-radius:16px";
  marco.onload = () =>
    marco.contentDocument.querySelector("a")?.parentElement.remove();

  card.style.padding = "8px";
  cerrar.style.marginTop = "8px";
  card.replaceChildren(marco, cerrar);

   
marco.style.height = "calc(90vh - 170px)";

const ver = crearElemento(
  "button",
  "celebration-close",
  "Ver nuestro recap 🎬"
);

ver.type = "button";

ver.onclick = () => {
  const video = document.createElement("video");

  video.src = `assets/videos/${destinataria}.mp4`;
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";

  video.style.cssText = `
    width: 100%;
    max-height: 70vh;
    border-radius: 16px;
    background: #000;
    display: block;
    margin: 15px auto;
  `;

  ver.replaceWith(video);

  video.play().catch(() => {
    console.log("El vídeo está listo para reproducirse.");
  });
};

card.insertBefore(ver, cerrar);
}

   
  overlay.appendChild(card);

  /* Estrellas decorativas */

  for (let i = 0; i < 20; i++) {
    const estrella = crearElemento(
      "span",
      "celebration-sparkle",
      i % 2 ? "✦" : "✧"
    );

    estrella.style.left = `${Math.random() * 96 + 2}%`;
    estrella.style.top = `${Math.random() * 92 + 4}%`;
    estrella.style.animationDelay = `${Math.random() * 2.5}s`;
    estrella.style.fontSize = `${10 + Math.random() * 18}px`;

    overlay.appendChild(estrella);
  }

  /* Insertar modal */

  const overflowAnterior = document.body.style.overflow;

  document.body.appendChild(overlay);
  document.body.style.overflow = "hidden";

  let detenerJuegoNavidad = () => {};

  if (esNavidad) {
    detenerJuegoNavidad = agregarJuegoNavidad(
      card,
      [message, extra, firma, cerrar, ver]
    );
  }

  const detenerFuegos = crearFuegosArtificiales(canvas);

  /* Cierre */

  let cerrando = false;

  function cerrarOverlay() {
    if (cerrando) return;

    cerrando = true;

    detenerJuegoNavidad();
    detenerFuegos();

    overlay.remove();

       document.body.style.overflow = overflowAnterior;
    document.removeEventListener("keydown", manejarTeclado);

    celebracionActiva = false;

    // Mostrar a Gengar si ya fue capturado.
    crearAcompananteGengar();
     
  }

  function manejarTeclado(evento) {
    if (evento.key === "Escape") {
      cerrarOverlay();
    }
  }

  cerrar.addEventListener("click", cerrarOverlay);
  document.addEventListener("keydown", manejarTeclado);

  if (!esNavidad) {
    cerrar.focus();
  }
}


/* ---------------------------------------------------------
   20.5.1. MINIJUEGO: ATRAPA A GENGAR
   Tres lanzamientos. La tercera captura está garantizada.
--------------------------------------------------------- */

function agregarJuegoNavidad(card, elementosOcultos = []) {

  /* -------------------------------------------------------
     MASCOTAS
  ------------------------------------------------------- */

  
const MASCOTAS = {
  luisa: [
    { nombre: "Dobby", imagen: "assets/imagenes/dobby.png" }
  ],
  milena: [
    { nombre: "Ángel", imagen: "assets/imagenes/angel.png" },
    { nombre: "Sol", imagen: "assets/imagenes/sol.png" }
  ],
  laura: [
    { nombre: "Arthur", imagen: "assets/imagenes/arthur.png" }
  ]
};


  const mascotas = MASCOTAS[destinataria] || [];

  const META = 3;

  let capturas = 0;
  let animacion = null;
  let activo = true;
  let lanzando = false;
  let ultimoTiempo = 0;
  let tiempo = 0;

  let ancho = 0;
  let alto = 0;

  let gx = 0;
  let gy = 0;

  let vx = 115;
  let vy = 90;

  let velocidadExtra = 0;

  const temporizadores = [];
  const animaciones = [];

  /*
    IMPORTANTE:
    permitirInactivo permite ejecutar una acción de limpieza
    o revelación aunque el juego ya se haya desactivado.
  */

  function programar(callback, demora, permitirInactivo = false) {
    const id = setTimeout(() => {
      const indice = temporizadores.indexOf(id);

      if (indice !== -1) {
        temporizadores.splice(indice, 1);
      }

      if (activo || permitirInactivo) {
        callback();
      }
    }, demora);

    temporizadores.push(id);

    return id;
  }

  function registrarAnimacion(elemento, fotogramas, opciones) {
    const animacionNueva = elemento.animate(fotogramas, opciones);

    animaciones.push(animacionNueva);

    return animacionNueva;
  }

  /* -------------------------------------------------------
     CONTENEDOR GENERAL
  ------------------------------------------------------- */

  const juego = document.createElement("section");
  juego.className = "gengar-game";

  juego.style.cssText = `
    width:100%;
    max-width:680px;
    margin:20px auto 24px;
    color:#fff;
    font-family:inherit;
    text-align:center;
    position:relative;
    z-index:2;
    box-sizing:border-box;
  `;

  /* -------------------------------------------------------
     INSTRUCCIONES
  ------------------------------------------------------- */

  const instrucciones = document.createElement("p");

  instrucciones.textContent =
  `¡Gengar se robó tu carta de Navidad! ${mascotas.map(m => m.nombre).join(" y ")} ` +
  `${mascotas.length > 1 ? "te están" : "te está"} ayudando a atraparlo.`;

  instrucciones.style.cssText = `
    font-size:15px;
    line-height:1.55;
    margin:0 auto 14px;
    padding:13px 17px;
    border-radius:15px;
    color:#fff;
    font-weight:600;
    text-align:center;
    background:rgba(130,85,160,.22);
    border:1px solid rgba(255,255,255,.16);
    box-sizing:border-box;
  `;

  /* -------------------------------------------------------
     MARCADOR
  ------------------------------------------------------- */

  const marcador = document.createElement("div");

  marcador.style.cssText = `
    display:flex;
    align-items:center;
    justify-content:space-between;
    flex-wrap:wrap;
    gap:10px;
    margin-bottom:12px;
    font-size:13px;
    font-weight:700;
  `;

  const contador = document.createElement("span");
  contador.textContent = `Poké Balls: ${capturas}/${META}`;

  const estado = document.createElement("span");
  estado.textContent = "¡Gengar está libre!";
  estado.style.opacity = ".85";

  marcador.append(contador, estado);

  /* -------------------------------------------------------
     INDICADORES DE LANZAMIENTO
  ------------------------------------------------------- */

  const indicadores = document.createElement("div");

  indicadores.style.cssText = `
    display:flex;
    justify-content:center;
    gap:13px;
    margin:0 auto 14px;
  `;

  const puntos = [];

  for (let i = 0; i < META; i++) {
    const punto = document.createElement("span");

    punto.style.cssText = `
      width:17px;
      height:17px;
      border-radius:50%;
      border:2px solid rgba(255,255,255,.75);
      background:transparent;
      display:block;
      transition:background .25s, transform .25s;
    `;

    puntos.push(punto);
    indicadores.appendChild(punto);
  }

  /* -------------------------------------------------------
     ESCENARIO INDEPENDIENTE
  ------------------------------------------------------- */

  const arena = document.createElement("div");

  arena.style.cssText = `
    position:relative;
    width:100%;
    height:460px;
    min-height:360px;
    max-height:70vh;
    overflow:hidden;
    flex-shrink:0;
    box-sizing:border-box;
    border-radius:22px;
    border:2px solid rgba(255,255,255,.28);

    background:
      radial-gradient(circle at 50% 45%, rgba(135,87,160,.38), transparent 55%),
      radial-gradient(circle at 20% 80%, rgba(75,45,105,.5), transparent 45%),
      linear-gradient(145deg,#21172f,#30213e 55%,#191526);

    box-shadow:
      inset 0 0 45px rgba(0,0,0,.4),
      0 8px 25px rgba(0,0,0,.2);

    touch-action:manipulation;
    user-select:none;
  `;

  /* Estrellas */

  for (let i = 0; i < 22; i++) {
    const estrella = document.createElement("span");

    estrella.textContent = i % 2 ? "✦" : "·";

    estrella.style.cssText = `
      position:absolute;
      left:${Math.random() * 94 + 3}%;
      top:${Math.random() * 90 + 5}%;
      color:rgba(255,255,255,.32);
      font-size:${10 + Math.random() * 15}px;
      pointer-events:none;
    `;

    arena.appendChild(estrella);
  }

  /* -------------------------------------------------------
     MASCOTAS ANIMADAS
  ------------------------------------------------------- */

  const personajes = mascotas.map((mascota, indice) => {
    const elemento = document.createElement("div");

    elemento.style.cssText = `
      position:absolute;
      left:0;
      top:0;
      width:88px;
      height:88px;
      display:flex;
      align-items:center;
      justify-content:center;
      z-index:4;
      pointer-events:none;
      will-change:transform;
      filter:drop-shadow(0 5px 7px rgba(0,0,0,.45));
    `;

    const imagen = document.createElement("img");

    imagen.src = mascota.imagen;
    imagen.alt = mascota.nombre;
    imagen.draggable = false;

    imagen.style.cssText = `
      width:100%;
      height:100%;
      object-fit:contain;
      pointer-events:none;
    `;

    elemento.appendChild(imagen);
    arena.appendChild(elemento);

    return {
      elemento,
      nombre: mascota.nombre,
      x: 35 + indice * 75,
      y: 300,
      velocidad: 80 + Math.random() * 15
    };
  });

  /* -------------------------------------------------------
     GENGAR
  ------------------------------------------------------- */

  const gengar = document.createElement("button");

  gengar.type = "button";
  gengar.setAttribute("aria-label", "Lanzar Poké Ball a Gengar");
  gengar.title = "¡Lanza una Poké Ball!";

  gengar.style.cssText = `
    position:absolute;
    left:0;
    top:0;
    width:100px;
    height:100px;
    padding:0;
    border:0;
    background:transparent;
    display:flex;
    align-items:center;
    justify-content:center;
    cursor:pointer;
    z-index:5;
    touch-action:manipulation;
    -webkit-tap-highlight-color:transparent;
    filter:drop-shadow(0 5px 8px rgba(0,0,0,.5));
    will-change:transform;
  `;

  const imagenGengar = document.createElement("img");

  imagenGengar.src = "assets/gengar.gif";
  imagenGengar.alt = "Gengar";
  imagenGengar.draggable = false;

  imagenGengar.style.cssText = `
    width:100%;
    height:100%;
    object-fit:contain;
    pointer-events:none;
  `;

  gengar.appendChild(imagenGengar);
  arena.appendChild(gengar);

  /* -------------------------------------------------------
     POKÉ BALL
  ------------------------------------------------------- */

  const pokeball = document.createElement("div");

  pokeball.setAttribute("aria-hidden", "true");

  pokeball.style.cssText = `
    position:absolute;
    left:0;
    top:0;
    width:42px;
    height:42px;
    border-radius:50%;
    z-index:8;
    opacity:0;
    pointer-events:none;
    transform:translate(0,0);
    background:
      linear-gradient(
        to bottom,
        #ed343b 0%,
        #ed343b 46%,
        #242424 46%,
        #242424 55%,
        #f4f4f4 55%,
        #f4f4f4 100%
      );
    border:2px solid #202020;
    box-shadow:0 4px 9px rgba(0,0,0,.45);
  `;

  const botonPokeball = document.createElement("span");

  botonPokeball.style.cssText = `
    position:absolute;
    width:13px;
    height:13px;
    left:50%;
    top:50%;
    transform:translate(-50%,-50%);
    border-radius:50%;
    background:#fff;
    border:3px solid #242424;
    box-shadow:inset 0 0 0 2px #d8d8d8;
  `;

  pokeball.appendChild(botonPokeball);
  arena.appendChild(pokeball);

  /* -------------------------------------------------------
     MENSAJE INFERIOR
  ------------------------------------------------------- */

  const pista = document.createElement("p");

  pista.textContent =
    "Toca a Gengar para lanzar una Poké Ball. ¡Tienes tres oportunidades!";

  pista.style.cssText = `
    font-size:13px;
    line-height:1.5;
    margin:14px auto 0;
    padding:12px 15px;
    border-radius:13px;
    color:#fff;
    font-weight:500;
    background:rgba(255,255,255,.08);
    border:1px solid rgba(255,255,255,.12);
    box-sizing:border-box;
  `;

  /* El escenario queda separado de los textos */

  juego.append(
    instrucciones,
    marcador,
    indicadores,
    arena,
    pista
  );

  card.appendChild(juego);

  /* -------------------------------------------------------
     MENSAJES PERSONALIZADOS OCULTOS
  ------------------------------------------------------- */

  elementosOcultos.forEach(elemento => {
    elemento.hidden = true;
    card.appendChild(elemento);
  });

  /* -------------------------------------------------------
     UTILIDADES
  ------------------------------------------------------- */

  function limitar(valor, minimo, maximo) {
    return Math.max(minimo, Math.min(valor, maximo));
  }

  function medirArena() {
    if (!activo || !arena.isConnected) return;

    const rect = arena.getBoundingClientRect();

    ancho = rect.width;
    alto = rect.height;

    if (!ancho || !alto) return;

    gx = limitar(gx, 0, Math.max(0, ancho - 100));
    gy = limitar(gy, 0, Math.max(0, alto - 100));

    personajes.forEach(personaje => {
      personaje.x = limitar(
        personaje.x,
        0,
        Math.max(0, ancho - 88)
      );

      personaje.y = limitar(
        personaje.y,
        0,
        Math.max(0, alto - 88)
      );
    });

    dibujar();
  }

  /* -------------------------------------------------------
     DIBUJAR PERSONAJES
  ------------------------------------------------------- */

  function dibujar() {
     if (personajes.length === 2) {
  const [izq, der] = [...personajes].sort((a, b) => a.x - b.x);

  if (der.x - izq.x < 85 && Math.abs(der.y - izq.y) < 80) {
    izq.x = limitar((izq.x + der.x) / 2 - 42, 0, ancho - 173);
    der.x = izq.x + 85;
  }
}
    gengar.style.transform =
      `translate(${gx}px, ${gy + Math.sin(tiempo * 8) * 5}px)`;

    personajes.forEach(personaje => {
      personaje.elemento.style.transform =
        `translate(${personaje.x}px, ${personaje.y}px)`;
    });
  }

  /* -------------------------------------------------------
     MOVIMIENTO
  ------------------------------------------------------- */

  function actualizar(tiempoActual) {
    if (!activo) return;

    if (!ultimoTiempo) {
      ultimoTiempo = tiempoActual;
    }

    const delta = Math.min(
      (tiempoActual - ultimoTiempo) / 1000,
      0.035
    );

    ultimoTiempo = tiempoActual;
    tiempo += delta;

    if (!ancho || !alto) {
      animacion = requestAnimationFrame(actualizar);
      return;
    }

    if (!lanzando) {

      /* Movimiento de Gengar */

      gx += vx * delta * (1 + velocidadExtra);
      gy += vy * delta * (1 + velocidadExtra);

      if (gx <= 0 || gx >= ancho - 100) {
        vx *= -1;
        gx = limitar(gx, 0, ancho - 100);
      }

      if (gy <= 0 || gy >= alto - 100) {
        vy *= -1;
        gy = limitar(gy, 0, alto - 100);
      }

      if (Math.random() < 0.018) {
        vx += (Math.random() - 0.5) * 65;
        vy += (Math.random() - 0.5) * 65;

        vx = limitar(vx, -175, 175);
        vy = limitar(vy, -145, 145);
      }

      /* Persecución de las mascotas */

      personajes.forEach(personaje => {
        const dx = (gx + 50) - (personaje.x + 44);
if (Math.abs(dx) > 10) personaje.elemento.firstChild.style.transform = dx < 0 ? "scaleX(-1)" : "";
const dy = (gy + 50) - (personaje.y + 44);

        const distancia = Math.sqrt(dx * dx + dy * dy) || 1;

        const direccionX = dx / distancia;
        const direccionY = dy / distancia;

        personaje.x +=
          direccionX * personaje.velocidad * delta;

        personaje.y +=
          direccionY * personaje.velocidad * delta;

        if (distancia < 65) {
          vx += direccionX * 32;
          vy += direccionY * 32;

          vx = limitar(vx, -190, 190);
          vy = limitar(vy, -160, 160);
        }

        personaje.x = limitar(
          personaje.x,
          0,
          Math.max(0, ancho - 88)
        );

        personaje.y = limitar(
          personaje.y,
          0,
          Math.max(0, alto - 88)
        );
      });
    }

    dibujar();

    animacion = requestAnimationFrame(actualizar);
  }

  /* -------------------------------------------------------
     ACTUALIZAR MARCADOR
  ------------------------------------------------------- */

  function actualizarMarcador() {
    contador.textContent = `Poké Balls: ${capturas}/${META}`;

    puntos.forEach((punto, indice) => {
      if (indice < capturas) {
        punto.style.background = "#ef4444";
        punto.style.transform = "scale(1.25)";
      } else {
        punto.style.background = "transparent";
        punto.style.transform = "scale(1)";
      }
    });
  }

  /* -------------------------------------------------------
     REVELAR MENSAJES PERSONALIZADOS
  ------------------------------------------------------- */

  function revelarMensajes() {
    if (!juego.isConnected) return;

    /*
      Detenemos el movimiento, pero permitimos que el
      temporizador de transición termine aunque activo=false.
    */

    activo = false;
    lanzando = false;

    if (animacion) {
      cancelAnimationFrame(animacion);
      animacion = null;
    }

    window.removeEventListener("resize", medirArena);

    juego.style.transition = "opacity .4s ease";
    juego.style.opacity = "0";
    juego.style.pointerEvents = "none";

    programar(() => {
      juego.remove();
const aviso = crearElemento("p", "celebration-message",
  "¡Recuperaste tu carta de Navidad! Y ahora tienes un nuevo compañero: Gengar 👻💜");
card.insertBefore(aviso, elementosOcultos[0]);
      elementosOcultos.forEach(elemento => {
        elemento.hidden = false;
        elemento.style.animation =
          "celebrationReveal .65s ease both";
      });

      const botonCerrar = elementosOcultos.find(
        elemento =>
          elemento.classList.contains("celebration-close")
      );

      if (botonCerrar) {
        botonCerrar.focus();
      }

    }, 450, true);
  }

  /* -------------------------------------------------------
     LANZAR POKÉ BALL
  ------------------------------------------------------- */

  function lanzarPokeball(evento) {
    evento.preventDefault();

    if (!activo || lanzando || capturas >= META) return;

    lanzando = true;
    gengar.disabled = true;

    capturas++;
    actualizarMarcador();

    const lanzamientoActual = capturas;

    estado.textContent =
      lanzamientoActual < META
        ? "¡Poké Ball en camino!"
        : "¡Última oportunidad!";

    pista.textContent =
      lanzamientoActual < META
        ? "¡Vamos! ¿Conseguirás atraparlo?"
        : "¡La última Poké Ball!";

    const inicioX = ancho / 2 - 21;
    const inicioY = alto - 48;

    const destinoX = gx + 50 - 21;
    const destinoY = gy + 50 - 21;

    pokeball.style.opacity = "1";

    registrarAnimacion(
      pokeball,
      [
        {
          transform: `translate(${inicioX}px, ${inicioY}px) scale(.5) rotate(-30deg)`
        },
        {
          transform: `translate(${destinoX}px, ${destinoY}px) scale(1.25) rotate(360deg)`
        }
      ],
      {
        duration: 550,
        easing: "cubic-bezier(.2,.8,.3,1)",
        fill: "forwards"
      }
    );

    /* -----------------------------------------------------
       PRIMEROS DOS LANZAMIENTOS: GENGAR ESCAPA
    ----------------------------------------------------- */

    if (lanzamientoActual < META) {

      programar(() => {
        if (!activo) return;

        const escapeX = limitar(
          gx + (Math.random() > .5 ? 1 : -1) *
            (100 + Math.random() * 100),
          0,
          Math.max(0, ancho - 100)
        );

        const escapeY = limitar(
          gy + (Math.random() > .5 ? 1 : -1) *
            (70 + Math.random() * 100),
          0,
          Math.max(0, alto - 100)
        );

        /* Animación de escape */

        registrarAnimacion(
          gengar,
          [
            {
              transform: `translate(${gx}px, ${gy}px) scale(1)`
            },
            {
              transform: `translate(${gx}px, ${gy - 45}px) scale(1.2) rotate(12deg)`
            },
            {
              transform: `translate(${escapeX}px, ${escapeY}px) scale(1) rotate(-10deg)`
            }
          ],
          {
            duration: 420,
            easing: "ease-out"
          }
        );

        programar(() => {
          if (!activo) return;

          gx = escapeX;
          gy = escapeY;

          /* La Poké Ball cae */

          registrarAnimacion(
            pokeball,
            [
              {
                opacity: 1,
                transform: `translate(${destinoX}px, ${destinoY}px) scale(1)`
              },
              {
                opacity: 0,
                transform: `translate(${destinoX}px, ${destinoY + 80}px) scale(.5)`
              }
            ],
            {
              duration: 350,
              easing: "ease-in",
              fill: "forwards"
            }
          );

          programar(() => {
            if (!activo) return;

            pokeball.style.opacity = "0";

            pokeball.getAnimations().forEach(a => a.cancel());

            velocidadExtra += 0.25;

            personajes.forEach(personaje => {
              personaje.velocidad += 10;
            });

            estado.textContent = "¡Gengar se escapó!";

            pista.textContent =
              lanzamientoActual === 1
                ? "¡Se ha escapado! ¡Vuelve a intentarlo!"
                : "¡Otra vez! La siguiente es tu última oportunidad.";

            vx = (Math.random() > .5 ? 1 : -1) *
              (135 + Math.random() * 45);

            vy = (Math.random() > .5 ? 1 : -1) *
              (100 + Math.random() * 40);

            lanzando = false;
            gengar.disabled = false;

            dibujar();

          }, 360);

        }, 430);

      }, 560);

      return;
    }

    /* -----------------------------------------------------
       TERCER LANZAMIENTO: CAPTURA GARANTIZADA
    ----------------------------------------------------- */

    programar(() => {
      if (!activo) return;

      estado.textContent = "¡Lo atrapaste!";

      instrucciones.textContent =
        "¡La Poké Ball ha conseguido atrapar a Gengar!";

      pista.textContent = "¡Captura exitosa!";

      /* Gengar entra en la Poké Ball */

      registrarAnimacion(
        gengar,
        [
          {
            transform: `translate(${gx}px, ${gy}px) scale(1)`,
            opacity: 1
          },
          {
            transform: `translate(${gx}px, ${gy}px) scale(1.2)`,
            opacity: 1
          },
          {
            transform: `translate(${gx + 25}px, ${gy + 25}px) scale(.05)`,
            opacity: 0
          }
        ],
        {
          duration: 500,
          easing: "ease-in",
          fill: "forwards"
        }
      );

      /* Agitación de la Poké Ball */

      programar(() => {
        if (!activo) return;

        registrarAnimacion(
          pokeball,
          [
            {
              transform: `translate(${destinoX}px, ${destinoY}px) rotate(0deg) scale(1.2)`
            },
            {
              transform: `translate(${destinoX}px, ${destinoY}px) rotate(25deg) scale(1.2)`
            },
            {
              transform: `translate(${destinoX}px, ${destinoY}px) rotate(-25deg) scale(1.2)`
            },
            {
              transform: `translate(${destinoX}px, ${destinoY}px) rotate(20deg) scale(1.2)`
            },
            {
              transform: `translate(${destinoX}px, ${destinoY}px) rotate(-20deg) scale(1.2)`
            },
            {
              transform: `translate(${destinoX}px, ${destinoY}px) rotate(0deg) scale(1.2)`
            }
          ],
          {
            duration: 900,
            easing: "ease-in-out",
            fill: "forwards"
          }
        );

      }, 520);

      /* Confirmación visual */

      programar(() => {
        if (!activo) return;

        arena.style.borderColor =
          "rgba(255,220,160,.95)";

        arena.style.boxShadow =
          "inset 0 0 45px rgba(255,210,120,.2), 0 0 25px rgba(255,220,160,.2)";

        registrarAnimacion(
          pokeball,
          [
            {
              transform: `translate(${destinoX}px, ${destinoY}px) scale(1.2)`
            },
            {
              transform: `translate(${destinoX}px, ${destinoY}px) scale(1.5)`
            },
            {
              transform: `translate(${destinoX}px, ${destinoY}px) scale(1.2)`
            }
          ],
          {
            duration: 350,
            easing: "ease-out"
          }
        );

                estado.textContent = "¡GENGAR CAPTURADO!";

        pista.textContent =
          "¡Misión cumplida! Has desbloqueado tu sorpresa.";

        // Guardar la captura para futuras visitas.
        guardarCapturaGengar();

        const victoria = crearElemento(
          "p",
          "gengar-victory-message",
          "★ ¡GENGAR FUE CAPTURADO! ★"
        );

        victoria.style.cssText = `
          position:absolute;
          left:50%;
          top:18px;
          transform:translateX(-50%);
          width:90%;
          color:#ffe5a6;
          font-size:17px;
          font-weight:800;
          text-shadow:0 2px 10px rgba(0,0,0,.7);
          z-index:10;
          animation:gengarVictory .5s ease both;
          pointer-events:none;
        `;

        arena.appendChild(victoria);

      }, 1450);

      /*
        La revelación se programa independientemente
        de las animaciones anteriores.
      */

      programar(revelarMensajes, 1950);

    }, 560);
  }

  gengar.addEventListener("pointerdown", lanzarPokeball);

  /* -------------------------------------------------------
     ANIMACIONES CSS
  ------------------------------------------------------- */

  if (!document.getElementById("gengar-game-style")) {
    const estilo = document.createElement("style");

    estilo.id = "gengar-game-style";

    estilo.textContent = `
      @keyframes celebrationReveal {
        from {
          opacity:0;
          transform:translateY(15px);
        }
        to {
          opacity:1;
          transform:translateY(0);
        }
      }

      @keyframes gengarVictory {
        from {
          opacity:0;
          transform:translate(-50%,12px) scale(.8);
        }
        to {
          opacity:1;
          transform:translate(-50%,0) scale(1);
        }
      }
    `;

    document.head.appendChild(estilo);
  }

  /* -------------------------------------------------------
     INICIO DEL JUEGO
  ------------------------------------------------------- */

  function iniciarJuego() {
    if (!activo || !juego.isConnected) return;

    medirArena();

    if (!ancho || !alto) return;

    gx = limitar(ancho * 0.58, 0, ancho - 100);
    gy = limitar(alto * 0.28, 0, alto - 100);

    personajes.forEach((personaje, indice) => {
      personaje.x = limitar(
        35 + indice * 65,
        0,
        Math.max(0, ancho - 88)
      );

      personaje.y = limitar(
        alto - 115 - indice * 20,
        0,
        Math.max(0, alto - 88)
      );
    });

    ultimoTiempo = 0;

    dibujar();

    animacion = requestAnimationFrame(actualizar);
  }

  /*
    Esperamos a que el navegador calcule las dimensiones
    reales del modal antes de iniciar el movimiento.
  */

  requestAnimationFrame(iniciarJuego);

  window.addEventListener("resize", medirArena);

  /* -------------------------------------------------------
     LIMPIEZA
  ------------------------------------------------------- */

  return function detenerJuegoNavidad() {
    activo = false;
    lanzando = false;

    if (animacion) {
      cancelAnimationFrame(animacion);
      animacion = null;
    }

    temporizadores.forEach(id => clearTimeout(id));
    temporizadores.length = 0;

    animaciones.forEach(animacionActiva => {
      try {
        animacionActiva.cancel();
      } catch (error) {}
    });

    window.removeEventListener("resize", medirArena);

    gengar.removeEventListener("pointerdown", lanzarPokeball);
  };
}


/* ---------------------------------------------------------
   20.6. MOSTRAR UNA SOLA VEZ
--------------------------------------------------------- */

function mostrarUnaVez(clave, accion) {
  if (celebracionesVistas.has(clave)) return;

  const llave = `calendario-2026-${destinataria}-${clave}`;

  try {
    if (sessionStorage.getItem(llave) === "si") {
      celebracionesVistas.add(clave);
      return;
    }

    sessionStorage.setItem(llave, "si");

  } catch (error) {
    // Si sessionStorage está bloqueado,
    // se utiliza el control en memoria.
  }

  celebracionesVistas.add(clave);

  accion();
}


/* ---------------------------------------------------------
   20.7. REVISAR FECHAS ESPECIALES
--------------------------------------------------------- */

function revisarCelebracionPorFecha() {
  if (!calendarioAbierto) return;

  const fecha = obtenerFechaColombia();

  /* Modo de demostración: Navidad */

  if (demoEspecial === "navidad") {
    mostrarUnaVez(
      "demo-navidad",
      () => mostrarCelebracion("navidad")
    );

    return;
  }

  /* Modo de demostración: Año Nuevo */

  if (demoEspecial === "ano-nuevo") {
    mostrarUnaVez(
      "demo-ano-nuevo",
      () => mostrarCelebracion("ano-nuevo")
    );

    return;
  }

  /* Navidad: 25 de diciembre de 2026 */

  if (
    fecha.anio === 2026 &&
    fecha.mes === 12 &&
    fecha.dia === 25
  ) {
    mostrarUnaVez(
      "navidad",
      () => mostrarCelebracion("navidad")
    );
  }

  /* Año Nuevo: 1 de enero de 2027 */

  if (
    fecha.anio === 2027 &&
    fecha.mes === 1 &&
    fecha.dia === 1
  ) {
    mostrarUnaVez(
      "ano-nuevo",
      () => mostrarCelebracion("ano-nuevo")
    );
  }
}


/* =========================================================
   21. INICIALIZACIÓN
========================================================= */

actualizarProgreso();

console.info(
  `%c31 DÍAS CONTIGO · ${persona.nombre}`,
  "font-size:16px;font-weight:bold;color:#C77D7E;"
);

console.info(
  "Calendario cargado correctamente."
);

/* =========================================================
   22. CIERRE DEL AÑO: JUEGO → RECAP → FIN
   Pegar al FINAL de script.js
========================================================= */

const esDemoFin = demoEspecial === "ano-nuevo";
const CLAVE_FIN = `fin-2026-${destinataria}`;

/* Cómo saber que cada juego terminó */
const JUEGO_FINAL = {
  luisa:  { pagina: "juego.html",  id: "texto", frase: "¡Trato hecho!",            espera: 4000 },
  laura:  { pagina: "laura.html",  id: "x",     frase: "El tiempo volvió a andar", espera: 12000 },
  milena: { pagina: "milena.html", id: "x",     frase: "Cielo reconstruido",       espera: 6000 }
};

let finEnCurso = false;
let finMostrado = false;

function yaTermino() {
  try { return localStorage.getItem(CLAVE_FIN) === "si"; }
  catch { return false; }
}

function crearCapaFinal() {
  /* Quita cualquier celebración anterior */
  document
    .querySelectorAll(".celebration-overlay:not(#celebration-overlay)")
    .forEach(capa => capa.remove());

  const capa = crearElemento("section", "celebration-overlay new-year");
  const canvas = crearElemento("canvas", "celebration-canvas");
  const tarjeta = crearElemento("div", "celebration-card");

  capa.append(canvas, tarjeta);
  document.body.appendChild(capa);
  document.body.style.overflow = "hidden";
  celebracionActiva = true;

  return { canvas, tarjeta };
}

function botonFinal(texto, accion) {
  const boton = crearElemento("button", "celebration-close", texto);
  boton.type = "button";
  boton.onclick = accion;
  return boton;
}

/* 1. JUEGO */
function mostrarAnoNuevo() {
  if (!esDemoFin && yaTermino()) return mostrarFin();
  if (finEnCurso || finMostrado) return;
  finEnCurso = true;

  const juego = JUEGO_FINAL[destinataria];
  const { tarjeta } = crearCapaFinal();
  tarjeta.style.padding = "8px";

  const marco = document.createElement("iframe");
  marco.src = juego.pagina;
  marco.title = "Juego de año nuevo";
  marco.style.cssText =
    "width:100%;height:calc(90vh - 110px);border:0;border-radius:16px";

  const ver = botonFinal("Ver nuestro recap 🎬", () => verRecap(tarjeta));

  marco.onload = () => {
    const doc = marco.contentDocument;
    doc.querySelector("a")?.parentElement.remove();

    /* Si el juego no cargó, no se queda atrapada */
    if (!doc.getElementById(juego.id)) {
      tarjeta.append(ver);
      return;
    }

    const reloj = setInterval(() => {
      const texto = marco.contentDocument?.getElementById(juego.id)?.textContent;
      if (!texto?.includes(juego.frase)) return;

      clearInterval(reloj);
      setTimeout(() => {
        tarjeta.append(ver);
        ver.scrollIntoView({ behavior: "smooth", block: "end" });
      }, juego.espera);
    }, 500);
  };

  tarjeta.append(marco);
}

/* 2. RECAP */
function verRecap(tarjeta) {
  detenerMusica();

  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "auto";
  video.style.cssText =
    "width:100%;max-height:80vh;border-radius:16px;background:#000;display:block";

  video.addEventListener("ended", mostrarFin);
  video.addEventListener("error", () => {
    tarjeta.append(
      crearElemento("p", "celebration-message", "No pudimos cargar el video."),
      botonFinal("Cerrar el año ✨", mostrarFin)
    );
  });

  video.src = `assets/videos/${destinataria}.mp4`;
  tarjeta.replaceChildren(video);
  video.play().catch(() => {});
}

/* 3. FIN */
function mostrarFin() {
  if (finMostrado) return;
  finMostrado = true;

  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});

  /* En modo demo no se guarda el final */
  if (!esDemoFin) {
    try { localStorage.setItem(CLAVE_FIN, "si"); } catch {}
  }

  detenerMusica();
  welcome.hidden = true;
  calendarScreen.hidden = true;
  modal.hidden = true;
  document.querySelector(".gengar-companion")?.remove();

  const { canvas, tarjeta } = crearCapaFinal();
  const mensaje = mensajesCelebracion[destinataria]["ano-nuevo"];

  tarjeta.append(
    crearElemento("p", "celebration-ornament", "✧ ✦ ✧"),
    crearElemento("p", "celebration-kicker", "31 DE DICIEMBRE · 2026"),
    crearElemento("h2", "celebration-title", "Fin"),
    crearElemento("div", "celebration-divider"),
    crearElemento("p", "celebration-message", mensaje.principal),
    crearElemento("p", "celebration-message secondary", mensaje.secundario),
    crearElemento("p", "celebration-signature", "Con cariño. Feliz Año Nuevo.")
  );

  crearFuegosArtificiales(canvas);
}

/* Reemplaza la revisión de fechas para el Año Nuevo */
const revisarCelebracionAnterior = revisarCelebracionPorFecha;

revisarCelebracionPorFecha = function () {
  if (!calendarioAbierto) return;

  if (esDemoFin || obtenerFechaColombia().anio >= 2027) {
    mostrarAnoNuevo();
    return;
  }

  revisarCelebracionAnterior();
};

/* Si ya terminó, al volver a entrar solo se ve el final */
if (demoEspecial === "reiniciar") {
  try { localStorage.removeItem(CLAVE_FIN); } catch {}
} else if (!esDemoFin && yaTermino()) {
  mostrarFin();
}
