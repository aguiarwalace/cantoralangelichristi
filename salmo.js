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

  // TIEMPO ORDINARIO (1-8)

  // CUARESMA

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

  // TIEMPO ORDINARIO (1-8)

  // CUARESMA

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

  // TIEMPO ORDINARIO (1-8)

  // CUARESMA

  // SEMANA SANTA / PASCUA

  // TIEMPO PASCUAL

  // TIEMPO ORDINARIO (9-34)

  // SOLEMNIDADES

];
// último id: sadv4C
