const salmos = [
/* Salmos responsoriales del año litúrgico, según la traducción aprobada en México
   (Misal Diario Palabra Viva, Arquidiócesis de Yucatán; Leccionario).
   Estructura igual a calendario.js: un bloque por ciclo litúrgico, dentro de cada
   ciclo los salmos en orden según el tiempo (Adviento, Navidad, Tiempo Ordinario,
   Cuaresma, Semana Santa / Pascua, Tiempo Pascual), y al final las solemnidades.
   IDs: s + tiempo (adv, nav, cua, pas, ord) + número de domingo/semana + ciclo (A, B, C).
   Ejemplo: sadv1A = Salmo del I Domingo de Adviento, ciclo A.
   El estribillo (respuesta) va entre {bold} y {/bold}, se repite después de cada estrofa
   y no lleva acordes. tonoOriginal queda en blanco. */

  // CICLO A

  // ADVIENTO

  {
    id: "sadv1A",
    titulo: "Salmo 121",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}

¡Qué alegría sentí, cuando me dijeron:
"Vayamos a la casa del Señor"!
Y hoy estamos aquí, Jerusalén,
jubilosos, delante de tus puertas.

{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}

A ti, Jerusalén, suben las tribus,
las tribus del Señor,
según lo que a Israel se le ha ordenado,
para alabar el nombre del Señor.

{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}

Digan de todo corazón: "Jerusalén,
que haya paz entre aquellos que te aman,
que haya paz dentro de tus murallas
y que reine la paz en cada casa".

{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}

Por el amor que tengo a mis hermanos,
voy a decir: "La paz esté contigo".
Y por la casa del Señor, mi Dios,
pediré para ti todos los bienes.

{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}
`
  },
  {
    id: "sadv2A",
    titulo: "Salmo 71",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Ven, Señor, rey de justicia y de paz.
{/bold}

Comunica, Señor, al rey tu juicio
y tu justicia, al que es hijo de reyes;
así tu siervo saldrá en defensa de tus pobres
y regirá a tu pueblo justamente.

{bold}
Ven, Señor, rey de justicia y de paz.
{/bold}

Florecerá en sus días la justicia
y reinará la paz, era tras era.
De mar a mar se extenderá su reino
y de un extremo al otro de la tierra.

{bold}
Ven, Señor, rey de justicia y de paz.
{/bold}

Al débil librará del poderoso
y ayudará al que se encuentra sin amparo;
se apiadará del desvalido y pobre
y salvará la vida al desdichado.

{bold}
Ven, Señor, rey de justicia y de paz.
{/bold}

Que bendigan al Señor eternamente
y tanto como el sol, viva su nombre.
Que él sea la bendición del mundo entero
y lo aclamen dichoso las naciones.

{bold}
Ven, Señor, rey de justicia y de paz.
{/bold}
`
  },
  {
    id: "sadv3A",
    titulo: "Salmo 145",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Ven, Señor, a salvarnos.
{/bold}

El Señor siempre es fiel a su palabra,
y es quien hace justicia al oprimido;
él proporciona pan a los hambrientos
y libera al cautivo.

{bold}
Ven, Señor, a salvarnos.
{/bold}

Abre el Señor los ojos de los ciegos
y alivia al agobiado.
Ama el Señor al hombre justo
y toma al forastero a su cuidado.

{bold}
Ven, Señor, a salvarnos.
{/bold}

A la viuda y al huérfano sustenta
y trastorna los planes del inicuo.
Reina el Señor eternamente.
Reina tu Dios, oh Sión, reina por siglos.

{bold}
Ven, Señor, a salvarnos.
{/bold}
`
  },
  {
    id: "sadv4A",
    titulo: "Salmo 23",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Ya llega el Señor, el rey de la gloria.
{/bold}

Del Señor es la tierra y lo que ella tiene,
el orbe todo y los que en él habitan,
pues él lo edificó sobre los mares,
él fue quien lo asentó sobre los ríos.

{bold}
Ya llega el Señor, el rey de la gloria.
{/bold}

¿Quién subirá hasta el monte del Señor?
¿Quién podrá entrar en su recinto santo?
El de corazón limpio y manos puras
y que no jura en falso.

{bold}
Ya llega el Señor, el rey de la gloria.
{/bold}

Ese obtendrá la bendición de Dios,
y Dios, su salvador, le hará justicia.
Esta es la clase de hombres que te buscan
y vienen ante ti, Dios de Jacob.

{bold}
Ya llega el Señor, el rey de la gloria.
{/bold}
`
  },

  // NAVIDAD

  {
    id: "snav1A",
    titulo: "Salmo 127",
    autor: "",
    categoria: "navidad",
    tonoOriginal: "",
    letra: `
{bold}
Dichoso el que teme al Señor.
{/bold}

Dichoso el que teme al Señor
y sigue sus caminos:
comerá del fruto de su trabajo,
será dichoso, le irá bien.

{bold}
Dichoso el que teme al Señor.
{/bold}

Su mujer, como vid fecunda,
en medio de su casa;
sus hijos, como renuevos de olivo,
alrededor de su mesa.

{bold}
Dichoso el que teme al Señor.
{/bold}

Esta es la bendición
del hombre que teme al Señor:
«Que el Señor te bendiga desde Sión,
que veas la prosperidad de Jerusalén
todos los días de tu vida».

{bold}
Dichoso el que teme al Señor.
{/bold}
`
  },


  {
    id: "snav4A",
    titulo: "Salmo 28",
    autor: "",
    categoria: "navidad",
    tonoOriginal: "",
    letra: `
{bold}
Te alabamos, Señor.
{/bold}

Hijos de Dios, glorifiquen al Señor,
denle la gloria que merece.
Postrados en su templo santo,
alabemos al Señor.

{bold}
Te alabamos, Señor.
{/bold}

La voz del Señor se deja oír
sobre las aguas torrenciales.
La voz del Señor es poderosa,
la voz del Señor es imponente.

{bold}
Te alabamos, Señor.
{/bold}

El Dios de majestad hizo sonar
el trueno de su voz.
El Señor se manifestó sobre las aguas
desde su trono eterno.

{bold}
Te alabamos, Señor.
{/bold}
`
  },


  // TIEMPO ORDINARIO (1-8)

  {
    id: "sord2A",
    titulo: "Salmo 39",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

Esperé en el Señor con gran confianza;
él se inclinó hacia mí y escuchó mis plegarias.
Él me puso en la boca un canto nuevo,
un himno a nuestro Dios.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

Sacrificios y ofrendas no quisiste,
abriste, en cambio, mis oídos a tu voz.
No exigiste holocaustos por la culpa,
así que dije: «Aquí estoy».

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

En tus libros se me ordena hacer tu voluntad;
esto es, Señor, lo que deseo:
tu ley en medio de mi corazón.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

He anunciado tu justicia en la gran asamblea;
no he cerrado mis labios, tú lo sabes, Señor.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}
`
  },

  {
    id: "sord3A",
    titulo: "Salmo 26",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi luz y mi salvación.
{/bold}

El Señor es mi luz y mi salvación,
¿a quién voy a tenerle miedo?
El Señor es la defensa de mi vida,
¿quién podrá hacerme temblar?

{bold}
El Señor es mi luz y mi salvación.
{/bold}

Lo único que pido, lo único que busco
es vivir en la casa del Señor toda mi vida,
para disfrutar las bondades del Señor
y estar continuamente en su presencia.

{bold}
El Señor es mi luz y mi salvación.
{/bold}

La bondad del Señor espero ver
en esta misma vida.
Ármate de valor y fortaleza
y en el Señor confía.

{bold}
El Señor es mi luz y mi salvación.
{/bold}
`
  },

  {
    id: "sord4A",
    titulo: "Salmo 145",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dichosos los pobres de espíritu,
porque de ellos es el Reino de los cielos.
{/bold}

El Señor siempre es fiel a su palabra,
y es quien hace justicia al oprimido;
él proporciona pan a los hambrientos
y libera al cautivo.

{bold}
Dichosos los pobres de espíritu,
porque de ellos es el Reino de los cielos.
{/bold}

Abre el Señor los ojos de los ciegos
y alivia al agobiado.
Ama el Señor al hombre justo
y toma al forastero a su cuidado.

{bold}
Dichosos los pobres de espíritu,
porque de ellos es el Reino de los cielos.
{/bold}

A la viuda y al huérfano sustenta
y trastorna los planes del inicuo.
Reina el Señor eternamente,
reina tu Dios, oh Sión, reina por siglos.

{bold}
Dichosos los pobres de espíritu,
porque de ellos es el Reino de los cielos.
{/bold}
`
  },

  {
    id: "sord5A",
    titulo: "Salmo 111",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El justo brilla como una luz en las tinieblas.
{/bold}

Quien es justo, clemente y compasivo,
como una luz en las tinieblas brilla.
Quienes, compadecidos, prestan
y llevan su negocio honradamente
jamás se desviarán.

{bold}
El justo brilla como una luz en las tinieblas.
{/bold}

El justo no vacilará;
vivirá su recuerdo para siempre.
No temerá malas noticias,
porque en el Señor vive confiadamente.

{bold}
El justo brilla como una luz en las tinieblas.
{/bold}

Firme está y sin temor su corazón.
Al pobre da limosna,
obra siempre conforme a la justicia;
su frente se alzará llena de gloria.

{bold}
El justo brilla como una luz en las tinieblas.
{/bold}
`
  },

  {
    id: "sord6A",
    titulo: "Salmo 118",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dichoso el que cumple la voluntad del Señor.
{/bold}

Dichoso el hombre de conducta intachable,
que cumple la ley del Señor.
Dichoso el que es fiel a sus enseñanzas
y lo busca de todo corazón.

{bold}
Dichoso el que cumple la voluntad del Señor.
{/bold}

Tú, Señor, has dado tus preceptos
para que se observen exactamente.
Ojalá que mis pasos se encaminen
al cumplimiento de tus mandamientos.

{bold}
Dichoso el que cumple la voluntad del Señor.
{/bold}

Favorece a tu siervo para que viva
y observe tus palabras.
Ábreme los ojos para ver
las maravillas de tu voluntad.

{bold}
Dichoso el que cumple la voluntad del Señor.
{/bold}

Muéstrame, Señor, el camino de tus leyes
y yo lo seguiré con cuidado.
Enséñame a cumplir tu voluntad
y a guardarla de todo corazón.

{bold}
Dichoso el que cumple la voluntad del Señor.
{/bold}
`
  },

  {
    id: "sord7A",
    titulo: "Salmo 102",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es compasivo y misericordioso.
{/bold}

Bendice al Señor, alma mía,
que todo mi ser bendiga su santo nombre.
Bendice al Señor, alma mía,
y no te olvides de sus beneficios.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor perdona tus pecados
y cura tus enfermedades;
él rescata tu vida del sepulcro
y te colma de amor y de ternura.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
No nos trata como merecen nuestras culpas,
ni nos paga según nuestros pecados.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

Como dista el oriente del ocaso,
así aleja de nosotros nuestros delitos;
como un padre es compasivo con sus hijos,
así es compasivo el Señor con quien lo ama.

{bold}
El Señor es compasivo y misericordioso.
{/bold}
`
  },

  {
    id: "sord8A",
    titulo: "Salmo 61",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Sólo en Dios he puesto mi confianza.
{/bold}

Sólo en Dios he puesto mi confianza,
porque de él vendrá el bien que espero.
Él es mi refugio y mi defensa,
ya nada me inquietará.

{bold}
Sólo en Dios he puesto mi confianza.
{/bold}

Sólo Dios es mi esperanza,
mi confianza es el Señor:
es mi baluarte y firmeza,
es mi Dios y salvador.

{bold}
Sólo en Dios he puesto mi confianza.
{/bold}

De Dios viene mi salvación y mi gloria;
él es mi roca firme y mi refugio.
Confía siempre en él, pueblo mío,
y desahoga tu corazón en su presencia.

{bold}
Sólo en Dios he puesto mi confianza.
{/bold}
`
  },


  // CUARESMA

  {
    id: "scua1A",
    titulo: "Salmo 50",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Misericordia, Señor, hemos pecado.
{/bold}

Por tu inmensa compasión y misericordia, Señor, apiádate de mí y
olvida mis ofensas. Lávame bien de todos mis delitos
y purifícame de mis pecados.

{bold}
Misericordia, Señor, hemos pecado.
{/bold}

Puesto que reconozco mis culpas,
tengo siempre presentes mis pecados.
Contra ti solo pequé, Señor,
haciendo lo que a tus ojos era malo.

{bold}
Misericordia, Señor, hemos pecado.
{/bold}

Crea en mí, Señor, un corazón puro,
un espíritu nuevo para cumplir tus mandamientos.
No me arrojes, Señor, lejos de ti,
ni retires de mí tu santo espíritu.

{bold}
Misericordia, Señor, hemos pecado.
{/bold}

Devuélveme tu salvación, que regocija,
mantén en mí un alma generosa.
Señor, abre mis labios
y cantará mi boca tu alabanza.

{bold}
Misericordia, Señor, hemos pecado.
{/bold}
`
  },

  {
    id: "scua2A",
    titulo: "Salmo 32",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Señor, ten misericordia de nosotros.
{/bold}

Sincera es la palabra del Señor
y todas sus acciones son leales.
El ama la justicia y el derecho,
la tierra llena está de sus bondades.

{bold}
Señor, ten misericordia de nosotros.
{/bold}

Cuida el Señor de aquellos que lo temen
y en su bondad confían;
los salva de la muerte
y en épocas de hambre les da vida.

{bold}
Señor, ten misericordia de nosotros.
{/bold}

En el Señor está nuestra esperanza,
pues él es nuestra ayuda y nuestro amparo.
Muéstrate bondadoso con nosotros,
puesto que en ti, Señor, hemos confiado.

{bold}
Señor, ten misericordia de nosotros.
{/bold}
`
  },

  {
    id: "scua3A",
    titulo: "Salmo 94",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, lancemos vivas al Señor,
aclamemos al Dios que nos salva.
Acerquémonos a él, llenos de júbilo,
y démosle gracias.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, y puestos de rodillas,
adoremos y bendigamos al Señor, que nos hizo,
pues él es nuestro Dios y nosotros, su pueblo;
él es nuestro pastor y nosotros, sus ovejas.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Hagámosle caso al Señor, que nos dice:
«No endurezcan su corazón,
como el día de la rebelión en el desierto,
cuando sus padres dudaron de mí,
aunque habían visto mis obras».

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}
`
  },

  {
    id: "scua4A",
    titulo: "Salmo 22",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

El Señor es mi pastor, nada me falta;
en verdes praderas me hace reposar
y hacia fuentes tranquilas me conduce
para reparar mis fuerzas.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Por ser un Dios fiel a sus promesas,
me guía por el sendero recto;
así, aunque camine por cañadas oscuras,
nada temo, porque tú estás conmigo.
Tu vara y tu cayado me dan seguridad.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tú mismo me preparas la mesa,
a despecho de mis adversarios;
me unges la cabeza con perfume
y llenas mi copa hasta los bordes.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tu bondad y tu misericordia me acompañarán
todos los días de mi vida;
y viviré en la casa del Señor
por años sin término.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}
`
  },

  {
    id: "scua5A",
    titulo: "Salmo 129",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Desde el abismo de mis pecados clamo a ti;
Señor, escucha mi clamor;
que estén atentos tus oídos
a mi voz suplicante.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Si conservaras el recuerdo de las culpas,
¿quién habría, Señor, que se salvara?
Pero de ti procede el perdón,
por eso con amor te veneramos.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Confío en el Señor,
mi alma espera y confía en su palabra;
mi alma aguarda al Señor,
mucho más que a la aurora el centinela.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Como aguarda a la aurora el centinela,
aguarda Israel al Señor,
porque del Señor viene la misericordia
y la abundancia de la redención,
y él redimirá a su pueblo de todas sus iniquidades.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}
`
  },


  // SEMANA SANTA / PASCUA

  {
    id: "ssem_ramosA",
    titulo: "Salmo 21",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Todos los que me ven, de mí se burlan;
me hacen gestos y dicen:
«Confiaba en el Señor, pues que él lo salve;
si de veras lo ama, que lo libre».

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Los malvados me cercan por doquiera
como rabiosos perros.
Mis manos y mis pies han taladrado
y se pueden contar todos mis huesos.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Reparten entre sí mis vestiduras
y se juegan mi túnica a los dados.
Señor, auxilio mío, ven y ayúdame,
no te quedes de mí tan alejado.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

A mis hermanos contaré tu gloria
y en la asamblea alabaré tu nombre.
Que alaben al Señor los que lo temen.
Que el pueblo de Israel siempre lo adore.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}
`
  },
  // Jueves Santo, Viernes Santo y Vigilia Pascual: iguales en los tres ciclos.
  {
    id: "ssem_jueves",
    titulo: "Salmo 115",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Gracias, Señor, por tu sangre que nos lava.
{/bold}

¿Cómo le pagaré al Señor
todo el bien que me ha hecho?
Levantaré el cáliz de salvación
e invocaré el nombre del Señor.

{bold}
Gracias, Señor, por tu sangre que nos lava.
{/bold}

A los ojos del Señor es muy penoso
que mueran sus amigos.
De la muerte, Señor, me has librado,
a mí, tu esclavo e hijo de tu esclava.

{bold}
Gracias, Señor, por tu sangre que nos lava.
{/bold}

Te ofreceré con gratitud un sacrificio
e invocaré tu nombre.
Cumpliré mis promesas al Señor
ante todo su pueblo.

{bold}
Gracias, Señor, por tu sangre que nos lava.
{/bold}
`
  },
  {
    id: "ssem_viernes",
    titulo: "Salmo 30",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Padre, en tus manos encomiendo mi espíritu.
{/bold}

A ti, Señor, me acojo,
que no quede yo nunca defraudado.
En tus manos encomiendo mi espíritu
y tú, mi Dios leal, me librarás.

{bold}
Padre, en tus manos encomiendo mi espíritu.
{/bold}

Se burlan de mí mis enemigos,
mis vecinos y parientes de mí se espantan,
los que me ven pasar huyen de mí.
Estoy en el olvido, como un muerto,
como un objeto tirado en la basura.

{bold}
Padre, en tus manos encomiendo mi espíritu.
{/bold}

Pero yo, Señor, en ti confío.
Tú eres mi Dios, y en tus manos está mi destino.
Líbrame de los enemigos que me persiguen.

{bold}
Padre, en tus manos encomiendo mi espíritu.
{/bold}

Vuelve, Señor, tus ojos a tu siervo
y sálvame, por tu misericordia.
Sean fuertes y valientes de corazón,
ustedes, los que esperan en el Señor.

{bold}
Padre, en tus manos encomiendo mi espíritu.
{/bold}
`
  },
  {
    id: "ssem_vigilia",
    titulo: "Salmos de la Vigilia Pascual",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{Después de la primera lectura — Salmo 103}

{bold}
Bendice al Señor, alma mía.
{/bold}

Bendice al Señor, alma mía;
Señor y Dios mío, inmensa es tu grandeza.
Te vistes de belleza y majestad,
la luz te envuelve como un manto.

{bold}
Bendice al Señor, alma mía.
{/bold}

Sobre bases inconmovibles asentaste la tierra
para siempre.
Con un vestido de mares la cubriste
y las aguas en los montes concentraste.

{bold}
Bendice al Señor, alma mía.
{/bold}

En los valles haces brotar las fuentes,
que van corriendo entre montañas;
junto al arroyo vienen a vivir las aves,
que cantan entre las ramas.

{bold}
Bendice al Señor, alma mía.
{/bold}

Desde tu cielo riegas los montes
y sacias la tierra del fruto de tus manos;
haces brotar hierba para los ganados
y pasto para los que sirven al hombre.

{bold}
Bendice al Señor, alma mía.
{/bold}

¡Qué numerosas son tus obras, Señor,
y todas las hiciste con maestría!
La tierra está llena de tus creaturas.
Bendice al Señor, alma mía.

{bold}
Bendice al Señor, alma mía.
{/bold}

{O bien, después de la primera lectura — Salmo 32}

{bold}
La tierra llena está de tus bondades.
{/bold}

Sincera es la palabra del Señor
y todas sus acciones son leales.
Él ama la justicia y el derecho,
la tierra llena está de sus bondades.

{bold}
La tierra llena está de tus bondades.
{/bold}

La palabra del Señor hizo los cielos
y su aliento, los astros.
Los mares encerró como en un odre
y como en una presa, los océanos.

{bold}
La tierra llena está de tus bondades.
{/bold}

Feliz la nación cuyo Dios es el Señor;
dichoso el pueblo que escogió por suyo.
Desde el cielo el Señor, atentamente,
mira a todos los hombres.

{bold}
La tierra llena está de tus bondades.
{/bold}

En el Señor está nuestra esperanza,
pues él es nuestra ayuda y nuestro amparo.
Muéstrate bondadoso con nosotros,
puesto que en ti, Señor, hemos confiado.

{bold}
La tierra llena está de tus bondades.
{/bold}

{Después de la segunda lectura — Salmo 15}

{bold}
Protégeme, Dios mío, porque me refugio en ti.
{/bold}

El Señor es la parte que me ha tocado en herencia:
mi vida está en sus manos.
Tengo siempre presente al Señor
y con él a mi lado, jamás tropezaré.

{bold}
Protégeme, Dios mío, porque me refugio en ti.
{/bold}

Por eso se me alegran el corazón y el alma
y mi cuerpo vivirá tranquilo,
porque tú no me abandonarás a la muerte,
ni dejarás que sufra yo la corrupción.

{bold}
Protégeme, Dios mío, porque me refugio en ti.
{/bold}

Enséñame el camino de la vida,
sáciame de gozo en tu presencia
y de alegría perpetua junto a ti.

{bold}
Protégeme, Dios mío, porque me refugio en ti.
{/bold}

{Después de la tercera lectura — Éxodo 15}

{bold}
Alabemos al Señor por su victoria.
{/bold}

Cantemos al Señor, sublime es su victoria:
caballos y jinetes arrojó en el mar.
Mi fortaleza y mi canto es el Señor,
él es mi salvación;
él es mi Dios, y yo lo alabaré,
es el Dios de mis padres, y yo le cantaré.

{bold}
Alabemos al Señor por su victoria.
{/bold}

El Señor es un guerrero, su nombre es el Señor.
Precipitó en el mar los carros del faraón
y a sus guerreros;
ahogó en el Mar Rojo a sus mejores capitanes.

{bold}
Alabemos al Señor por su victoria.
{/bold}

Las olas los cubrieron,
cayeron hasta el fondo, como piedras.
Señor, tu diestra brilla por su fuerza,
tu diestra, Señor, tritura al enemigo.

{bold}
Alabemos al Señor por su victoria.
{/bold}

Tú llevas a tu pueblo para plantarlo en el monte
que le diste en herencia,
en el lugar que convertiste en tu morada,
en el santuario que construyeron tus manos.
Tú, Señor, reinarás para siempre.

{bold}
Alabemos al Señor por su victoria.
{/bold}

{Después de la cuarta lectura — Salmo 29}

{bold}
Te alabaré, Señor, eternamente.
{/bold}

Te alabaré, Señor, pues no dejaste
que se rieran de mí mis enemigos.
Tú, Señor, me salvaste de la muerte
y a punto de morir, me reviviste.

{bold}
Te alabaré, Señor, eternamente.
{/bold}

Alaben al Señor quienes lo aman,
den gracias a su nombre,
porque su ira dura un solo instante
y su bondad, toda la vida.
El llanto nos visita por la tarde;
por la mañana, el júbilo.

{bold}
Te alabaré, Señor, eternamente.
{/bold}

Escúchame, Señor, y compadécete;
Señor, ven en mi ayuda.
Convertiste mi duelo en alegría,
te alabaré por eso eternamente.

{bold}
Te alabaré, Señor, eternamente.
{/bold}

{Después de la quinta lectura — Isaías 12}

{bold}
El Señor es mi Dios y salvador.
{/bold}

El Señor es mi Dios y salvador,
con él estoy seguro y nada temo.
El Señor es mi protección y mi fuerza,
y ha sido mi salvación.
Sacarán agua con gozo de la fuente de salvación.

{bold}
El Señor es mi Dios y salvador.
{/bold}

Den gracias al Señor, invoquen su nombre,
cuenten a los pueblos sus hazañas,
proclamen que su nombre es sublime.

{bold}
El Señor es mi Dios y salvador.
{/bold}

Alaben al Señor por sus proezas,
anúncienlas a toda la tierra.
Griten jubilosos, habitantes de Sión,
porque el Dios de Israel ha sido grande con ustedes.

{bold}
El Señor es mi Dios y salvador.
{/bold}

{Después de la sexta lectura — Salmo 18}

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

La ley del Señor es perfecta del todo
y reconforta el alma;
inmutables son las palabras del Señor
y hacen sabio al sencillo.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

En los mandamientos del Señor hay rectitud
y alegría para el corazón;
son luz los preceptos del Señor
para alumbrar el camino.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

La voluntad de Dios es santa
y para siempre estable;
los mandatos del Señor son verdaderos
y enteramente justos.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

Más deseables que el oro y las piedras preciosas,
las normas del Señor,
y más dulces que la miel de un panal que gotea.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

{Después de la séptima lectura — Salmos 41 y 42}

{bold}
Estoy sediento del Dios que da la vida.
{/bold}

Como el venado busca el agua de los ríos,
así, cansada, mi alma te busca a ti, Dios mío.

{bold}
Estoy sediento del Dios que da la vida.
{/bold}

Del Dios que da la vida está mi ser sediento.
¿Cuándo será posible ver de nuevo su templo?

{bold}
Estoy sediento del Dios que da la vida.
{/bold}

Recuerdo cuando íbamos a casa del Señor,
cantando, jubilosos, alabanzas a Dios.

{bold}
Estoy sediento del Dios que da la vida.
{/bold}

Envíame, Señor, tu luz y tu verdad;
que ellas se conviertan en mi guía
y hasta tu monte santo me conduzcan,
allí donde tú habitas.

{bold}
Estoy sediento del Dios que da la vida.
{/bold}

Al altar del Señor me acercaré,
al Dios que es mi alegría,
y a mi Dios, el Señor, le daré gracias
al compás de la cítara.

{bold}
Estoy sediento del Dios que da la vida.
{/bold}

{O bien, cuando hay bautizos — Isaías 12}

{bold}
Sacarán agua con gozo de la fuente de salvación.
{/bold}

El Señor es mi Dios y salvador,
con él estoy seguro y nada temo.
El Señor es mi protección y mi fuerza,
y ha sido mi salvación.
Sacarán agua con gozo de la fuente de salvación.

{bold}
Sacarán agua con gozo de la fuente de salvación.
{/bold}

Den gracias al Señor, invoquen su nombre,
cuenten a los pueblos sus hazañas,
proclamen que su nombre es sublime.

{bold}
Sacarán agua con gozo de la fuente de salvación.
{/bold}

Alaben al Señor por sus proezas,
anúncienlas a toda la tierra.
Griten jubilosos, habitantes de Sión,
porque el Dios de Israel ha sido grande con ustedes.

{bold}
Sacarán agua con gozo de la fuente de salvación.
{/bold}

{O bien, después de la séptima lectura — Salmo 50}

{bold}
Crea en mí, Señor, un corazón puro.
{/bold}

Crea en mí, Señor, un corazón puro,
un espíritu nuevo para cumplir tus mandamientos.
No me arrojes, Señor, lejos de ti,
ni retires de mí tu santo espíritu.

{bold}
Crea en mí, Señor, un corazón puro.
{/bold}

Devuélveme tu salvación, que regocija,
y mantén en mí un alma generosa.
Enseñaré a los descarriados tus caminos
y volverán a ti los pecadores.

{bold}
Crea en mí, Señor, un corazón puro.
{/bold}

Tú, Señor, no te complaces en los sacrificios
y si te ofreciera un holocausto, no te agradaría.
Un corazón contrito te presento,
y a un corazón contrito, tú nunca lo desprecias.

{bold}
Crea en mí, Señor, un corazón puro.
{/bold}

{Después de la Epístola — Salmo 117}

{bold}
Aleluya, Aleluya.
{/bold}

Te damos gracias, Señor, porque eres bueno,
porque tu misericordia es eterna.
Diga la casa de Israel:
«Su misericordia es eterna».

{bold}
Aleluya, Aleluya.
{/bold}

La diestra del Señor es poderosa,
la diestra del Señor es nuestro orgullo.
No moriré, continuaré viviendo,
para contar lo que el Señor ha hecho.

{bold}
Aleluya, Aleluya.
{/bold}

La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.

{bold}
Aleluya, Aleluya.
{/bold}
`
  },
  {
    id: "ssem_pascuaA",
    titulo: "Salmo 117",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

Te damos gracias, Señor, porque eres bueno,
porque tu misericordia es eterna.
Diga la casa de Israel:
«Su misericordia es eterna».

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

La diestra del Señor es poderosa,
la diestra del Señor es nuestro orgullo.
No moriré, continuaré viviendo,
para contar lo que el Señor ha hecho.

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}
`
  },

  // TIEMPO PASCUAL

  {
    id: "spas2A",
    titulo: "Salmo 117",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

Diga la casa de Israel: «Su misericordia es eterna».
Diga la casa de Aarón: «Su misericordia es eterna».
Digan los que temen al Señor: «Su misericordia es eterna».

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

Querían a empujones derribarme, pero Dios me ayudó.
El Señor es mi fuerza y mi alegría,
en el Señor está mi salvación.

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.
Este es el día del triunfo del Señor,
día de júbilo y de gozo.

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}
`
  },
  {
    id: "spas3A",
    titulo: "Salmo 15",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
Enséñanos, Señor, el camino de la vida. Aleluya.
{/bold}

Protégeme, Dios mío, pues eres mi refugio.
Yo siempre he dicho que tú eres mi Señor.
El Señor es la parte que me ha tocado en herencia:
mi vida está en sus manos.

{bold}
Enséñanos, Señor, el camino de la vida. Aleluya.
{/bold}

Bendeciré al Señor, que me aconseja,
hasta de noche me instruye internamente.
Tengo siempre presente al Señor
y con él a mi lado, jamás tropezaré.

{bold}
Enséñanos, Señor, el camino de la vida. Aleluya.
{/bold}

Por eso se me alegran el corazón y el alma
y mi cuerpo vivirá tranquilo,
porque tú no me abandonarás a la muerte
ni dejarás que sufra yo la corrupción.

{bold}
Enséñanos, Señor, el camino de la vida. Aleluya.
{/bold}

Enséñame el camino de la vida,
sáciame de gozo en tu presencia
y de alegría perpetua junto a ti.

{bold}
Enséñanos, Señor, el camino de la vida. Aleluya.
{/bold}
`
  },
  {
    id: "spas4A",
    titulo: "Salmo 22",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

El Señor es mi pastor, nada me falta;
en verdes praderas me hace reposar
y hacia fuentes tranquilas me conduce
para reparar mis fuerzas.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Por ser un Dios fiel a sus promesas,
me guía por el sendero recto;
así, aunque camine por cañadas oscuras,
nada temo, porque tú estás conmigo,
tu vara y tu cayado me dan seguridad.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tú mismo me preparas la mesa,
a despecho de mis adversarios;
me unges la cabeza con perfume
y llenas mi copa hasta los bordes.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tu bondad y tu misericordia me acompañarán
todos los días de mi vida;
y viviré en la casa del Señor
por años sin término.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}
`
  },
  {
    id: "spas5A",
    titulo: "Salmo 32",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
El Señor cuida de aquellos que lo temen. Aleluya.
{/bold}

Que los justos aclamen al Señor;
es propio de los justos alabarlo.
Demos gracias a Dios al son del arpa,
que la lira acompañe nuestros cantos.

{bold}
El Señor cuida de aquellos que lo temen. Aleluya.
{/bold}

Sincera es la palabra del Señor
y todas sus acciones son leales.
Él ama la justicia y el derecho,
la tierra llena está de sus bondades.

{bold}
El Señor cuida de aquellos que lo temen. Aleluya.
{/bold}

Cuida el Señor de aquellos que lo temen
y en su bondad confían;
los salva de la muerte
y en épocas de hambre les da vida.

{bold}
El Señor cuida de aquellos que lo temen. Aleluya.
{/bold}
`
  },
  {
    id: "spas6A",
    titulo: "Salmo 65",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
Las obras del Señor son admirables. Aleluya.
{/bold}

Que aclame al Señor toda la tierra.
Celebremos su gloria y su poder,
cantemos un himno de alabanza,
digamos al Señor: «Tu obra es admirable».

{bold}
Las obras del Señor son admirables. Aleluya.
{/bold}

Que se postre ante ti la tierra entera
y celebre con cánticos tu nombre.
Admiremos las obras del Señor,
los prodigios que ha hecho por los hombres.

{bold}
Las obras del Señor son admirables. Aleluya.
{/bold}

Él transformó el mar Rojo en tierra firme
y los hizo cruzar el Jordán a pie enjuto.
Llenémonos por eso de gozo y gratitud:
el Señor es eterno y poderoso.

{bold}
Las obras del Señor son admirables. Aleluya.
{/bold}

Cuantos temen a Dios, vengan y escuchen,
y les diré lo que ha hecho por mí.
Bendito sea Dios, que no rechazó mi súplica,
ni me retiró su gracia.

{bold}
Las obras del Señor son admirables. Aleluya.
{/bold}
`
  },

  // TIEMPO ORDINARIO (9-34)

