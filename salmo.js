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
    id: "snav2A",
    titulo: "Salmo 66",
    autor: "",
    categoria: "navidad",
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

  {
    id: "snav3A",
    titulo: "Salmo 71",
    autor: "",
    categoria: "navidad",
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

  // TIEMPO PASCUAL

  // TIEMPO ORDINARIO (9-34)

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
    id: "snav2B",
    titulo: "Salmo 66",
    autor: "",
    categoria: "navidad",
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

  {
    id: "snav3B",
    titulo: "Salmo 71",
    autor: "",
    categoria: "navidad",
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

  // TIEMPO PASCUAL

  // TIEMPO ORDINARIO (9-34)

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
    id: "snav2C",
    titulo: "Salmo 66",
    autor: "",
    categoria: "navidad",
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

  {
    id: "snav3C",
    titulo: "Salmo 71",
    autor: "",
    categoria: "navidad",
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

  // TIEMPO PASCUAL

  // TIEMPO ORDINARIO (9-34)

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
