const secuencias = [
/* Secuencias del Misal Romano y Pregón Pascual, según la traducción
   aprobada en México
   (Misal Diario Palabra Viva, Arquidiócesis de Yucatán).
   Mismo modelo de salmo.js: solo letra, sin acordes, tonoOriginal en blanco.
   IDs: sec_ + celebración. En calendario.js el id debe ir entre comillas:
   { momento: "Secuencia", id: "sec_pascua" }.
   Corpus Christi y Dolores se pueden cantar en forma breve, desde la
   estrofa marcada con * en el misal. */

  // VIGILIA PASCUAL — Pregón Pascual (Exsultet), forma larga
  // La forma breve omite el invitatorio y algunos párrafos; el cantor laico
  // omite el invitatorio y el saludo "El Señor esté con ustedes".

  {
    id: "sec_pregon_pascual",
    titulo: "Pregón Pascual",
    autor: "",
    categoria: "secuencias",
    tonoOriginal: "",
    letra: `
Alégrense, por fin, los coros de los ángeles,
alégrense las jerarquías del cielo y, por la victoria
de rey tan poderoso, que las trompetas anuncien la
salvación.

Goce también la tierra, inundada de tanta claridad, y que, radiante
con el fulgor del rey eterno, se sienta libre de la tiniebla que cubría
el orbe entero.

Alégrese también nuestra madre la Iglesia, revestida de luz tan
brillante; resuene este recinto con las aclamaciones del pueblo.

{Invitatorio}
[Por eso, queridos hermanos, que asisten a la admirable claridad
de esta luz santa, invoquen conmigo la misericordia de Dios
omnipotente, para que aquel que, sin mérito mío, me agregó al
número de los ministros, complete mi alabanza a este cirio,
infundiendo el resplandor de su luz.

{Diálogo}
[V. El Señor esté con ustedes.
{bold}R. Y con tu espíritu.{/bold}]
V. Levantemos el corazón.
{bold}R. Lo tenemos levantado hacia el Señor.{/bold}
V. Demos gracias al Señor, nuestro Dios.
{bold}R. Es justo y necesario.{/bold}

En verdad es justo y necesario aclamar con nuestras voces y con
todo el afecto del corazón, a Dios invisible, el Padre todopoderoso,
y a su Hijo único, nuestro Señor Jesucristo.

Porque él ha pagado por nosotros al eterno Padre la deuda de Adán,
y ha borrado con su sangre inmaculada la condena del antiguo
pecado.

Porque éstas son las fiestas de Pascua, en las que se inmola el
verdadero Cordero, cuya sangre consagra las puertas de los fieles.

Ésta es la noche en que sacaste de Egipto a los israelitas, nuestros
padres, y los hiciste pasar a pie, sin mojarse, el Mar Rojo.

Ésta es la noche en que la columna de fuego esclareció las tinieblas
del pecado.

Ésta es la noche que a todos los que creen en Cristo, por toda la
tierra, los arranca de los vicios del mundo y de la oscuridad del
pecado, los restituye a la gracia y los agrega a los santos.

Ésta es la noche en que, rotas las cadenas de la muerte, Cristo
asciende victorioso del abismo.

¿De qué nos serviría haber nacido si no hubiéramos sido
rescatados? ¡Qué asombroso beneficio de tu amor por nosotros!
¡Qué incomparable ternura y caridad! ¡Para rescatar al esclavo
entregaste al Hijo!

Necesario fue el pecado de Adán, que ha sido borrado por la
muerte de Cristo. ¡Feliz la culpa que mereció tal Redentor!

¡Qué noche tan dichosa! Sólo ella conoció el momento en que
Cristo resucitó del abismo.

Ésta es la noche de la que estaba escrito: “Será la noche clara como
el día, la noche iluminada por mi gozo”.

Y así, esta noche santa ahuyenta los pecados, lava las culpas,
devuelve la inocencia a los caídos, la alegría a los tristes, expulsa
el odio, trae la concordia, doblega a los poderosos.

En esta noche de gracia, acepta, Padre santo, el sacrificio vespertino
de alabanza, que la santa Iglesia te ofrece en la solemne ofrenda de
este cirio, obra de las abejas.

Sabemos ya lo que anuncia esta columna de fuego, que arde en
llama viva para la gloria de Dios. Y aunque distribuye su luz,
no mengua al repartirla, porque se alimenta de cera fundida que
elaboró la abeja fecunda para hacer esta lámpara preciosa.

¡Qué noche tan dichosa, en que se une el cielo con la tierra, lo
humano con lo divino!

Te rogamos, Señor, que este cirio consagrado a tu nombre para
destruir la oscuridad de esta noche arda sin apagarse y, aceptado
como perfume, se asocie a las lumbreras del cielo. Que el lucero
matinal lo encuentre ardiendo, ese lucero que no conoce ocaso,
Jesucristo, tu Hijo, que volviendo del abismo, brilla sereno para el
linaje humano y vive y reina por los siglos de los siglos.

{bold}R. Amén.{/bold}
`
  },

  // DOMINGO DE PASCUA — Victimae paschali laudes
  // Obligatoria el Domingo de Pascua; opcional durante la octava.

  {
    id: "sec_pascua",
    titulo: "Secuencia de Pascua",
    autor: "",
    categoria: "secuencias",
    tonoOriginal: "",
    letra: `
Ofrezcan los cristianos
ofrendas de alabanza
a gloria de la Víctima
propicia de la Pascua.

Cordero sin pecado,
que a las ovejas salva,
a Dios y a los culpables
unió con nueva alianza.

Lucharon vida y muerte
en singular batalla,
y, muerto el que es la vida,
triunfante se levanta.

“¿Qué has visto de camino,
María, en la mañana?”
“A mi Señor glorioso,
la tumba abandonada,

los ángeles testigos,
sudarios y mortaja.
¡Resucitó de veras
mi amor y mi esperanza!

Vengan a Galilea,
allí el Señor aguarda;
allí verán los suyos
la gloria de la Pascua”.

Primicia de los muertos,
sabemos por tu gracia
que estás resucitado;
la muerte en ti no manda.

Rey vencedor, apiádate
de la miseria humana
y da a tus fieles parte
en tu victoria santa.
`
  },

  // DOMINGO DE PENTECOSTÉS — Veni, Sancte Spiritus

  {
    id: "sec_pentecostes",
    titulo: "Secuencia de Pentecostés",
    autor: "",
    categoria: "secuencias",
    tonoOriginal: "",
    letra: `
Ven, Dios Espíritu Santo,
y envíanos desde el cielo
tu luz, para iluminarnos.

Ven ya, padre de los pobres,
luz que penetra en las almas,
dador de todos los dones.

Fuente de todo consuelo,
amable huésped del alma,
paz en las horas de duelo.

Eres pausa en el trabajo;
brisa, en un clima de fuego;
consuelo, en medio del llanto.

Ven, luz santificadora,
y entra hasta el fondo del alma
de todos los que te adoran.

Sin tu inspiración divina
los hombres nada podemos
y el pecado nos domina.

Lava nuestras inmundicias,
fecunda nuestros desiertos
y cura nuestras heridas.

Doblega nuestra soberbia,
calienta nuestra frialdad,
endereza nuestras sendas.

Concede a aquellos que ponen
en ti su fe y su confianza
tus siete sagrados dones.

Danos virtudes y méritos,
danos una buena muerte
y contigo el gozo eterno.
`
  },

  // CORPUS CHRISTI — Lauda Sion Salvatorem
  // Puede omitirse o recitarse en forma abreviada, desde la estrofa con *.

  {
    id: "sec_corpus",
    titulo: "Secuencia de Corpus Christi",
    autor: "",
    categoria: "secuencias",
    tonoOriginal: "",
    letra: `
{Forma breve: desde la estrofa marcada con *}

Al Salvador alabemos,
que es nuestro pastor y guía.
Alabémoslo con himnos
y canciones de alegría.

Alabémoslo sin límites
y con nuestras fuerzas todas;
pues tan grande es el Señor,
que nuestra alabanza es poca.

Gustosos hoy aclamamos
a Cristo, que es nuestro pan,
pues él es el pan de vida,
que nos da vida inmortal.

Doce eran los que cenaban
y les dio pan a los doce.
Doce entonces lo comieron,
y, después, todos los hombres.

Sea plena la alabanza
y llena de alegres cantos;
que nuestra alma se desborde
en todo un concierto santo.

Hoy celebramos con gozo
la gloriosa institución
de este banquete divino,
el banquete del Señor.

Ésta es la nueva Pascua,
Pascua del único Rey,
que termina con la alianza
tan pesada de la ley.

Esto nuevo, siempre nuevo,
es la luz de la verdad,
que sustituye a lo viejo
con reciente claridad.

En aquella última cena
Cristo hizo la maravilla
de dejar a sus amigos
el memorial de su vida.

Enseñados por la Iglesia,
consagramos pan y vino,
que a los hombres nos redimen,
y dan fuerza en el camino.

Es un dogma del cristiano
que el pan se convierte en carne,
y lo que antes era vino
queda convertido en sangre.

Hay cosas que no entendemos,
pues no alcanza la razón;
mas si las vemos con fe,
entrarán al corazón.

Bajo símbolos diversos
y en diferentes figuras,
se esconden ciertas verdades
maravillosas, profundas.

Su sangre es nuestra bebida;
su carne, nuestro alimento;
pero en el pan o en el vino
Cristo está todo completo.

Quien lo come, no lo rompe,
no lo parte ni divide;
él es el todo y la parte;
vivo está en quien lo recibe.

Puede ser tan sólo uno
el que se acerca al altar,
o pueden ser multitudes:
Cristo no se acabará.

Lo comen buenos y malos,
con provecho diferente;
no es lo mismo tener vida
que ser condenado a muerte.

A los malos les da muerte
y a los buenos les da vida.
¡Qué efecto tan diferente
tiene la misma comida!

Si lo parten, no te apures;
sólo parten lo exterior;
en el mínimo fragmento
entero late el Señor.

Cuando parten lo exterior,
sólo parten lo que has visto;
no es una disminución
de la persona de Cristo.

* El pan que del cielo baja
es comida de viajeros.
Es un pan para los hijos.
¡No hay que tirarlo a los perros!

Isaac, el inocente,
es figura de este pan,
con el cordero de Pascua
y el misterioso maná.

Ten compasión de nosotros,
buen pastor, pan verdadero.
Apaciéntanos y cuídanos
y condúcenos al cielo.

Todo lo puedes y sabes,
pastor de ovejas, divino.
Concédenos en el cielo
gozar la herencia contigo. Amén.
`
  },

  // NUESTRA SEÑORA DE LOS DOLORES (15 de septiembre) — Stabat Mater
  // Opcional, tanto en su forma larga como en su forma breve, desde la
  // estrofa con *.

  {
    id: "sec_dolores",
    titulo: "Secuencia de Nuestra Señora de los Dolores",
    autor: "",
    categoria: "secuencias",
    tonoOriginal: "",
    letra: `
{Forma breve: desde la estrofa marcada con *}

La Madre piadosa estaba
junto a la cruz, y lloraba
mientras el Hijo pendía;
cuya alma triste y llorosa,
traspasada y dolorosa,
fiero cuchillo tenía.

¡Oh cuán triste y afligida
estaba la Madre herida,
de tantos tormentos llena,
cuando triste contemplaba
y dolorosa miraba
del Hijo amado la pena!

¿Y cuál hombre no llorara
si a la Madre contemplara
de Cristo en tanto dolor?
¿Y quién no se entristeciera,
Madre piadosa, si os viera
sujeta a tanto rigor?

Por los pecados del mundo,
vio a Jesús en tan profundo
tormento la dulce Madre.
Vio morir al Hijo amado
que rindió desamparado
el espíritu a su Padre.

* ¡Oh dulce fuente de amor!,
hazme sentir tu dolor
para que llore contigo.
Y que, por mi Cristo amado,
mi corazón abrasado
más viva en él que conmigo.

Y, porque a amarlo me anime,
en mi corazón imprime
las llagas que tuvo en sí.
Y de tu Hijo, Señora,
divide conmigo ahora
las que padeció por mí.

Hazme contigo llorar
y de veras lastimar
de sus penas mientras vivo;
porque acompañar deseo
en la cruz, donde lo veo,
tu corazón compasivo.

¡Virgen de vírgenes santas!,
llore ya con ansias tantas
que el llanto dulce me sea;
porque su pasión y muerte
tenga en mi alma de suerte
que siempre sus penas vea.

Haz que su cruz me enamore
y que en ella viva y more
de mi fe y amor indicio;
porque me inflame y encienda
y contigo me defienda
en el día del juicio.

Haz que me ampare la muerte
de Cristo, cuando en tan fuerte
trance vida y alma estén;
porque, cuando quede en calma
el cuerpo, vaya mi alma
a su eterna gloria. Amén.
`
  }
];