{
    id: "sord9A",
    titulo: "Salmo 30",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Sé tú, Señor, mi fortaleza y mi refugio.
{/bold}

A ti, Señor, me acojo,
que no quede yo nunca defraudado.
Tú que eres justo, ponme a salvo;
escúchame y ven pronto a librarme.

{bold}
Sé tú, Señor, mi fortaleza y mi refugio.
{/bold}

Sé tú, Señor, mi fortaleza y mi refugio,
la muralla que me salve.
Tú, que eres mi fortaleza y mi defensa,
por tu nombre, dirígeme y guíame.

{bold}
Sé tú, Señor, mi fortaleza y mi refugio.
{/bold}

Vuelve, Señor, tus ojos a tu siervo
y sálvame, por tu misericordia.
Sean fuertes y valientes de corazón,
ustedes, los que en el Señor esperan.

{bold}
Sé tú, Señor, mi fortaleza y mi refugio.
{/bold}
`
  },

  {
    id: "sord10A",
    titulo: "Salmo 49",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dios salva al que cumple su voluntad.
{/bold}

Habla el Dios de los dioses, el Señor,
y convoca a cuantos moran en la tierra
del oriente al poniente:
«No voy a reclamarte sacrificios,
pues ante mí están siempre tus ofrendas.

{bold}
Dios salva al que cumple su voluntad.
{/bold}

Si yo estuviera hambriento,
nunca iría a decírtelo a ti, pues todo es mío.
¿O acaso yo como carne de toros
y bebo sangre de cabritos?

{bold}
Dios salva al que cumple su voluntad.
{/bold}

Mejor ofrece a Dios tu gratitud
y cumple tus promesas al Altísimo,
pues yo te libraré cuando me invoques
y tú me darás gloria, agradecido».

{bold}
Dios salva al que cumple su voluntad.
{/bold}
`
  },

  {
    id: "sord11A",
    titulo: "Salmo 99",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es nuestro Dios y nosotros su pueblo.
{/bold}

Alabemos a Dios todos los hombres,
sirvamos al Señor con alegría
y con júbilo entremos en su templo.

{bold}
El Señor es nuestro Dios y nosotros su pueblo.
{/bold}

Reconozcamos que el Señor es Dios,
que él fue quien nos hizo y somos suyos,
que somos su pueblo y su rebaño.

{bold}
El Señor es nuestro Dios y nosotros su pueblo.
{/bold}

Porque el Señor es bueno, bendigámoslo,
porque es eterna su misericordia
y su fidelidad nunca se acaba.

{bold}
El Señor es nuestro Dios y nosotros su pueblo.
{/bold}
`
  },

  {
    id: "sord12A",
    titulo: "Salmo 68",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Escúchame, Señor, porque eres bueno.
{/bold}

Por ti he sufrido oprobios
y la vergüenza cubre mi semblante.
Extraño soy y advenedizo,
aun para aquellos de mi propia sangre;
pues me devora el celo de tu casa,
el odio del que te odia, en mí recae.

{bold}
Escúchame, Señor, porque eres bueno.
{/bold}

A ti, Señor, elevo mi plegaria,
ven en mi ayuda pronto;
escúchame conforme a tu clemencia,
Dios fiel en el socorro.
Escúchame, Señor, pues eres bueno
y en tu ternura vuelve a mí tus ojos.

{bold}
Escúchame, Señor, porque eres bueno.
{/bold}

Se alegrarán, al verlo, los que sufren;
quienes buscan a Dios tendrán más ánimo,
porque el Señor jamás desoye al pobre
ni olvida al que se encuentra encadenado.
Que lo alaben por esto cielo y tierra,
el mar y cuanto en él habita.

{bold}
Escúchame, Señor, porque eres bueno.
{/bold}
`
  },

  {
    id: "sord13A",
    titulo: "Salmo 88",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}

Proclamaré sin cesar la misericordia del Señor,
y daré a conocer que su fidelidad es eterna,
pues el Señor ha dicho: «Mi amor es para siempre,
y mi lealtad, más firme que los cielos».

{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}

Señor, feliz el pueblo que te alaba
y que a tu luz camina,
que en tu nombre se alegra a todas horas
y al que llena de orgullo tu justicia.

{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}

Feliz, porque eres tú su honor y fuerza
y exalta tu favor nuestro poder.
Feliz, porque el Señor es nuestro escudo
y el santo de Israel es nuestro rey.

{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}
`
  },

  {
    id: "sord14A",
    titulo: "Salmo 144",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Acuérdate, Señor, de tu misericordia.
{/bold}

Dios y rey mío, yo te alabaré,
bendeciré tu nombre siempre y para siempre.
Un día tras otro bendeciré tu nombre
y no cesará mi boca de alabarte.

{bold}
Acuérdate, Señor, de tu misericordia.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
Bueno es el Señor para con todos
y su amor se extiende a todas sus creaturas.

{bold}
Acuérdate, Señor, de tu misericordia.
{/bold}

El Señor es siempre fiel a sus palabras,
y lleno de bondad en sus acciones.
Da su apoyo el Señor al que tropieza
y al agobiado alivia.

{bold}
Acuérdate, Señor, de tu misericordia.
{/bold}

Que te alaben, Señor, todas tus obras,
y que todos tus fieles te bendigan.
Que proclamen la gloria de tu reino
y den a conocer tus maravillas.

{bold}
Acuérdate, Señor, de tu misericordia.
{/bold}
`
  },

  {
    id: "sord15A",
    titulo: "Salmo 64",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, danos siempre de tu agua.
{/bold}

Señor, tú cuidas de la tierra,
la riegas y la colmas de riqueza.
Las nubes del Señor van por los campos,
rebosantes de agua, como acequias.

{bold}
Señor, danos siempre de tu agua.
{/bold}

Tú preparas las tierras para el trigo:
riegas los surcos, aplanas los terrenos,
reblandeces el suelo con la lluvia,
bendices los renuevos.

{bold}
Señor, danos siempre de tu agua.
{/bold}

Tú coronas el año con tus bienes,
tus senderos derraman abundancia,
están verdes los pastos del desierto,
las colinas con flores adornadas.

{bold}
Señor, danos siempre de tu agua.
{/bold}

Los prados se visten de rebaños,
de trigales los valles se engalanan.
Todo aclama al Señor.
Todo le canta.

{bold}
Señor, danos siempre de tu agua.
{/bold}
`
  },

  {
    id: "sord16A",
    titulo: "Salmo 85",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Tú, Señor, eres bueno y clemente.
{/bold}

Puesto que eres, Señor, bueno y clemente
y todo amor con quien tu nombre invoca,
escucha mi oración
y a mi súplica da respuesta pronta.

{bold}
Tú, Señor, eres bueno y clemente.
{/bold}

Señor, todos los pueblos
vendrán para adorarte y darte gloria,
pues sólo tú eres Dios,
y tus obras, Señor, son portentosas.

{bold}
Tú, Señor, eres bueno y clemente.
{/bold}

Dios entrañablemente compasivo,
todo amor y lealtad, lento a la cólera,
ten compasión de mí,
pues clamo a ti, Señor, a toda hora.

{bold}
Tú, Señor, eres bueno y clemente.
{/bold}
`
  },

  {
    id: "sord17A",
    titulo: "Salmo 118",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Yo amo, Señor, tus mandamientos.
{/bold}

A mí, Señor, lo que me toca
es cumplir tus preceptos.
Para mí valen más tus enseñanzas
que miles de monedas de oro y plata.

{bold}
Yo amo, Señor, tus mandamientos.
{/bold}

Señor, que tu amor me consuele,
conforme a las promesas que me has hecho.
Muéstrame tu ternura y viviré,
porque en tu ley he puesto mi contento.

{bold}
Yo amo, Señor, tus mandamientos.
{/bold}

Amo, Señor, tus mandamientos
más que el oro purísimo;
por eso tus preceptos son mi guía
y odio toda mentira.

{bold}
Yo amo, Señor, tus mandamientos.
{/bold}

Tus preceptos, Señor, son admirables,
por eso yo los sigo.
La explicación de tu palabra
da luz y entendimiento a los sencillos.

{bold}
Yo amo, Señor, tus mandamientos.
{/bold}
`
  },

  {
    id: "sord18A",
    titulo: "Salmo 144",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Abres, Señor, tu mano y nos sacias de favores.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
Bueno es el Señor para con todos
y su amor se extiende a todas sus creaturas.

{bold}
Abres, Señor, tu mano y nos sacias de favores.
{/bold}

A ti, Señor, sus ojos vuelven todos
y tú los alimentas a su tiempo.
Abres, Señor, tus manos generosas
y cuantos viven quedan satisfechos.

{bold}
Abres, Señor, tu mano y nos sacias de favores.
{/bold}

Siempre es justo el Señor en sus designios
y están llenas de amor todas sus obras.
No está lejos de aquellos que lo buscan;
muy cerca está el Señor, de quien lo invoca.

{bold}
Abres, Señor, tu mano y nos sacias de favores.
{/bold}
`
  },

  {
    id: "sord19A",
    titulo: "Salmo 84",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Muéstranos, Señor, tu misericordia.
{/bold}

Escucharé las palabras del Señor,
palabras de paz para su pueblo santo.
Está ya cerca nuestra salvación
y la gloria del Señor habitará en la tierra.

{bold}
Muéstranos, Señor, tu misericordia.
{/bold}

La misericordia y la verdad se encontraron,
la justicia y la paz se besaron,
la fidelidad brotó en la tierra
y la justicia vino del cielo.

{bold}
Muéstranos, Señor, tu misericordia.
{/bold}

Cuando el Señor nos muestre su bondad,
nuestra tierra producirá su fruto.
La justicia le abrirá camino al Señor
e irá siguiendo sus pisadas.

{bold}
Muéstranos, Señor, tu misericordia.
{/bold}
`
  },

  {
    id: "sord20A",
    titulo: "Salmo 66",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}

Ten piedad de nosotros y bendícenos;
vuelve, Señor, tus ojos a nosotros.
Que conozca la tierra tu bondad
y los pueblos tu obra salvadora.

{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}

Las naciones con júbilo te canten,
porque juzgas al mundo con justicia;
con equidad tú juzgas a los pueblos
y riges en la tierra a las naciones.

{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}

Que te alaben, Señor, todos los pueblos,
que los pueblos te aclamen todos juntos.
Que nos bendiga Dios
y que le rinda honor el mundo entero.

{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}
`
  },

  {
    id: "sord21A",
    titulo: "Salmo 137",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, tu amor perdura eternamente.
{/bold}

De todo corazón te damos gracias,
Señor, porque escuchaste nuestros ruegos.
Te cantaremos delante de tus ángeles,
te adoraremos en tu templo.

{bold}
Señor, tu amor perdura eternamente.
{/bold}

Señor, te damos gracias
por tu lealtad y por tu amor:
siempre que te invocamos, nos oíste
y nos llenaste de valor.

{bold}
Señor, tu amor perdura eternamente.
{/bold}

Se complace el Señor en los humildes
y rechaza al engreído.
Señor, tu amor perdura eternamente;
obra tuya soy, no me abandones.

{bold}
Señor, tu amor perdura eternamente.
{/bold}
`
  },

  {
    id: "sord22A",
    titulo: "Salmo 62",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Señor, tú eres mi Dios, a ti te busco;
de ti sedienta está mi alma.
Señor, todo mi ser te añora
como el suelo reseco añora el agua.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Para admirar tu gloria y tu poder,
con este afán te busco en tu santuario.
Pues mejor es tu amor que la existencia;
siempre, Señor, te alabarán mis labios.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Podré así bendecirte mientras viva
y levantar en oración mis manos.
De lo mejor se saciará mi alma;
te alabaré con jubilosos labios.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Porque fuiste mi auxilio
y a tu sombra, Señor, canto con gozo.
A ti se adhiere mi alma
y tu diestra me da seguro apoyo.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}
`
  },

  {
    id: "sord23A",
    titulo: "Salmo 94",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, lancemos vivas al Señor,
aclamemos al Dios que nos salva.
Acerquémonos a él, llenos de júbilo,
y démosle gracias.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, y puestos de rodillas,
adoremos y bendigamos al Señor, que nos hizo,
pues él es nuestro Dios y nosotros, su pueblo,
él nuestro pastor y nosotros, sus ovejas.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Hagámosle caso al Señor, que nos dice:
«No endurezcan su corazón,
como el día de la rebelión en el desierto,
cuando sus padres dudaron de mí,
aunque habían visto mis obras».

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}
`
  },

  {
    id: "sord24A",
    titulo: "Salmo 102",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es compasivo y misericordioso.
{/bold}

Bendice al Señor, alma mía;
que todo mi ser bendiga su santo nombre.
Bendice al Señor, alma mía,
y no te olvides de sus beneficios.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor perdona tus pecados
y cura tus enfermedades;
él rescata tu vida del sepulcro
y te colma de amor y de ternura.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor no nos condena para siempre,
ni nos guarda rencor perpetuo.
No nos trata como merecen nuestras culpas,
ni nos paga según nuestros pecados.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

Como desde la tierra hasta el cielo,
así es de grande su misericordia;
como un padre es compasivo con sus hijos,
así es compasivo el Señor con quien lo ama.

{bold}
El Señor es compasivo y misericordioso.
{/bold}
`
  },

  {
    id: "sord25A",
    titulo: "Salmo 144",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Bendeciré al Señor eternamente.
{/bold}

Un día tras otro bendeciré tu nombre
y no cesará mi boca de alabarte.
Muy digno de alabanza es el Señor,
por ser su grandeza incalculable.

{bold}
Bendeciré al Señor eternamente.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
Bueno es el Señor para con todos
y su amor se extiende a todas sus creaturas.

{bold}
Bendeciré al Señor eternamente.
{/bold}

Siempre es justo el Señor en sus designios
y están llenas de amor todas sus obras.
No está lejos de aquellos que lo buscan;
muy cerca está el Señor, de quien lo invoca.

{bold}
Bendeciré al Señor eternamente.
{/bold}
`
  },

  {
    id: "sord26A",
    titulo: "Salmo 24",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Descúbrenos, Señor, tus caminos,
guíanos con la verdad de tu doctrina.
Tú eres nuestro Dios y salvador
y tenemos en ti nuestra esperanza.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Acuérdate, Señor, que son eternos
tu amor y tu ternura.
Según ese amor y esa ternura,
acuérdate de nosotros.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Porque el Señor es recto y bondadoso
indica a los pecadores el sendero,
guía por la senda recta a los humildes
y descubre a los pobres sus caminos.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}
`
  },

  {
    id: "sord27A",
    titulo: "Salmo 79",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
La viña del Señor es la casa de Israel.
{/bold}

Señor, tú trajiste de Egipto una vid,
arrojaste de aquí a los paganos y la plantaste;
ella extendió sus sarmientos hasta el mar
y sus brotes llegaban hasta el río.

{bold}
La viña del Señor es la casa de Israel.
{/bold}

Señor, ¿por qué has derribado su cerca,
de modo que puedan saquear tu viña los que pasan,
pisotearla los animales salvajes,
y las bestias del campo destrozarla?

{bold}
La viña del Señor es la casa de Israel.
{/bold}

Señor, Dios de los ejércitos, vuelve tus ojos,
mira tu viña y visítala;
protege la cepa plantada por tu mano,
el renuevo que tú mismo cultivaste.

{bold}
La viña del Señor es la casa de Israel.
{/bold}

Ya no nos alejaremos de ti;
consérvanos la vida y alabaremos tu poder.
Restablécenos, Señor, Dios de los ejércitos,
míranos con bondad y estaremos a salvo.

{bold}
La viña del Señor es la casa de Israel.
{/bold}
`
  },

  {
    id: "sord28A",
    titulo: "Salmo 22",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Habitaré en la casa del Señor toda la vida.
{/bold}

El Señor es mi pastor, nada me falta;
en verdes praderas me hace reposar
y hacia fuentes tranquilas me conduce
para reparar mis fuerzas.

{bold}
Habitaré en la casa del Señor toda la vida.
{/bold}

Por ser un Dios fiel a sus promesas,
me guía por el sendero recto;
así, aunque camine por cañadas oscuras,
nada temo, porque tú estás conmigo.
Tu vara y tu cayado me dan seguridad.

{bold}
Habitaré en la casa del Señor toda la vida.
{/bold}

Tú mismo me preparas la mesa,
a despecho de mis adversarios;
me unges la cabeza con perfume
y llenas mi copa hasta los bordes.

{bold}
Habitaré en la casa del Señor toda la vida.
{/bold}

Tu bondad y tu misericordia me acompañarán
todos los días de mi vida;
y viviré en la casa del Señor
por años sin término.

{bold}
Habitaré en la casa del Señor toda la vida.
{/bold}
`
  },

  {
    id: "sord29A",
    titulo: "Salmo 95",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Cantemos la grandeza del Señor.
{/bold}

Cantemos al Señor un canto nuevo,
que le cante al Señor toda la tierra.
Su grandeza anunciemos a los pueblos;
de nación en nación sus maravillas.

{bold}
Cantemos la grandeza del Señor.
{/bold}

Cantemos al Señor, porque él es grande,
más digno de alabanza y más tremendo
que todos los dioses paganos, que ni existen;
ha sido el Señor quien hizo el cielo.

{bold}
Cantemos la grandeza del Señor.
{/bold}

Alaben al Señor, pueblos del orbe,
reconozcan su gloria y su poder
y tribútenle honores a su nombre.
Ofrézcanle en sus atrios sacrificios.

{bold}
Cantemos la grandeza del Señor.
{/bold}

Caigamos en su templo de rodillas.
Tiemblen ante el Señor los atrevidos.
«Reina el Señor», digamos a los pueblos.
Él gobierna a las naciones con justicia.

{bold}
Cantemos la grandeza del Señor.
{/bold}
`
  },

  {
    id: "sord30A",
    titulo: "Salmo 17",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Tú, Señor, eres mi refugio.
{/bold}

Yo te amo, Señor, tú eres mi fuerza,
el Dios que me protege y me libera.

{bold}
Tú, Señor, eres mi refugio.
{/bold}

Tú eres mi refugio,
mi salvación, mi escudo, mi castillo.
Cuando invoqué al Señor de mi esperanza,
al punto me libró de mi enemigo.

{bold}
Tú, Señor, eres mi refugio.
{/bold}

Bendito seas, Señor, que me proteges;
que tú, mi salvador, seas bendecido.
Tú concediste al rey grandes victorias
y mostraste tu amor a tu elegido.

{bold}
Tú, Señor, eres mi refugio.
{/bold}
`
  },

  {
    id: "sord31A",
    titulo: "Salmo 130",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, consérvame en tu paz.
{/bold}

Señor, mi corazón no es ambicioso,
ni mis ojos soberbios;
grandezas que superen mis alcances
no pretendo.

{bold}
Señor, consérvame en tu paz.
{/bold}

Estoy, Señor, por lo contrario,
tranquilo y en silencio,
como niño recién amamantado
en los brazos maternos.

{bold}
Señor, consérvame en tu paz.
{/bold}

Que igual en el Señor esperen
los hijos de Israel, ahora y siempre.

{bold}
Señor, consérvame en tu paz.
{/bold}
`
  },

  {
    id: "sord32A",
    titulo: "Salmo 62",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Señor, tú eres mi Dios, a ti te busco;
de ti sedienta está mi alma.
Señor, todo mi ser te añora
como el suelo reseco añora el agua.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Para admirar tu gloria y tu poder,
con este afán te busco en tu santuario.
Pues mejor es tu amor que la existencia;
siempre, Señor, te alabarán mis labios.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Podré así bendecirte mientras viva
y levantar en oración mis manos.
De lo mejor se saciará mi alma;
te alabaré con jubilosos labios.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}
`
  },

  {
    id: "sord33A",
    titulo: "Salmo 127",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dichoso el que teme al Señor.
{/bold}

Dichoso el que teme al Señor
y sigue sus caminos:
comerá del fruto de su trabajo,
será dichoso, le irá bien.

{bold}
Dichoso el que teme al Señor.
{/bold}

Su mujer como vid fecunda,
en medio de su casa;
sus hijos, como renuevos de olivo,
alrededor de su mesa.

{bold}
Dichoso el que teme al Señor.
{/bold}

Ésta es la bendición del hombre que teme al Señor:
“Que el Señor te bendiga desde Sión,
que veas la prosperidad de Jerusalén,
todos los días de tu vida”.

{bold}
Dichoso el que teme al Señor.
{/bold}
`
  },

  {
    id: "sord34A",
    titulo: "Salmo 22",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

El Señor es mi pastor, nada me falta;
en verdes praderas me hace reposar
y hacia fuentes tranquilas me conduce
para reparar mis fuerzas.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tú mismo me preparas la mesa,
a despecho de mis adversarios;
me unges la cabeza con perfume
y llenas mi copa hasta los bordes.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tu bondad y tu misericordia me acompañarán
todos los días de mi vida;
y viviré en la casa del Señor
por años sin término.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}
`
  },

  // CICLO B

  // ADVIENTO

  {
    id: "sadv1B",
    titulo: "Salmo 79",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}

Escúchanos, pastor de Israel;
tú que estás rodeado de querubines,
manifiéstate,
despierta tu poder y ven a salvarnos.

{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}

Señor, Dios de los ejércitos, vuelve tus ojos,
mira tu viña y visítala;
protege la cepa plantada por tu mano,
el renuevo que tú mismo cultivaste.

{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}

Que tu diestra defienda al que elegiste,
al hombre que has fortalecido.
Ya no nos alejaremos de ti;
consérvanos la vida y alabaremos tu poder.

{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}
`
  },
  {
    id: "sadv2B",
    titulo: "Salmo 84",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Muéstranos, Señor, tu misericordia y danos al Salvador.
{/bold}

Escucharé las palabras del Señor,
palabras de paz para su pueblo santo.
Está ya cerca nuestra salvación
y la gloria del Señor habitará en la tierra.

{bold}
Muéstranos, Señor, tu misericordia y danos al Salvador.
{/bold}

La misericordia y la verdad se encontraron,
la justicia y la paz se besaron,
la fidelidad brotó en la tierra
y la justicia vino del cielo.

{bold}
Muéstranos, Señor, tu misericordia y danos al Salvador.
{/bold}

Cuando el Señor nos muestre su bondad,
nuestra tierra producirá su fruto.
La justicia le abrirá camino al Señor
e irá siguiendo sus pisadas.

{bold}
Muéstranos, Señor, tu misericordia y danos al Salvador.
{/bold}
`
  },
  {
    id: "sadv3B",
    titulo: "Lucas 1, 46-54",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Mi espíritu se alegra en Dios, mi salvador.
{/bold}

Mi alma glorifica al Señor
y mi espíritu se llena de júbilo en Dios, mi salvador,
porque puso los ojos en la humildad de su esclava.

{bold}
Mi espíritu se alegra en Dios, mi salvador.
{/bold}

Desde ahora me llamarán dichosa todas las generaciones,
porque ha hecho en mí grandes cosas
el que todo lo puede.
Santo es su nombre y su misericordia llega,
de generación en generación, a los que lo temen.

{bold}
Mi espíritu se alegra en Dios, mi salvador.
{/bold}

A los hambrientos los colmó de bienes
y a los ricos los despidió sin nada.
Acordándose de su misericordia,
vino en ayuda de Israel, su siervo.

{bold}
Mi espíritu se alegra en Dios, mi salvador.
{/bold}
`
  },
  {
    id: "sadv4B",
    titulo: "Salmo 88",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}

Proclamaré sin cesar la misericordia del Señor
y daré a conocer que su fidelidad es eterna,
pues el Señor ha dicho: "Mi amor es para siempre
y mi lealtad, más firme que los cielos.

{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}

Un juramento hice a David, mi servidor,
una alianza pacté con mi elegido:
"Consolidaré tu dinastía para siempre
y afianzaré tu trono eternamente".

{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}

Él me podrá decir: "Tú eres mi padre,
el Dios que me protege y que me salva".
Yo jamás le retiraré mi amor,
ni violaré el juramento que le hice".

{bold}
Proclamaré sin cesar la misericordia del Señor.
{/bold}
`
  },

  // NAVIDAD

  {
    id: "snav1B",
    titulo: "Salmo 104",
    autor: "",
    categoria: "navidad",
    tonoOriginal: "",
    letra: `
{bold}
El Señor nunca olvida sus promesas.
{/bold}

Aclamen al Señor y denle gracias,
relaten sus prodigios a los pueblos.
Entonen en su honor himnos y cantos,
celebren sus portentos.

{bold}
El Señor nunca olvida sus promesas.
{/bold}

Del nombre del Señor enorgullézcanse
y siéntase feliz el que lo busca.
Recurran al Señor y a su poder
y a su presencia acudan.

{bold}
El Señor nunca olvida sus promesas.
{/bold}

Recuerden los prodigios que él ha hecho,
sus portentos y oráculos,
descendientes de Abraham, su servidor,
estirpe de Jacob, su predilecto.

{bold}
El Señor nunca olvida sus promesas.
{/bold}

Ni aunque transcurran mil generaciones,
se olvidará el Señor de sus promesas,
de la alianza pactada con Abraham,
del juramento a Isaac, que un día le hiciera.

{bold}
El Señor nunca olvida sus promesas.
{/bold}
`
  },


  {
    id: "snav4B",
    titulo: "Salmo 28",
    autor: "",
    categoria: "navidad",
    tonoOriginal: "",
    letra: `
{bold}
Te alabamos, Señor.
{/bold}

Hijos de Dios, glorifiquen al Señor,
denle la gloria que merece.
Postrados en su templo santo,
alabemos al Señor.

{bold}
Te alabamos, Señor.
{/bold}

La voz del Señor se deja oír
sobre las aguas torrenciales.
La voz del Señor es poderosa,
la voz del Señor es imponente.

{bold}
Te alabamos, Señor.
{/bold}

El Dios de majestad hizo sonar
el trueno de su voz.
El Señor se manifestó sobre las aguas
desde su trono eterno.

{bold}
Te alabamos, Señor.
{/bold}
`
  },


  // TIEMPO ORDINARIO (1-8)

  {
    id: "sord2B",
    titulo: "Salmo 39",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

Esperé en el Señor con gran confianza;
él se inclinó hacia mí y escuchó mis plegarias.
Él me puso en la boca un canto nuevo,
un himno a nuestro Dios.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

Sacrificios y ofrendas no quisiste,
abriste, en cambio, mis oídos a tu voz.
No exigiste holocaustos por la culpa,
así que dije: «Aquí estoy».

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

En tus libros se me ordena hacer tu voluntad;
esto es, Señor, lo que deseo:
tu ley en medio de mi corazón.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

He anunciado tu justicia en la gran asamblea;
no he cerrado mis labios, tú lo sabes, Señor.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}
`
  },

  {
    id: "sord3B",
    titulo: "Salmo 24",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Descúbrenos, Señor, tus caminos,
guíanos con la verdad de tu doctrina.
Tú eres nuestro Dios y salvador
y tenemos en ti nuestra esperanza.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Acuérdate, Señor, que son eternos
tu amor y tu ternura.
Según ese amor y esa ternura,
acuérdate de nosotros.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Porque el Señor es recto y bondadoso,
indica a los pecadores el sendero,
guía por la senda recta a los humildes
y descubre a los pobres sus caminos.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}
`
  },

  {
    id: "sord4B",
    titulo: "Salmo 94",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, lancemos vivas al Señor,
aclamemos al Dios que nos salva.
Acerquémonos a él, llenos de júbilo,
y démosle gracias.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, y puestos de rodillas,
adoremos y bendigamos al Señor, que nos hizo,
pues él es nuestro Dios y nosotros, su pueblo;
él es nuestro pastor y nosotros, sus ovejas.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Hagámosle caso al Señor, que nos dice:
«No endurezcan su corazón,
como el día de la rebelión en el desierto,
cuando sus padres dudaron de mí,
aunque habían visto mis obras».

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}
`
  },

  {
    id: "sord5B",
    titulo: "Salmo 146",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Alabemos al Señor, nuestro Dios.
{/bold}

Alabemos al Señor, nuestro Dios,
porque es hermoso y justo el alabarlo.
El Señor ha reconstruido a Jerusalén
y a los dispersos de Israel los ha reunido.

{bold}
Alabemos al Señor, nuestro Dios.
{/bold}

El Señor sana los corazones quebrantados
y venda las heridas,
tiende su mano a los humildes
y humilla hasta el polvo a los malvados.

{bold}
Alabemos al Señor, nuestro Dios.
{/bold}

Él puede contar el número de estrellas
y llama a cada una por su nombre.
Grande es nuestro Dios, todo lo puede;
su sabiduría no tiene límites.

{bold}
Alabemos al Señor, nuestro Dios.
{/bold}
`
  },

  {
    id: "sord6B",
    titulo: "Salmo 31",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Perdona, Señor, nuestros pecados.
{/bold}

Dichoso aquel que ha sido absuelto
de su culpa y su pecado.
Dichoso aquel en el que Dios
no encuentra ni delito ni engaño.

{bold}
Perdona, Señor, nuestros pecados.
{/bold}

Ante el Señor reconocí mi culpa,
no oculté mi pecado.
Te confesé, Señor, mi gran delito
y tú me has perdonado.

{bold}
Perdona, Señor, nuestros pecados.
{/bold}

Alégrense con el Señor
y regocíjense los justos todos,
y todos los hombres de corazón sincero
canten de gozo.

{bold}
Perdona, Señor, nuestros pecados.
{/bold}
`
  },

  {
    id: "sord7B",
    titulo: "Salmo 40",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Sáname, Señor, porque he pecado contra ti.
{/bold}

Dichoso el que cuida del pobre y desvalido;
en el día aciago lo pondrá a salvo el Señor.
El Señor lo guarda y lo conserva en vida,
para que sea dichoso en la tierra,
y no lo entrega a la saña de sus enemigos.

{bold}
Sáname, Señor, porque he pecado contra ti.
{/bold}

El Señor lo sostendrá en el lecho del dolor,
calmará los dolores de su enfermedad.
Yo dije: «Señor, ten misericordia,
sáname, porque he pecado contra ti.»

{bold}
Sáname, Señor, porque he pecado contra ti.
{/bold}

A mí, en cambio, me conservas la salud,
me mantienes siempre en tu presencia.
Bendito el Señor, Dios de Israel,
ahora y por siempre. Amén. Amén.

{bold}
Sáname, Señor, porque he pecado contra ti.
{/bold}
`
  },

  {
    id: "sord8B",
    titulo: "Salmo 102",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es compasivo y misericordioso.
{/bold}

Bendice al Señor, alma mía,
que todo mi ser bendiga su santo nombre.
Bendice al Señor, alma mía,
y no te olvides de sus beneficios.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor perdona tus pecados
y cura tus enfermedades;
él rescata tu vida del sepulcro
y te colma de amor y de ternura.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
No nos trata como merecen nuestras culpas,
ni nos paga según nuestros pecados.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

Como dista el oriente del ocaso,
así aleja de nosotros nuestros delitos;
como un padre es compasivo con sus hijos,
así es compasivo el Señor con quien lo ama.

{bold}
El Señor es compasivo y misericordioso.
{/bold}
`
  },


  // CUARESMA

  {
    id: "scua1B",
    titulo: "Salmo 24",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Descúbrenos, Señor, tus caminos,
guíanos con la verdad de tu doctrina.
Tú eres nuestro Dios y salvador
y tenemos en ti nuestra esperanza.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Acuérdate, Señor,
que son eternos tu amor y tu ternura.
Según ese amor y esa ternura,
acuérdate de nosotros.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Porque el Señor es recto y bondadoso,
indica a los pecadores el sendero,
guía por la senda recta a los humildes
y descubre a los pobres sus caminos.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}
`
  },

  {
    id: "scua2B",
    titulo: "Salmo 115",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Siempre confiaré en el Señor.
{/bold}

Aun abrumado de desgracias,
siempre confié en Dios.
A los ojos del Señor es muy penoso
que mueran sus amigos.

{bold}
Siempre confiaré en el Señor.
{/bold}

De la muerte, Señor, me has librado,
a mí, tu esclavo e hijo de tu esclava.
Te ofreceré con gratitud un sacrificio
e invocaré tu nombre.

{bold}
Siempre confiaré en el Señor.
{/bold}

Cumpliré mis promesas al Señor
ante todo su pueblo,
en medio de su templo santo,
que está en Jerusalén.

{bold}
Siempre confiaré en el Señor.
{/bold}
`
  },

  {
    id: "scua3B",
    titulo: "Salmo 18",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

La ley del Señor es perfecta del todo
y reconforta el alma;
inmutables son las palabras del Señor
y hacen sabio al sencillo.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

En los mandamientos del Señor
hay rectitud y alegría para el corazón;
son luz los preceptos del Señor
para alumbrar el camino.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

La voluntad de Dios es santa
y para siempre estable;
los mandamientos del Señor son verdaderos
y enteramente justos.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

Que te sean gratas las palabras de mi boca
y los anhelos de mi corazón.
Haz, Señor, que siempre te busque,
pues eres mi refugio y salvación.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}
`
  },

  {
    id: "scua4B",
    titulo: "Salmo 136",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Tu recuerdo, Señor, es mi alegría.
{/bold}

Junto a los ríos de Babilonia
nos sentábamos a llorar de nostalgia;
de los sauces que estaban en la orilla
colgamos nuestras arpas.

{bold}
Tu recuerdo, Señor, es mi alegría.
{/bold}

Aquellos que cautivos nos tenían
pidieron que cantáramos.
Decían los opresores:
«Algún cantar de Sión, alegres, cántennos».

{bold}
Tu recuerdo, Señor, es mi alegría.
{/bold}

Pero, ¿cómo podríamos cantar
un himno al Señor en tierra extraña?
¡Que la mano derecha se me seque,
si de ti, Jerusalén, yo me olvidara!

{bold}
Tu recuerdo, Señor, es mi alegría.
{/bold}

¡Que se me pegue al paladar la lengua,
Jerusalén, si no te recordara,
o si, fuera de ti,
alguna otra alegría yo buscara!

{bold}
Tu recuerdo, Señor, es mi alegría.
{/bold}
`
  },

  {
    id: "scua5B",
    titulo: "Salmo 50",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Crea en mí, Señor, un corazón puro.
{/bold}

Por tu inmensa compasión y misericordia, Señor, apiádate de mí y
olvida mis ofensas. Lávame bien de todos mis delitos
y purifícame de mis pecados.

{bold}
Crea en mí, Señor, un corazón puro.
{/bold}

Crea en mí, Señor, un corazón puro,
un espíritu nuevo para cumplir tus mandamientos.
No me arrojes, Señor, lejos de ti,
ni retires de mí tu santo espíritu.

{bold}
Crea en mí, Señor, un corazón puro.
{/bold}

Devuélveme tu salvación, que regocija,
y mantén en mí un alma generosa.
Enseñaré a los descarriados tus caminos
y volverán a ti los pecadores.

{bold}
Crea en mí, Señor, un corazón puro.
{/bold}
`
  },


  // SEMANA SANTA / PASCUA

  {
    id: "ssem_ramosB",
    titulo: "Salmo 21",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Todos los que me ven, de mí se burlan;
me hacen gestos y dicen:
«Confiaba en el Señor, pues que él lo salve;
si de veras lo ama, que lo libre».

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Los malvados me cercan por doquiera
como rabiosos perros.
Mis manos y mis pies han taladrado
y se pueden contar todos mis huesos.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Reparten entre sí mis vestiduras
y se juegan mi túnica a los dados.
Señor, auxilio mío, ven y ayúdame,
no te quedes de mí tan alejado.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

A mis hermanos contaré tu gloria
y en la asamblea alabaré tu nombre.
Que alaben al Señor los que lo temen.
Que el pueblo de Israel siempre lo adore.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}
`
  },
  {
    id: "ssem_pascuaB",
    titulo: "Salmo 117",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

Te damos gracias, Señor, porque eres bueno,
porque tu misericordia es eterna.
Diga la casa de Israel:
«Su misericordia es eterna».

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

La diestra del Señor es poderosa,
la diestra del Señor es nuestro orgullo.
No moriré, continuaré viviendo,
para contar lo que el Señor ha hecho.

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}
`
  },

  // TIEMPO PASCUAL

  {
    id: "spas2B",
    titulo: "Salmo 117",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

Diga la casa de Israel: «Su misericordia es eterna».
Diga la casa de Aarón: «Su misericordia es eterna».
Digan los que temen al Señor: «Su misericordia es eterna».

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

La diestra del Señor es poderosa,
la diestra del Señor es nuestro orgullo.
No moriré, continuaré viviendo
para contar lo que el Señor ha hecho.
Me castigó, me castigó el Señor;
pero no me abandonó a la muerte.

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.
Éste es el día del triunfo del Señor,
día de júbilo y de gozo.

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}
`
  },
  {
    id: "spas3B",
    titulo: "Salmo 4",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
En ti, Señor, confío. Aleluya.
{/bold}

Tú que conoces lo justo de mi causa,
Señor, responde a mi clamor.
Tú que me has sacado con bien de mis angustias,
apiádate y escucha mi oración.

{bold}
En ti, Señor, confío. Aleluya.
{/bold}

Admirable en bondad
ha sido el Señor para conmigo,
y siempre que lo invoco me ha escuchado;
por eso en él confío.

{bold}
En ti, Señor, confío. Aleluya.
{/bold}

En paz, Señor, me acuesto
y duermo en paz,
pues sólo tú, Señor,
eres mi tranquilidad.

{bold}
En ti, Señor, confío. Aleluya.
{/bold}
`
  },
  {
    id: "spas4B",
    titulo: "Salmo 117",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
La piedra que desecharon los constructores es ahora la piedra angular. Aleluya.
{/bold}

Te damos gracias, Señor, porque eres bueno,
porque tu misericordia es eterna.
Más vale refugiarse en el Señor,
que poner en los hombres la confianza;
más vale refugiarse en el Señor,
que buscar con los fuertes una alianza.

{bold}
La piedra que desecharon los constructores es ahora la piedra angular. Aleluya.
{/bold}

Te doy gracias, Señor, pues me escuchaste
y fuiste para mí la salvación.
La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.

{bold}
La piedra que desecharon los constructores es ahora la piedra angular. Aleluya.
{/bold}

Bendito el que viene en nombre del Señor.
Que Dios desde su templo nos bendiga.
Tú eres mi Dios, y te doy gracias.
Tú eres mi Dios, y yo te alabo.
Te damos gracias, Señor, porque eres bueno,
porque tu misericordia es eterna.

{bold}
La piedra que desecharon los constructores es ahora la piedra angular. Aleluya.
{/bold}
`
  },
  {
    id: "spas5B",
    titulo: "Salmo 21",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
Bendito sea el Señor. Aleluya.
{/bold}

Le cumpliré mis promesas al Señor
delante de sus fieles.
Los pobres comerán hasta saciarse
y alabarán al Señor los que lo buscan:
su corazón ha de vivir para siempre.

{bold}
Bendito sea el Señor. Aleluya.
{/bold}

Recordarán al Señor y volverán a él
desde los últimos lugares del mundo;
en su presencia se postrarán
todas las familias de los pueblos.
Sólo ante él se postrarán todos los que mueren.

{bold}
Bendito sea el Señor. Aleluya.
{/bold}

Mi descendencia lo servirá
y le contará a la siguiente generación,
al pueblo que ha de nacer: la justicia del Señor
y todo lo que él ha hecho.

{bold}
Bendito sea el Señor. Aleluya.
{/bold}
`
  },
  {
    id: "spas6B",
    titulo: "Salmo 97",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
El Señor nos ha mostrado su amor y su lealtad. Aleluya.
{/bold}

Cantemos al Señor un canto nuevo, pues ha hecho maravillas.
Su diestra y su santo brazo le han dado la victoria.

{bold}
El Señor nos ha mostrado su amor y su lealtad. Aleluya.
{/bold}

El Señor ha dado a conocer su victoria
y ha revelado a las naciones su justicia.
Una vez más ha demostrado Dios su amor y su lealtad
hacia Israel.

{bold}
El Señor nos ha mostrado su amor y su lealtad. Aleluya.
{/bold}

La tierra entera ha contemplado la victoria de nuestro Dios.
Que todos los pueblos y naciones aclamen con júbilo al Señor.

{bold}
El Señor nos ha mostrado su amor y su lealtad. Aleluya.
{/bold}
`
  },

  // TIEMPO ORDINARIO (9-34)

{
    id: "sord9B",
    titulo: "Salmo 80",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es nuestra fortaleza.
{/bold}

Entonemos un canto al son de las guitarras y del arpa.
Que suene la trompeta en esta fiesta,
que conmemora nuestra alianza.

{bold}
El Señor es nuestra fortaleza.
{/bold}

Porque ésta es una ley en Israel,
es un precepto que el Dios de Jacob estableció para su pueblo,
cuando lo rescató de Egipto.

{bold}
El Señor es nuestra fortaleza.
{/bold}

Oyó Israel palabras nunca oídas:
«He quitado la carga de tus hombros
y el pesado canasto de tus manos.
Clamaste en la aflicción y te libré.

{bold}
El Señor es nuestra fortaleza.
{/bold}

No tendrás otro Dios, fuera de mí,
ni adorarás a dioses extranjeros.
Pues yo, el Señor, soy el Dios tuyo,
el que te sacó de Egipto, tu destierro».

{bold}
El Señor es nuestra fortaleza.
{/bold}
`
  },

  {
    id: "sord10B",
    titulo: "Salmo 129",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Desde el abismo de mis pecados clamo a ti;
Señor, escucha mi clamor;
que estén atentos tus oídos a mi voz suplicante.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Si conservaras el recuerdo de las culpas,
¿quién habría, Señor, que se salvara?
Pero de ti procede el perdón,
por eso con amor te veneramos.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Confío en el Señor, mi alma espera y confía en su palabra;
mi alma aguarda al Señor,
mucho más que a la aurora el centinela.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}

Como aguarda a la aurora el centinela,
aguarda Israel al Señor,
porque del Señor viene la misericordia
y la abundancia de la redención,
y él redimirá a su pueblo de todas sus iniquidades.

{bold}
Perdónanos, Señor, y viviremos.
{/bold}
`
  },

  {
    id: "sord11B",
    titulo: "Salmo 91",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}

¡Qué bueno es darte gracias, Dios altísimo,
y celebrar tu nombre,
pregonando tu amor cada mañana
y tu fidelidad, todas las noches!

{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}

Los justos crecerán como las palmas,
como los cedros en los altos montes;
plantados en la casa del Señor,
en medio de sus atrios darán flores.

{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}

Seguirán dando fruto en su vejez,
frondosos y lozanos como jóvenes,
para anunciar que en Dios, mi protector,
ni maldad ni injusticia se conocen.

{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}
`
  },

  {
    id: "sord12B",
    titulo: "Salmo 106",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Demos gracias al Señor por sus bondades.
{/bold}

Los que la mar surcaban con sus naves,
por las aguas inmensas negociando,
el poder del Señor y sus prodigios
en medio del abismo contemplaron.

{bold}
Demos gracias al Señor por sus bondades.
{/bold}

Habló el Señor y un viento huracanado las olas encrespó;
al cielo y al abismo eran lanzados,
sobrecogidos de terror.

{bold}
Demos gracias al Señor por sus bondades.
{/bold}

Clamaron al Señor en tal apuro
y él los libró de sus congojas.
Cambió la tempestad en suave brisa
y apaciguó las olas.

{bold}
Demos gracias al Señor por sus bondades.
{/bold}

Se alegraron al ver la mar tranquila
y el Señor los llevó al puerto anhelado.
Den gracias al Señor por los prodigios
que su amor por el hombre ha realizado.

{bold}
Demos gracias al Señor por sus bondades.
{/bold}
`
  },

  {
    id: "sord13B",
    titulo: "Salmo 29",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Te alabaré, Señor, eternamente.
{/bold}

Te alabaré, Señor,
pues no dejaste que se rieran de mí mis enemigos.
Tú, Señor, me salvaste de la muerte
y a punto de morir, me reviviste.

{bold}
Te alabaré, Señor, eternamente.
{/bold}

Alaben al Señor quienes lo aman,
den gracias a su nombre,
porque su ira dura un solo instante
y su bondad, toda la vida.
El llanto nos visita por la tarde;
por la mañana, el júbilo.

{bold}
Te alabaré, Señor, eternamente.
{/bold}

Escúchame, Señor, y compadécete;
Señor, ven en mi ayuda.
Convertiste mi duelo en alegría,
te alabaré por eso eternamente.

{bold}
Te alabaré, Señor, eternamente.
{/bold}
`
  },

  {
    id: "sord14B",
    titulo: "Salmo 122",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Ten piedad de nosotros, ten piedad.
{/bold}

En ti, Señor, que habitas en lo alto,
fijos los ojos tengo,
como fijan sus ojos en las manos de su señor, los siervos.

{bold}
Ten piedad de nosotros, ten piedad.
{/bold}

Así como la esclava en su señora tiene fijos los ojos,
fijos en el Señor están los nuestros,
hasta que Dios se apiade de nosotros.

{bold}
Ten piedad de nosotros, ten piedad.
{/bold}

Ten piedad de nosotros, ten piedad,
porque estamos, Señor, hartos de injurias;
saturados estamos de desprecios,
de insolencias y burlas.

{bold}
Ten piedad de nosotros, ten piedad.
{/bold}
`
  },

  {
    id: "sord15B",
    titulo: "Salmo 84",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Muéstranos, Señor, tu misericordia.
{/bold}

Escucharé las palabras del Señor,
palabras de paz para su pueblo santo.
Está ya cerca nuestra salvación
y la gloria del Señor habitará en la tierra.

{bold}
Muéstranos, Señor, tu misericordia.
{/bold}

La misericordia y la verdad se encontraron,
la justicia y la paz se besaron,
la fidelidad brotó en la tierra
y la justicia vino del cielo.

{bold}
Muéstranos, Señor, tu misericordia.
{/bold}

Cuando el Señor nos muestre su bondad,
nuestra tierra producirá su fruto.
La justicia le abrirá camino al Señor
e irá siguiendo sus pisadas.

{bold}
Muéstranos, Señor, tu misericordia.
{/bold}
`
  },

  {
    id: "sord16B",
    titulo: "Salmo 22",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

El Señor es mi pastor, nada me falta;
en verdes praderas me hace reposar
y hacia fuentes tranquilas me conduce
para reparar mis fuerzas.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Por ser un Dios fiel a sus promesas,
me guía por el sendero recto;
así, aunque camine por cañadas oscuras,
nada temo, porque tú estás conmigo.
Tu vara y tu cayado me dan seguridad.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tú mismo me preparas la mesa,
a despecho de mis adversarios;
me unges la cabeza con perfume
y llenas mi copa hasta los bordes.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tu bondad y tu misericordia me acompañarán
todos los días de mi vida;
y viviré en la casa del Señor
por años sin término.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}
`
  },

  {
    id: "sord17B",
    titulo: "Salmo 144",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Bendeciré al Señor eternamente.
{/bold}

Que te alaben, Señor, todas tus obras
y que todos tus fieles te bendigan.
Que proclamen la gloria de tu reino
y den a conocer tus maravillas.

{bold}
Bendeciré al Señor eternamente.
{/bold}

A ti, Señor, sus ojos vuelven todos
y tú los alimentas a su tiempo.
Abres, Señor, tus manos generosas
y cuantos viven quedan satisfechos.

{bold}
Bendeciré al Señor eternamente.
{/bold}

Siempre es justo el Señor en sus designios
y están llenas de amor todas sus obras.
No está lejos de aquellos que lo buscan;
muy cerca está el Señor de quien lo invoca.

{bold}
Bendeciré al Señor eternamente.
{/bold}
`
  },

  {
    id: "sord18B",
    titulo: "Salmo 77",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor les dio pan del cielo.
{/bold}

Cuanto hemos escuchado y conocemos
del poder del Señor y de su gloria,
cuanto nos han narrado nuestros padres,
nuestros hijos lo oirán de nuestra boca.

{bold}
El Señor les dio pan del cielo.
{/bold}

A las nubes mandó desde lo alto
que abrieran las compuertas de los cielos;
hizo llover maná sobre su pueblo,
trigo celeste envió como alimento.

{bold}
El Señor les dio pan del cielo.
{/bold}

Así el hombre comió pan de los ángeles;
Dios le dio de comer en abundancia
y luego los condujo hasta la tierra y el monte
que su diestra conquistara.

{bold}
El Señor les dio pan del cielo.
{/bold}
`
  },

  {
    id: "sord19B",
    titulo: "Salmo 33",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Bendeciré al Señor a todas horas,
no cesará mi boca de alabarlo.
Yo me siento orgulloso del Señor,
que se alegre su pueblo al escucharlo.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Proclamemos la grandeza del Señor
y alabemos todos juntos su poder.
Cuando acudí al Señor, me hizo caso
y me libró de todos mis temores.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Confía en el Señor y saltarás de gusto;
jamás te sentirás decepcionado,
porque el Señor escucha el clamor de los pobres
y los libra de todas sus angustias.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Junto a aquellos que temen al Señor
el ángel del Señor acampa y los protege.
Haz la prueba y verás qué bueno es el Señor.
Dichoso el hombre que se refugia en él.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}
`
  },

  {
    id: "sord20B",
    titulo: "Salmo 33",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Bendeciré al Señor a todas horas,
no cesará mi boca de alabarlo.
Yo me siento orgulloso del Señor;
que se alegre su pueblo al escucharlo.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Que amen al Señor todos sus fieles,
pues nada faltará a los que lo aman.
El rico empobrece y pasa hambre;
a quien busca al Señor, nada le falta.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Escúchame, hijo mío:
voy a enseñarte cómo amar al Señor.
¿Quieres vivir y disfrutar la vida?
Guarda del mal tu lengua
y aleja de tus labios el engaño.
Apártate del mal y haz el bien;
busca la paz y ve tras ella.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}
`
  },

  {
    id: "sord21B",
    titulo: "Salmo 33",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Bendeciré al Señor a todas horas,
no cesará mi boca de alabarlo.
Yo me siento orgulloso del Señor,
que se alegre su pueblo al escucharlo.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Los ojos del Señor cuidan al justo,
y a su clamor están atentos sus oídos.
Contra el malvado, en cambio, está el Señor,
para borrar de la tierra su recuerdo.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Escucha el Señor al hombre justo
y lo libra de todas sus congojas.
El Señor no está lejos de sus fieles
y levanta a las almas abatidas.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Muchas tribulaciones pasa el justo,
pero de todas ellas Dios lo libra.
Por los huesos del justo vela Dios,
sin dejar que ninguno se le quiebre.
Salva el Señor la vida de sus siervos;
no morirán quienes en él esperan.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}
`
  },

  {
    id: "sord22B",
    titulo: "Salmo 14",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}

El hombre que procede honradamente y obra con justicia;
el que es sincero en sus palabras
y con su lengua a nadie desprestigia.

{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}

Quien no hace mal al prójimo ni difama al vecino;
quien no ve con aprecio a los malvados,
pero honra a quienes temen al Altísimo.

{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}

Quien presta sin usura
y quien no acepta soborno en perjuicio de inocentes,
ése será agradable a los ojos de Dios eternamente.

{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}
`
  },

  {
    id: "sord23B",
    titulo: "Salmo 145",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Alaba, alma mía, al Señor.
{/bold}

El Señor siempre es fiel a su palabra,
y es quien hace justicia al oprimido;
él proporciona pan a los hambrientos
y libera al cautivo.

{bold}
Alaba, alma mía, al Señor.
{/bold}

Abre el Señor los ojos de los ciegos
y alivia al agobiado.
Ama el Señor al hombre justo
y toma al forastero a su cuidado.

{bold}
Alaba, alma mía, al Señor.
{/bold}

A la viuda y al huérfano sustenta
y trastorna los planes del inicuo.
Reina el Señor eternamente,
reina tu Dios, oh Sión, reina por siglos.

{bold}
Alaba, alma mía, al Señor.
{/bold}
`
  },

  {
    id: "sord24B",
    titulo: "Salmo 114",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Caminaré en la presencia del Señor.
{/bold}

Amo al Señor porque escucha el clamor de mi plegaria,
porque me prestó atención cuando mi voz lo llamaba.

{bold}
Caminaré en la presencia del Señor.
{/bold}

Redes de angustia y de muerte me alcanzaron y me ahogaban.
Entonces rogué al Señor que la vida me salvara.

{bold}
Caminaré en la presencia del Señor.
{/bold}

El Señor es bueno y justo,
nuestro Dios es compasivo.
A mí, débil, me salvó
y protege a los sencillos.

{bold}
Caminaré en la presencia del Señor.
{/bold}

Mi alma libró de la muerte;
del llanto los ojos míos,
y ha evitado que mis pies tropiecen por el camino.
Caminaré ante el Señor por la tierra de los vivos.

{bold}
Caminaré en la presencia del Señor.
{/bold}
`
  },

  {
    id: "sord25B",
    titulo: "Salmo 53",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es quien me ayuda.
{/bold}

Sálvame, Dios mío, por tu nombre;
con tu poder defiéndeme.
Escucha, Señor, mi oración
y a mis palabras atiende.

{bold}
El Señor es quien me ayuda.
{/bold}

Gente arrogante y violenta contra mí se ha levantado.
Andan queriendo matarme.
¡Dios los tiene sin cuidado!

{bold}
El Señor es quien me ayuda.
{/bold}

Pero el Señor Dios es mi ayuda,
él, quien me mantiene vivo.
Por eso te ofreceré con agrado un sacrificio,
y te agradeceré, Señor,
tu inmensa bondad conmigo.

{bold}
El Señor es quien me ayuda.
{/bold}
`
  },

  {
    id: "sord26B",
    titulo: "Salmo 18",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Los mandamientos del Señor alegran el corazón.
{/bold}

La ley del Señor es perfecta del todo y reconforta el alma;
inmutables son las palabras del Señor
y hacen sabio al sencillo.

{bold}
Los mandamientos del Señor alegran el corazón.
{/bold}

La voluntad de Dios es santa y para siempre estable;
los mandamientos del Señor son verdaderos
y enteramente justos.

{bold}
Los mandamientos del Señor alegran el corazón.
{/bold}

Aunque tu servidor se esmera en cumplir tus preceptos con cuidado,
¿quién no falta, Señor, sin advertirlo?
Perdona mis errores ignorados.

{bold}
Los mandamientos del Señor alegran el corazón.
{/bold}

Presérvame, Señor, de la soberbia,
no dejes que el orgullo me domine;
así, del gran pecado tu servidor podrá encontrarse libre.

{bold}
Los mandamientos del Señor alegran el corazón.
{/bold}
`
  },

  {
    id: "sord27B",
    titulo: "Salmo 127",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dichoso el que teme al Señor.
{/bold}

Dichoso el que teme al Señor y sigue sus caminos:
comerá del fruto de su trabajo,
será dichoso, le irá bien.

{bold}
Dichoso el que teme al Señor.
{/bold}

Su mujer, como vid fecunda, en medio de su casa;
sus hijos, como renuevos de olivo,
alrededor de su mesa.

{bold}
Dichoso el que teme al Señor.
{/bold}

Esta es la bendición del hombre que teme al Señor:
«Que el Señor te bendiga desde Sión,
que veas la prosperidad de Jerusalén
todos los días de tu vida».

{bold}
Dichoso el que teme al Señor.
{/bold}

Que veas a los hijos de tus hijos.
¡Paz a Israel!

{bold}
Dichoso el que teme al Señor.
{/bold}
`
  },

  {
    id: "sord28B",
    titulo: "Salmo 89",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Sácianos, Señor, de tu misericordia.
{/bold}

Enséñanos a ver lo que es la vida, y seremos sensatos.
¿Hasta cuándo, Señor, vas a tener compasión de tus siervos?
¿Hasta cuándo?

{bold}
Sácianos, Señor, de tu misericordia.
{/bold}

Llénanos de tu amor por la mañana
y júbilo será la vida toda.
Alégranos ahora por los días y los años
de males y congojas.

{bold}
Sácianos, Señor, de tu misericordia.
{/bold}

Haz, Señor, que tus siervos y sus hijos
puedan mirar tus obras y tu gloria.
Que el Señor bondadoso nos ayude
y dé prosperidad a nuestras obras.

{bold}
Sácianos, Señor, de tu misericordia.
{/bold}
`
  },

  {
    id: "sord29B",
    titulo: "Salmo 32",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Muéstrate bondadoso con nosotros, Señor.
{/bold}

Sincera es la palabra del Señor
y todas sus acciones son leales.
Él ama la justicia y el derecho,
la tierra llena está de sus bondades.

{bold}
Muéstrate bondadoso con nosotros, Señor.
{/bold}

Cuida el Señor de aquellos que lo temen
y en su bondad confían;
los salva de la muerte
y en épocas de hambre les da vida.

{bold}
Muéstrate bondadoso con nosotros, Señor.
{/bold}

En el Señor está nuestra esperanza,
pues él es nuestra ayuda y nuestro amparo.
Muéstrate bondadoso con nosotros,
puesto que en ti, Señor, hemos confiado.

{bold}
Muéstrate bondadoso con nosotros, Señor.
{/bold}
`
  },

  {
    id: "sord30B",
    titulo: "Salmo 125",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Cuando el Señor nos hizo volver del cautiverio,
creíamos soñar;
entonces no cesaba de reír nuestra boca
ni se cansaba entonces la lengua de cantar.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Aun los mismos paganos con asombro decían:
«¡Grandes cosas ha hecho por ellos el Señor!»
Y estábamos alegres,
pues ha hecho grandes cosas por su pueblo el Señor.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Como cambian los ríos la suerte del desierto,
cambia también ahora nuestra suerte, Señor,
y entre gritos de júbilo cosecharán
aquellos que siembran con dolor.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Al ir, iban llorando, cargando la semilla;
al regresar, cantando vendrán con sus gavillas.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}
`
  },

  {
    id: "sord31B",
    titulo: "Salmo 17",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Yo te amo, Señor, tú eres mi fuerza.
{/bold}

Yo te amo, Señor, tú eres mi fuerza,
el Dios que me protege y me libera.

{bold}
Yo te amo, Señor, tú eres mi fuerza.
{/bold}

Tú eres mi refugio, mi salvación,
mi escudo, mi castillo.
Cuando invoqué al Señor de mi esperanza,
al punto me libró de mis enemigos.

{bold}
Yo te amo, Señor, tú eres mi fuerza.
{/bold}

Bendito seas, Señor, que me proteges;
que tú, mi salvador, seas bendecido.
Tú concediste al rey grandes victorias
y mostraste tu amor a tu elegido.

{bold}
Yo te amo, Señor, tú eres mi fuerza.
{/bold}
`
  },

  {
    id: "sord32B",
    titulo: "Salmo 145",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor siempre es fiel a su palabra.
{/bold}

El Señor siempre es fiel a su palabra,
y es quien hace justicia al oprimido;
él proporciona pan a los hambrientos
y libera al cautivo.

{bold}
El Señor siempre es fiel a su palabra.
{/bold}

Abre el Señor los ojos de los ciegos
y alivia al agobiado.
Ama el Señor al hombre justo
y toma al forastero a su cuidado.

{bold}
El Señor siempre es fiel a su palabra.
{/bold}

A la viuda y al huérfano sustenta
y trastorna los planes del inicuo.
Reina el Señor eternamente,
reina tu Dios, oh Sión, reina por siglos.

{bold}
El Señor siempre es fiel a su palabra.
{/bold}
`
  },

  {
    id: "sord33B",
    titulo: "Salmo 15",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}

El Señor es la parte que me ha tocado en herencia:
mi vida está en sus manos.
Tengo siempre presente al Señor
y con él a mi lado, jamás tropezaré.

{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}

Por eso se me alegran el corazón y el alma
y mi cuerpo vivirá tranquilo,
porque tú no me abandonarás a la muerte
ni dejarás que sufra yo la corrupción.

{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}

Enséñame el camino de la vida,
sáciame de gozo en tu presencia
y de alegría perpetua junto a ti.

{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}
`
  },

  {
    id: "sord34B",
    titulo: "Salmo 92",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, tú eres nuestro rey.
{/bold}

Tú eres, Señor, el rey de todos los reyes.
Estás revestido de poder y majestad.

{bold}
Señor, tú eres nuestro rey.
{/bold}

Tú mantienes el orbe y no vacila.
Eres eterno, y para siempre está firme tu trono.

{bold}
Señor, tú eres nuestro rey.
{/bold}

Muy dignas de confianza son tus leyes
y desde hoy y para siempre, Señor,
la santidad adorna tu templo.

{bold}
Señor, tú eres nuestro rey.
{/bold}
`
  },

  // CICLO C

  // ADVIENTO

  {
    id: "sadv1C",
    titulo: "Salmo 24",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Descúbrenos, Señor, tus caminos,
guíanos con la verdad de tu doctrina.
Tú eres nuestro Dios y salvador
y tenemos en ti nuestra esperanza.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Porque el Señor es recto y bondadoso,
indica a los pecadores el sendero,
guía por la senda recta a los humildes
y descubre a los pobres sus caminos.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}

Con quien guarda su alianza y sus mandatos,
el Señor es leal y bondadoso.
El Señor se descubre a quien lo teme
y le enseña el sentido de su alianza.

{bold}
Descúbrenos, Señor, tus caminos.
{/bold}
`
  },
  {
    id: "sadv2C",
    titulo: "Salmo 125",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Cuando el Señor nos hizo volver del cautiverio,
creíamos soñar;
entonces no cesaba de reír nuestra boca,
ni se cansaba entonces la lengua de cantar.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Aun los mismos paganos con asombro decían:
«¡Grandes cosas ha hecho por ellos el Señor!»
Y estábamos alegres,
pues ha hecho grandes cosas por su pueblo el Señor.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Como cambian los ríos la suerte del desierto,
cambia también ahora nuestra suerte, Señor,
y entre gritos de júbilo cosecharán
aquellos que siembran con dolor.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Al ir, iban llorando, cargando la semilla;
al regresar, cantando
vendrán con sus gavillas.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}
`
  },
  {
    id: "sadv3C",
    titulo: "Isaías 12",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi Dios y salvador.
{/bold}

El Señor es mi Dios y salvador,
con él estoy seguro y nada temo.
El Señor es mi protección y mi fuerza
y ha sido mi salvación.
Sacarán agua con gozo de la fuente de salvación.

{bold}
El Señor es mi Dios y salvador.
{/bold}

Den gracias al Señor,
invoquen su nombre,
cuenten a los pueblos sus hazañas,
proclamen que su nombre es sublime.

{bold}
El Señor es mi Dios y salvador.
{/bold}

Alaben al Señor por sus proezas,
anúncienlas a toda la tierra.
Griten jubilosos, habitantes de Sión,
porque el Dios de Israel ha sido grande con ustedes.

{bold}
El Señor es mi Dios y salvador.
{/bold}
`
  },
  {
    id: "sadv4C",
    titulo: "Salmo 79",
    autor: "",
    categoria: "adviento",
    tonoOriginal: "",
    letra: `
{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}

Escúchanos, pastor de Israel;
tú que estás rodeado de querubines,
manifiéstate,
despierta tu poder y ven a salvarnos.

{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}

Señor, Dios de los ejércitos, vuelve tus ojos,
mira tu viña y visítala;
protege la cepa plantada por tu mano,
el renuevo que tú mismo cultivaste.

{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}

Que tu diestra defienda al que elegiste,
al hombre que has fortalecido.
Ya no nos alejaremos de ti;
consérvanos la vida y alabaremos tu poder.

{bold}
Señor, muéstranos tu favor y sálvanos.
{/bold}
`
  },

  // NAVIDAD

  {
    id: "snav1C",
    titulo: "Salmo 83",
    autor: "",
    categoria: "navidad",
    tonoOriginal: "",
    letra: `
{bold}
Señor, dichosos los que viven en tu casa.
{/bold}

Anhelando los atrios del Señor se consume mi alma.
Todo mi ser de gozo se estremece y el Dios vivo es la causa.

{bold}
Señor, dichosos los que viven en tu casa.
{/bold}

Dichosos los que viven en tu casa, te alabarán para siempre;
dichosos los que encuentran en ti su fuerza y la esperanza de su corazón.

{bold}
Señor, dichosos los que viven en tu casa.
{/bold}

Escucha mi oración, Señor de los ejércitos; Dios de Jacob, atiéndeme.
Míranos, Dios y protector nuestro, y contempla el rostro de tu Mesías.

{bold}
Señor, dichosos los que viven en tu casa.
{/bold}
`
  },


  {
    id: "snav4C",
    titulo: "Salmo 103",
    autor: "",
    categoria: "navidad",
    tonoOriginal: "",
    letra: `
{bold}
Bendice al Señor, alma mía.
{/bold}

Bendice al Señor, alma mía;
Señor y Dios mío, inmensa es tu grandeza.
Te vistes de belleza y majestad,
la luz te envuelve como un manto.

{bold}
Bendice al Señor, alma mía.
{/bold}

Por encima de las aguas construyes tu morada.
Las nubes son tu carro;
los vientos, tus alas y mensajeros;
y tus servidoras, las ardientes llamas.

{bold}
Bendice al Señor, alma mía.
{/bold}

¡Qué numerosas son tus obras, Señor,
y todas las hiciste con maestría!
La tierra está llena de tus creaturas,
y tu mar, enorme a lo largo y a lo ancho,
está lleno de animales pequeños y grandes.

{bold}
Bendice al Señor, alma mía.
{/bold}

Todos los vivientes aguardan
que les des de comer a su tiempo;
les das el alimento y lo recogen,
abres tu mano y se sacian de bienes.

{bold}
Bendice al Señor, alma mía.
{/bold}

Si retiras tu aliento, toda creatura muere
y vuelve al polvo.
Pero envías tu espíritu, que da vida,
y renuevas el aspecto de la tierra.

{bold}
Bendice al Señor, alma mía.
{/bold}
`
  },


  // TIEMPO ORDINARIO (1-8)

  {
    id: "sord2C",
    titulo: "Salmo 95",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Cantemos la grandeza del Señor.
{/bold}

Cantemos al Señor un nuevo canto,
que le cante al Señor toda la tierra;
cantemos al Señor y bendigámoslo.

{bold}
Cantemos la grandeza del Señor.
{/bold}

Proclamemos su amor día tras día,
su grandeza anunciemos a los pueblos;
de nación en nación, sus maravillas.

{bold}
Cantemos la grandeza del Señor.
{/bold}

Alaben al Señor, pueblos del orbe,
reconozcan su gloria y su poder
y tribútenle honores a su nombre.

{bold}
Cantemos la grandeza del Señor.
{/bold}

Caigamos en su templo de rodillas.
Tiemblen ante el Señor los atrevidos.
«Reina el Señor», digamos a los pueblos,
gobierna a las naciones con justicia.

{bold}
Cantemos la grandeza del Señor.
{/bold}
`
  },

  {
    id: "sord3C",
    titulo: "Salmo 18",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

La ley del Señor es perfecta del todo
y reconforta el alma;
inmutables son las palabras del Señor
y hacen sabio al sencillo.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

En los mandamientos del Señor hay rectitud
y alegría para el corazón;
son luz los preceptos del Señor
para alumbrar el camino.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

La voluntad de Dios es santa
y para siempre estable;
los mandamientos del Señor son verdaderos
y enteramente justos.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}

Que sean gratas las palabras de mi boca
y los anhelos de mi corazón.
Haz, Señor, que siempre te busque,
pues eres mi refugio y salvación.

{bold}
Tú tienes, Señor, palabras de vida eterna.
{/bold}
`
  },

  {
    id: "sord4C",
    titulo: "Salmo 70",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, tú eres mi esperanza.
{/bold}

Señor, tú eres mi esperanza,
que no quede yo jamás defraudado.
Tú, que eres justo, ayúdame y defiéndeme;
escucha mi oración y ponme a salvo.

{bold}
Señor, tú eres mi esperanza.
{/bold}

Sé para mí un refugio,
ciudad fortificada en que me salves.
Y pues eres mi auxilio y mi defensa,
líbrame, Señor, de los malvados.

{bold}
Señor, tú eres mi esperanza.
{/bold}

Señor, tú eres mi esperanza;
desde mi juventud en ti confío.
Desde que estaba en el seno de mi madre,
yo me apoyaba en ti y tú me sostenías.

{bold}
Señor, tú eres mi esperanza.
{/bold}

Yo proclamaré siempre tu justicia
y a todas horas, tu misericordia.
Me enseñaste a alabarte desde niño
y seguir alabándote es mi orgullo.

{bold}
Señor, tú eres mi esperanza.
{/bold}
`
  },

  {
    id: "sord5C",
    titulo: "Salmo 137",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Cuando te invocamos, Señor, nos escuchaste.
{/bold}

De todo corazón te damos gracias, Señor,
porque escuchaste nuestros ruegos.
Te cantaremos delante de tus ángeles,
te adoraremos en tu templo.

{bold}
Cuando te invocamos, Señor, nos escuchaste.
{/bold}

Señor, te damos gracias
por tu lealtad y por tu amor:
siempre que te invocamos nos oíste
y nos llenaste de valor.

{bold}
Cuando te invocamos, Señor, nos escuchaste.
{/bold}

Que todos los reyes de la tierra te reconozcan,
al escuchar tus prodigios.
Que alaben tus caminos,
porque tu gloria es inmensa.

{bold}
Cuando te invocamos, Señor, nos escuchaste.
{/bold}

Tu mano, Señor, nos pondrá a salvo,
y así concluirás en nosotros tu obra.
Señor, tu amor perdura eternamente;
obra tuya soy, no me abandones.

{bold}
Cuando te invocamos, Señor, nos escuchaste.
{/bold}
`
  },

  {
    id: "sord6C",
    titulo: "Salmo 1",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dichoso el hombre que confía en el Señor.
{/bold}

Dichoso aquel que no se guía por mundanos criterios,
que no anda en malos pasos ni se burla del bueno,
que ama la ley de Dios
y se goza en cumplir sus mandamientos.

{bold}
Dichoso el hombre que confía en el Señor.
{/bold}

Es como un árbol plantado junto al río,
que da fruto a su tiempo y nunca se marchita.
En todo tendrá éxito.

{bold}
Dichoso el hombre que confía en el Señor.
{/bold}

En cambio los malvados serán
como la paja barrida por el viento.
Porque el Señor protege el camino del justo
y al malo sus caminos acaban por perderlo.

{bold}
Dichoso el hombre que confía en el Señor.
{/bold}
`
  },

  {
    id: "sord7C",
    titulo: "Salmo 102",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es compasivo y misericordioso.
{/bold}

Bendice al Señor, alma mía,
que todo mi ser bendiga su santo nombre.
Bendice al Señor, alma mía,
y no te olvides de sus beneficios.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor perdona tus pecados
y cura tus enfermedades;
él rescata tu vida del sepulcro
y te colma de amor y de ternura.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
No nos trata como merecen nuestras culpas,
ni nos paga según nuestros pecados.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

Como dista el oriente del ocaso,
así aleja de nosotros nuestros delitos;
como un padre es compasivo con sus hijos,
así es compasivo el Señor con quien lo ama.

{bold}
El Señor es compasivo y misericordioso.
{/bold}
`
  },

  {
    id: "sord8C",
    titulo: "Salmo 91",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}

¡Qué bueno es darte gracias, Dios altísimo,
y celebrar tu nombre,
pregonando tu amor cada mañana
y tu fidelidad, todas las noches!

{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}

Los justos crecerán como las palmas,
como los cedros en los altos montes;
plantados en la casa del Señor,
en medio de sus atrios darán flores.

{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}

Seguirán dando fruto en su vejez,
frondosos y lozanos como jóvenes,
para anunciar que en Dios, mi protector,
ni maldad ni injusticia se conocen.

{bold}
¡Qué bueno es darte gracias, Señor!
{/bold}
`
  },


  // CUARESMA

  {
    id: "scua1C",
    titulo: "Salmo 90",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Tú eres mi Dios y en ti confío.
{/bold}

Tú, que vives al amparo del Altísimo
y descansas a la sombra del todopoderoso,
dile al Señor: «Tú eres mi refugio y fortaleza;
tú eres mi Dios y en ti confío».

{bold}
Tú eres mi Dios y en ti confío.
{/bold}

No te sucederá desgracia alguna,
ninguna calamidad caerá sobre tu casa,
pues el Señor ha dado a sus ángeles
la orden de protegerte a donde quiera que vayas.

{bold}
Tú eres mi Dios y en ti confío.
{/bold}

Los ángeles de Dios te llevarán en brazos
para que no te tropieces con las piedras,
podrás pisar los escorpiones y las víboras
y dominar las fieras.

{bold}
Tú eres mi Dios y en ti confío.
{/bold}

«Puesto que tú me conoces y me amas,
dice el Señor, yo te libraré y te pondré a salvo.
Cuando tú me invoques, yo te escucharé,
y en tus angustias estaré contigo,
te libraré de ellas y te colmaré de honores».

{bold}
Tú eres mi Dios y en ti confío.
{/bold}
`
  },

  {
    id: "scua2C",
    titulo: "Salmo 26",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi luz y mi salvación.
{/bold}

El Señor es mi luz y mi salvación,
¿a quién voy a tenerle miedo?
El Señor es la defensa de mi vida,
¿quién podrá hacerme temblar?

{bold}
El Señor es mi luz y mi salvación.
{/bold}

Oye, Señor, mi voz y mis clamores
y tenme compasión;
el corazón me dice que te busque
y buscándote estoy.

{bold}
El Señor es mi luz y mi salvación.
{/bold}

No rechaces con cólera a tu siervo,
tú eres mi único auxilio;
no me abandones ni me dejes solo,
Dios y salvador mío.

{bold}
El Señor es mi luz y mi salvación.
{/bold}

La bondad del Señor espero
ver en esta misma vida.
Ármate de valor y fortaleza
y en el Señor confía.

{bold}
El Señor es mi luz y mi salvación.
{/bold}
`
  },

  {
    id: "scua3C",
    titulo: "Salmo 102",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es compasivo y misericordioso.
{/bold}

Bendice al Señor, alma mía,
que todo mi ser bendiga su santo nombre.
Bendice al Señor, alma mía,
y no te olvides de sus beneficios.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor perdona tus pecados
y cura tus enfermedades;
él rescata tu vida del sepulcro
y te colma de amor y de ternura.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor hace justicia
y le da la razón al oprimido.
A Moisés le mostró su bondad,
y sus prodigios al pueblo de Israel.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
Como desde la tierra hasta el cielo,
así es de grande su misericordia.

{bold}
El Señor es compasivo y misericordioso.
{/bold}
`
  },

  {
    id: "scua4C",
    titulo: "Salmo 33",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Bendeciré al Señor a todas horas,
no cesará mi boca de alabarlo.
Yo me siento orgulloso del Señor,
que se alegre su pueblo al escucharlo.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Proclamemos la grandeza del Señor
y alabemos todos juntos su poder.
Cuando acudí al Señor, me hizo caso
y me libró de todos mis temores.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}

Confía en el Señor y saltarás de gusto,
jamás te sentirás decepcionado,
porque el Señor escucha el clamor de los pobres
y los libra de todas sus angustias.

{bold}
Haz la prueba y verás qué bueno es el Señor.
{/bold}
`
  },

  {
    id: "scua5C",
    titulo: "Salmo 125",
    autor: "",
    categoria: "cuaresma",
    tonoOriginal: "",
    letra: `
{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Cuando el Señor nos hizo volver del cautiverio,
creíamos soñar;
entonces no cesaba de reír nuestra boca,
ni se cansaba entonces la lengua de cantar.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Aun los mismos paganos con asombro decían:
«¡Grandes cosas ha hecho por ellos el Señor!»
Y estábamos alegres,
pues ha hecho grandes cosas por su pueblo el Señor.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Como cambian los ríos la suerte del desierto,
cambia también ahora nuestra suerte, Señor,
y entre gritos de júbilo cosecharán
aquellos que siembran con dolor.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}

Al ir, iban llorando, cargando la semilla;
al regresar, cantando
vendrán con sus gavillas.

{bold}
Grandes cosas has hecho por nosotros, Señor.
{/bold}
`
  },


  // SEMANA SANTA / PASCUA

  {
    id: "ssem_ramosC",
    titulo: "Salmo 21",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Todos los que me ven, de mí se burlan;
me hacen gestos y dicen:
«Confiaba en el Señor, pues que él lo salve;
si de veras lo ama, que lo libre».

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Los malvados me cercan por doquiera
como rabiosos perros.
Mis manos y mis pies han taladrado
y se pueden contar todos mis huesos.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

Reparten entre sí mis vestiduras
y se juegan mi túnica a los dados.
Señor, auxilio mío, ven y ayúdame,
no te quedes de mí tan alejado.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}

A mis hermanos contaré tu gloria
y en la asamblea alabaré tu nombre.
Que alaben al Señor los que lo temen.
Que el pueblo de Israel siempre lo adore.

{bold}
Dios mío, Dios mío, ¿por qué me has abandonado?
{/bold}
`
  },
  {
    id: "ssem_pascuaC",
    titulo: "Salmo 117",
    autor: "",
    categoria: "semanasanta",
    tonoOriginal: "",
    letra: `
{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

Te damos gracias, Señor, porque eres bueno,
porque tu misericordia es eterna.
Diga la casa de Israel:
«Su misericordia es eterna».

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

La diestra del Señor es poderosa,
la diestra del Señor es nuestro orgullo.
No moriré, continuaré viviendo,
para contar lo que el Señor ha hecho.

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}

La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.

{bold}
Este es el día del triunfo del Señor. Aleluya.
{/bold}
`
  },

  // TIEMPO PASCUAL

  {
    id: "spas2C",
    titulo: "Salmo 117",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

Diga la casa de Israel: «Su misericordia es eterna».
Diga la casa de Aarón: «Su misericordia es eterna».
Digan los que temen al Señor: «Su misericordia es eterna».

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

La piedra que desecharon los constructores,
es ahora la piedra angular.
Esto es obra de la mano del Señor,
es un milagro patente.
Este es el día del triunfo del Señor,
día de júbilo y de gozo.

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}

Libéranos, Señor, y danos tu victoria.
Bendito el que viene en nombre del Señor.
Que Dios desde su templo nos bendiga.
Que el Señor, nuestro Dios, nos ilumine.

{bold}
La misericordia del Señor es eterna. Aleluya.
{/bold}
`
  },
  {
    id: "spas3C",
    titulo: "Salmo 29",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
Te alabaré, Señor, eternamente. Aleluya.
{/bold}

Te alabaré, Señor,
pues no dejaste que se rieran de mí mis enemigos.
Tú, Señor, me salvaste de la muerte
y a punto de morir, me reviviste.

{bold}
Te alabaré, Señor, eternamente. Aleluya.
{/bold}

Alaben al Señor quienes lo aman,
den gracias a su nombre,
porque su ira dura un solo instante
y su bondad, toda la vida.
El llanto nos visita por la tarde;
por la mañana, el júbilo.

{bold}
Te alabaré, Señor, eternamente. Aleluya.
{/bold}

Escúchame, Señor, y compadécete;
Señor, ven en mi ayuda.
Convertiste mi duelo en alegría,
te alabaré por eso eternamente.

{bold}
Te alabaré, Señor, eternamente. Aleluya.
{/bold}
`
  },
  {
    id: "spas4C",
    titulo: "Salmo 99",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es nuestro Dios y nosotros su pueblo. Aleluya.
{/bold}

Alabemos a Dios todos los hombres,
sirvamos al Señor con alegría
y con júbilo entremos en su templo.

{bold}
El Señor es nuestro Dios y nosotros su pueblo. Aleluya.
{/bold}

Reconozcamos que el Señor es Dios,
que él fue quien nos hizo y somos suyos,
que somos su pueblo y su rebaño.

{bold}
El Señor es nuestro Dios y nosotros su pueblo. Aleluya.
{/bold}

Porque el Señor es bueno, bendigámoslo,
porque es eterna su misericordia
y su fidelidad nunca se acaba.

{bold}
El Señor es nuestro Dios y nosotros su pueblo. Aleluya.
{/bold}
`
  },
  {
    id: "spas5C",
    titulo: "Salmo 144",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
Bendeciré al Señor eternamente. Aleluya.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
Bueno es el Señor para con todos
y su amor se extiende a todas sus creaturas.

{bold}
Bendeciré al Señor eternamente. Aleluya.
{/bold}

Que te alaben, Señor, todas tus obras
y que todos tus fieles te bendigan.
Que proclamen la gloria de tu reino
y den a conocer tus maravillas.

{bold}
Bendeciré al Señor eternamente. Aleluya.
{/bold}

Que muestren a los hombres tus proezas,
el esplendor y la gloria de tu reino.
Tu reino, Señor, es para siempre,
y tu imperio, por todas las generaciones.

{bold}
Bendeciré al Señor eternamente. Aleluya.
{/bold}
`
  },
  {
    id: "spas6C",
    titulo: "Salmo 66",
    autor: "",
    categoria: "pascual",
    tonoOriginal: "",
    letra: `
{bold}
Que te alaben, Señor, todos los pueblos. Aleluya.
{/bold}

Ten piedad de nosotros y bendícenos;
vuelve, Señor, tus ojos a nosotros.
Que conozca la tierra tu bondad
y los pueblos tu obra salvadora.

{bold}
Que te alaben, Señor, todos los pueblos. Aleluya.
{/bold}

Las naciones con júbilo te canten,
porque juzgas al mundo con justicia;
con equidad tú juzgas a los pueblos
y riges en la tierra a las naciones.

{bold}
Que te alaben, Señor, todos los pueblos. Aleluya.
{/bold}

Que te alaben, Señor, todos los pueblos,
que los pueblos te aclamen todos juntos.
Que nos bendiga Dios
y que le rinda honor el mundo entero.

{bold}
Que te alaben, Señor, todos los pueblos. Aleluya.
{/bold}
`
  },

  // TIEMPO ORDINARIO (9-34)

{
    id: "sord9C",
    titulo: "Salmo 116",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Que aclamen al Señor todos los pueblos.
{/bold}

Que alaben al Señor todas las naciones,
que lo aclamen todos los pueblos.

{bold}
Que aclamen al Señor todos los pueblos.
{/bold}

Porque grande es su amor hacia nosotros
y su fidelidad dura por siempre.

{bold}
Que aclamen al Señor todos los pueblos.
{/bold}
`
  },

  {
    id: "sord10C",
    titulo: "Salmo 29",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Te alabaré, Señor, eternamente.
{/bold}

Te alabaré, Señor, pues no dejaste
que se rieran de mí mis enemigos.
Tú, Señor, me salvaste de la muerte
y a punto de morir, me reviviste.

{bold}
Te alabaré, Señor, eternamente.
{/bold}

Alaben al Señor los que lo aman,
den gracias a su nombre,
porque su ira dura un solo instante
y su bondad, toda la vida.
El llanto nos visita por la tarde;
y en la mañana, el júbilo.

{bold}
Te alabaré, Señor, eternamente.
{/bold}

Escúchame, Señor, y compadécete;
Señor, ven en mi ayuda.
Convertiste mi duelo en alegría,
te alabaré por eso eternamente.

{bold}
Te alabaré, Señor, eternamente.
{/bold}
`
  },

  {
    id: "sord11C",
    titulo: "Salmo 31",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Perdona, Señor, nuestros pecados.
{/bold}

Dichoso aquel que ha sido absuelto
de su culpa y su pecado.
Dichoso aquel en el que Dios no encuentra
ni delito ni engaño.

{bold}
Perdona, Señor, nuestros pecados.
{/bold}

Ante el Señor reconocí mi culpa,
no oculté mi pecado.
Te confesé, Señor, mi gran delito
y tú me has perdonado.

{bold}
Perdona, Señor, nuestros pecados.
{/bold}

Por eso, en el momento de la angustia,
que todo fiel te invoque,
y no lo alcanzarán las grandes aguas,
aunque éstas se desborden.

{bold}
Perdona, Señor, nuestros pecados.
{/bold}

Alégrense con el Señor y regocíjense
los justos todos,
y todos los hombres de corazón sincero
canten de gozo.

{bold}
Perdona, Señor, nuestros pecados.
{/bold}
`
  },

  {
    id: "sord12C",
    titulo: "Salmo 62",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Señor, tú eres mi Dios, a ti te busco;
de ti sedienta está mi alma.
Señor, todo mi ser te añora
como el suelo reseco añora el agua.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Para admirar tu gloria y tu poder,
con este afán te busco en tu santuario.
Pues mejor es tu amor que la existencia;
siempre, Señor, te alabarán mis labios.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}

Podré así bendecirte mientras viva
y levantar en oración mis manos.
De lo mejor se saciará mi alma.
Te alabaré con jubilosos labios.

{bold}
Señor, mi alma tiene sed de ti.
{/bold}
`
  },

  {
    id: "sord13C",
    titulo: "Salmo 15",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}

Protégeme, Dios mío, pues eres mi refugio.
Yo siempre he dicho que tú eres mi Señor.
El Señor es la parte que me ha tocado en herencia:
mi vida está en sus manos.

{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}

Bendeciré al Señor, que me aconseja,
hasta de noche me instruye internamente.
Tengo siempre presente al Señor
y con él a mi lado, jamás tropezaré.

{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}

Por eso se me alegran el corazón y el alma
y mi cuerpo vivirá tranquilo,
porque tú no me abandonarás a la muerte
ni dejarás que sufra yo la corrupción.

{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}

Enséñame el camino de la vida,
sáciame de gozo en tu presencia
y de alegría perpetua junto a ti.

{bold}
Enséñanos, Señor, el camino de la vida.
{/bold}
`
  },

  {
    id: "sord14C",
    titulo: "Salmo 65",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Las obras del Señor son admirables.
{/bold}

Que aclame al Señor toda la tierra;
celebremos su gloria y su poder,
cantemos un himno de alabanza,
digamos al Señor: «Tu obra es admirable».

{bold}
Las obras del Señor son admirables.
{/bold}

Que se postre ante ti la tierra entera
y celebre con cánticos tu nombre.
Admiremos las obras del Señor,
los prodigios que ha hecho por los hombres.

{bold}
Las obras del Señor son admirables.
{/bold}

Él transformó el mar Rojo en tierra firme
y los hizo cruzar el Jordán a pie enjuto.
Llenémonos por eso de gozo y gratitud:
El Señor es eterno y poderoso.

{bold}
Las obras del Señor son admirables.
{/bold}

Cuantos temen a Dios vengan y escuchen,
y les diré lo que ha hecho por mí.
Bendito sea Dios que no rechazó mi súplica,
ni me retiró su gracia.

{bold}
Las obras del Señor son admirables.
{/bold}
`
  },

  {
    id: "sord15C",
    titulo: "Salmo 68",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Escúchame, Señor, porque eres bueno.
{/bold}

A ti, Señor, elevo mi plegaria,
ven en mi ayuda pronto;
escúchame conforme a tu clemencia,
Dios fiel en el socorro.
Escúchame, Señor, pues eres bueno
y en tu ternura vuelve a mí tus ojos.

{bold}
Escúchame, Señor, porque eres bueno.
{/bold}

Mírame enfermo y afligido;
defiéndeme y ayúdame, Dios mío.
En mi cantar exaltaré tu nombre,
proclamaré tu gloria, agradecido.

{bold}
Escúchame, Señor, porque eres bueno.
{/bold}

Se alegrarán al verlo los que sufren;
quienes buscan a Dios tendrán más ánimo,
porque el Señor jamás desoye al pobre
ni olvida al que se encuentra encadenado.

{bold}
Escúchame, Señor, porque eres bueno.
{/bold}

Ciertamente el Señor salvará a Sión,
reconstruirá a Judá;
la heredarán los hijos de sus siervos,
quienes aman a Dios la habitarán.

{bold}
Escúchame, Señor, porque eres bueno.
{/bold}
`
  },

  {
    id: "sord16C",
    titulo: "Salmo 14",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}

El hombre que procede honradamente
y obra con justicia;
el que es sincero en sus palabras
y con su lengua a nadie desprestigia.

{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}

Quien no hace mal al prójimo
ni difama al vecino;
quien no ve con aprecio a los malvados,
pero honra a quienes temen al Altísimo.

{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}

Quien presta sin usura
y quien no acepta soborno
en perjuicio de inocentes.
Quienes vivan así serán gratos a Dios eternamente.

{bold}
¿Quién será grato a tus ojos, Señor?
{/bold}
`
  },

  {
    id: "sord17C",
    titulo: "Salmo 137",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Te damos gracias de todo corazón.
{/bold}

De todo corazón te damos gracias, Señor,
porque escuchaste nuestros ruegos.
Te cantaremos delante de tus ángeles,
te adoraremos en tu templo.

{bold}
Te damos gracias de todo corazón.
{/bold}

Señor, te damos gracias por tu lealtad
y por tu amor:
siempre que te invocamos, nos oíste
y nos llenaste de valor.

{bold}
Te damos gracias de todo corazón.
{/bold}

Se complace el Señor en los humildes
y rechaza al engreído.
En las penas, Señor, me infundes ánimo,
me salvas del furor del enemigo.

{bold}
Te damos gracias de todo corazón.
{/bold}

Tu mano, Señor, nos pondrá a salvo
y así concluirás en nosotros tu obra.
Señor, tu amor perdura eternamente;
obra tuya soy, no me abandones.

{bold}
Te damos gracias de todo corazón.
{/bold}
`
  },

  {
    id: "sord18C",
    titulo: "Salmo 89",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, ten compasión de nosotros.
{/bold}

Tú haces volver al polvo a los humanos,
diciendo a los mortales que retornen.
Mil años son para ti como un día, que ya pasó;
como una breve noche.

{bold}
Señor, ten compasión de nosotros.
{/bold}

Nuestra vida es tan breve como un sueño;
semejante a la hierba,
que despunta y florece en la mañana
y por la tarde se marchita y se seca.

{bold}
Señor, ten compasión de nosotros.
{/bold}

Enséñanos a ver lo que es la vida
y seremos sensatos.
¿Hasta cuándo, Señor,
vas a tener compasión de tus siervos? ¿Hasta cuándo?

{bold}
Señor, ten compasión de nosotros.
{/bold}

Llénanos de tu amor por la mañana
y júbilo será la vida toda.
Que el Señor bondadoso nos ayude
y dé prosperidad a nuestras obras.

{bold}
Señor, ten compasión de nosotros.
{/bold}
`
  },

  {
    id: "sord19C",
    titulo: "Salmo 32",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dichoso el pueblo escogido por Dios.
{/bold}

Que los justos aclamen al Señor;
es propio de los justos alabarlo.
Feliz la nación cuyo Dios es el Señor,
dichoso el pueblo que eligió por suyo.

{bold}
Dichoso el pueblo escogido por Dios.
{/bold}

Cuida el Señor de aquellos que lo temen
y en su bondad confían;
los salva de la muerte
y en épocas de hambre les da vida.

{bold}
Dichoso el pueblo escogido por Dios.
{/bold}

En el Señor está nuestra esperanza,
pues él es nuestra ayuda y nuestro amparo.
Muéstrate bondadoso con nosotros,
puesto que en ti, Señor, hemos confiado.

{bold}
Dichoso el pueblo escogido por Dios.
{/bold}
`
  },

  {
    id: "sord20C",
    titulo: "Salmo 39",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, date prisa en ayudarme.
{/bold}

Esperé en el Señor con gran confianza;
él se inclinó hacia mí
y escuchó mis plegarias.

{bold}
Señor, date prisa en ayudarme.
{/bold}

Del charco cenagoso y la fosa mortal
me puso a salvo;
puso firmes mis pies sobre la roca
y aseguró mis pasos.

{bold}
Señor, date prisa en ayudarme.
{/bold}

Él me puso en la boca un canto nuevo,
un himno a nuestro Dios.
Muchos se conmovieron al ver esto
y confiaron también en el Señor.

{bold}
Señor, date prisa en ayudarme.
{/bold}

A mí, tu siervo, pobre y desdichado,
no me dejes, Señor, en el olvido.
Tú eres quien me ayuda y quien me salva;
no te tardes, Dios mío.

{bold}
Señor, date prisa en ayudarme.
{/bold}
`
  },

  {
    id: "sord21C",
    titulo: "Salmo 116",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Vayan por todo el mundo y prediquen el Evangelio.
{/bold}

Que alaben al Señor todas las naciones,
que lo aclamen todos los pueblos.

{bold}
Vayan por todo el mundo y prediquen el Evangelio.
{/bold}

Porque grande es su amor hacia nosotros
y su fidelidad dura por siempre.

{bold}
Vayan por todo el mundo y prediquen el Evangelio.
{/bold}
`
  },

  {
    id: "sord22C",
    titulo: "Salmo 67",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Dios da libertad y riqueza a los cautivos.
{/bold}

Ante el Señor, su Dios, gocen los justos,
salten de alegría.
Entonen alabanzas a su nombre.
En honor del Señor toquen la cítara.

{bold}
Dios da libertad y riqueza a los cautivos.
{/bold}

Porque el Señor, desde su templo santo,
a huérfanos y viudas da su auxilio;
él fue quien dio a los desvalidos casa,
libertad y riqueza a los cautivos.

{bold}
Dios da libertad y riqueza a los cautivos.
{/bold}

A tu pueblo extenuado diste fuerzas,
nos colmaste, Señor, de tus favores
y habitó tu rebaño en esta tierra,
que tu amor preparó para los pobres.

{bold}
Dios da libertad y riqueza a los cautivos.
{/bold}
`
  },

  {
    id: "sord23C",
    titulo: "Salmo 89",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Tú eres, Señor, nuestro refugio.
{/bold}

Tú haces volver al polvo a los humanos,
diciendo a los mortales que retornen.
Mil años para ti son como un día que ya pasó;
como una breve noche.

{bold}
Tú eres, Señor, nuestro refugio.
{/bold}

Nuestra vida es tan breve como un sueño;
semejante a la hierba,
que despunta y florece en la mañana
y por la tarde se marchita y se seca.

{bold}
Tú eres, Señor, nuestro refugio.
{/bold}

Enséñanos a ver lo que es la vida
y seremos sensatos.
¿Hasta cuándo, Señor,
vas a tener compasión de tus siervos? ¿Hasta cuándo?

{bold}
Tú eres, Señor, nuestro refugio.
{/bold}

Llénanos de tu amor por la mañana
y júbilo será la vida toda.
Haz, Señor, que tus siervos y sus hijos,
puedan mirar tus obras y tu gloria.

{bold}
Tú eres, Señor, nuestro refugio.
{/bold}
`
  },

  {
    id: "sord24C",
    titulo: "Salmo 50",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Me levantaré y volveré a mi padre.
{/bold}

Por tu inmensa compasión y misericordia,
Señor, apiádate de mí y olvida mis ofensas.
Lávame bien de todos mis delitos
y purifícame de mis pecados.

{bold}
Me levantaré y volveré a mi padre.
{/bold}

Crea en mí, Señor, un corazón puro,
un espíritu nuevo para cumplir tus mandamientos.
No me arrojes, Señor, lejos de ti,
ni retires de mí tu santo espíritu.

{bold}
Me levantaré y volveré a mi padre.
{/bold}

Señor, abre mis labios
y cantará mi boca tu alabanza.
Un corazón contrito te presento,
y a un corazón contrito, tú nunca lo desprecias.

{bold}
Me levantaré y volveré a mi padre.
{/bold}
`
  },

  {
    id: "sord25C",
    titulo: "Salmo 112",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Que alaben al Señor todos sus siervos.
{/bold}

Bendito sea el Señor, alábenlo sus siervos.
Bendito sea el Señor,
desde ahora y para siempre.

{bold}
Que alaben al Señor todos sus siervos.
{/bold}

Dios está sobre todas las naciones,
su gloria por encima de los cielos.
¿Quién hay como el Señor?
¿Quién iguala al Dios nuestro?

{bold}
Que alaben al Señor todos sus siervos.
{/bold}

Él tiene en las alturas su morada
y sin embargo de esto, bajar se digna
su mirada para ver tierra y cielo.

{bold}
Que alaben al Señor todos sus siervos.
{/bold}

Él levanta del polvo al desvalido
y saca al indigente del estiércol
para hacerlo sentar entre los grandes,
los jefes de su pueblo.

{bold}
Que alaben al Señor todos sus siervos.
{/bold}
`
  },

  {
    id: "sord26C",
    titulo: "Salmo 145",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Alabemos al Señor, que viene a salvarnos.
{/bold}

El Señor siempre es fiel a su palabra,
y es quien hace justicia al oprimido;
él proporciona pan a los hambrientos
y libera al cautivo.

{bold}
Alabemos al Señor, que viene a salvarnos.
{/bold}

Abre el Señor los ojos de los ciegos
y alivia al agobiado.
Ama el Señor al hombre justo
y toma al forastero a su cuidado.

{bold}
Alabemos al Señor, que viene a salvarnos.
{/bold}

A la viuda y al huérfano sustenta
y trastorna los planes del inicuo.
Reina el Señor eternamente,
reina tu Dios, oh Sión, reina por siglos.

{bold}
Alabemos al Señor, que viene a salvarnos.
{/bold}
`
  },

  {
    id: "sord27C",
    titulo: "Salmo 94",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, lancemos vivas al Señor,
aclamemos al Dios que nos salva.
Acerquémonos a él, llenos de júbilo,
y démosle gracias.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Vengan, y puestos de rodillas,
adoremos y bendigamos al Señor, que nos hizo,
pues él es nuestro Dios y nosotros, su pueblo;
él es nuestro pastor y nosotros, sus ovejas.

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}

Hagámosle caso al Señor, que nos dice:
«No endurezcan su corazón,
como el día de la rebelión en el desierto,
cuando sus padres dudaron de mí,
aunque habían visto mis obras».

{bold}
Señor, que no seamos sordos a tu voz.
{/bold}
`
  },

  {
    id: "sord28C",
    titulo: "Salmo 97",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor nos ha mostrado su amor y su lealtad.
{/bold}

Cantemos al Señor un canto nuevo,
pues ha hecho maravillas.
Su diestra y su santo brazo
le han dado la victoria.

{bold}
El Señor nos ha mostrado su amor y su lealtad.
{/bold}

El Señor ha dado a conocer su victoria
y ha revelado a las naciones su justicia.
Una vez más ha demostrado Dios su amor
y su lealtad hacia Israel.

{bold}
El Señor nos ha mostrado su amor y su lealtad.
{/bold}

La tierra entera ha contemplado
la victoria de nuestro Dios.
Que todos los pueblos y naciones
aclamen con júbilo al Señor.

{bold}
El Señor nos ha mostrado su amor y su lealtad.
{/bold}
`
  },

  {
    id: "sord29C",
    titulo: "Salmo 120",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El auxilio me viene del Señor.
{/bold}

La mirada dirijo hacia la altura
de donde ha de venirme todo auxilio.
El auxilio me viene del Señor,
que hizo el cielo y la tierra.

{bold}
El auxilio me viene del Señor.
{/bold}

No dejará que des un paso en falso,
pues es tu guardián y nunca duerme.
No, jamás se dormirá o descuidará
el guardián de Israel.

{bold}
El auxilio me viene del Señor.
{/bold}

El Señor te protege y te da sombra,
está siempre a tu lado.
No te hará daño el sol durante el día
ni la luna, de noche.

{bold}
El auxilio me viene del Señor.
{/bold}

Te guardará el Señor en los peligros
y cuidará tu vida;
protegerá tus ires y venires,
ahora y para siempre.

{bold}
El auxilio me viene del Señor.
{/bold}
`
  },

  {
    id: "sord30C",
    titulo: "Salmo 33",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
El Señor no está lejos de sus fieles.
{/bold}

Bendeciré al Señor a todas horas,
no cesará mi boca de alabarlo.
Yo me siento orgulloso del Señor,
que se alegre su pueblo al escucharlo.

{bold}
El Señor no está lejos de sus fieles.
{/bold}

En contra del malvado está el Señor,
para borrar de la tierra su recuerdo.
Escucha, en cambio, al hombre justo
y lo libra de todas sus congojas.

{bold}
El Señor no está lejos de sus fieles.
{/bold}

El Señor no está lejos de sus fieles
y levanta a las almas abatidas.
Salva el Señor la vida de sus siervos.
No morirán quienes en él esperan.

{bold}
El Señor no está lejos de sus fieles.
{/bold}
`
  },

  {
    id: "sord31C",
    titulo: "Salmo 144",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Bendeciré al Señor eternamente.
{/bold}

Dios y rey mío, yo te alabaré,
bendeciré tu nombre siempre y para siempre.
Un día tras otro bendeciré tu nombre
y no cesará mi boca de alabarte.

{bold}
Bendeciré al Señor eternamente.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
Bueno es el Señor para con todos
y su amor se extiende a todas sus creaturas.

{bold}
Bendeciré al Señor eternamente.
{/bold}

Que te alaben, Señor, todas tus obras
y que todos tus fieles te bendigan.
Que proclamen la gloria de tu reino
y narren tus proezas a los hombres.

{bold}
Bendeciré al Señor eternamente.
{/bold}

El Señor es siempre fiel a sus palabras
y lleno de bondad en sus acciones.
Da su apoyo el Señor al que tropieza
y al agobiado alivia.

{bold}
Bendeciré al Señor eternamente.
{/bold}
`
  },

  {
    id: "sord32C",
    titulo: "Salmo 16",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Al despertar, Señor, contemplaré tu rostro.
{/bold}

Señor, hazme justicia
y a mi clamor atiende;
presta oído a mi súplica,
pues mis labios no mienten.

{bold}
Al despertar, Señor, contemplaré tu rostro.
{/bold}

Mis pies en tus caminos se mantuvieron firmes,
no tembló mi pisada.
A ti mi voz elevo, pues sé que me respondes.
Atiéndeme, Dios mío, y escucha mis palabras.

{bold}
Al despertar, Señor, contemplaré tu rostro.
{/bold}

Protégeme, Señor, como a las niñas de tus ojos,
bajo la sombra de tus alas escóndeme,
pues yo, por serte fiel, contemplaré tu rostro
y al despertarme, espero saciarme de tu vista.

{bold}
Al despertar, Señor, contemplaré tu rostro.
{/bold}
`
  },

  {
    id: "sord33C",
    titulo: "Salmo 97",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Toda la tierra ha visto al Salvador.
{/bold}

Cantemos al Señor al son del arpa,
aclamemos al son de los clarines
al Señor, nuestro Rey.

{bold}
Toda la tierra ha visto al Salvador.
{/bold}

Alégrese el mar y el mundo submarino,
el orbe y todos los que en él habitan.
Que los ríos estallen en aplausos
y las montañas salten de alegría.

{bold}
Toda la tierra ha visto al Salvador.
{/bold}

Regocíjese todo ante el Señor,
porque ya viene a gobernar el orbe.
Justicia y rectitud serán las normas
con las que rija a todas las naciones.

{bold}
Toda la tierra ha visto al Salvador.
{/bold}
`
  },

  {
    id: "sord34C",
    titulo: "Salmo 121",
    autor: "",
    categoria: "ordinario",
    tonoOriginal: "",
    letra: `
{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}

¡Qué alegría sentí cuando me dijeron:
“Vayamos a la casa del Señor”!
Y hoy estamos aquí, Jerusalén,
jubilosos, delante de tus puertas.

{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}

A ti, Jerusalén, suben las tribus,
las tribus del Señor,
según lo que a Israel se le ha ordenado,
para alabar el nombre del Señor.

{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}

Por el amor que tengo a mis hermanos,
voy a decir: “La paz sea contigo”.
Y por la casa del Señor, mi Dios,
pediré para ti todos los bienes.

{bold}
Vayamos con alegría al encuentro del Señor.
{/bold}
`
  },

  // SOLEMNIDADES

  // Inmaculada Concepción
  {
    id: "ssol_inmaculada",
    titulo: "Salmo 97",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Cantemos al Señor un canto nuevo, pues ha hecho maravillas.
{/bold}

Cantemos al Señor un canto nuevo,
pues ha hecho maravillas.
Su diestra y su santo brazo
le han dado la victoria.

{bold}
Cantemos al Señor un canto nuevo, pues ha hecho maravillas.
{/bold}

El Señor ha dado a conocer su victoria
y ha revelado a las naciones su justicia.
Una vez más ha demostrado Dios
su amor y su lealtad hacia Israel.

{bold}
Cantemos al Señor un canto nuevo, pues ha hecho maravillas.
{/bold}

La tierra entera ha contemplado
la victoria de nuestro Dios.
Que todos los pueblos y naciones
aclamen con júbilo al Señor.

{bold}
Cantemos al Señor un canto nuevo, pues ha hecho maravillas.
{/bold}
`
  },

  // Nuestra Señora de Guadalupe
  {
    id: "ssol_guadalupe",
    titulo: "Salmo 66",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}

Ten piedad de nosotros y bendícenos;
vuelve, Señor, tus ojos a nosotros.
Que conozca la tierra tu bondad
y los pueblos tu obra salvadora.

{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}

Las naciones con júbilo te canten,
porque juzgas al mundo con justicia;
con equidad tú juzgas a los pueblos
y riges en la tierra a las naciones.

{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}

Que te alaben, Señor, todos los pueblos,
que los pueblos te aclamen todos juntos.
Que nos bendiga Dios
y que le rinda honor el mundo entero.

{bold}
Que te alaben, Señor, todos los pueblos.
{/bold}
`
  },

  // Navidad del Señor, Misa de la noche
  {
    id: "ssol_navid_noche",
    titulo: "Salmo 95",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "C",
    letra: `
{bold}
[C]Hoy nos ha na[Am]cido el [F]Salva[G]do---[C]or.
{/bold}

[C]Cantemos al [Am]Señor un canto [C]nuevo,
que le [Am]cante al Señor toda la [G]tierra;
can[F]temos al [G]Señor y 
bendi[F]gá--[G]mos--[C]lo.

{bold}
Hoy nos ha nacido el Salvador.
{/bold}

Proclamemos su amor día tras día,
su grandeza anunciemos a los pueblos;
de nación en nación, sus maravillas.

{bold}
Hoy nos ha nacido el Salvador.
{/bold}

Alégrense los cielos y la tierra,
retumbe el mar y el mundo submarino.
Salten de gozo el campo y cuanto encierra,
manifiesten los bosques regocijo.

{bold}
Hoy nos ha nacido el Salvador.
{/bold}

Regocíjese todo ante el Señor,
porque ya viene a gobernar el orbe.
Justicia y rectitud serán las normas
con las que rija a todas las naciones.

{bold}
Hoy nos ha nacido el Salvador.
{/bold}
`
  },

  // Navidad del Señor, Misa del día
  {
    id: "ssol_navid_dia",
    titulo: "Salmo 97",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Toda la tierra ha visto al Salvador.
{/bold}

Cantemos al Señor un canto nuevo, pues ha hecho maravillas.
Su diestra y su santo brazo le han dado la victoria.

{bold}
Toda la tierra ha visto al Salvador.
{/bold}

El Señor ha dado a conocer su victoria
y ha revelado a las naciones su justicia.
Una vez más ha demostrado Dios
su amor y su lealtad hacia Israel.

{bold}
Toda la tierra ha visto al Salvador.
{/bold}

La tierra entera ha contemplado la victoria de nuestro Dios.
Que todos los pueblos y naciones
aclamen con júbilo al Señor.

{bold}
Toda la tierra ha visto al Salvador.
{/bold}

Cantemos al Señor al son del arpa,
suenen los instrumentos.
Aclamemos al son de los clarines
al Señor, nuestro rey.

{bold}
Toda la tierra ha visto al Salvador.
{/bold}
`
  },

  // Santa María Madre de Dios
  {
    id: "ssol_maria_madre",
    titulo: "Salmo 66",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Ten piedad de nosotros, Señor, y bendícenos.
{/bold}

Ten piedad de nosotros y bendícenos;
vuelve, Señor, tus ojos a nosotros.
Que conozca la tierra tu bondad
y los pueblos tu obra salvadora.

{bold}
Ten piedad de nosotros, Señor, y bendícenos.
{/bold}

Las naciones con júbilo te canten,
porque juzgas al mundo con justicia;
con equidad tú juzgas a los pueblos
y riges en la tierra a las naciones.

{bold}
Ten piedad de nosotros, Señor, y bendícenos.
{/bold}

Que te alaben, Señor, todos los pueblos,
que los pueblos te aclamen todos juntos.
Que nos bendiga Dios
y que le rinda honor el mundo entero.

{bold}
Ten piedad de nosotros, Señor, y bendícenos.
{/bold}
`
  },

  // Epifanía del Señor
  {
    id: "ssol_epifania",
    titulo: "Salmo 71",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Que te adoren, Señor, todos los pueblos.
{/bold}

Comunica, Señor, al rey tu juicio
y tu justicia, al que es hijo de reyes;
así tu siervo saldrá en defensa de tus pobres
y regirá a tu pueblo justamente.

{bold}
Que te adoren, Señor, todos los pueblos.
{/bold}

Florecerá en sus días la justicia
y reinará la paz, era tras era.
De mar a mar se extenderá su reino
y de un extremo al otro de la tierra.

{bold}
Que te adoren, Señor, todos los pueblos.
{/bold}

Los reyes de occidente y de las islas
le ofrecerán sus dones.
Ante él se postrarán todos los reyes
y todas las naciones.

{bold}
Que te adoren, Señor, todos los pueblos.
{/bold}

Al débil librará del poderoso
y ayudará al que se encuentra sin amparo;
se apiadará del desvalido y pobre
y salvará la vida al desdichado.

{bold}
Que te adoren, Señor, todos los pueblos.
{/bold}
`
  },

  // San José
  {
    id: "ssol_san_jose",
    titulo: "Salmo 88",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Su descendencia perdurará eternamente.
{/bold}

Proclamaré sin cesar la misericordia del Señor
y daré a conocer que su fidelidad es eterna,
pues el Señor ha dicho: “Mi amor es para siempre
y mi lealtad, más firme que los cielos.

{bold}
Su descendencia perdurará eternamente.
{/bold}

Un juramento hice a David, mi servidor,
una alianza pacté con mi elegido:
‘Consolidaré tu dinastía para siempre
y afianzaré tu trono eternamente’.

{bold}
Su descendencia perdurará eternamente.
{/bold}

Él me podrá decir: ‘Tú eres mi padre,
el Dios que me protege y que me salva’.
Yo jamás le retiraré mi amor
ni violaré el juramento que le hice”.

{bold}
Su descendencia perdurará eternamente.
{/bold}
`
  },

  // Anunciación del Señor
  {
    id: "ssol_anunciacion",
    titulo: "Salmo 39",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

Sacrificios, Señor, tú no quisiste,
abriste, en cambio, mis oídos a tu voz.
No exigiste holocaustos por la culpa,
así que dije: «Aquí estoy».

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

En tus libros se me ordena hacer tu voluntad;
esto es, Señor, lo que deseo:
tu ley en medio de mi corazón.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

He anunciado tu justicia en la gran asamblea;
no he cerrado mis labios,
tú lo sabes, Señor.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}

No callé tu justicia, antes bien,
proclamé tu lealtad y tu auxilio.
Tu amor y tu lealtad no los he ocultado
a la gran asamblea.

{bold}
Aquí estoy, Señor, para hacer tu voluntad.
{/bold}
`
  },

  // Ascensión del Señor
  {
    id: "ssol_ascension",
    titulo: "Salmo 46",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Entre voces de júbilo, Dios asciende a su trono. Aleluya.
{/bold}

Aplaudan, pueblos todos;
aclamen al Señor, de gozo llenos;
que el Señor, el Altísimo, es terrible
y de toda la tierra, rey supremo.

{bold}
Entre voces de júbilo, Dios asciende a su trono. Aleluya.
{/bold}

Entre voces de júbilo y trompetas,
Dios, el Señor, asciende hasta su trono.
Cantemos en honor de nuestro Dios,
al rey honremos y cantemos todos.

{bold}
Entre voces de júbilo, Dios asciende a su trono. Aleluya.
{/bold}

Porque Dios es el rey del universo,
cantemos el mejor de nuestros cantos.
Reina Dios sobre todas las naciones
desde su trono santo.

{bold}
Entre voces de júbilo, Dios asciende a su trono. Aleluya.
{/bold}
`
  },


  // Pentecostés
  {
    id: "ssol_pentecostes",
    titulo: "Salmo 103",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Envía, Señor, tu Espíritu a renovar la tierra. Aleluya.
{/bold}

Bendice al Señor, alma mía;
Señor y Dios mío, inmensa es tu grandeza.
¡Qué numerosas son tus obras, Señor!
La tierra llena está de tus creaturas.

{bold}
Envía, Señor, tu Espíritu a renovar la tierra. Aleluya.
{/bold}

Si retiras tu aliento,
toda creatura muere y vuelve al polvo.
Pero envías tu espíritu, que da vida,
y renuevas el aspecto de la tierra.

{bold}
Envía, Señor, tu Espíritu a renovar la tierra. Aleluya.
{/bold}

Que Dios sea glorificado para siempre
y se goce en sus creaturas.
Ojalá que le agraden mis palabras
y yo me alegraré en el Señor.

{bold}
Envía, Señor, tu Espíritu a renovar la tierra. Aleluya.
{/bold}
`
  },

  // Santísima Trinidad, ciclo A
  {
    id: "ssol_sstrinidadA",
    titulo: "Daniel 3",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Bendito seas, para siempre, Señor.
{/bold}

Bendito seas, Señor, Dios de nuestros padres.
Bendito sea tu nombre santo y glorioso.

{bold}
Bendito seas, para siempre, Señor.
{/bold}

Bendito seas en el templo santo y glorioso.
Bendito seas en el trono de tu reino.

{bold}
Bendito seas, para siempre, Señor.
{/bold}

Bendito eres tú, Señor, que penetras con tu mirada los abismos
y te sientas en un trono rodeado de querubines.
Bendito seas, Señor, en la bóveda del cielo.

{bold}
Bendito seas, para siempre, Señor.
{/bold}
`
  },

  // Santísima Trinidad, ciclo B
  {
    id: "ssol_sstrinidadB",
    titulo: "Salmo 32",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Dichoso el pueblo escogido por Dios.
{/bold}

Sincera es la palabra del Señor
y todas sus acciones son leales.
Él ama la justicia y el derecho,
la tierra llena está de sus bondades.

{bold}
Dichoso el pueblo escogido por Dios.
{/bold}

La palabra del Señor hizo los cielos
y su aliento, los astros;
pues el Señor habló y fue hecho todo;
lo mandó con su voz y surgió el orbe.

{bold}
Dichoso el pueblo escogido por Dios.
{/bold}

Cuida el Señor de aquellos que lo temen
y en su bondad confían;
los salva de la muerte
y en épocas de hambre les da vida.

{bold}
Dichoso el pueblo escogido por Dios.
{/bold}

En el Señor está nuestra esperanza,
pues él es nuestra ayuda y nuestro amparo.
Muéstrate bondadoso con nosotros,
puesto que en ti, Señor, hemos confiado.

{bold}
Dichoso el pueblo escogido por Dios.
{/bold}
`
  },

  // Santísima Trinidad, ciclo C
  {
    id: "ssol_sstrinidadC",
    titulo: "Salmo 8",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
¡Qué admirable, Señor, es tu poder!
{/bold}

Cuando contemplo el cielo, obra de tus manos,
la luna y las estrellas, que has creado, me pregunto:
¿Qué es el hombre para que de él te acuerdes,
ese pobre ser humano, para que de él te preocupes?

{bold}
¡Qué admirable, Señor, es tu poder!
{/bold}

Sin embargo, lo hiciste un poquito inferior a los ángeles,
lo coronaste de gloria y dignidad;
le diste el mando sobre las obras de tus manos
y todo lo sometiste bajo sus pies.

{bold}
¡Qué admirable, Señor, es tu poder!
{/bold}

Pusiste a su servicio los rebaños y las manadas,
todos los animales salvajes,
las aves del cielo y los peces del mar,
que recorren los caminos de las aguas.

{bold}
¡Qué admirable, Señor, es tu poder!
{/bold}
`
  },

  // Corpus Christi, ciclo A
  {
    id: "ssol_corpusA",
    titulo: "Salmo 147",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Bendito sea el Señor.
{/bold}

Glorifica al Señor, Jerusalén,
a Dios ríndele honores, Israel.
Él refuerza el cerrojo de tus puertas
y bendice a tus hijos en tu casa.

{bold}
Bendito sea el Señor.
{/bold}

Él mantiene la paz en tus fronteras,
con su trigo mejor sacia tu hambre.
Él envía a la tierra su mensaje
y su palabra corre velozmente.

{bold}
Bendito sea el Señor.
{/bold}

Le muestra a Jacob sus pensamientos,
sus normas y designios a Israel.
No ha hecho nada igual con ningún pueblo
ni le ha confiado a otro sus proyectos.

{bold}
Bendito sea el Señor.
{/bold}
`
  },

  // Corpus Christi, ciclo B
  {
    id: "ssol_corpusB",
    titulo: "Salmo 115",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Levantaré el cáliz de la salvación.
{/bold}

¿Cómo le pagaré al Señor
todo el bien que me ha hecho?
Levantaré el cáliz de salvación
e invocaré el nombre del Señor.

{bold}
Levantaré el cáliz de la salvación.
{/bold}

A los ojos del Señor es muy penoso
que mueran sus amigos.
De la muerte, Señor, me has librado,
a mí, tu esclavo e hijo de tu esclava.

{bold}
Levantaré el cáliz de la salvación.
{/bold}

Te ofreceré con gratitud un sacrificio
e invocaré tu nombre.
Cumpliré mis promesas al Señor
ante todo su pueblo.

{bold}
Levantaré el cáliz de la salvación.
{/bold}
`
  },

  // Corpus Christi, ciclo C
  {
    id: "ssol_corpusC",
    titulo: "Salmo 109",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Tú eres sacerdote para siempre.
{/bold}

Esto ha dicho el Señor a mi Señor:
“Siéntate a mi derecha;
yo haré de tus contrarios el estrado
donde pongas los pies”.

{bold}
Tú eres sacerdote para siempre.
{/bold}

Extenderá el Señor desde Sión
tu cetro poderoso
y tú dominarás al enemigo.

{bold}
Tú eres sacerdote para siempre.
{/bold}

Es tuyo el señorío;
el día en que naciste
en los montes sagrados,
te consagró el Señor antes del alba.

{bold}
Tú eres sacerdote para siempre.
{/bold}

Juró el Señor y no ha de retractarse:
“Tú eres sacerdote para siempre,
como Melquisedec”.

{bold}
Tú eres sacerdote para siempre.
{/bold}
`
  },

  // Sagrado Corazón de Jesús, ciclo A
  {
    id: "ssol_sagrado_corazonA",
    titulo: "Salmo 102",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es compasivo y misericordioso.
{/bold}

Bendice al Señor, alma mía,
que todo mi ser bendiga su santo nombre.
Bendice al Señor, alma mía,
y no te olvides de sus beneficios.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor perdona tus pecados
y cura tus enfermedades;
él rescata tu vida del sepulcro
y te colma de amor y de ternura.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor hace justicia
y le da la razón al oprimido.
A Moisés le mostró su bondad
y sus prodigios al pueblo de Israel.

{bold}
El Señor es compasivo y misericordioso.
{/bold}

El Señor es compasivo y misericordioso,
lento para enojarse y generoso para perdonar.
No nos trata como merecen nuestras culpas,
ni nos paga según nuestros pecados.

{bold}
El Señor es compasivo y misericordioso.
{/bold}
`
  },

  // Sagrado Corazón de Jesús, ciclo B
  {
    id: "ssol_sagrado_corazonB",
    titulo: "Isaías 12",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Sacarán agua con gozo de la fuente de la salvación.
{/bold}

El Señor es mi Dios y salvador,
con él estoy seguro y nada temo.
El Señor es mi protección y mi fuerza,
y ha sido mi salvación.
Sacarán agua con gozo de la fuente de la salvación.

{bold}
Sacarán agua con gozo de la fuente de la salvación.
{/bold}

Den gracias al Señor, invoquen su nombre,
cuenten a los pueblos sus hazañas,
proclamen que su nombre es sublime.

{bold}
Sacarán agua con gozo de la fuente de la salvación.
{/bold}

Alaben al Señor por sus proezas,
anúncienlas a toda la tierra.
Griten jubilosos, habitantes de Sión,
porque el Dios de Israel ha sido grande con ustedes.

{bold}
Sacarán agua con gozo de la fuente de la salvación.
{/bold}
`
  },

  // Sagrado Corazón de Jesús, ciclo C
  {
    id: "ssol_sagrado_corazonC",
    titulo: "Salmo 22",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

El Señor es mi pastor, nada me falta;
en verdes praderas me hace reposar
y hacia fuentes tranquilas me conduce
para reparar mis fuerzas.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Por ser un Dios fiel a sus promesas,
me guía por el sendero recto;
así, aunque camine por cañadas oscuras,
nada temo, porque tú estás conmigo.
Tu vara y tu cayado me dan seguridad.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tú mismo me preparas la mesa,
a despecho de mis adversarios;
me unges la cabeza con perfume
y llenas mi copa hasta los bordes.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}

Tu bondad y tu misericordia me acompañarán
todos los días de mi vida;
y viviré en la casa del Señor
por años sin término.

{bold}
El Señor es mi pastor, nada me faltará.
{/bold}
`
  },

  // Nacimiento de San Juan Bautista
  {
    id: "ssol_nacim_juanbautista",
    titulo: "Salmo 138",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Te doy gracias, Señor, porque me has formado maravillosamente.
{/bold}

Tú me conoces, Señor, profundamente:
tú conoces cuándo me siento y me levanto,
desde lejos sabes mis pensamientos,
tú observas mi camino y mi descanso,
todas mis sendas te son familiares.

{bold}
Te doy gracias, Señor, porque me has formado maravillosamente.
{/bold}

Tú formaste mis entrañas,
me tejiste en el seno materno.
Te doy gracias por tan grandes maravillas;
soy un prodigio y tus obras son prodigiosas.

{bold}
Te doy gracias, Señor, porque me has formado maravillosamente.
{/bold}

Conocías plenamente mi alma;
no se te escondía mi organismo,
cuando en lo oculto me iba formando
y entretejiendo en lo profundo de la tierra.

{bold}
Te doy gracias, Señor, porque me has formado maravillosamente.
{/bold}
`
  },

  // San Pedro y San Pablo
  {
    id: "ssol_pedro_pablo",
    titulo: "Salmo 33",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
El Señor me libró de todos mis temores.
{/bold}

Bendeciré al Señor a todas horas,
no cesará mi boca de alabarlo.
Yo me siento orgulloso del Señor,
que se alegre su pueblo al escucharlo.

{bold}
El Señor me libró de todos mis temores.
{/bold}

Proclamemos la grandeza del Señor
y alabemos todos juntos su poder.
Cuando acudí al Señor, me hizo caso
y me libró de todos mis temores.

{bold}
El Señor me libró de todos mis temores.
{/bold}

Confía en el Señor y saltarás de gusto,
jamás te sentirás decepcionado,
porque el Señor escucha el clamor de los pobres
y los libra de todas sus angustias.

{bold}
El Señor me libró de todos mis temores.
{/bold}

Junto a aquellos que temen al Señor
el ángel del Señor acampa y los protege.
Haz la prueba y verás qué bueno es el Señor.
Dichoso el hombre que se refugia en él.

{bold}
El Señor me libró de todos mis temores.
{/bold}
`
  },

  // Asunción de la Virgen María
  {
    id: "ssol_asuncion",
    titulo: "Salmo 44",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
De pie, a tu derecha, está la reina.
{/bold}

Hijas de reyes salen a tu encuentro.
De pie, a tu derecha, está la reina,
enjoyada con oro de Ofir.

{bold}
De pie, a tu derecha, está la reina.
{/bold}

Escucha, hija, mira y pon atención:
olvida a tu pueblo y la casa paterna;
el rey está prendado de tu belleza;
ríndele homenaje, porque él es tu Señor.

{bold}
De pie, a tu derecha, está la reina.
{/bold}

Entre alegría y regocijo
van entrando en el palacio real.
A cambio de tus padres, tendrás hijos,
que nombrarás príncipes por toda la tierra.

{bold}
De pie, a tu derecha, está la reina.
{/bold}
`
  },

  // Todos los Santos
  {
    id: "ssol_todos_santos",
    titulo: "Salmo 23",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Ésta es la clase de hombres que te buscan, Señor.
{/bold}

Del Señor es la tierra y lo que ella tiene,
el orbe todo y los que en él habitan,
pues él lo edificó sobre los mares,
él fue quien lo asentó sobre los ríos.

{bold}
Ésta es la clase de hombres que te buscan, Señor.
{/bold}

¿Quién subirá hasta el monte del Señor?
¿Quién podrá entrar en su recinto santo?
El de corazón limpio y manos puras
y que no jura en falso.

{bold}
Ésta es la clase de hombres que te buscan, Señor.
{/bold}

Ése obtendrá la bendición de Dios,
y Dios, su salvador, le hará justicia.
Esta es la clase de hombres que te buscan
y vienen ante ti, Dios de Jacob.

{bold}
Ésta es la clase de hombres que te buscan, Señor.
{/bold}
`
  },

  // Conmemoración de los Fieles Difuntos
  {
    id: "ssol_fieles_difuntos",
    titulo: "Salmo 26",
    autor: "",
    categoria: "solemnidades",
    tonoOriginal: "",
    letra: `
{bold}
Espero ver la bondad del Señor.
{/bold}

El Señor es mi luz y mi salvación,
¿a quién voy a tenerle miedo?
El Señor es la defensa de mi vida,
¿quién podrá hacerme temblar?

{bold}
Espero ver la bondad del Señor.
{/bold}

Lo único que pido, lo único que busco
es vivir en la casa del Señor toda mi vida,
para disfrutar las bondades del Señor
y estar continuamente en su presencia.

{bold}
Espero ver la bondad del Señor.
{/bold}

Oye, Señor, mi voz y mis clamores
y tenme compasión.
El corazón me dice que te busque
y buscándote estoy.
No rechaces con cólera a tu siervo.

{bold}
Espero ver la bondad del Señor.
{/bold}

La bondad del Señor espero ver en esta vida.
Ármate de valor y fortaleza
y en el Señor confía.

{bold}
Espero ver la bondad del Señor.
{/bold}
`
  },

];
// último id: ssol_fieles_difuntos
