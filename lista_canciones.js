const canciones = [
/*Categorías siempre en minúsculas y sin acentos, para facilitar la búsqueda. 
Ejemplo: entrada, piedad, aspersion, gloria, aleluya, ofrendas, ofertorio, santo, doxologia, padrenuestro, cordero, comunion, reflexion, salida, adoracion, espiritusanto, mariano, navidad, alabanza, pasion, boda, angelichristi, jmj.*/

// --- SECCIÓN: CANTOS DE ENTRADA status: terminado. Revisado por Muse en 08/12/2026 ---
  {
    id: 0,
    titulo: "Esquema no asignado",
    autor: "Esquema no asignado",
    categoria: " ",
    tonoOriginal: " ",
    //linkYoutube: "https://www.youtube.com/watch?v=ejemplo", // NUEVO
    //linkPartitura: "https://drive.google.com/file/d/ejemplo", // NUEVO
    letra: `Esquema no asignado.`
  },
  {
    id: 1,
    titulo: "A TI LEVANTO MIS OJOS",
    autor: "Miguel Manzano",
    categoria: "entrada",
    tonoOriginal: "Dm",
    //linkYoutube: "https://www.youtube.com/watch?v=ejemplo", // NUEVO
    //linkPartitura: "https://drive.google.com/file/d/ejemplo", // NUEVO
    letra: `
{Intro:}
 [Dm] [D7]
{bold}
A [Gm]ti levanto mis [Dm]ojos, a [A7]ti que habitas en el [Dm]cielo, [D7]
A [Gm]ti levanto mis [Dm]ojos, por que es[A7]pero,
tu miseri[Dm]cordia.{/bold}

Como es[Dm]tán los ojos de los es[Gm]clavos,
[C7]Fijos en las manos de sus se[F]ñores,
Así es[Dm]tán nuestros ojos en el Se[Gm]ñor,
Espe[A7]rando su miseri[Dm]cordia.

[Dm]Misericordia Se[Gm]ñor, misericordia,
[C7]Estamos sa[F]ciados de burlas.
[Dm]Misericordia Se[Gm]ñor, misericordia,
[A7]Estamos sa[Dm]ciados de desprecios.
`
  },
  {
    id: 2,
    titulo: "ALABANZAS",
    autor: "Eduardo Ortiz Tirado",
    categoria: "entrada",
    tonoOriginal: "D",
    letra: `
[D]Este es el día y [E]el lugar,
[G]Dios está aquí y te [A]quiere hablar,
[D]Abre la puerta y es[E]cúchalo,
Y [G]déjalo en[A]trar.

[D]Este es el día y [E]el lugar.
[G]Dios está aquí y te [A]quiere amar.
[D]Dale tu vida y tu [E]corazón.
Y [G]empieza a can[A]tar.

Ala[D]banzas al Se[Bm]ñor,
Por sus [G]obras y por sus [A]dones,
Ala[D]banzas al Se[Bm]ñor, por la [G]vida y su pa[A]labra,
Y da [D]gracias [F#m]al Se[Bm]ñor, nuestro [G]Dios, [A]
Por su A[D]mor.
`
  },
  {
    id: 3,
    titulo: "CAMINARÉ",
    autor: "J.A. Espinoza",
    categoria: "entrada",
    tonoOriginal: "Em",
    letra: `
[Em]Camina[A]ré [Am]en presen[Em]cia del [B7]Se[Em]ñor. (x2)

[Em]Amo al Señor porque es[D]cucha mi voz supli[Em]cante.
Porque inclina su [D]oído hacia [G]mí,
El [C]día que lo in[B7]voco.

[Em]Me envolvían [D]redes de muerte,
Caí en tris[Em]teza y en angustia.
[D]Invoqué el nombre del [G]Señor:
[C]Señor, salva mi [B7]vida.

[Em]Alma mía, re[D]cobra tu calma,
Que el Se[Em]ñor fue bueno contigo,
Arran[D]có mi alma de la [G]muerte,
Mis [C]ojos de las lágrimas, mis pies de la ca[B7]ída.
`
  },
  {
    id: 4,
    titulo: "CUANTO GOZO ME DIO AL OÍR",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "D",
    letra: `
[D]Cuanto [A]gozo me [Em]dio al [G]oír,
Vamos [D]ya a la [A]casa de [Em]Diooo[G]os[A].
[D]A tus [A]puertas Jeru[Em]sa[G]lén,
Vamos [D]ya a la [A]casa de [D]Dios.

[D]Fuerte y bien cons[A]truida,
Es [G]la ciudad de [A]Sion,
En [D]ellas se re[A]únen,
Las [G]tribus del Se[A]ñor.

Llegamos a alabar a Dios
Que nos mandó venir,
Aquí está la justicia
Del trono de David.

Que haya en ti Jerusalén 
Completo bienestar 
Que reine en tus murallas
La paz que Dios te da 

A todos mis hermanos
Diré que tengas paz
Que el Dios a quien servimos 
Te dé felicidad
`
  },
  {
    id: 5,
    titulo: "COMO EL CIERVO",
    autor: "Alejandro Mejía",
    categoria: "entrada",
    tonoOriginal: "G",
    letra: `
[G]Como el [C]ciervo al [D7]agua [G]va,
[G]Vamos [C]hacia [D7]ti, [G]Señor,
[G]Pues de [C]ti [D7]tenemos [G]sed,
[G]Fuente [C]del [D7]eterno [G]amor.

[C]Cami[D7]namos [G]hacia [Em]ti
[C]Con [D7]alegres [G]cánti[G7]cos;
[C]Hoy [D7]venimos [G]a tu [Em]altar,
[C]Para [D7]amarte [G]más, Señor.

Quien escucha mi gemir,
Dice “¿dónde está tu Dios?”
El Señor se encuentra aquí
En la voz de júbilo.

Ya mi llanto ha de cesar;
El Señor es Salvador.
Cuando tenga que sufrir
En ti pensaré, Señor.

Gloria al Padre eterno,
Gloria al Hijo Redentor.
Gloria al Espíritu
Que nos une en el amor.
`
  },
  {
    id: 6,
    titulo: "DE AQUÍ HASTA EL FINAL",
    autor: "Eduardo Ortiz Tirado",
    categoria: "entrada, boda",
    tonoOriginal: "D",
    letra: `
De [D]aquí hasta el [A]final [Bm]contigo, [D7]
De [G]hoy hasta la [E]eterni[A]dad.
[D]Será el Señor [A]nuestro [Bm]camino, [D7]
Y su [G]amor será [A]nuestra [D]razón.

[D]Para ti [A]yo seré [Bm7]luz cuando no [D7]puedas ver,
[G]Para mi [E]serás sol cuando [A]llueva.
[D]Trataré [F#7]para ti [Bm7]de ser cada [D7]vez mejor
[G]Y [A]llenarte con mi [D]amor.
`
  },
  {
    id: 7,
    titulo: "DIOS ESPERA EN EL ALTAR",
    autor: "Brotes de Olivo",
    categoria: "entrada",
    tonoOriginal: "E",
    letra: `
[E]Dios es[A]pera en el al[E]tar,
Vamos todos hacia [B7]El,
[A]Llevemos nuestra [E]sonrisa,
La inquie[A]tud nuestra [B7]hambre, nuestra [E]sed.

Dios sobre todo es Amor,
Quiere nuestra salvación,
Que juntos nos salvemos,
Para ir a la mano hacia Dios.

Al entrar en la casa de Dios,
Libre de rencores he de entrar,
Llevar el alma tranquila,
Y pensar que al salir más he de amar.

[E]Ese es [B7]Cristo, ese es [E]Dios,
Ese es [B7]Cristo, nuestro [E]Dios. (x2)
`
  },
  {
    id: 8,
    titulo: "DIOS ESTÁ AQUÍ",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "D",
    letra: `
[D]Dios [A7]está [Bm]aquí (si está aquí)
Es tan [G]cierto como el aire [A]que res[D]piro, [D7]
Es tan [G]cierto como la ma[A]ñana se le[F#m]vanta el [Bm]sol,
Es tan [G]cierto como que te [A]canto y me puedes [D]oír.

Lo puedes notar a tu lado en este mismo instante,
Lo puedes llevar muy dentro de tu corazón,
Lo puede sentir en ese problema que tienes,
Jesús está aquí si tú quieres lo puedes seguir.
`
  },
  {
    id: 9,
    titulo: "ÉL VIVE Y REINARÁ (Ele vive e reinará)",
    autor: "Ministério Adoração e Vida",
    categoria: "entrada",
    tonoOriginal: "F",
    letra: `
Intro: [F] [A#] [F] [A#] [F] [A#] [F] [A#]

[Dm]Hasta a[C]quí el Se[A#]ñor nos ayudó
[Dm]Siempre [C]con su brazo [A#]fuerte
[Dm]Resisti[C]remos para [A#]testimoniar
[F]Su po[Dm]der y [C]su amor

[Dm]Hasta a[C]quí el Se[A#]ñor nos ayudó
[Dm]Su pro[C]mesa es [A#]vida
[F]Todo a[C]quel que en [A#]él confiar
[Dm]Salva[F]ción y [C]vida tendrá

[F]Alé[C]grense y rín[A#]danle gloria
[F]Cele[C]brar con can[Eb]ción de victoria
[Dm]Si la [C]muerte no lo [A#]pudo ven[Dm]cer
[Dm]¿Quién [Am]po[G]drá?
[A#]Él [C]vive y rei[F]na[C]rá! (x2)

[F]¡Él [Eb]vive, [A#]Él [F]reina! [E] [A#]
[F]Él [Eb]vive [A#]Él [F]vive y rei[E]na[A#]rá! [F]
`
  },
  {
    id: 10,
    titulo: "HA VENCIDO EL CORDERO",
    autor: "Jésed",
    categoria: "entrada",
    tonoOriginal: "F",
    letra: `
[F]Toda la tierra te [Dm]alabe Señor,
Te [A#]alabe la luna y el [C]sol.
[F]Toda la tierra te [Dm]alabe Señor,
Las [A#]estrellas te rindan [C]loor.

[Gm]Todos los reyes del [Dm]mundo Señor,
Se [Gm]postren ante tu es[Dm]plendor,
[Gm]Exulten el cielo, la [Dm]tierra y el mar,
Y es[A#]tallen en una can[C]ción. (x2)

Ale[F]luya, ale[Dm]luya,
Ha [A#]llegado el reino de [C]Dios,
Ha [F]vencido el [Dm]Cordero,
Ha [A#]triunfado con armas de [C]Amor. (x2)
`
  },
  {
    id: 11,
    titulo: "HACIA TI, MORADA SANTA",
    autor: "Kiko Argüello",
    categoria: "entrada",
    tonoOriginal: "Gm",
    letra: `
Hacia [Gm]ti, morada [D]Santa,
hacia [D7]ti, tierra del [Gm]salvador,
pere[F]grinos, cami[D#]nantes,
vamos hacia [D]ti.

[D7]Venimos a tu [Gm]mesa,
sellaremos tu [F]pacto
Comeremos tu [D#]carne,
tu sangre nos [Cm6]limpia[D]rá.

Reinaremos contigo,
en tu morada santa,
beberemos tu sangre,
tu fe nos salvará.

Somos tu pueblo santo
que hoy camina unido.
Tú vas entre nosotros,
tu amor nos guiará.
`
  },
  {
    id: 12,
    titulo: "ME ACERCARÉ",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "G",
    letra: `
[G]Me [Bm]acercaré, [C]al altar de [G]Dios,
[C]Al Dios que me [Am]da su [A7]alegría y [D]valor,
A [D7]mi [G]juventud. [Em]La, la, [Am]la, la… [D7]

El [G]Señor me ha [Em]creado,
Su [C]amistad me ha [D7]ofrecido,
En mi [G]vida me orienta, en [Em]mi muerte, [C]
Me [D7]espera, el [G]Señor es mi [Em]Padre,
Y su [C]paz, [D7]un [G]amigo. [Em]La, la, la, [Am]la… [D7]
`
  },
  {
    id: 13,
    titulo: "NOS HAS LLAMADO AL DESIERTO",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "Em",
    letra: `
Nos [Em]has llamado al desierto
Se[Am]ñor de [B7]la liber[Em]tad
Y está [F]el cora[B7]zón abier[Em]to
A la [Am]luz de tu ver[B7]dad

Subimos con esperanza
La escalada Cuaresmal
El pueblo de Dios avanza
Hasta la cumbre pascual

Tu [Em]pueblo, Señor camina
Desde la aurora al ocaso
Tu [G]pascua se encamina
Y te [D]sigue paso a [Em]paso
`
  },
  {
    id: 14,
    titulo: "JUNTOS CANTANDO LA ALEGRÍA",
    autor: "Cesáreo Gabaráin",
    categoria: "entrada",
    tonoOriginal: "G",
    letra: `
[G]Juntos [D7]cantando la [G]alegría [G7]
De [C]vernos unidos en la [Am]fe y el [D7]amor;
[G]Juntos [D7]sintiendo en nuestras [G]vidas [G7]
La [C]alegre [D7]presencia del [G]Señor.

[G]Somos la Iglesia [Em]peregrina que Él fundó,
[C]Somos un pueblo que [Am]camina sin [D7]cesar.
[G]Entre cansancios y [Em]esperanzas hacia Dios,
Nuestro [C]amigo [D7]Jesús nos [G]llevará.

Hay una fe que nos alumbra con su luz,
Una esperanza que empapó nuestro esperar.
Aunque la noche nos envuelva en su inquietud,
Nuestro amigo, Jesús nos guiará.

Es el Señor, nos acompaña al caminar,
Con su ternura a nuestro lado siempre va.
Si los peligros nos acechan por doquier,
Nuestro amigo Jesús nos salvará.
`
  },
  {
    id: 15,
    titulo: "JUNTOS COMO HERMANOS",
    autor: "Cesáreo Gabaráin",
    categoria: "entrada",
    tonoOriginal: "D",
    letra: `
[D]Juntos como [Bm]hermanos
[G]Miembros de una [A]iglesia,
[D]Vamos [Bm]caminando
Al [G]encuentro [A]del [D]Señor.

[D]Un largo cami[Bm]nar
Por el [G]desierto bajo el [A]sol,
[D]No podemos avan[Bm]zar
Sin la [G]ayuda [A]del [D]Señor.

Unidos al rezar,
Unidos en una canción,
Viviremos nuestra fe
Con la ayuda del Señor.

La iglesia en marcha está,
A un mundo nuevo vamos ya,
Donde reinará el amor,
Donde reinará la paz.
`
  },
  {
    id: 16,
    titulo: "QUE ALEGRÍA CUANDO ME DIJERON",
    autor: "Miguel Manzano",
    categoria: "entrada",
    tonoOriginal: "E",
    letra: `
[B7]Qué [E]alegría [A]cuando [B7]me [E]dijeron,
[F#m]Vamos a la [F#]casa del Se[B]ñor, [B7]
Ya [E]están [E7]pisando nuestros [A]pies, [Am]
Tus [E]umbrales [F#]Jerusa[B]lén. [E]

[E]Jerusalén [G#m]está [C#m]fundada, [F#]
Como [B]ciudad [F#]bien [B]compacta, [B7]
[E]Allá [E7]suben las [A]tribus, [Am]las [E]tribus [B7]del [E]Señor.

Según las costumbres de Israel,
A celebrar el nombre del Señor,
Ahí están los tribunales de justicia,
En el palacio de David.

Mis hermanos y compañeros,
Voy a decir la paz contigo,
Por la casa del Señor, nuestro Dios,
Te deseo todo bien.
`
  },
  {
    id: 17,
    titulo: "UN PUEBLO QUE CAMINA POR EL MUNDO",
    autor: "J. A. Espinoza",
    categoria: "entrada",
    tonoOriginal: "Em",
    letra: `
Un [Em]pueblo que camina por el [D]mundo,
[C]Gritando [B7]ven [Em]Señor.
Un [Em]pueblo que busca en esta [D]vida,
La [C]gran [B7]liberación. [Em]

Los [Am]pobres siempre [D]esperan el [Em]amanecer,
De un [Am]día más [D]justo y sin [Em]opresión.
Los [Am]pobres hemos [D]puesto la [Em]esperanza,
En [C]ti [B7]libertador.
`
  },
  {
    id: 18,
    titulo: "VAMOS CAMINANDO",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "C",
    letra: `
[C]Vamos cami[Em]nando a la [F]casa del Se[G]ñor,
[C]Juntos como [Em]hermanos, en un [F]gran lazo de [G]amor,
Porque [F]Cristo ha [G]demostrado,
Con sus [C]obras [Em]la ver[Am]dad.
Porque [F]solo un buen [G]apóstol, [C]sentirá [C7]felicidad
Porque el [F]mundo [G]necesita más [Em]amor y [Am]libertad,
Es por [F]eso que [G]venimos a [C]cantar.
`
  },
  {
    id: 19,
    titulo: "VAMOS, VAMOS, VAMOS",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "E",
    letra: `
[E]Vamos, [C#m]vamos, [F#m]vamos,
[B7]Vamos al [E]altar, al [C#m]altar de [F#m]Dios,
[B7]Que en Cristo [E]tenemos nuestra [C#m]alegría, [F#m]
Y [B7]nuestra [E]juventud: [C#m]la, la, [F#m]la, [D7]la… [G]

[E]Cristo, [C#m]Cristo, [F#m]Cristo,
[B7]Nos ofrecerá, nos ofrecerá,
Su verdad y vida, con su palabra,
Cantaremos ya: [C#m]la, la, [F#m]la, [D7]la… [G]

Gloria, gloria, gloria,
Al Dios del Amor, al Dios del Amor,
Que nos ha reunido en torno a su mesa,
Para ser nuestro pan: la, la, la, la…
`
  },
  {
    id: 20,
    titulo: "VEN, VEN SEÑOR NO TARDES",
    autor: "Cesáreo Gabaráin",
    categoria: "entrada",
    tonoOriginal: "E",
    letra: `
[E]Ven, ven Señor no [F#m]tardes, [E]
[F#m]Ven, ven que [A]te [E]espera [B]mos. [E]
[E]Ven, ven Señor no [F#m]tardes,
Ven [F#m]pronto [B]Se[E]ñor.

El [E]mundo muere de [A]frío, [E]
El [F#m]alma [A]perdió el [B]calor, [E]
Los [E]hombres no son [A]hermanos, [E]
Al [F#m]mundo le [A]falta [E]amor.

Envuelto en sombría noche,
El mundo sin paz no ve.
Buscando va una esperanza,
Buscando Señor tu Fe.

Al mundo le falta vida,
Al mundo le falta luz,
Al mundo le falta cielo,
Al mundo le faltas tú.
`
  },
  {
    id: 21,
    titulo: "VENID A CELEBRAR",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "E",
    letra: `
Ve[E]nid a cele[C#m]brar, la [E]Pascua del [C#m]Señor,
la [F#m]juventud [B7]eterna de su [E]amor. [B7](x2)

Ve[E]nid a contem[C#m]plar
la [F#m]luz de un nuevo [B7]sol,
la [C#m]paz podemos [A]declarar,
el [F#]triunfo del [B7]amor,
[E]hoy [C#m]resucitó y [E]la [F#m]libertad
salió de [B7]su prisión.

Venid a contemplar
que todo estalla en flor,
la primavera vuelve ya
vestida de color
hoy resucito, y la libertad
nos abre el corazón.
`
  },
  {
    id: 22,
    titulo: "VENIMOS HOY A TU ALTAR",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "G",
    letra: `
Ve[G]nimos hoy a tu [Bm]altar,
A [C]cantarte [D]Señor,
Pues [C]Tú eres la ale[G]gría,
[D7]De nuestro [G]corazón.

[G]Tú hiciste los [Em]cielos,
Los llenas de es[C]trellas,
De luz y co[D]lor.
[G]Tú pintaste la [Em]aurora,
Hiciste las [C]nubes,
Las puestas de [D]sol.

Tú creaste la risa,
La paz y la dicha,
La felicidad.
Tú al darnos la vida,
Nos das la riqueza,
Tu eterna amistad.
`
  },
  {
    id: 23,
    titulo: "VIENEN CON ALEGRÍA",
    autor: "Cesáreo Gabaráin",
    categoria: "entrada",
    tonoOriginal: "E",
    letra: `
[E]Vienen con [B7]alegría [E]Señor,
Cantando viene con [B7]alegría [E]Señor,
[A]Los que caminan por la [E]vida Señor,
Sem[F#]brando tu [C#m]Paz y [F#]Amor. [B]
//Sem[B]brando tu [F#]Paz [B]y [E]Amor//

[E]Vienen trayendo la esperanza,
A un [B7]mundo cargado de an[E]siedad,
A un [E]mundo que busca y que no alcanza,
[B7]Caminos de Amor y de Amis[E]tad.

Vienen trayendo entre sus manos,
Esfuerzos de hermanos por la Paz,
Deseos de un mundo más humano,
Que hable del bien y la Verdad.
`
  },
  {
    id: 241,
    titulo: "ENTRA JESUS",
    autor: "Anónimo",
    categoria: "entrada",
    tonoOriginal: "C",
    letra: `
[C]Cuan[A7]do es[Dm]cuches la voz del Se[G7]ñor,
Que te está ha[C]blando a tu cora[Am]zón,
No te re[Dm]sistas, ni quieras se[G7]guir,
Como un re[C]belde.

Porque Él está esperando a la puerta,
A que le abras tu corazón,
Para entrar y morar junto a ti, toda la vida.

[C]Entra [F]Jesús toma mi [G]ser,
Toma mi [Em]vida que es para [Am]ti,
Y entre tus [F]brazos quiero sa[G]ber,
Cuánto me [C]amas. (x2)
`
  },
    {
    id: 400,
    titulo: "Marcha de la Iglesia (Marche d'Eglise)",
    autor: "David Julien",
    categoria: "entrada",
    tonoOriginal: "Dm",
    linkYoutube: "https://www.youtube.com/watch?v=mEAxL2huaWg",
    linkPartitura: "https://emreligiosa.cl/partituras/marcha_de_la_iglesia.pdf",
    letra: `
Intro: 
[Em]Todos unidos a los pastores, [C]vamos [Am]hacia [Em]ti.
[C]Todos unidos en una fe, [Am]vamos hacia [Em]ti.
[Em]Todos armados de fortaleza,   [C]vamos [Am]hacia [Em]ti.
[C]Todos radiantes de caridad,  [Am]vamos hacia [Em]ti.

    [F]Ciudad [Em]celeste, [Dm]tierra del [G]Señor.
    [Em]Gloria a [Am]ti, [G]Iglesia [F]Santa,
    [Em]Patria de la [Am]cristiandad.
    [Am]Que algún [F]día en [G]tu [F]recinto,
    consi[Em]gamos la [Am]unidad.

2.[Em]Desde los pueblos y las ciudades, [C]vamos [Am]hacia [Em]ti.
[C]Desde los valles y las montañas, [Am]vamos hacia [Em]ti.
[Em]Desde las chozas y los cobijos, [C]vamos [Am]hacia [Em]ti.
[C]Desde las fábricas y oficinas, [Am]vamos hacia [Em]ti.

3.[Em]LLenos de angustias y de esperanzas, [C]vamos [Am]hacia [Em]ti.
[C]LLenos de penas y de alegrías, [Am]vamos hacia [Em]ti.
[Em]LLenos de gracias y de flaquezas, [C]vamos [Am]hacia [Em]ti.
[C]LLenos de bienes y de indigencias, [Am]vamos hacia [Em]ti.

4.[Em]Con la fatiga de los trabajos, [C]vamos [Am]hacia [Em]ti.
[C]Con la vileza de los pecados, [Am]vamos hacia [Em]ti.
[Em]Hijos alegres del Dios eterno, [C]vamos [Am]hacia [Em]ti.
[C]Miembros gozosos de Jesucristo, [Am]vamos hacia [Em]ti.

5.[Em]Pueblo de Dios orientado al futuro, [C]vamos [Am]hacia [Em]ti.
[C]Pueblo de Dios enemigo del mal, [Am]vamos hacia [Em]ti.
[Em]Pueblo de Dios, sembrador de esperanzas, [C]vamos [Am]hacia [Em]ti.
[C]Piedras vivas del templo de Dios, [Am]vamos hacia [Em]ti.
`
  },
{
    id: 417,
    titulo: "Tu Palabra me da vida",
    autor: "Anónimo",
    categoria: "entrada, biblia",
    tonoOriginal: "D",
    letra: `
{coro}{bold}
[D]Tu Palabra [D7]me da [G]vid[F#m]a
Con[D]fío en [Bm]Ti Señ[Em]or[A7]
[D]Tu Pa[D7]labra es e[G]ter[F#m]na
En [Bm]ella es[A7]perar[D]é.{/bold}

1. Di[D]choso el que con v[A7]ida inta[D]chable
Ca[A7]mina en la ley del Se[D]ñor
Di[D]choso el que guar[A7]dando Sus pre[D]ceptos
Lo [A7]busca de todo cora[D]zón.

2. Postrada en el polvo está mi alma
devuélveme la vida tu Palabra
Mi alma está llena de tristeza
Consuélame, Señor, con tus promesas.

3. Escogí el camino verdadero
y he tenido presentes Tus decretos
Correré por el camino del Señor
Cuando me hayas ensanchado el corazón.
`},
{  id: 423,
  titulo: "Hosana",
  autor: "Anónimo",
  categoria: "entrada, salida",
  tonoOriginal: "C",
  letra: `
Ho[C]sanna         
[F]Hosa[C]nna      
[F]Hosanna    
[G]Al hijo de Dav[C]id (bis)

[F]Bendito el que vi[G]ene     
En[Em] el nombre del Señor[Am]
[F]El Rey de Isra[G7]el

Ho[C]sanna         
[F]Hosa[C]nna      
[F]Hosanna    
[G]Al hijo de Dav[C]id (bis)

[F]Que se abran las pue[G]rtas
De [Em]par en [Am]par 
Para El Rey de [F]la Gloria[G7]

Ho[C]sanna         
[F]Hosa[C]nna      
[F]Hosanna    
[G]Al hijo de Dav[C]id (bis)`
},
{
  id: 430,
  titulo: "JESÚS, ALEGRÍA DE LOS HOMBRES",
  autor: "J. S. Bach",
  categoria: "entrada, boda",
  tonoOriginal: "G",
  linkPartitura: "https://partitions-piano.fr/images/stories/partitions/piano_classique/Bach/cantate-147/jesus-que-ma-joie-demeure.pdf",
  letra: "(Música instrumental)"
},
{
  id: 467,
  titulo: "Calenda",
  autor: "litúrgico",
  categoria: "entrada, navidad",
  tonoOriginal: "C",
  linkPartitura: "https://share.google/fzWkZkiGAPvX4ndac",
  letra: `
{versión completa}
Octava calenda de enero. Luna xxxxx.
Habiendo transcurrido innumerables años desde la creación del mundo, cuando en el principio Dios creó el cielo y la tierra y formó al hombre a su imagen; pasados siglos y siglos desde que, tras el diluvio, el Altísimo puso en las nubes su arco como signo de alianza y paz; en el siglo veintiuno desde que Abraham, nuestro padre en la fe, salió de Ur de los Caldeos; transcurridos trece siglos desde que el Pueblo de Israel fue guiado por Moisés para salir de Egipto; cerca del año mil desde que David fue ungido rey; en la sexagésima quinta semana de la profecía de Daniel; en la centésima nonagésima cuarta Olimpiada; en el año setecientos cincuenta y dos desde la fundación de Roma; en el año cuadragésimo segundo del imperio del César Octaviano Augusto, estando todo el mundo en paz, Jesucristo, eterno Dios e Hijo del Eterno Padre, queriendo santificar el mundo por su advenimiento, fue concebido por obra del Espíritu Santo, y transcurridos nueve meses después de ser engendrado, en Belén de Judea nació de la Virgen María hecho hombre. La Natividad de Nuestro Señor Jesucristo según la carne.
{o bien la versión sencilla}
Les anunciamos, hermanos, una buena noticia, una gran alegría para todo el pueblo; escúchenla con el corazón lleno de gozo:Habían pasado miles de años desde que, al principio, Dios creó el cielo y la tierra e hizo al hombre a su imagen y semejanza, y miles de años desde que cesó el diluvio y el Altísimo hizo resplandecer el arco iris, signo de alianza y de paz.En el año 752 de la fundación de Roma, en el año 42 del imperio de Octavio Augusto, mientras en toda la tierra reinaba la paz, en la sexta edad del mundo, hace 2026 años, en Belén de Judá, pueblo humilde de Israel, ocupado entonces por los romanos, en un pesebre, porque no había sitio para ellos en la posada, de María Virgen, esposa de José, de la casa y familia de David, nació Jesús, Dios eterno, Hijo del eterno Padre y hombre verdadero, llamado Mesías, es decir, Cristo, que es el Salvador que todos los hombres esperaban.`
},

  // --- SECCIÓN: CANTOS DE PIEDAD (status: verificar los no litúrgicos y comentarlos). Revisado por Muse en 08/12/2026 ---
  {
    id: 24,
    titulo: "PIEDAD 1",
    autor: "A. Mejía Misa melódica",
    categoria: "piedad, boda",
    tonoOriginal: "Dm",
    letra: `
Se[Dm]ñor ten pie[A7]dad de no[Dm]sotros. (x2)
[D7]De no[Gm]sotros Se[C7]ñor ten pie[F]dad, [Dm]
De no[Gm]sotros Se[A7]ñor ten pie[Dm]dad.
[F]Cristo ten pie[C]dad de noso[F]tros,
[A#]Cristo ten pie[C]dad de noso[Dm]tros.
[D7]De no[Gm]sotros Se[C7]ñor ten pie[F]dad, [Dm]
De no[Gm]sotros Se[A7]ñor ten pie[Dm]dad.
`
  },
  {
    id: 25,
    titulo: "PIEDAD 2",
    autor: "Anónimo",
    categoria: "piedad",
    tonoOriginal: "G",
    letra: `
Se[G]ñor, (Se[Bm]ñor)
Ten pie[C]dad, (ten piedad) (x2)

[D]De no[Em]sotros, [D]Peca[Em]dores, [B7]
Ten pie[Em]dad. [B7]

[Em]Cristo ten pie[B7]dad. (x2)
`
  },
  {
    id: 26,
    titulo: "PIEDAD 3",
    autor: "Cesáreo Gabaráin, La misa es una fiesta",
    categoria: "piedad",
    tonoOriginal: "Dm",
    letra: `
[Dm]Tú que siempre nos perdonas,
[C]Por qué nos [A#]quie[C]res [Dm]mucho,
[Gm]Tú que [A]siempre nos per[Dm]donas,
Se[C]ñor ten pie[Dm]dad.

Tú que siempre nos ayudas,
Por qué nos quieres mucho,
Tú que siempre nos ayudas,
Cristo ten piedad.

Tú que siempre nos escuchas,
Por qué nos quieres mucho,
Tú que siempre nos escuchas,
Señor ten piedad.
`
  },
  {
    id: 27,
    titulo: "PIEDAD 4",
    autor: "A. Mejía Misa rítmica",
    categoria: "piedad",
    tonoOriginal: "Em",
    letra: `
[Em]Señor, Señor, pie[B7]dad, pie[Em]dad. (x2)
Se[Am]ñor, Señor, Se[Em]ñor, Señor,
Pie[B7]dad, pie[Em]dad, Pie[B7]dad, Se[Em]ñor.

[Am]Cristo, pie[E7]dad, pie[Am]dad. (x2)
[F]Cristo, Cris[Am]to, Pie[E7]dad, pie[Am]dad
[E7]Piedad Se[Am]ñor. [B7]

Señor Señor…
`
  },
  {
    id: 28,
    titulo: "PIEDAD 5",
    autor: "Anónimo",
    categoria: "piedad",
    tonoOriginal: "A",
    letra: `
Se[A]ñor (Señor) Ten pie[C#m]dad,
Señor ten pie[D]dad, [Bm]de no[E]sotros. (x2)
[D]Cristo (Cristo) ten pie[C#m]dad. (x2)
Se[A]ñor (Señor) Ten pie[C#m]dad,
Señor ten pie[D]dad, [Bm]de no[E]sotros,
Ten pie[A]dad. (Ten piedad, ten piedad)
`
  },
  {
    id: 29,
    titulo: "PIEDAD 6",
    autor: "Anónimo",
    categoria: "piedad",
    tonoOriginal: "Em",
    letra: `
Se[Em]ñor ten pie[Am]dad de nos[Em]o-[B7]o-[Em]tros. (x2)
[G]Cristo ten pie[Am]dad de nos[Em]o-[B7]o-[Em]tros. (x2)
Se[Em]ñor ten pie[Am]dad de nos[Em]o-[B7]o-[Em]tros. (x2)
`
  },
  {
    id: 30,
    titulo: "PIEDAD 7",
    autor: "Anónimo",
    categoria: "piedad",
    tonoOriginal: "D",
    letra: `
Se[D]ñor, Se[A]ñor, [G]ten pie[D]dad. (x2)
[D]Cris[A]to, [G]ten pie[D]dad. (x2)
Se[D]ñor, Se[A]ñor, [G]ten pie[D]dad. (x2)
`
  },
  {
    id: 31,
    titulo: "PIEDAD 8",
    autor: "C. Camacho, Misa de juventud",
    categoria: "piedad",
    tonoOriginal: "E",
    letra: `
Se[E]ñor, ten piedad de no[F#]sotros, [F#m]
Se[E]ñor, ten pie[G#m]dad de noso[A]tros, [C#]
Se[F#m]ñor, ten pie[F#]dad de noso[B]tros. [Bdim]

[E]Cristo ten piedad de no[F#]sotros, [F#m]
[E]Cristo ten pie[G#m]dad de noso[A]tros, [C#]
[F#m]Cristo ten pie[F#]dad de noso[B]tros. [Bdim]

Se[E]ñor, ten piedad de no[F#]sotros, [F#m]
Se[E]ñor, ten pie[G#m]dad de noso[A]tros, [C#]
Se[F#m]ñor, ten pie[B]dad de noso[E]tros. [D] [E]
`
  },
  {
    id: 32,
    titulo: "PIEDAD 9",
    autor: "Anónimo",
    categoria: "piedad",
    tonoOriginal: "A",
    letra: `
Se[A]ñor ten pie[C#m]dad, ten pie[D]dad de noso[E]tros. (x2)
Cris[D]to ten pie[Dm]dad, ten pie[C#m]dad de noso[F#m]tros,
[Bm]Cristo ten pie[D]dad, ten pie[Bm]dad de noso[E]tros,
Se[A]ñor ten pie[C#m]dad, ten pie[D]dad de noso[E]tros. (x2)
Se[A]ñor.
`
  },
  {
    id: 33,
    titulo: "PIEDAD 10",
    autor: "Anónimo",
    categoria: "piedad",
    tonoOriginal: "C",
    letra: `
Oh Se[C]ñor, ten pie[Em]dad de noso[F]tros. [G](x2)
Oh Se[C]ñor.
Cris[D]to ten pie[F#m]dad de noso[G]tros. [A](x2)
Cris[D]to.
Oh Se[E]ñor, ten pie[F#m]dad de noso[A]tros. [B](x2)
Oh Se[E]ñor.
`
  },
  {
    id: 34,
    titulo: "PIEDAD 11",
    autor: "Brotes de Olivo",
    categoria: "piedad",
    tonoOriginal: "Am",
    letra: `
[Am]Ten piedad, [G]ten piedad,
Ten [Am]piedad, [F]ten [E7]pie[Am]dad. (x2)

Ten pie[Am]dad Se[Dm]ñor ten pie[Am]dad,
Soy pe[F]cador, [E7]ten pie[Am]dad.

Y de [F]mí Cristo apiádate, contra [G]ti yo pe[Am]qué. [E7](x2)
`
  },
  {
    id: 35,
    titulo: "PIEDAD 12",
    autor: "Mario Ramos, Messe nr.2 G Dur",
    categoria: "piedad",
    tonoOriginal: "Em",
    letra: `
Pie[Em]dad, ten pie[Am7]dad Señor,
[Am7]Pie[D]dad, [D7]pie([Em])dad. (x2) ([G] [Bm7] [B7])

[Em]Cristo ten pie[Am7]dad, [D]Cristo [Bm7]ten pie[Em]dad.
`
  },
  {
    id: 36,
    titulo: "PIEDAD 13",
    autor: "Cristóbal Fones",
    categoria: "piedad",
    tonoOriginal: "Em",
    letra: `
[Em]Tú, que has sido en[C9]viado a sa[C]nar,
[Am7]Los cora[Am/G]zones afli[D]gidos.
[G]Señor, [Bm7]ten pie[Em]dad [Bm7]de no[Am7]sotros, [D]
[G]Señor, [Bm7]ten pie[Em]dad [Bm7]de no[Am7]sotros [D]

Tú, que has venido a llamar,
A todos los pecadores.
Cristo, ten piedad de nosotros,
Cristo, ten piedad de nosotros.

[Em]Tú, que estás sen[C9]tado a la [F]diestra del [C]Padre,
[Am7]Para inter[Am/G]ceder por no[D]sotros
[G]Señor, [Bm7]ten pie[Em]dad [Bm7]de no[Am7]sotros, [D]
[G]Señor, [Bm7]ten pie[Em]dad [Bm7]de no[Am7]sotros [D]
`
  },
  {
    id: 173,
    titulo: "Piedad de Oliver",
    autor: "Anónimo",
    tonoOriginal: "D",
    categoria: "piedad",
    letra: `
[D]Señor, ten pie[Bm]dad.
[D]Cristo, ten pie[Bm]dad.
[G]Señor, ten pie[A]dad. (2x)

[D]Señor, ten pie[Bm]dad.
[D]Cristo, ten pie[Bm]dad.
[G]Señor, ten pie[A]dad de nos[D]otros. 
`
},
{
    id: 113, // Ajusta el ID según tu lista
    titulo: "Rocíanos Señor",
    autor: "Tradicional Litúrgico",
    tonoOriginal: "A",
    categoria: "entrada, aspersion, piedad",
    letra: 
`[A] [E] [D] [A] (Intro)

[A]Rocíanos, Se[E]ñor, con [D]tu bendi[A]ción,
[Bm]rocíanos [F#m]con tu a[D]mor. [E]Ale[A]luya.

[F#m]Vi agua bro[C#m]tar de [D]lado de[E]recho del [A]Templo..
[F#m]Renueva, [C#m]Dios de a[D]mor, nuestro bau[B7]tis[E7]mo.

[F#m]Vi que tus e[C#m]legidos re[D]cibí[E]an el [A]agua.
[F#m]Santifica, [C#m]Dios de a[D]mor, [B7]nuestra [E7]vida.

[F#m]Vi sur[C#m]gir vida [D]nueva en [E]todo tu [A]pueblo.
[F#m]Salva, [C#m]Dios de a[D]mor, a [B7]todos tus [E7]hijos.

[F#m]Vi can[C#m]tar con [D]gozo a [E]los rena[A]cidos.
[F#m]Purifica, [C#m]Dios de a[D]mor, a tu I[B7]glesia [E7]santa.

[F#m]Gloria al [C#m]Padre, y al [D]Hijo, y al Es[E]píritu [A]Santo,
[F#m]a Tí la ala[C#m]banza por [D]siempre, Se[B7]ñor.[E7]`
},
{
     id: 396,
    titulo: "KYRIE - Misa de Angelis (Kyriale VIII)",
    autor: "Gregoriano",
    categoria: "piedad",
    tonoOriginal: "Dm",
    //linkYoutube: "https://www.youtube.com/watch?v=ejemplo",
    linkPartitura: "https://www.el-atril.com/partituras/Gregoriano/AngKyrieGR.pdf",
    linkPartitura: "https://www.verbumgloriae.es/project/misa-viii-de-angelis/",
    letra: `
[Dm]Kyrie eleison, [A7]Kyrie eleison, [Dm]Kyrie eleison.
[D7]Christe eleison, [Gm]Christe eleison, [Dm]Christe eleison.
[Dm]Kyrie eleison, [A7]Kyrie eleison, [Dm]Kyrie eleison.`
},

  // --- SECCIÓN: CANTOS DE GLORIA status: agregar gloria shalom ressuscitou. Revisado por Muse en 08/12/2026 ---
   /*{
    id: 37,
    titulo: "GLORIA 1",
    autor: "Anónimo",
    categoria: "gloria",
    tonoOriginal: "D",
    letra: `
[D]Glo[A]ria al Se[D]ñor,
Que [A]reina en el [D]cielo,
Y [G]en la tierra [D]paz,
A los [A]hombres que ama [D]Él.

Se[D]ñor te [A]ala[D]bamos,
Se[A]ñor te bende[D]cimos,
[G]Todos te ado[D]ramos,
[A]Gracias por tu [D]Gloria.

Tú eres el Cordero,
Que quita el pecado,
Ten piedad de nosotros,
Y escucha nuestra oración.

Tú solo eres Santo,
Tú solo el Altísimo,
Con el Espíritu Santo,
En la Gloria de Dios Padre.
`
  },*/
  {
    id: 38,
    titulo: "GLORIA 2",
    autor: "Mejía, Misa melódica",
    categoria: "gloria, boda",
    tonoOriginal: "E",
    letra: `
[E]Gloria, [B]gloria, [C#m]gloria,
Gloria [F#m]Dios [A]en el [B]cielo.
Y [E]en la [B]tierra [C#m]paz,
A los [A]hombres que [B]aman al Se[E]ñor.
Te ala[A]bamos, [F#]te bende[B]cimos
[G#]Te ado[C#m]ramos, [F#]te glorifi[B]camos.
Te [E]damos gracias Se[C#]ñor,
Por tu inmensa [F#m]gloria, te damos [D#]gracias.
Señor, Se[G#m]ñor.
Dios [C#]rey celes[F#m]tial, Dios [B7]Padre [E]todo [F#m]po[F#]de[B]roso.

Se[C#m]ñor, hijo [F#m]único Jesu[G#7]cristo.
Se[F#m]ñor, Dios Cordero de [C#m]Dios,
Hijo del [G#]Padre.
Tú que [F#m]quitas el pe[B7]cado del [E]mundo,
[C#m]Ten pie[F#m]dad, ten pie[G#]dad, de no[C#m]sotros. [C#7]
Tú que [F#m]quitas el pe[B7]cado del [E]mundo,
[C#m]A[A]tiende a nuestras [F#m]súplica,
A[G#]tiende a nuestras sú[C#m]plica.
[C#]Tú que es[F#m]tás sentado a la de[B7]recha del [E]Padre,
[C#m]Ten pie[F#m]dad, ten pie[G#]dad, de no[C#m]sotros. [B7]

[E]Porque solo [B]Tú eres [C#m]Santo,
Solo [F#]Tú Se[A]ñor Al[B]tísimo,
[E]Con el Es[B]píritu [C#m]Santo,
En la [A]gloria de [B]Dios [E]Padre.
[C#m]Aaaaa [F#m]men, [G#7] [C#] [F#m]aaa [B7]men. [E]
`
  },
  /*{
    id: 39,
    titulo: "GLORIA 3 (LA, LA, LA)",
    autor: "Anónimo",
    categoria: "gloria",
    tonoOriginal: "G",
    letra: `
[G]Gloria a Dios en el [Bm]cielo,
[C]Y en la tierra [D]paz a los hombres. (x2)

[B7]Te alabamos [Em]y te bendecimos,
[B7]Te adoramos [Em]te glorificamos,
[C]Te damos gracias Señor,
[Am]Por tu inmensa [D]gloria. [D7]

Porque solo Tú eres el Cordero,
El que quita el pecado del mundo,
Ten Piedad de nosotros Señor.

[C]Solo Tú eres Santo, [Cm]solo Tú Se[G]ñooor, [Em]
[Am]Con el Espíritu [D7]Santo,
[Am]En la Gloria de Dios [D7]Padre,
A[G]men.
`
  },
  {
    id: 40,
    titulo: "GLORIA 4",
    autor: "Mejía, Misa rítmica",
    categoria: "gloria",
    tonoOriginal: "Em",
    letra: `
[Em]Gloria, [G]Gloria [B7]a Dios en el [Em]cielo,
[G]Y en la [D]tierra [C]a los [B7]hombres [Em]paz. (x2)

Te ala[Em]bamos y te bende[D]cimos,
Te ado[C]ramos, te glorifi[B7]camos,
Y no[Em]sotros hoy te damos [D]gracias,
Por tu [C]grande y eterna [B7]Gloria.

Se[Em]ñor Dios [B7]nuestro,
[Em]Padre, [Am]Padre, [Em]Padre,
Se[D]ñor Dios [Em]Hijo,
Pie[B7]dad, pie[Em]dad, pie[B7]dad Se[Em]ñor,
Tú que [D]quitas el pecado del [Em]mundo,
Es[B7]cúcha[Em]nos, escú[B7]cha[Em]nos,
Tú que es[D]tás a la derecha del [Em]Padre,
Pie[B7]dad, pie[Em]dad, pie[B7]dad Se[Em]ñor.

[Em]Solo Tú eres [G]Santo,
[B7]Solo Tú Se[Em]ñor, [G]solo Tú Al[D]tísimo,
[C]Jesu[B7]crii[Em]sto,
[Em]Con el Santo Espíri[G]tu,
En la [B7]Gloria de Dios [Em]Padre,
[G]A[D]mén, aa[C]aa[B7]mén. [Em]
`
  },*/
  {
    id: 41,
    titulo: "GLORIA 5",
    autor: "C. Camacho Misa de Juventud",
    categoria: "gloria",
    tonoOriginal: "E",
    letra: `
[E]Gloria a Dios en [D]el [E]cielo,
[E]Gloria a Dios en [D]el [A]cielo,
[D]Y [G]en la [D]tierra [E]paz,

A los [A]hombres de [E]buena volun[B7]tad.
Te ala[G]bamos, te bende[B7]cimos,
Te ado[G]ramos, te glorifi[B7]camos,
Te damos [C]gracias por tu inmensa [E]Gloria.

Se[Bmaj7]ñor Dios rey celes[Amaj7]tial,
[Bmaj7]Dios Padre todo pode[Amaj7]roso,
Se[E]ñor Hijo único [D]Jesu[A]cris[B]to,
Se[E]ñor Dios Cordero de [D]Dios,
[C]Hijo del [B7]Paa[Em]dre.

[Em]Tú que quitas el pe[D]cado del [Em]mundo,
[C]Ten piedad de no[G]sotros,
[Em]Tú que quitas el pe[D]cado del [Em]mundo,
[C]Atiende a nuestras [G]súplicas,
[Em]Tú que estás sentado [D]a la derecha del [Em]Padre,
[C]Ten pie[B7]dad, de no[E]sotros.

[E]Porque solo [D]Tú eres [E]Santo,
[E]Porque solo [D]Tú Se[A]ñor,
[D]Solo [G]Tú [D]eres Al[E]tísimo,
[A]Solo [E]Tú Jesu[B7]cristo,
Con [G]el Espíritu [B7]Santo,
En la [C]Gloria de Dios [E]Padre,
[D]Aa[E]men, [D]aa[E]men, [D]aa[E]men.
`
  },
  /*{
    id: 42,
    titulo: "GLORIA 6",
    autor: "Anónimo",
    categoria: "gloria",
    tonoOriginal: "C",
    letra: `
[C]Gloria a [F]Dios en las al[G]turas,
[F]Paz, [G]paz en la [C]tierra,
A los [F]hombres que [G]aman al Se[C]ñor.

Te ala[C]bamos, te bendecimos,
Te adoramos, te glorifi[G]camos.

Gloria al Padre, Dios Creador,
Gloria al Espíritu santificador.

Solo tú eres Santo, solo tu Señor,
Solo tú Altísimo, Jesucristo.
`
  },*/
  {
    id: 43,
    titulo: "GLORIA 7",
    autor: "Jeséd",
    categoria: "gloria",
    tonoOriginal: "G",
    letra: `
[G]Gloria [F]a Dios en el [G]cielo. [F]
[G]Y en la [F]tierra a los hombres [G]paz. [F](x2)

Te [A#]alabamos, te [G]bendecimos,
[A#]Te adoramos, te [G]glorificamos.
[G]Te damos [F]gracias por tu in[G]mensa gloria. [F]
[G]Señor [F]Dios, Rey celes[G]tial. [F]

Dios [Em]Padre to[F]dopoderoso,
Se[G]ñor Hijo único, [F]Jesucristo,
Se[C]ñor, Dios, Cordero de [F]Dios; Hijo del [G]Padre. [F] [Gm]

[Gm]Tú que quitas el pe[F]cado del mundo,
[C]Ten piedad de noso[Gm]tros;
[Gm]tú que quitas el pe[F]cado del mundo,
[C]Atiende a nuestras [A#]suplicas;
Tú que estas a la de[F]recha del Padre;
[C]Ten piedad de noso[G]tros.

Porque [Em]solamente [F]Tú eres Santo,
[G]Solo tu altísimo [F]Jesucristo;

[C]con el Espíritu [F]Santo en la Gloria del [G]Padre. [F]

[G]Gloria [F]a Dios en el [G]cielo. [F]
[G]Y en la [F]tierra a los hombres [G]paz. [F]
[C]A[F]mén. [G](x2)
`
  },
  /*{
    id: 44,
    titulo: "GLORIA 8",
    autor: "Amigos",
    categoria: "gloria",
    tonoOriginal: "D",
    letra: `
Intro: [D] [A] [Em] [G]

[D]Gloria [A]a Dios en el [Em]cielo. [G]
[D]Y en la [A]tierra paz a los [Em]hombres [G]que ama él.
(x2)

[Em]Te alabamos se[A]ñor
[D]Te bendecimos, te [Em]adoramos
[G]Te damos gracias, se[A]ñor
[A#]Por tu inmensa [A]gloria

[D]Gloria [A]a Dios en el [Em]cielo. [G]
[D]Y en la [A]tierra paz a los [Em]hombres [G]que ama él.
(x2)

Tu eres el cordero
El que quita el pecado
Damos gracias, señor
Escucha nuestra oración.

[D]Gloria [A]a Dios en el [Em]cielo. [G]
[D]Y en la [A]tierra paz a los [Em]hombres [G]que ama él.
(x2)

[F#m]Solo tu eres [Bm]santo [G] [A] [F#]
Solo tu se[Bm]ñor, solo tu al[A]tísimo [G]Je[D]sús
Con el espíri[Em]tu [G]san[A]to
En la [D]gloria de [G]Dios, [Em]padre. [A]

[D]Gloria [A]a Dios en el [Em]cielo. [G]
[D]Y en la [A]tierra paz a los [Em]hombres [G]que ama él.
(x2)
`
  },*/
  {
    id: 45,
    titulo: "GLORIA",
    autor: "Comunidad Católica Shalom - Na dança da Vida",
    categoria: "gloria",
    tonoOriginal: "G",
    letra: `
Intro: [Em] [D/F#] [G] [A9] [Bm]
[Em] [D/F#] [G]
[A9] [Bm] [A/C#] [D/F#]

[G]Gloria, [A9]gloria a [G]Dios [A]en el [Bm]cielo
[D/F#]o-[A9]o [G]glo[A9]ría, [G]y en la tierra
[A]reine [Bm]paz. (x2)

Se[Em]ñor Dios, rey [A]celestial,
[Bm]Dios padre omni[F#m]potente
Te ala[G]bamos, bendi[A]cimos
[Em7]Adoramos
[A4]Te [F#7]glorificamos
[Bm]Señor te [F#m]damos [G]gracias, por [Em]tu.

[G]Gloria, [A9]gloria a [G]Dios [A]en el [Bm]cielo
[D/F#]o-[A9]o [G]glo[A9]ría, [G]y en la tierra [A]reine [Bm]paz. (x2)

Jesu[Em]cristo, señor [A]Dios
Hijo [Bm]único del [F#m]padre
Cor[G]dero de Dios que [A]quitas
El pecado del [Bm]mundo, Ten piedad
[G]Tu que [A]estas a la derecha del [Bm]padre, Ten piedad
[G]Tu que [A]quitas el pecado del [Em]mundo
[D]Ten pie[A/C#]dad
Es[Bm]cucha [F#m]nuestras [G]súpli[Em]ca. [D/F#] [G]

[G]Gloria, [A9]gloria a [G]Dios [A]en el [Bm]cielo
[D/F#]o-[A9]o [G]glo[A9]ría, [G]y en la tierra [A]reine [Bm]paz. (x2)

Solo tu [Em]eres [D/F#]santo, se[G]ñor
El al[A]tísimo [Bm]Señor [Em]
[D]Jesu[A/C#]cristo
Con el espíritu [Bm]y el [F#m]padre, [G]en [D/F#]su. [G]

[G]Gloria, [A9]gloria a [G]Dios [A]en el [Bm]cielo
[D/F#]o-[A9]o [G]glo[A9]ría, [G]y en la tierra [A]reine [Bm]paz. (x2)`
  },
  /*{
    id: 452,
    titulo: "GLORIA A DIOS",
    autor: "Cristóbal Fones",
    categoria: "gloria",
    tonoOriginal: "G",
    letra: `
[G]Glo[D]ria a [Em]Dios [D]en el [C]cie[D]lo,
Y [C]en la [G]tierra [D]paz,
[G7]A los [C]hombres que [D7]ama el Se[G]ñor.

[G]Por tu in[C]mensa [G]gloria te [C]a[Am]laba[D]mos,
Te [C]bende[D]ci[G]mos, [C]te ado[D]ramos,
[Em]Te glo[D]rifi[Em]camos, te [C]damos [Am7]gra[D]cias,
Señor [Em]Dios Rey [D]celes[G]tial,
Dios [C]Padre [Am]pode[D]roso.

Hijo único, Jesucristo, Señor, nuestro Dios,
Cordero de Dios, Hijo del Padre,
Tú, que quitas el pecado del mundo,
Ten piedad de nosotros,
Tú, que quitas el pecado del mundo,
Atiende nuestra súplica.

Tú, que estás sentado a la diestra del Padre,
Ten piedad de nosotros porque tú eres santo,
Sólo tú, Señor, Altísimo Jesucristo,
Con el Espíritu Santo,
En la gloria de Dios Padre.
`
  },*/
  {
    id: 112,
    titulo: "Rey del Cielo (Gloria)",
    autor: "Comunidad Católica Shalom - Banquete Eterno",
    tonoOriginal: "E",
    categoria: "Gloria",
    letra: 
`[E] [E/G#] [A] [E/G#] [A] [C#m] [B] (Intro)
{bold}
[C#m]Glo[A]_____ria a [E]Dios en el [B]cielo!
[C#m]Glo[A]_____ria y [E]paz en la [B]tierra a los [A] [D]hombres por [A]Él a[E]mados!
[C#m]Glo[A]_____ria a [E]Dios en el [B]cielo!
[C#m]Glo[A]_____ria y [E]paz en la [B]tierra a los [A] [D]hombres por [A]Él a[E]mados!{/bold}

[C#m]Señor Dios, [A]Rey del cielo, [E]Dios Padre todo[B]poderoso 
[C#m]Te alabamos, [A]te bendecimos, [E]te ado[B]ramos
[F#m]Te glorifi[G#m]camos, te damos [A]gracias por [C#m]tu in[B]mensa 
[C#m]Glo[A]______[E]ria [B]

[C#m]Señor [A]Jesucristo, [E]Hijo uni[B]génito 
[C#m]Señor Dios, [A]Cordero de Dios, [E]Hijo de Dios [B]Padre

[A]Tu que quitas el pe[E/G#]cado del mundo, [F#m]ten piedad de no[B]sotros 
[A]Tu que quitas el pe[E/G#]cado del mundo, [F#m]Atiende a nuestra [B]súplica 
[A]Tu que estas a la de[B]recha del Padre, [E]ten piedad de no[G#]sotros 

[A]Solo tu eres [B]Santo, Solo tu el Se[C#m]ñor 
[E]Solo tu Al[A]tísimo, [B]Jesucristo, con el Es[C#m]píritu Santo 

[F#m]En la gloria de Dios [A]Padre 
¡Am[B]én!
{bold}
[C#m]Glo[A]_____ria a [E]Dios en el [B]cielo!
[C#m]Glo[A]_____ria y [E]paz en la [B]tierra a los [D]hombres por [A]Él a[E]mados!
[C#m]Glo[A]_____ria a [E]Dios en el [B]cielo!
[C#m]Glo[A]_____ria y [E]paz en la [B]tierra a los [D]hombres por [A]Él a[E]mados!{/bold}`
},
{
  id: 242,
  titulo: "Amados por Dios (Gloria)",
  autor: "Comunidade Católica Shalom - Divino Corazón",
  categoria: "gloria",
  tonoOriginal: "A",
  linkYoutube: "https://www.youtube.com/watch?v=sSsx2Rp2MbA",
  linkPartitura: "https://repo.superpartituras.com.br/Arquivo.ashx?p=NzQ4Mzk1MDJwb3ItZWxlLWFtYWRvcy0tLWNvbXVuaWRhZGUtY2F0b2xpY2Etc2hhbG9tODc0MzI5ODU=",
  letra: `
{Intro:} [D9] [A9] [D9] [E]
[D9] [A9] [F#m] [E]

{bold}{todos} 
[D]Glo--[D9]--[A9]ria, oooh [D/F#]gloria [F#m7]a [E4]Dios[E] en el [D9]cielo
Paz en la [A/C#]tierra a los [Bm7]hombres [E4]ama[E]dos
[D]Glo--[D9]--[A9]ria, oooh [D/F#]gloria [F#m7]a [E4]Dios[E] en el [D9]cielo
Paz en la [A/C#]tierra a los [Bm7]hombres [E4]ama[E]dos por [G9]Dios
{/bold}

([E4] [E] [F#m] [E/G#])

{H} [A9]Señor Dios, [D/A]Rey celestial,
Dios [E/G#]Padre omnipo[A4]te---[A]nte.
{M} [A]Te ala[D/A]bamos, [E/G#]te bende[A4]cimos[A],  
{todos} te [D9]adoramos, te [A/C#]glorificamos, te damos [Bm7]gracias
Por [E4]tu inmensa [G9]gloria.

([E4] [E] [F#m] [E/G#])

{H} [A9]Señor Jesu[D/A]cristo, [E/G#]Hijo uni[A4]gé---ni[A/C#]to, 
{M} Señor [D9]Dios ({M} Señor Dios) cordero de [A/C#]Dios,
[Bm7]Hijo [E4]de Dios [E]Padre. 

{H} [F#m7]Tú que quitas el [D]pecado del mundo,({H} Ooooo)
{M} [A9]¡ten piedad de [E4]noso[E]tros! ({H} Ten piedad de nosotros!)
{M} [F#m]Tú que quitas el [D]pecado del mundo,
{H} [A]¡atiende nuestra [E4]súplica! [E] ({H} Oooo)
{todos} [D]Tú que estás a la [A/C#]derecha del Padre,
[G9]¡ten piedad de [E4]noso[E]tros! 

{M} [A]Sólo tú eres [D/A]santo,
{H} [E/G#]sólo tú el Señ[A4]o---[A/C#]or, 
{todos} el [D]Altísimo, [A/C#]Jesucristo
con el [Bm7]Espíritu Santo
en la [E4]gloria de Dios [E]Padre. [G9]Amén.[E4] [E]

{bold} {todos} 
[D]Glo--[D9]--[A9]ria, oooh [D/F#]gloria [F#m7]a [E4]Dios[E] en el [D9]cielo
Paz en la [A/C#]tierra a los [Bm7]hombres [E4]ama[E]dos
[D]Glo--[D9]--[A9]ria, oooh [D/F#]gloria [F#m7]a [E4]Dios[E] en el [D9]cielo
Paz en la [A/C#]tierra a los [Bm7]hombres [E4]ama[E]dos por [G9]Dios[D/F#]
a los [Bm7]hombres [E4]ama[E]dos por [G9]Dios, [D/F#]
a los [Bm7]hombres [E4]ama[E]dos por [A]Dios.
{/bold}

{Final:} [A9] [D9] [A9]
`
},
{
  id: 243,
  titulo: "GLORIA A DIOS EN EL CIELO",
  autor: "Eliana Ribeiro",
  categoria: "gloria",
  tonoOriginal: "G",
  letra: `
Intro: [D9] [C9] [D9] 
       [C9] [D9] [C9] 

[D9]Gloria a Dios en el [C9]cielo
y en la [G]tierra paz
a los hombres por Él [D9]amados. [(D4)] [(D)] 
[D9]Señor Dios, Rey [C9]celestial,
[G]Dios Padre [D9]todopoderoso.

[Am]Te ala[D9]bamos,
[Am]Te bende[D9]cimos,
[Am]Te ado[D9]ramos,
[Am]Te glorifi[D9]camos.
Te damos [C9]gracias
por [G]Tu inmensa [D9]gloria.

[D9]Señor Jesu[C9]cristo,
[G]Hijo uni[D9]génito. ([D4] [D])
[D9]Señor Dios, [C9]Cordero de Dios,
[G]Hijo del [D9]Padre.

[Am]Tú que quitas el pe [G]cado del mundo,
[C9]ten piedad de [D9]nosotros.
[Am]Tú que quitas el pe[G]cado del mundo,
[C9]atiende nuestra [D9]súplica.
[Am]Tú que estás a la de[G]recha del Padre,
[C9]ten piedad de [D9]nosotros.

Sólo tú eres [Am]San[D9]to,
Sólo tú Se[Am]ño[D9]or,
sólo tú Al[C9]tísimo, Jesu[D9]cristo,
[E]con el Espíritu [A]Santo

En la gloria de Dios [G]Padre. [D9]Amén.
En la gloria de Dios [G]Padre. [D9]Amén.
En la gloria de Dios [G]Padre. [D9]Amén.
En la gloria de Dios [G]Padre.[A] [D9]Amén.
`
},
 {
  id: 245,
  titulo: "GLÓRIA A DEUS NAS ALTURAS",
  autor: "Ministério Amor e Adoração",
  categoria: "gloria",
  tonoOriginal: "E",
  letra: `
[E] Glória a Deus nas al[B9]turas
[A9] Glória a Deus nas al[B9]turas
E [C#m] paz na terra aos [B9] homens por Ele a[A9]mados 

[E] Glória a Deus nas al [B9] turas
[A9] Glória a Deus nas al [B9] turas
E [C#m] paz na terra aos [B9] homens por Ele a [A9] mados 

[F#m] Senhor Deus rei dos [G#m] céus, Deus [A] pai todo poderoso
Nós vos lou[C#m7]vamos, vos bendi [B9] zemos
Nós vos ado [A] ramos e glorificamos
[F#m] Nós vos damos [G#m] graças, por [A] vossa imensa [B9] glória

[E] Glória a Deus nas al [B9] turas
[A9] Glória a Deus nas al [B9] turas
E [C#m] paz na terra aos [B9] homens por Ele a [A9] mados 

[F#m] Senhor Jesus [G#m] Cristo, [A] filho unigênito
Senhor [C#m7] Deus, cordeiro de [B9] Deus, [A] filho de Deus [B9] pai
[C#m] Vós que tirais o pe [B9] cado do mundo [A] tende piedade de [B9] nós [G#]
[F#m7] Vós que tirais o pe [G#m7] cado do mundo, [A] acolhei a nossa [B9] súplica
[C#m7] Vós que estais a di [B9] reita do Pai [A] tende piedade de [B9] nós [G#]
Só [F#m] vós sois o [G#m] santo, só [A] vós o Se [B9] nhor
Só [C#m7] vós o al [B9] tíssimo, Jesus [A] Cristo
Com Es [F#m] pírito Santo na [A] glória de Deus [B9] pai a [E] mém [B9]

[E] Glória a Deus nas al [B9] turas
[A9] Glória a Deus nas al [B9] turas
E [C#m] paz na terra aos [B9] homens por Ele a [A9] mados 

[E] Glória a Deus nas al [B9] turas
[A9] Glória a Deus nas al [B9] turas
E [C#m] paz na terra aos [B9] homens por Ele a [A9] mados [E]
`
},

// --- SECCIÓN: Salmos ---
  {
    id: 437,
    titulo: "SALMO 122 (Modo 1)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "D",
    letra: `
{bold}
[G]_Ten [A]piedad de [D]nosotros, [A]ten [Bm]piedad.
{/bold}

[Em]_En ti, Señor, que habitas en lo [A]alto, [D]fijos los [A]ojos [Bm]tengo,
[Em]como fijan sus ojos en las [A]manos de su [D]señor, [A]los [Bm]siervos
{bold}
[G]_Ten [A]piedad de [D]nosotros, [A]ten [Bm]piedad.
{/bold}

Así como la esclava en su señora tiene fijos los ojos,
fijos en el Señor están los nuestros, hasta que Dios se apiade de nosotros
{bold}
[G]_Ten [A]piedad de [D]nosotros, [A]ten [Bm]piedad.
{/bold}

Ten piedad de nosotros, ten piedad, porque estamos, Señor hartos de injurias;
saturados estamos de desprecios, de insolencias y burlas
{bold}
[G]_Ten [A]piedad de [D]nosotros, [A]ten [Bm]piedad.
{/bold}
`
  },
  {
    id: 438,
    titulo: "SALMO 22 (Modo 2)",
    autor: "Mons. Marco Frisina",
    categoria: "salmo",
    tonoOriginal: "F",
    letra: `
{bold}
[F]El Señor [C]es mi [Dm]pastor, [Dm/C]_ nada [Bb]me [C] [F]faltaráaaa.
{/bold}

[F]El Señor es mi [C]pastor, nada me [Dm]falta; [Bb]en verdes praderas me [F]hace [C]reposar
[Am]_ y hacia fuentes tranquilas me [Dm]conduce [Bb]para [F]reparar mis [C]fuerzas
{bold}
[F]El Señor [C]es mi [Dm]pastor, [Dm/C]_ nada [Bb]me [C] [F]faltaráaaa.
{/bold}

Por ser un Dios fiel a sus promesas, me guía por el sendero recto;
así, aunque camine por cañadas oscuras, nada temo, porque tú estás conmigo.
Tu vara y tu cayado me dan seguridad
{bold}
[F]El Señor [C]es mi [Dm]pastor, [Dm/C]_ nada [Bb]me [C] [F]faltaráaaa.
{/bold}

Tú mismo me preparas la mesa, a despecho de mis adversarios;
me unges la cabeza con perfume y llenas mi copa hasta los bordes
{bold}
[F]El Señor [C]es mi [Dm]pastor, [Dm/C]_ nada [Bb]me [C] [F]faltaráaaa.
{/bold}

Tu bondad y tu misericordia me acompañarán todos los días de mi vida;
y viviré en la casa del Señor por años sin término
{bold}
[F]El Señor [C]es mi [Dm]pastor, [Dm/C]_ nada [Bb]me [C] [F]faltaráaaa.
{/bold}
`
  },
  {
    id: 439,
    titulo: "SALMO 84 (Modo 3)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "Am",
    letra: `
{bold}
[Am]Muéstranos, [G]Señor, [C]tu [G] [Am]misericordia.
{/bold}

[F]Escucharé las [C]palabras [G]del [Am]Señor, [F]palabras de paz para su [C]pueblo [G] [Am]santo.
[F]Está ya cerca [C]nuestra [G] [Am]salvación y la [F]gloria del [C]Señor [G]habitará en la [Am]tierra
{bold}
[Am]Muéstranos, [G]Señor, [C]tu [G] [Am]misericordia.
{/bold}

La misericordia y la verdad se encontraron, la justicia y la paz se besaron,
la fidelidad brotó en la tierra y la justicia vino del cielo
{bold}
[Am]Muéstranos, [G]Señor, [C]tu [G] [Am]misericordia.
{/bold}

Cuando el Señor nos muestre su bondad, nuestra tierra producirá su fruto.
La justicia le abrirá camino al Señor e irá siguiendo sus pisadas
{bold}
[Am]Muéstranos, [G]Señor, [C]tu [G] [Am]misericordia.
{/bold}
`
  },
  {
    id: 440,
    titulo: "SALMO 144 (Modo 4)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "E",
    letra: `
{bold}
[E] [B]Bendeciré al [A]Señor [E] [B]eternamente.
{/bold}

[E]Que te alaben, [B]Señor, todas tus [A]obras [B] _
[E]_Y que todos tus [B]fieles te [A] [B]bendigaaaan.
[C#m]_ Que proclamen la [B]gloria de tu [A]reino
Y den a [F#m]conocer [F#]tus [B]maravillas
{bold}
[E] [B]Bendeciré al [A]Señor [E] [B]eternamente.
{/bold}

A ti, Señor, sus ojos vuelven todos
Y tú los alimentas a su tiempo.
Abres, Señor, tus manos generosas
Y cuantos viven quedan satisfechos
{bold}
[E] [B]Bendeciré al [A]Señor [E] [B]eternamente.
{/bold}

Siempre es justo el Señor en sus designios
Y están llenas de amor todas sus obras.
No está lejos de aquellos que lo buscan.
Muy cerca está el Señor, de quien lo invoca
{bold}
[E] [B]Bendeciré al [A]Señor [E] [B]eternamente.
{/bold}
`
  },
  {
    id: 441,
    titulo: "SALMO 77 (Modo 5)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "G",
    letra: `
{bold}
[G]El [D] [G]Señor les [C]dio [G]pan del [D]cielo, [C]pan del [D] [G]cielo.
{/bold}

[G]Cuanto hemos [D]escuchado y [G]conocemos del [C]poder del [G]Señor y de su [D]gloria,
[G]cuanto nos han [D]narrado nuestros [G]padres, nuestros [Am]hijos lo [C]oirán de nuestra [D]boca
{bold}
[G]El [D] [G]Señor les [C]dio [G]pan del [D]cielo, [C]pan del [D] [G]cielo.
{/bold}

A las nubes mandó desde lo alto que abrieran las compuertas de los cielos;
hizo llover maná sobre su pueblo, trigo celeste envió como alimento
{bold}
[G]El [D] [G]Señor les [C]dio [G]pan del [D]cielo, [C]pan del [D] [G]cielo.
{/bold}

Así el hombre comió pan de los ángeles; Dios le dio de comer en abundancia
y luego los condujo hasta la tierra y el monte que su diestra conquistara
{bold}
[G]El [D] [G]Señor les [C]dio [G]pan del [D]cielo, [C]pan del [D] [G]cielo.
{/bold}
`
  },
  {
    id: 442,
    titulo: "SALMO 14 (Modo 6)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "G",
    letra: `
{bold}
[G]¿Quién será grato a [Bm]tus ojos, [C] [D] [G]Seeeñoooor?
{/bold}

[G]_El hombre que procede [Bm]honradamente y [C]obra [D]con [G]justicia;
el que es sincero en sus [Bm]palabras y con su [C]lengua a nadie [D] [G]desprestigia
{bold}
[G]¿Quién será grato a [Bm]tus ojos, [C] [D] [G]Seeeñoooor?
{/bold}

Quien no hace mal al prójimo ni difama al vecino;
quien no ve con aprecio a los malvados, pero honra a quienes temen al Altísimo
{bold}
[G]¿Quién será grato a [Bm]tus ojos, [C] [D] [G]Seeeñoooor?
{/bold}

Quien presta sin usura y quien no acepta soborno en perjuicio de inocentes,
ése será agradable a los ojos de Dios eternamente
{bold}
[G]¿Quién será grato a [Bm]tus ojos, [C] [D] [G]Seeeñoooor?
{/bold}
`
  },
  {
    id: 443,
    titulo: "SALMO 33 (Modo 7)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "G",
    letra: `
{bold}
[G]Haz la prueba y [C]verás [D]qué bueno es el [G]Señor.
{/bold}

[Bm]_ Bendeciré al [Em]Señor [D]a todas [G]horas,
[C]no cesará mi [G]boca [D]de [G]alabarlo.
[Bm]_ Yo me siento [Em]orgulloso [D]del [G]Señor,
[C]que se alegre su [G]pueblo [D]al [G]escucharlo
{bold}
[G]Haz la prueba y [C]verás [D]qué bueno es el [G]Señor.
{/bold}

Proclamemos la grandeza del Señor
y alabemos todos juntos su poder.
Cuando acudí al Señor, me hizo caso
y me libró de todos mis temores
{bold}
[G]Haz la prueba y [C]verás [D]qué bueno es el [G]Señor.
{/bold}

Confía en el Señor y saltarás de gusto;
jamás te sentirás decepcionado,
porque el Señor escucha el clamor de los pobres
y los libra de todas sus angustias
{bold}
[G]Haz la prueba y [C]verás [D]qué bueno es el [G]Señor.
{/bold}

Junto a aquellos que temen al Señor
el ángel del Señor acampa y los protege.
Haz la prueba y verás qué bueno es el Señor.
Dichoso el hombre que se refugia en él
{bold}
[G]Haz la prueba y [C]verás [D]qué bueno es el [G]Señor.
{/bold}
`
  },
  {
    id: 444,
    titulo: "SALMO 138 (Modo 8)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "D",
    letra: `
{bold}
[D]Te doy [A]gracias, [G]porque me has [A]formado [G] [A]maravillosamente. [D]Señor
{/bold}

[Bm]Tú me conoces, Señor, [A]profundamente:
[Em]tú conoces cuándo me siento y me [Bm]levanto,
desde lejos sabes mis [A]pensamientos,
tú [Em]observas mi camino y mi [Bm]descanso,
todas mis sendas te [A]son, [Em]_ te son [Bm] [A]familiareeeeees
{bold}
[D]Te doy [A]gracias, [G]porque me has [A]formado [G] [A]maravillosamente. [D]Señor
{/bold}

Tú formaste mis entrañas,
me tejiste en el seno materno.
Te doy gracias por tan grandes maravillas;
soy un prodigio y tus obras son prodigiosas
{bold}
[D]Te doy [A]gracias, [G]porque me has [A]formado [G] [A]maravillosamente. [D]Señor
{/bold}

Conocías plenamente mi alma;
no se te escondía mi organismo,
cuando en lo oculto me iba formando
y entretejiendo en lo profundo de la tierra
{bold}
[D]Te doy [A]gracias, [G]porque me has [A]formado [G] [A]maravillosamente. [D]Señor
{/bold}
`
  },
  {
    id: 445,
    titulo: "SALMO 103 (Modo 9)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "A",
    letra: `
{bold}
[A]Envía, [D]Señor, tu [A]Espíritu, a [F]renovar la tierra. [G] [A]Aleluya.
{/bold}

[D]Bendice al [E]Señor, alma [D]mía; [E]Señor y Dios [A]mío, inmensa es [E]tu [A]grandeza.
Te [Bm]vistes de [A]belleza y [E]majestad, la [Bm]luz te [E]envuelve [D]como un [E]manto.
{bold}
[A]Envía, [D]Señor, tu [A]Espíritu, a [F]renovar la tierra. [G] [A]Aleluya.
{/bold}

¡Qué numerosas son tus obras, Señor, y todas las hiciste con maestría!
La tierra está llena de tus creaturas. Bendice al Señor, alma mía.
{bold}
[A]Envía, [D]Señor, tu [A]Espíritu, a [F]renovar la tierra. [G] [A]Aleluya.
{/bold}

Todos los vivientes aguardan que les des de comer a su tiempo;
Les das el alimento y lo recogen, abres tu mano y se sacian de bienes.
{bold}
[A]Envía, [D]Señor, tu [A]Espíritu, a [F]renovar la tierra. [G] [A]Aleluya.
{/bold}

Si retiras tu aliento, toda creatura muere y vuelve al polvo.
Pero envías tu espíritu, que da vida, y renuevas el aspecto de la tierra.
{bold}
[A]Envía, [D]Señor, tu [A]Espíritu, a [F]renovar la tierra. [G] [A]Aleluya.
{/bold}
`
  },
  {
    id: 446,
    titulo: "SALMO 115 (Modo 10)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "G",
    letra: `
{bold}
[G]Siempre [D]confiaré [C]en el [G]Señor.
{/bold}

[B7]_ Aún abrumado de [Em]desgracias, [B7]siempre confié en [Em]Dios.
[D#]A los ojos del Señor es [A#]muy penoso [G#]que mueran sus [G]amigos.

De la muerte, Señor, me has librado, a mí, tu esclavo e hijo de tu esclava;
Te ofreceré con gratitud un sacrificio e invocaré tu nombre.

Cumpliré mis promesas al Señor ante todo su pueblo,
En medio de su templo santo, que está en Jerusalén.
`
  },
  {
    id: 447,
    titulo: "SALMO 66 (Modo 11)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "E",
    letra: `
{bold}
Que [E]todos [C#m]los pueblos [A]conozcan tu [B]bondad.
{/bold}

Ten [C#m]piedad de nosotros y [B]bendícenos;
Vuelve, [E]Señor, tus ojos a [B]nosotros.
Que [C#m]conozca la tierra tu [B]bondad
Y los [A]pueblos tu [B]obra [E]salvadora.
{bold}
Que [E]todos [C#m]los pueblos [A]conozcan tu [B]bondad.
{/bold}

Las naciones con júbilo te canten,
Porque juzgas al mundo con justicia;
Con equidad tú juzgas a los pueblos
Y riges en la tierra a las naciones.
{bold}
Que [E]todos [C#m]los pueblos [A]conozcan tu [B]bondad.
{/bold}

La tierra ha producido ya sus frutos,
Dios nos ha bendecido.
Que nos bendiga Dios
Y que le rinda honor el mundo entero.
{bold}
Que [E]todos [C#m]los pueblos [A]conozcan tu [B]bondad.
{/bold}
`
  },
  {
    id: 448,
    titulo: "SALMO 21 (Modo 12)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "D",
    letra: `
{bold}
Dios [D]mío, Dios [C]mío, ¿por [G]qué me has [D]abandonado?
{/bold}

[Dm]Todos los que me [C]ven, de mí se burlan;
[G]_me hacen gestos [Dm]y dicen:
[Dm]“Confiaba en el Señor, [C]pues que él lo salve;
[G]_ si de veras lo ama, que [D9]lo libre”
{bold}
Dios [D]mío, Dios [C]mío, ¿por [G]qué me has [D]abandonado?
{/bold}

Los malvados me cercan por doquiera
como rabiosos perros.
Mis manos y mis pies han taladrado y
se pueden contar todos mis huesos
{bold}
Dios [D]mío, Dios [C]mío, ¿por [G]qué me has [D]abandonado?
{/bold}

Reparten entre sí mis vestiduras y
se juegan mi túnica a los dados.
Señor, auxilio mío, ven y ayúdame,
no te quedes de mí tan alejado
{bold}
Dios [D]mío, Dios [C]mío, ¿por [G]qué me has [D]abandonado?
{/bold}
`
  },
  {
    id: 449,
    titulo: "SALMO 95 (Modo 13)",
    autor: "Anónimo",
    categoria: "salmo, navidad",
    tonoOriginal: "D",
    letra: `
{bold}
[D]Hoy nos ha [Em]nacido [A]el [D]Salvador.
{/bold}

[D]Cantemos al [Bm]Señor un canto [Em] [A]nuevo,
que le [Em]cante al [D]Señor [F#m]toda la [G] [A]tierra;
[Em]cantemos al [A]Señor y [Em] [G] [A]bendigámoslo
{bold}
[D]Hoy nos ha [Em]nacido [A]el [D]Salvador.
{/bold}

[D]Proclamemos su [Bm]amor día [Em]tras [A]día,
su [Em]grandeza [D] [F#m]anunciemos a los [G] [A]pueblos;
de [Em]nación en [A]nación, sus [Em] [G] [A]maravillas
{bold}
[D]Hoy nos ha [Em]nacido [A]el [D]Salvador.
{/bold}

[D]Alégrense los [Bm]cielos y la [Em]tierra, [A]retumbe el mar y
el [Em]mundo [D]submarino. [G]Salten de gozo el [A]campo y
cuanto [Em]encierra, [A]manifiesten los [Em]bosques [A]regocijo
{bold}
[D]Hoy nos ha [Em]nacido [A]el [D]Salvador.
{/bold}

[D]Regocíjese [Bm]todo ante el [Em]Señor, [A]porque ya viene
A [Em]gobernar [D]el [F#m]orbe. [G]Justicia y [A]rectitud,
Serán las [Em]normas [A]con las que rija a [Em]todas las [A]naciones
{bold}
[D]Hoy nos ha [Em]nacido [A]el [D]Salvador.
{/bold}
`
  },
  {
    id: 450,
    titulo: "SALMO 26 (Modo 14)",
    autor: "Anónimo",
    categoria: "salmo",
    tonoOriginal: "E",
    letra: `
{bold}
[E]_El Señor es mi luz y mi [C#m] [A] [E]salva-ciooooón.
{/bold}

[E]_El Señor es mi luz y mi [C#m]salvaciooooón,
[E]_¿a quién voy a [F#m]tenerle [E]mie-do?
El Señor es la defensa de mi vida,
¿quién podrá [C#m]hacerme [A] [E]temblaaaaar?
{bold}
[E]_El Señor es mi luz y mi [C#m] [A] [E]salva-ciooooón.
{/bold}

Lo único que pido, lo único que busco es
vivir en la casa del Señor toda mi vida,
para disfrutar las bondades del Señor y
estar continuamente en su presencia
{bold}
[E]_El Señor es mi luz y mi [C#m] [A] [E]salva-ciooooón.
{/bold}

La bondad del Señor espero
ver en esta misma vida.
Ármate de valor y fortaleza y
en el Señor confía
{bold}
[E]_El Señor es mi luz y mi [C#m] [A] [E]salva-ciooooón.
{/bold}
`
  },

  {
    id: 451,
    titulo: "QUE A PAZ ESTEJA EM TI (Salmo 121)",
    autor: "Comunidade Católica Shalom - Ressuscitou",
    categoria: "salmo",
    tonoOriginal: "E",
    linkYoutube: "https://www.youtube.com/watch?v=L1Pjsa2V8SU",
    letra: `
{Intro:}
 [E] [E/G#] [A] [B]
 [C#m] [E] [A] [B]
 [C#m] [A]
{coro}
Que a [E]Paz [E/G#] [A]habite em tua [B] [C#m]casa
[B]Que [A]paz [F#m]esteja em [B4]ti [B] _
Que a [E]Paz [E/G#] [A]habite em tua [B/D#] [C#m]casa
[A]Que a paz [B]esteja em [A]ti [E] _
1ª Parte:
[A]Que [G#m]alegria quando [F#m]ouvi que me [E]disseram
[F#m]Vamos a [A]casa do [B]Senhor!
[F#m]E [E/G#]agora [A]nossos pés já se [B]detém
[F#m] [E/G#]Jerusalém em tuas [A]portas, tuas [D] [F#m]portas [B] _
{coro}
Que a [E]Paz [E/G#] [A]habite em tua [B] [C#m]casa
[B]Que [A]paz [F#m]esteja em [B4]ti [B] _
Que a [E]Paz [E/G#] [A]habite em tua [B/D#] [C#m]casa
[A]Que a paz [B]esteja em [A]ti [E] _
2ª Parte:
[A] [G#m]Jerusalém cidade [F#m]bem [E]edificada
[F#m]Tua [A]beleza e [B]esplendor
[F#m]Para [E/G#]lá sobem as [A]tribos de [B]Israel
[F#m]As [E/G#]tribos do [A]Senhor, do [D] [F#m]Senhor! [B] _
{coro}
Que a [E]Paz [E/G#] [A]habite em tua [B] [C#m]casa
[B]Que [A]paz [F#m]esteja em [B4]ti [B] _
Que a [E]Paz [E/G#] [A]habite em tua [B/D#] [C#m]casa
[A]Que a paz [B]esteja em [A]ti [E] _
3ª Parte:
[A]Rogai à [G#m]Deus que viva [F#m]em paz [E]Jerusalém
[F#m]Em [A]segurança os que te [B]amam
[F#m]Que a [E/G#]paz [A]habite dentro dos [B]teus muros
[F#m] [E/G#]Tranqüilidade em teus [A]palácios, teus [D] [F#m]palácios! [B] _
{coro}
Que a [E]Paz [E/G#] [A]habite em tua [B] [C#m]casa
[B]Que [A]paz [F#m]esteja em [B4]ti [B] _
Que a [E]Paz [E/G#] [A]habite em tua [B/D#] [C#m]casa
[A]Que a paz [B]esteja em [A]ti [E] _
4ª Parte:
[A]Por [G#m]amor a meus [F#m]irmãos e a [E]meus amigos
[F#m]Peço que a [A]paz esteja em ti [B] _
[F#m]Pelo [E/G#]amor que tenho [A]a casa do [B]Senhor
[F#m]Eu te [E/G#]desejo todo [A]bem, todo [D] [F#m]bem! [B] _
{coro}
[A9]Que paz [B]esteja em [E]ti [E/G#] _ [A] _ [E] _ [E/G#] _
[C#m]Esteja [B]em [A]ti [B] _
[F#m]Uh [E]uh
`
  },
  {
    id: 210,
    titulo: "SALMO (CANTEMOS AL SEÑOR)",
    autor: "Francisco P.",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
Can[D]temos al Se[F#m]ñor,
Su[G]blime es su vic[A]toria. [D]

Can[Gm]tad a Ya[C]vé, pues [F]se cubrió de [Dm]gloria,
Los [Gm]carros y ca[A]ballos arro[D]jó en el [D7]mar.
Mi forta[Gm]leza y mi [C]canto [F]es Ya[Dm]vé,
Él [Gm]es mi salva[A]ción.

[Gm]Él es mi [C]Dios, y yo [F]le alaba[Dm]ré,
[Gm]Es el Dios de mis [A]padres; [D]yo le can[D7]taré.
[Gm]El Señor es un gue[C]rrero, su [F]nombre es Ya[Dm]vé,
[Gm]Él es nuestra salva[A]ción.

Los carros y jinetes del faraón de Egipto,
La flor de sus guerreros arrojó en el mar;
Cayeron hasta el fondo, las olas los cubrieron.
¡Qué grande es Yavé!

Tu diestra Señor, relumbra por su fuerza.
Tu diestra, Señor, derrota al enemigo.
Guiaste con tu amor al pueblo que rescataste,
Hasta tu morada.

¿Quién como tú, Yavé entre los grandes?
¿Quién como tú, sublime en santidad,
Grandioso en prodigios, autor de maravillas?
¡Tú eres el salvador!
`
  },
  
  // --- SECCIÓN: CANTOS DE ALELUYA. Revisado por Muse en 08/12/2026 ---
  {
    id: 46,
    titulo: "1. ALELUYA (BUSCA PRIMERO)",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "D",
    letra: `
[D]Alelu[A]ya, ale-[Bm]lu-ale-lu-[F#m]ya
[G]a-a-le-[D]lu-ale-[A]lu-ya.
[D]Alelu[A]ya, ale-[Bm]lu-ale-lu-[F#m]ya
[G]a-a-le-[D]lu-ale-[A]luuu-[D]ya.
`
  },
  {
    id: 47,
    titulo: "2. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "Em",
    letra: `
[Em]Aleluya, a-[D]a-leluya
a-[C]a-le[B7]lu-[Em]ya. (x2)
`
  },
  {
    id: 48,
    titulo: "3. ALELUYA (EL SEÑOR RESUCITÓ)",
    autor: "Brotes de Olivo",
    categoria: "aleluya",
    tonoOriginal: "E",
    letra: `
Ale[E]luya, ale[B7]luya,
Aleluya, ale[E]luya,
Aleluya, ale[B7]luya,
El Señor resuci[E]tó.

El Señor resuci[B7]tó,
Cantemos con ale[E]gría,
Demos gracias al Se[B7]ñor, Alelu[E]ya.
`
  },
  {
    id: 49,
    titulo: "4. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "G",
    letra: `
[G]Aleluya, [Am]aleluya,
[D7]Aleluya, [G]aleluya. (X2)
`
  },
  {
    id: 50,
    titulo: "5. HONOR Y GLORIA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "C",
    letra: `
[C]Honor y [Em]gloria a [Am]ti, [F]Señor Je[G]sús
[F]Honor y [G]gloria a [C]ti.
`
  },
  {
    id: 51,
    titulo: "6. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "G",
    letra: `
[G]Aleluya, [Em]aleluya,
[Am]Alelu-u-[D7]ya,
[G]Aleluya, [Em]aleluya,
[Am]Alelu-[D7]u-[G]ya.
`
  },
  {
    id: 52,
    titulo: "7. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "Am",
    letra: `
Ale[Am]luya, ale[G]luya, [F]a..le..lu.. [E7]ya. (x2) [Am]
`
  },
  {
    id: 53,
    titulo: "8. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "F",
    letra: `
[F]Alelu[A#]ya (aleluya)
Alelu[F]ya (aleluya)
Ale[C7]luya (aleluya)
Alelu[F]ya. (x2)
`
  },
  {
    id: 54,
    titulo: "9. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "D",
    letra: `
Ale[D]lu-u-ya, ale[G]lu-u-ya,
Ale[A]lu-u-u-ya.
Ale[G]lu-u-[A]ya, ale[D]lu-u-[Bm]ya,
Ale[G]lu-[A]u-u-[D]ya.
`
  },
  {
    id: 55,
    titulo: "10. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "G",
    letra: `
[G]A-[C]le-[D]luya, [G]a-[C]le-[D]luya,
[G]A-[C]le-[D]luya, [G]a-[C]le-lu-[D]ya.
`
  },
  {
    id: 56,
    titulo: "11. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "F",
    letra: `
Ale[F]luya, ale[Gm]luya, ale[Dm]lu-[C]u-[F]ya. (x2)
`
  },
  {
    id: 57,
    titulo: "12. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "C",
    letra: `
[C]Aleluya, [Am]aleluya, [C]aleluya, [G]aleluya,
[C]Aleluya, [Am]aleluya, [C]aleluya, [G]alelu[C]ya.
`
  },
  {
    id: 58,
    titulo: "13. EL NIÑO DIOS HA NACIDO",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "G",
    letra: `
[G]El niño Dios ha nacido en Belén,
[D7]Aleluya, alelu[G]ya.
[G]Quiere nacer en nosotros también,
[D7]Aleluya, alelu[G]ya.

Alelu[G]ya, (aleluya)
Alelu[D7]ya, (aleluya)
Alelu[D7]ya, (aleluya)
Alelu[G]ya.

Solo los pobres y humildes lo ven,
Aleluya, aleluya.
Solo el amor nos conduce hasta Él,
Aleluya, aleluya.
Hay en los cielos mensajes de paz,
Aleluya, aleluya.
Para los hombres de Fe y voluntad,
Aleluya, aleluya.
`
  },
  {
    id: 59,
    titulo: "14. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "C#m",
    letra: `
[C#m]Ale[F#m]luu[B7]ya, ale[E]luu[C#m]ya,
A[F#m]aa-le[B7]luuu[E]ya. (x2)
`
  },
  {
    id: 60,
    titulo: "15. ALELUYA",
    autor: "P. Cristóbal Fones, La mesa de todos",
    categoria: "aleluya",
    tonoOriginal: "G",
    letra: `
[G]Ale-[C]lu-[D]ya, [C]ale-[D]lu-[G]ya,
[G]Ale-[C]lu-[D]ya, [C]ale-[D]lu-[G]ya.

[G]El padre m[C]e ha enviado [D]para anun[C/D]ciar,
[G]La buena [C]nueva a los [Dsus4]pobres alelu[D7]ya.
`
  },
  {
    id: 61,
    titulo: "16. ESTE ES EL DÍA EN QUE ACTUÓ EL SEÑOR",
    autor: "Miguel Manzano",
    categoria: "aleluya",
    tonoOriginal: "D",
    letra: `
[D]Este es el [F#m]día en el que ac[G]tuó el Se[F#m]ñor,
[Em]Sea [A7]nuestra ale[D]gría y [A]nuestro [E7]go-[A]zo.
Dad [D]gracias al Se[G]ñor porque es [F#m]bueno,
[D7]Porque es [G]eter-[D]na [Em]su mi[A7]seri[D]cordia,
[Bm]A-le-[E7]lu-[A]ya, [Em]a-[A7]le-lu-[D]ya.
Que lo [D]diga la casa [A]de Isra[D]el
Es [F#m]eterna su mi[E7]seri[A]cordia [A7]
Que lo [D]diga la [D7]casa de Aa[G]rón

Es [D]eterna [Em]su mi[A7]seri[D]cordia
Que lo [D]digan los [F#m]fieles [E7]del Se[A]ñor, [A7]
Es [D]eterna [Em]su mi[A7]seri[D]cordia.
`
  },
  {
    id: 62,
    titulo: "17. HONOR Y GLORIA A TI",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "D",
    letra: `
Ho[D]nor y gloria a [Bm]ti,
Se[Em]ñor Je[A]sús.
Ho[D]nor y gloria a [Bm]ti,
Se[Em]ñor [A]Je-[D]sús.
`
  },
  {
    id: 63,
    titulo: "18. ALELUYA",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "A",
    letra: `
Ale[A]luuuuuu[D]ya, Ale[E]luuuuuu[A]ya,
El Señor [D]es nuestro [E]Rey.
Ale[A]luuuuuu[D]ya, Ale[E]luuuuuu[A]ya,
El Señor [E]es nuestro [A]Rey.
Can[A]tad al Señor, un [D]cántico [A]nuevo,
Porque [D]ha hecho [E]maravi[A]llas.
Su diestra le ha [A7]dado la vic[D]toria,
Su [E]santo braa[A]aazo.
`
  },
  {
    id: 64,
    titulo: "19. ALELUYA (VERBUM PANIS)",
    autor: "Anónimo",
    categoria: "aleluya",
    tonoOriginal: "Bm",
    letra: `
[Bm]A-le-[A]lu-[D]ya, ale[Em]lu-u-[A]ya
[Bm]A-le-[A]lu-[D]ya, ale[Em]lu-[F#m]uu-[Bm]ya [G]
`
  },
  {
    id: 65,
    titulo: "20. ALELUYA (SHALOM)",
    autor: "Comunidade Católica Shalom - Ressuscitou",
    categoria: "aleluya, boda",
    tonoOriginal: "G",
    letra: `
Intro: [G] [F] [C] [D]
{bold}
[G]A-[F]le-lu-[C]ya-[D]a 
[G]A-[F]le-lu-[C]ya-[D]a. {(x2)}
[D] [D#dim] [Em]{/bold}

Al [Em]oír tu [C]voz, nuestro [G]cora[D]zón [Eb]
Se [Em]llenó de alegría
Y [C]con júbilo sin fin
Can[D]taremos
A [C]tu paz

[G]A-[F]le-lu-[C]ya-[D]a 
[G]A-[F]le-lu-[C]ya-[D]a. {(x2)}
[D] [D#dim] [Em]{/bold}
`
  },
   {
  id: 244,
  titulo: "21. ALELUIA (SÉCULO I)",
  autor: "Século I",
  categoria: "aleluya",
  tonoOriginal: "G",
  letra: `

[G]A[A]le[Bm]luia, [G]A[A]le[Bm]luia
Alel[G]u[A]u[Bm]ya, Alel[G]u[A]u[Bm]ya.

Mesmo sendo rico
Cristo fez-se pobre
Sua pobreza nos enriqueceu

[G]A[A]le[Bm]luia, [G]A[A]le[Bm]luia
Alel[G]u[A]u[Bm]ya, Alel[G]u[A]u[Bm]ya.
`
},
{
  id: 402,
  titulo: "21. ALELUYA (Cuando estamos unidos)",
  autor: "Padre Zeca",
  categoria: "aleluya",
  tonoOriginal: "E",
  letra: `
[E]A---le[B7]luia,  [C#m]a---le[G#m]luia,  [A]ale[E]luia[B7]
[E]A---le[B7]luia,  [C#m]a---le[G#m]luia,  [A]ale[E]luia[B7]

[F#m]Cuando estamos [G#m]unidos, [A]con nosotros [G#m]estás
[A]Y nos [F#m]hablarás de Tu [B7(4)]vida[B7] 

[E]A---le[B7]luia,  [C#m]a---le[G#m]luia,  [A]ale[E]luia[B7]
[E]A---le[B7]luia,  [C#m]a---le[G#m]luia,  [A]ale[E]luia[B7]

[F#m]Este nuestro [G#m]mundo [A]sentido [G#m]tendrá
[A]Si Tu [F#m]palabra [B7(4)]renovar[B7] 
`
},
  {
    id: 433,
    titulo: "ALELUYA DRAGÓN BALL",
    autor: "Anónimo",
    categoria: "Aleluya",
    tonoOriginal: "D",
    letra: `
[D]Aleluya [A]aleluya
[Bm]Aleluya [F#m]Aleluya
[G]Aaaaleeeelu[D]yaaaaa [A]

{estrofa}
[D] [A] [Bm] [F#m] [G] [D] [A]
`
  },
  // --- SECCIÓN: CANTOS DE CREDO ---
     {
  id: 397,
  titulo: "Credo - Padre Jorge",
  autor: "Padre Jorge",
  categoria: "credo",
  tonoOriginal: "G",
  letra: `

[G]Creo, Señor, pero [C]aumenta mi [G]fe.
[C]Creo, [G]Señor, pero [D7]aumenta mi [G]fe.
`
},
  // --- SECCIÓN: CANTOS DE OFRENDAS. Revisado por Muse en 09/12/2026 ---
  {
    id: 66,
    titulo: "ALFARERO",
    autor: "Anónimo",
    categoria: "ofrendas",
    tonoOriginal: "D",
    letra: `
Señor, yo [D]quiero abando[Em]narme,
Como el [G]barro en las manos [A] del alfa[D]rero,
Toma mi [D7]vida y hazla de [G]nuevo, [Gm]
Yo quiero [D]ser, yo quiero [A]ser,
Un vaso [D]nuevo.

[D]Te conocí y te a[G]mé, [A]
[G]Te pedí per[Gm]dón y me escu[D]chaste,
Si te ofen[D7]dí, per[G]dóname Se[Gm]ñor,
Pues te [D]amo y [A]nunca te olvida[D]ré.
`
  },
  {
    id: 67,
    titulo: "EL NIÑO DEL TAMBOR",
    autor: "Anónimo",
    categoria: "ofrendas",
    tonoOriginal: "G",
    letra: `
[G]El camino que [C]lleva a Be[G]lén,
Baja hasta el valle que la [C]nieve cu[G]brió,
[D]Los pastorcillos quieren [C]ver a su [D]rey,
Le traen re[G]galos en su hu[G7]milde zu[C]rrón,
Ro-po-pon-[G]pon. Ro-po-pon-[D]pon.
[G]Ha nacido en un por[C]tal de Be[G]lén [D]el Niño [G]Dios.

Yo quisiera poner a tus pies,
Algún presente que te agrade, Señor,
Mas tú ya sabes que soy pobre también,
Y no poseo más que un viejo tambor.
Ro-po-pon-pon. Ro-po-pon-pon.
En tu honor frente al portal tocaré con mi tambor.

El camino que lleva a Belén,
Yo voy marcando con mi viejo tambor,
Nada hay mejor que te pueda ofrecer,
Su ronco acento es un canto de amor.
Ro-po-pon-pon. Ro-po-pon-pon.
Cuando Dios me vio tocando ante Él me sonrió.
`
  },
  {
    id: 68,
    titulo: "ENTRE TUS MANOS",
    autor: "Anónimo",
    categoria: "ofrendas",
    tonoOriginal: "D",
    letra: `
[D]Entre tus [Em]manos, [A7] está mi [D]vida Señor;
Entre tus [Em]manos [A7] pongo mi exis[D]tir.
Hay [D7]que mo[G]rir [A] para viv[D]ir. [Bm]
Entre tus [Em]manos Se[A]ñor confío en mi [D]ser.

Si el grano de trigo no muere,
Si no muere, sólo quedará,
Pero si muere en abundancia dará,
Un fruto eterno que no morirá.
`
  },
  {
    id: 69,
    titulo: "LÁVAME CON TU SANGRE",
    autor: "Anónimo",
    categoria: "ofrendas",
    tonoOriginal: "D",
    letra: `
[D]Lávame con tu [A]Sangre, [Bm]sana todas mis he[F#m]ridas,
Es[G]cucha mi [E]voz y hábla[A]me.
[D]Quiero entregarme en[A]tero,
Ofre[Bm]certe vida y [F#m]alma,
Y de[G]cirte que te [E]quiero de ver[A]dad.
[D]¡Es-[G]cu-[A]cha-[D]me!

[Em]Sentir de [A]nuevo un viento [D]cálido,
[Em]Verme en tus [A]brazos son[D]reír,
[Em]Entregarte [A]todos mis prob[D]lemas,
Vol[G]ver a [E]ser fe[A]liz. ¡[D]Es-[G]cú-[A]cha-[D]me!

Muéstrame tu palabra,
Siembra en mi semilla nueva,
Que quiero ser fruto de tu amor.
Líbrame de peligros,
Guíame por senda nueva,
Que siento cansancio al caminar. ¡Escúchame!

Dame tu pan, tu vino,
Alimenta mi alma enferma,
Que vive en anhelos de verdad,
Dame de esa agua que me da la vida eterna,
Y dime que siempre me amarás. ¡Escúchame!
`
  },
  {
    id: 70,
    titulo: "RECÍBEME",
    autor: "Anónimo",
    categoria: "ofrendas",
    tonoOriginal: "D",
    letra: `
Recíbe[D]me con toda la mi[A]seria que hay en [Bm]mí,
Con todos los des[F#m]eos de segu[G]ir [Em] por tu ca[A]mino.
Ilumi[D]nar es hoy el reto [A]en la oscuri[Bm]dad,
Servicio, entrega [F#m]en fideli[G]dad, [Em]
Hasta la [A]muerte.

[D]Hoy es tiempo de dar
[A]A manos [Bm]llenas lo que se me [A]dio,
Bri[D]llar has[A]ta consu[Bm]mirse,
Ilumi[Em]nar a un mundo en pe[A]numbras,
Hasta que [G]no quede [A]yo, sino [Bm]Tú.

[G] [C] [D7]
Recíbe[G]me con toda la mi[D]seria que hay en [Em]mí,
Con todos los des[Bm]eos de segu[C]ir [Am] por tu ca[D]mino.
Ilumi[G]nar es hoy el reto [D]en la oscuri[Em]dad,
Servicio, entrega [Bm]en fideli[C]dad, [Am]
Hasta la [D]muerte.

Recíbe[A]me con toda la mi[E]seria que hay en [F#m]mí,
Con todos los des[C#m]eos de segu[D]ir [Bm] por tu ca[E]mino.
Ilumi[A]nar es hoy el reto [E]en la oscuri[F#m]dad,
Servicio, entrega [C#m]en fideli[D]dad, [Bm]
Hasta la [E]muerte[F#m]eeee[C#m]eeeee[D]ee[E]e.
Recíbe[A]me.
`
  },
  {
    id: 71,
    titulo: "YO NO SOY NADA",
    autor: "Anónimo",
    categoria: "ofrendas",
    tonoOriginal: "D",
    letra: `
[D]Yo no soy nada y del [Bm]polvo nací,
[G]Pero tú me [E]amas y mo[A]riste por mí.
[D]Ante la cruz solo [Bm]puedo exclamar:
¡Tuyo [G]Soy Tuyo [A]Soy!

Toma mis [D]manos, te [D7]pido
Toma mis [G]labios, te [Gm]amo
Toma mi [D]vida, Oh! Cristo,
¡Tuyo [A]Soy!, Tuyo [D]Soy.

Cuando de rodillas te miro Jesús,
Veo tu grandeza y mi pequeñez,
¿Qué puedo darte yo? Sólo mi ser,
¡Tuyo Soy! ¡Tuyo Soy!
`
  },

  // --- SECCIÓN: CANTOS DE OFERTORIO. Revisado por Muse en 09/12/2026 ---
  {
    id: 72,
    titulo: "A TI SEÑOR",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "E",
    letra: `
A ti Se[E]ñor,
[A]Te ofrezco el [E]pan,
Acépta[C#m]lo, es nuestro [F#m]don, [B7]
Salmo de a[E]mor, [A]signo de uni[E]dad,
[A]Bendíce[E]lo, [A]con [B]tu bon[E]dad. [A] [E]

El santo altar, nos reunirá,
Al ofrecer oh Padre Dios,
Este licor, fruto de la vid,
A ti Señor, te alabaré.

Congrega Dios, junto al altar,
A los que en ti, han de vivir,
Juntos están, para celebrar,
Tu memorial, de redención.
`
  },
  {
    id: 73,
    titulo: "BENDITO SEAS SEÑOR",
    autor: "P. Cristóbal Fones, La mesa de todos",
    categoria: "ofertorio",
    tonoOriginal: "E",
    letra: `
[E]Bendito seas, Se[D]ñor, [A]Dios del [B4]Uni[E]verso,
[G]Por este pan, [D]fruto de la tierra,
[E]Y del tra[C#7]bajo del [F#]hombre,
[B]Que recibimos de tu [E]generosidad,
[B]Y ahora te presen[E]tamos,
[G]Él será para no[B]sotros [F#]Pan de [F#7]Vi[B]daa,
[G]Él será para no[B]sotros [F#]Pan de [F#7]Vi[B]daa.

Bendito seas, Señor, Dios del Universo,
Por este vino, fruto de la vid,
Y del trabajo del hombre
Que recibimos de tu generosidad,
Y ahora te presentamos,
Él será para nosotros bebida de salvación,
Él será para nosotros bebida de salvación.
`
  },
  {
    id: 74,
    titulo: "BENDITO SEAS SEÑOR (T2)",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "Dm",
    letra: `
[Dm]Bendito seas Señor,
Por este [Gm]pan y [A7]este vi[Dm]no
Que genero[Bb]so nos dis[Dm]te
Para ca[Gm]minar con[A7]tigo
Y se[Dm]rá para no[Gm]sotros
[Dm]Alimento en [A7]el cami[D]no
[D]Te ofrecemos el trabajo, las [G]penas [Em]y la [A7]alegrí[Dm]a
El pan [Em]nos ali[F#]menta [Bm]y el a[G]fán de cada [A7]día

Te ofrecemos nuestro barro
Que oscurece nuestras vidas,
Y el vino que no empleamos
Para curar las heridas.
`
  },
  {
    id: 75,
    titulo: "ESTE PAN Y VINO SEÑOR",
    autor: "Carmelo Erdozain",
    categoria: "ofertorio",
    tonoOriginal: "E",
    letra: `
[E]Este pan y [A]vino Se[E]ñor, [A]se trans[B7]forma[E]rá,
En tu Cuerpo y [A]Sangre Se[E]ñor,
[A]Es nues[B7]tro man[E]jar.

[E]Gracias al sol y [A]al labra[E]dor,
En el altar [A]florecen [E]hoy, [E7]
[A]Las es[B7]pigas, [G#m]los ra[C#m]cimos,
[A]Que presentamos a [B7]Dios.

Lo que sembré con mi dolor,
Lo que pedí en mi oración,
Hoy son frutos, son ofrendas,
Que presentamos a Dios.
`
  },
  {
    id: 76,
    titulo: "ESTO QUE TE DOY",
    autor: "Eduardo Ortiz Tirado",
    categoria: "ofertorio",
    tonoOriginal: "D",
    letra: `
[D]Esto que te [F#m]doy, es [G]vino y pan Se[A]ñor,
[G]Esto que te [D]doy es mi tra[A]bajo,
[G]Es mi cora[A]zón, mi alma,
[F#m]Es mi cuerpo y [Bm]mi razón,
[G]El esfuerzo [A]de mi cami[D]nar. [A]

[D]Toma mi [F#m]vida, [G]ponla en tu cora[A]zón,
[D]Dame tu [F#m]mano [G]y llé[A]vame,
[G]Cambia mi [A]pan en tu Carne,
[F#m]Y mi vino [Bm]en tu Sangre,
Y a [G]mi Señor [A]renué[D]vame, [D7]
[G]Límpiame [A]y sálva[D]me.

Esto que te doy mi vida es Señor,
Es mi amor, también es mi dolor,
Es la ilusión mis sueños,
Es mi gozo y mi llorar,
Es mi canto y mi oración.

Esto que te doy no sólo yo, Señor,
Esta voz también es de mi hermano.
Es la unión, la paz, el orden,
Armonía y felicidad,
Es un canto en comunidad.
`
  },
  {
    id: 77,
    titulo: "EL SEMBRADOR",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "D",
    letra: `
[D]Era un sembra[F#m]dor
[G]Que iba en busca, [D]de una tierra
[F#7]Donde sembrar [Bm]
[G]Aquella semi[D]lla, [G]que al mundo da[D]ría
[G]La [D]paz, [G]la [D]paz [A7]

Con [D]María hoy te o[F#m]frecemos
[G]Este vino y [A]este pan
Que en tu [F#7]cuerpo y [Bm]en tu sangre
[G]Pronto se [E7]conver[A7]tirán

Y María era la tierra
Que en su seno se formó,
La semilla más amada
De la huerta del Señor
Y por fin llegó el gran día
La semilla germinó,
Jesucristo había nacido
Y con Él la redención.
`
  },
  {
    id: 78,
    titulo: "HEMOS ENTREGADO",
    autor: "Federico Carranza",
    categoria: "ofertorio, boda",
    tonoOriginal: "C",
    letra: `
[C]Hemos entre[G]gado nuestras [Am]vidas al Se[Em]ñor,
[F]No hay mayor bendi[Dm]ción que ser de [G]Él.
[C]Hemos entre[G]gado nuestras [Am]vidas al Se[Em]ñor,
[F]Y él ahora nos [Dm]da su vida e[C]te-[G]er-[F]na.

Ben[Am]dito seas Señor por [F]este pan,
[G]Fruto de la tierra y del tra[C]bajo del [G]hombre.
Ben[Am]dito seas Señor por [F]este vino,
[G]Que hemos recibido de tu [C]amor y bon[G]dad.

Y ahora Señor te presentamos el pan,
Y el vino que tú convertirás.
En el cuerpo y sangre de tu hijo Jesús,
Pan de vida y bebida de salvación.
`
  },
  {
    id: 79,
    titulo: "HOY SEÑOR",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "C",
    letra: `
[C]Hoy Se[G]ñor,
[F]venimos [G]a ofrecerte [C]este humilde [G]pan,
[F]Que es fruto [G]del trabajo [C]de la humani[G]dad,
[F]Que es digno [G]de fraterni[C]da-[G]a-[F]ad,
Fe, espe[G]ranza y cari[C]dad. [C7]

[F]Tóma[G]lo, a[Em]cép[Am]talo,
[F]Por [G]amor transfórma[C]lo, [C7]
[F]En el [G]cuerpo [Em]de Je[Am]sús,
[F]Bendito [G]seas Se[C]ñor.

Hoy Señor,
Venimos a ofrecerte el vino que nos das,
Para que lo recibas en tu santo altar,
Que digno es de fraternidad,
Fe, esperanza y caridad.

Tómalo, acéptalo.
Por amor transfórmalo,
En la sangre de Jesús,
Bendito seas Señor.
`
  },
  {
    id: 80,
    titulo: "PADRE HOY TE OFREZCO ESTOS DONES",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "C",
    letra: `
[C]Padre hoy te o[Dm]frezco estos dones,
Y te [C]pido bendigas [Dm]mis labores,
[F]Son el fruto [G]de la tierra,
Son mi [C]diario [C/B]ca[Am]minar,
Son mi [F]vida son mi entrega, mi ver[G]dad.

Padre, hoy yo en ti me confío,
Y te ofrezco, cuanto he recibido,
Todo Tú me lo has dado es tuyo mi Dios,
Pues cuanto en mí tú has confiado,
Te doy cuentas Señor.

Tóma[C]los, bendíce[Em]los,
Conviérte[F]los en Cuerpo y Sangre de Je[G]sús,
Tóma[C]los, alimenta [Em]hoy,
Al pueblo [F]que tú com[G]praste
Con la [C]sangre de Je[Am]sús,
Al mo[F]rir Él por no[G]sotros en la [C]cruz.
`
  },
  {
    id: 81,
    titulo: "POR AMOR",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "Am (capo4)",
    letra: `
Capo: 4
Intro: [Am] [Em] [F] [E]

[Am]Padre a[Em]cepta con a[F]mor el [E]dulce sacri[Am]ficio
Del jus[Em]to que mu[F]rió pa[E]gando mi de[Am]lito
Quisie[Em]ra hoy Se[F]ñor ser víc[E]tima de [Am]amor
U[Em]niendo esta obla[F]ción mi [E]pobre cora[F]zón [E]

[F]Pan y vino en el al[E]tar
[F]Serán ahora cuerpo y [E]sangre del Señor
[F]Convertidos en dul[G]ce manjar

[C]Padre acepta con a[G]mor mi tierno cora[Dm]zón
Lo hago por Je[Am]sús lo ha[G]go por a[C]mor
Acepta con a[G]mor mi tierno cora[Dm]zón
Lo hago por Je[Am]sús lo ha[G]go por a[C]mor

[G] [E]

[Am]Hoy y para siem[Em]pre vivi[F]ré uni[E]da al cru[Am]cificado
Padre es[Em]cucha la o[F]ración que [E]elevo con fer[Am]vor
Quie[Em]ro entregarme [F]hoy junto [E]con tu hijo
[Am]amado
Ser [Em]uno solo en [F]ti y vi[E]vir con el [F]a[Em]mado
pa[E]ra ser
[F]en tu cuerpo y sangre [G]inmolado tam[C]bién

Acepta [G]con amor mi tierno cora[Dm]zón
Lo hago por Je[Am]sús lo ha[G]go por a[C]mor
En tus manos pongo mi [G]ser mi gran debi[Dm]lidad
En ti confia[Am]ré cuan[G]do haya tempes[C]tad
Padre acepta con a[G]mor mi tierno cora[Dm]zón
Lo hago por Je[Am]sús lo ha[G]go por a[C]mor a [G]Ti [Dm]
Lo hago por Je[Am]sús lo ha[G]go por a[C]mor.
`
  },
  {
    id: 82,
    titulo: "SUBE A JERUSALÉN",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "D",
    letra: `
[D]Sube [F#]a Jeru[Bm]salén
[Bm/A]Virgen gene[G]rosa [A2]sin i[D]gual
[F#]Ve a presentar a [Bm]Dios, tu niñito:
[Em]luz que lle[G]gó en na[A2]vidad [A7]

[D]Y, jun[F#]to a [Bm]su cruz
[G]cuando [A2]él murió, [D]quedas [D4]de [D]pie.
[F#]Si él te sal[Bm]vó, mas lo [Em]ofreciste
[A2]por no[A2]sotros con [D]tu fe. [A2]

Vamos a renovar
este sacrificio de Jesús
muerte y resurrección
vida que brotó
de su ofrenda en la cruz.

Madre, ven a enseñar
a hacer la vida una oblación.
Culto agradable a Dios es hacer
la ofrenda del propio corazón
`
  },
  {
    id: 83,
    titulo: "TE OFRECEMOS PADRE NUESTRO",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "C",
    letra: `
Te ofre[C]cemos Padre nuestro,
Con el vino y con el [G7]pan
Nuestras penas y alegrías
El trabajo y nuestro a[C]fán.

Como el [D]trigo de los [G]campos,
Bajo el [D]signo de la [G]cruz.
Se trans[D]forma en nuestras [G]vidas
Como el [D]cuerpo de Je[G]sús. [G7]

A los pobres de la tierra
A los que sufriendo están
Cambia su dolor en vino
Como la uva en el lagar
`
  },
  {
    id: 84,
    titulo: "TE PRESENTAMOS EL VINO Y EL PAN",
    autor: "Juan Antonio Espinoza",
    categoria: "ofertorio",
    tonoOriginal: "E",
    letra: `
[E]Te presentamos el [A]vino y el [E]pan,
Ben[A]dito [E]seas por [B7]siempre Se[E]ñor. (x2)

Ben[E]dito [A]seas Se[E]ñor,
Por [A]este pan que nos [E]diste,
[A]Fruto de la tierra,
Y del [E]trabajo de los [B7]hombres.

Bendito seas Señor,
El vino tú nos lo diste,
Fruto de la tierra
Y del trabajo de los hombres.
`
  },
  {
    id: 85,
    titulo: "TÚ VENDRÁS",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "C",
    letra: `
Como espe[C]ramos, que [G7]venga,
El [C]tiempo, de la [F]siega en [G]el tri[C]gal;
Para transformar, los [F]granos
Que obte[C]nemos en [D]un trozo de [G]pan,
Pan que es espe[C]ranza, de que [G7]tú esta[C]rás,
[F]Pronto a nuestro [G]la-[C]do. [C7]
{bold}
Porque [F]tú, ven[G]drás Señor,
[Em]Te converti[Am]rás,
En el [F]pan que [G]da la salva[C]ción. [C7] (x2)
{/bold}

Como espe[C]ramos, que [G7]venga,
El [C]tiempo de la [F]uva en [G]el la[C]gar,
Y ver transformar el [F]jugo,
Que obte[C]nemos, en [D]vino de bond[G]ad,
Vino que es cer[C]teza, de que [G7]tú esta[C]rás,
[F]Siempre a nuestro [G]la-[C]do. [C7]

{bold}
Porque [F]tú, ven[G]drás Señor,
[Em]Te converti[Am]rás,
en be[F]bida que [G]da la salva[C]ción. [C7] (x2)
{/bold}

Pan y [F]vino que [G]da la salva[C]ción.
`
  },
  {
    id: 86,
    titulo: "VINO Y PAN",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "D",
    letra: `
[D]Vino y [A]pan se [Bm]converti[F#m]rán,
En tu [G]Cuerpo y en tu [D]Sangre,
[A]Hoy mi Se[D]ñor.

Pan es el fruto del inmenso amor,
Que nos viene mi buen Jesús.

Vino es el fruto de gran dolor,
Que padeciste, por nosotros en la cruz.
`
  },
  {
    id: 87,
    titulo: "VINO Y PAN EN OBLACIÓN",
    autor: "Misa de Juventud, C. Camacho",
    categoria: "ofertorio",
    tonoOriginal: "Am",
    letra: `
[Am]Vino y [Dm]Pan [Am] en obla[G]ción,
[C]Esperan [F]el milagro [A#]del Se[G]ñor.

[C]Ve nuestra o[Em]frenda,
[F]Sobre [G]tu santo al[C]tar.
[G#]Era en los [D#]campos [C#]dulce [C]vid y tri[G]gal.

Pero, tú, por tu bondad,
Transformas nuestra ofrenda en ti, Señor.

Toma mi vida, y también cambiará,
Llena mi alma, de tu gracia y tu paz, [C]amén.
`
  },
  {
    id: 391,
    titulo: "PADRE DE BONDAD",
    autor: "Anónimo",
    categoria: "ofertorio",
    tonoOriginal: "C",
    letra: `
[C]Padre de bondad hoy te ofre[Dm]ce[G]mos,
El [Dm]fruto de la [G]tierra y de la humani[C]dad.
[C/D] El [Am]pan de nuestro esfuerzo de [Dm]la diaria fatiga,
El [G]pan de nuestra vida que se en[C]trega a los de[E]más.

Recíbe[Am]lo por las manos de Ma[Dm]ría
Transfórma[G]lo en el fuego de tu a[C]mor [C7]
Y con[F]viértelo Señor en pan de [Dm]vida
Y be[Bb]bida de salva[G]ción.

Cristo Jesús hoy te ofrecemos,
El fruto de la tierra y de la humanidad,
El vino del dolor y de nuestra alegría,
El vino que es la fuerza en nuestro diario caminar.
`
  },
{
  id: 999,
  titulo: "Pan y vino (Pão e vinho)",
  autor: "Ministério Amor e Adoração",
  categoria: "ofertorio",
  tonoOriginal: "A",
  linkYoutube: "https://www.youtube.com/watch?v=m_piMLNVbVE&t=3s",
  letra: `
  {Intro} [D9] [C#m7] [Bm7]
{Tab - Intro}
[D9] [C#m7] [E7(4/9)]
{E|--5------7/9---4-----------7-------------| 
B|--5---7---7/9---5-----------7-------------| 
G|--7-7-----------4---6h7/9---7-------------| 
D|--0-------------6---7--/9---7-------------| 
A|----------------4-------------------------| 
E|------------------------------------------|}

{Primera Parte}
Pan y[A9] vino te pres[E/G#]entamos en este altar
una seña[C#m7]l que Tu acep[D9]tas nuestra of[C#m7]erta
Todo lo que [Bm7]somos dej[Bm7/A]amos aqu[E]í {2x}

{coro}{bold}
[A/C#]Es un milagro que se [A/C#]hará
El pan y el [D9]vino en [F°]cuerpo y [F#m7]sangre
Se transf[Bm]ormarán[E]

[A/C#]No hay [D9]límites para el [A/C#]amor
Transfó[D9]rmame también mi [F#m7]vida
Mi Seño[Bm7]r, 
es T[E]uyo ese milagro de am[A4]or[A9]{/bold}

{Segunda Parte - sube a Ré}
Pan y v[D9]ino te presen[A]tamos en este a[B#m7]ltar
una seña[F#m7]l que Tu acep[G9]tas nuestra of[F#m7]erta
Todo lo que [Em7]somos dejamos aquí[A] {2x}

{coro}{bold}
[D/C#]Es un mil[G9]agro que se h[F#m7]ará
El pan y el[G9] vino en cuerpo y[B#m7] sangre
Se transf[Em7]ormarán    [A]

[D/C#]No hay [G9]límites para el [F#m7]amor
Transfór[G9]mame también mi v[B#m7]ida
Mi Seño[Em7]r, 
es T[A]uyo ese milagro de am[D9]or[Bm7] [Em7]{/bold}

{Final}
es [A]Tuyo ese milagro de a[D9]mor [Bm7]     [Em7]
es [A]Tuyo ese milagro de a[D9]mor`
},
    // --- SECCIÓN: CANTOS DE SANTO No terminado. Revisado por Muse en 09/12/2026 ---
  {
    id: 88,
    titulo: "SANTO 1",
    autor: "Seminario / Alfonso Luna, Jesús eres genial",
    categoria: "santo",
    tonoOriginal: "Bm",
    letra: `
[Bm]San[Em]to, [A7]San[D]to, [Bm]Santo es el Se[Em]ñor,
Dios del [F#7]uni[Bm]verso.
[Bm]Llenos es[Em]tán el [A7]cielo y la [D]tierra,
[Bm]De tu [Em]Gloria, [F#7]Ho[Bm]sanna.

[Bm]Ho[B7]sa[Em]nna, [A7]Ho[D]sanna, [Bm]Ho[Em]sanna,
[F#7]En el [Bm]cielo. (x2)

Bendito el que viene,
En el nombre del Señor,
Hosanna en el cielo, Hosanna.
`
  },
  {
    id: 89,
    titulo: "SANTO 2",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "D",
    letra: `
[D]Santo, [Bm]Santo, [G]Santo [E]es el Se[A]ñor,
[D]Dios, pode[Bm]roso, [G]del [E]uni[A]verso,
El [D]cielo y la [Bm]tierra, están [G]llenos,
[E]De su [A]gloria.

Ho[D]sanna, Ho[Bm]sanna,
Ho[G]sanna en el [A]cie[D]lo. (x2)

Ben[G]dito el que [A]viene [D]en el [Bm]nombre [G]del Se[A]ñor.
`
  },
  {
    id: 90,
    titulo: "SANTO 3 (ana)",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "A",
    letra: `
[A] Santo, [C#m] Santo, [D] Santo es el Se[Dm]ñor,
Dios del [A]universo.
[A] Llenos, [C#m] están el [D] cielo,
La [Dm]tierra de tu [A]gloria.
[D] Ho[G]sanna en el [C]cie[Am]lo,
[Dm] Ho[G7]sanna en el [C]cie[Am]lo,
[B7] Bendito el que viene, en el [Bm7]nombre del Se[E]ñor.
[G] Ho[D]sanna en el [A]cielo. (x3)
`
  },
  {
    id: 91,
    titulo: "SANTO 4",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "E",
    letra: `
[E]Santo, Santo, [A]en el cielo,
[E]Santo es [B7]el Se[E]ñor. (x2)

[G#]Gloria a Dios del [C#m]universo,
[G#]Gloria Dios [C#m]aquí en la tierra,
[F#]Y bendito es el que [C#m]viene,
En el [F#]nombre del Se[B]ñor.

Santo, Santo…
`
  },
  {
    id: 92,
    titulo: "SANTO 5",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "E",
    letra: `
[E]Santo, [G#m]Santo, [A]Santo es [F#]el Se[B]ñor,
Del uni[E]verso, del [G#m]cielo [A]y de la [B]tierra.

Ho[E]sanna en el [G#m]cielo [A]y las al[B]turas.

Bendito el que viene en el nombre del Señor,
Del universo, del cielo y de la tierra.

Hosanna en el cielo y las alturas.
`
  },
  {
    id: 93,
    titulo: "SANTO 6 - Ópera",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "Em",
    letra: `
[Em]Sa-[D]a-[C]a-[B7]a-a-n[Em]to,
[Em]Sa-[D]a-[C]a-[B7]a-a-n[Em]to,

Los [Em]cielos y la [D]tierra,
Están [C]llenos de tu [B7]gloria.

Hos[Em]anna, Hos[D]anna,
Hos[C]anna, Hos[B7]anna en el [Em]cielo.

Bendito es el que viene,
En el nombre del Señor.

Hosanna…
`
  },
  {
    id: 94,
    titulo: "SANTO 7",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "E",
    letra: `
[E]San[C#m]to, [F#m]Santo es el Se[B]ñor,
[E]San[C#m]to, [F#m]Santo es el Se[B]ñor.

Hos[C#m]anna en el [F#m]cielo,
Hos[C#m]anna en el [F#m]cielo,
Ben[C#m]dito el que [F#m]viene
En el [A]nombre del Se[B]ñor.
`
  },
  {
    id: 95,
    titulo: "SANTO 8",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "G",
    letra: `
[G]Santo, [C]Santo, [D]Santo es el Se[G]ñor. (x2)

[C] Hosanna en el [D]cielo, [C] Hosanna en el [D]cielo,
[C] Bendito es el que [D]viene, [C] en nombre del Se[D]ñor.
[G]Santo, [C]Santo, [D]Santo es el Se[G]ñor. (x2)
`
  },
  {
    id: 96,
    titulo: "SANTO 9",
    autor: "P. Cristóbal Fones, La mesa de todos",
    categoria: "santo",
    tonoOriginal: "B",
    letra: `
[B]Santo, [D#m]Santo, [E]Santo es el Se[F#]ñor,
[E]Dios del [F#]uni[G#m]verso, [E]Santo es [F#]el Se[B]ñor.

El [G#m]cielo y la [D#m]tierra, están [E]llenos de tu [F#]gloria,
Hos[E]anna en el [F#]cielo.

Bendito es el que viene, en el nombre del Señor,
Hosanna en el cielo.
`
  },
  {
    id: 97,
    titulo: "SANTO 10",
    autor: "Gen Rosso",
    categoria: "santo",
    tonoOriginal: "A",
    letra: `
[A] [D] [A]
[A]Santo, [D]Santo, [E]Santo,
El Se[D]ñor, Dios del uni[E]verso.
El [D]cie[C#m]lo y la [Bm]tie[F#m]rra
Están [D]llenos [Bm7]de su [E]gloria.

{bold}Ho[A]sa[E]nna, ho[A]sa[E]nna,
Ho[D]sanna en lo [E7]alto del [A4]cie[A]lo [E]
Ho[A]sa[E]nna, ho[A]sa[E]nna,
Ho[D]sanna en lo [E7]alto del [A4]cie[A]lo. [D] [A]{/bold}

Ben[A]di[E]to el que [D]viene
En el [E]nombre del Se[A]ñor. [E]
`
  },
  {
    id: 98,
    titulo: "SANTO 11",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "G",
    letra: `
[G] Santo, Santo, [C]Santo, [D]Santo es el Se[G]ñor. (x3)
[C]Llenos están el [G]cielo y la [D]tierra de tu [G]gloria. (x2)
Ho[C]sanna en el [G]cielo, ben[D]dito es el que [G]viene,
Ho[C]sanna en el [G]cielo, en [D]nombre del Se[G]ñor.
`
  },
  {
    id: 99,
    titulo: "SANTO 12",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "D",
    letra: `
[D]Santo, es el Se[Bm]ñor,
[D]Santo, es nuestro [Bm]Dios.
[G]Llenos están el [A]cielo y la [D]tierra de tu [Bm]gloria.
Ho[G]sanna, Ho[A]sanna, al Hijo de [D]Dios.

Santo, es el Señor,
Santo, es nuestro Dios.
Bendito es el que viene,
En el nombre del Señor,
Hosanna, Hosanna, al Hijo de Dios.
`
  },
  {
    id: 100,
    titulo: "SANTO 13",
    autor: "Anónimo",
    categoria: "santo",
    tonoOriginal: "C",
    letra: `
[C]San[G]to, [Am] es el [Em]Señor, [F]Dios poderoso [G] del universo.
[Dm] Su Gloria inmensa llena [F] los cielos y la [G]tierra.

Ho[C]san[G]na, Ho[Am]san[Em]na, [F] Hosanna,
En el [C]cie[G]lo. (x2)

[Dm] Bendito es el que viene, [F] en nombre del Señor,
[G] Hosanna en las al[G7]turas.

Ho[C]san[G]na, Ho[Am]san[Em]na, [F] Hosanna,
En el [C]cie[G]lo ([C]). (x2)
`
  },
  {
    id: 392,
    titulo: "SANTO 14",
    autor: "A. Mejía",
    categoria: "santo",
    tonoOriginal: "D",
    letra: `
[D]Santo, [A]santo, [Bm]santo,
Es el Se[G]ñor Dios del [E]uni[A]verso,

[D]Llenos es[A]tán el [Bm]cielo,
Y la [G]tierra [A]de tu [D]gloria.

Ho[D]sanna [Bm] ho[Em]sanna, [A7]
Ho[D]sanna [Bm]en el [E]cie[A]lo.
Ho[D]sanna [Bm] ho[Em]sanna, [A7]
Ho[D]sanna [Bm]en el [A]cie[D]lo.

Ben[F#]dito es el que [Bm]viene,
En el [G]nombre [E]del Se[A]ñor.
`
  },
  {
    id: 453,
    titulo: "SANTO 16",
    autor: "Gen Rosso",
    categoria: "santo",
    tonoOriginal: "A",
    letra: `
[A]San[E]to, [C#m]san[B]to, [F#m7]santo es el Se[E/G#]ñor,
[A]Dios del uni[B]verso.
[A]San[E]to, [C#m]san[B]to, el [F#m7]cielo y la [E/G#]tierra,
Están [A]llenos de san[F#m/B]ta glo[E]ria.

Ho[A]sanna en lo [A/B]alto del [A]cielo, [A/B]
Ho[F#m7]sanna en lo alto [A/B]del cie[A]lo.

Santo, santo…

[B] Bendito el que [A]viene en el [E]nombre del Se[B]ñor.

Hosanna en lo alto del cielo…

[A]San[E]to, [C#m]san[B]to, [A]saaa[A/B]aa[E]nto.
`
  },
  {
    id: 108,
    titulo: "Santo Sem Nome",
    autor: "Walace Aguiar",
    categoria: "santo, angelichristi, boda",
    tonoOriginal: "C",
    letra: `
[C] [G] [C] [G]\n
[C]San[G]to, [C]san[G]to
[C]San[G]to, [C]san[G7]to
[Dm]Santo es el Se[Am]ñor, [Dm]Santo es el Se[Am]ñor
[F]El Se[G]ñor Dios del u[C]niverso.\n
[Em]El cielo y la [F]tierra están llenos de Tu gloria
[G]Hosana en el [Am]cielo
[Em]Bendito el que [F]viene en el nombre del Señor
[G]Hosana en el [Am]cielo oooooo[G7]ooo.\n
[C]San[G]to, [C]san[G7]to
[C]San[G]to, [C]san[G]to
[Dm]Santo es el Se[Am]ñor, [Dm]Santo es el Se[Am]ñor
[F]El Se[G]ñor Dios del u[C]ni[Am]verso
[F]El Se[G]ñor Dios del u[C]niverso. ([G7] [C])
    `
},
    {
    id: 405,
    titulo: "SANTO Jesuítas (aka Santo Oli)",
    autor: "Anónimo",
    categoria: "Santo",
    tonoOriginal: "A (capo3)",
    letra: `
    [A]Santo, Santo, Santo (ooooo)
    [E]Santo es el Señor, 
    Dios del uni[D]verso.[Bm]
    Dios del uni[E]verso. (2x)

    [F#m]LLenos están el cielo y la tierra de tu [C#m]gloria
    Hosanna en el c[D]ielo, [A]Hosanna en el c[E]ielo

    [F#m]Bendito el que viene en el nombre del S[C#m]eñor
    Hosanna en el c[D]ielo, Hos[A]anna en el c[E]ielo
    
    [A]Santo, Santo, Santo (ooooo)
    [E]Santo es el Señor, 
    Dios del uni[D]verso.[Bm]
    Dios del uni[E]verso.
    [A]Santo, Santo, Santo (ooooo)
    [D]Santo es [E]]el Señ[A]or. 
    `
  },
  {
    id: 431,
    titulo: "Santo 15 (Jésed VII)",
    autor: "Jésed",
    categoria: "Santo",
    tonoOriginal: "E (capo 2)",
    letra: `
[D]Santo, [A]Santo, [G]Santo es el Se[A]ñor (x2)
[Bm]Dios del [F#]Universo
[D]llenos [E]están
el [G]cielo y la [Em]tierra [C]de tu [A]gloria
{bold}[D]Hossana, [A]hossana [G]hossana en el [A]cielo (x2){/bold}
[Bm]Bendito el que [F#]viene
[D]en el [E]nombre [G]del Se[Em]ñor
[C]Del Se[A]ñor
{bold}[D]Hossana, [A]hossana [G]hossana en el [A]cielo
[D]Hossana, [A]hossana [G]hossana en el [Gm]cie[D]lo{/bold}
`
  },

   // --- SECCIÓN: CANTOS DE Doxología ---
  {
    id: 101,
    titulo: "DOXOLOGÍA",
    autor: "Comunidade Católica Shalom",
    categoria: "doxologia",
    tonoOriginal: "Em",
    letra: `
    {Padre}
Por [D]Cristo, con Él y en [Em9]Él
A ti Dios Padre [C]omnipotente
En la uni[Em9]dad del Espíritu [C]Santo
Todo honor y toda [B7]gloria
Por los siglos de los siglos[B7]
{coro}{bold}
[Em9]Amen, [C9]Amen, [G]Amen [D]Amen [D#dim]
[Em9]Amen, [C9]Amen, [G]Amen [D]Amen [D#dim] [Em9]{/bold}
`
  },
   // --- SECCIÓN: CANTOS DE Padre Nuestro ---
    {
    id: 114,
    titulo: "Padre Nuestro (lento)",
    autor: "Anónimo",
    categoria: "padrenuestro",
    tonoOriginal: "A",
    letra: `
[A] [F#m] [Bm] [E7]
Padre nuestro, que estas en el cielo
Santificado, sea tu nombre
Venganos, venga tu reino,
Hágase, tu voluntad
Así en la tierra, como en el cielo
Danos hoy nuestro pan, de cada día.
Y perdona, nuestras ofensas,
Como nosotros también, perdonamos
A los que nos ofenden,
No nos dejes caer, en tentación,
Padre nuestro, padre nuestro,
Libranos, de todo mal.`
  },
  {
    id: 115,
    titulo: "Padre Nuestro (movido)",
    autor: "Anónimo",
    categoria: "padrenuestro",
    tonoOriginal: "C",
    letra: `
Padre nuestro, que estas en el cielo
Santificado, sea tu nombre
Venganos, venga tu reino,
Hágase, tu voluntad
Así en la tierra, como en el cielo
Danos hoy nuestro pan, de cada día.
Y perdona, nuestras ofensas,
Como nosotros también, perdonamos
A los que nos ofenden,
No nos dejes caer, en tentación,
Padre nuestro, padre nuestro,
Libranos, de todo mal.`
  },
   
    // --- SECCIÓN: CANTOS DE Cordero id 116 a 131. Revisado por Muse en 09/12/2026 ---
     {
    id: 116,
    titulo: "CORDERO 1",
    autor: "Vicente Bianchi, Misa a la chilena",
    categoria: "cordero",
    tonoOriginal: "Em",
    letra: `
Cor[Em]de-[D]ro de [Em]Dios. (x2)
Que [G]quitas el pe[D]cado del [Em]mundo,
Ten pie[C]dad [B7] de no[Em]sotros. (x2)

Cordero de Dios. (x2)
Que quitas el pecado del mundo,
Danos la paz, danos la paz.
`
  },
  {
    id: 117,
    titulo: "CORDERO 2",
    autor: "Anónimo",
    categoria: "cordero",
    tonoOriginal: "Dm",
    letra: `
Cor[Dm]dero de [Gm]Dios,
Que [Dm]quitas [A7]el pecado del [Dm]mundo. [D7]
Ten pie[Gm]dad, (ten piedad de [C7]mí)
Ten pie[F]dad, (ten piedad de [Dm]mí)
Ten pie[Gm]dad, [A7]ten pie[Dm]dad.

Cor[Dm]dero de [Gm]Dios,
Que [Dm]quitas [A7]el pecado del [Dm]mundo. [D7]
Y la [Gm]paz, (dánosla, dá[C7]nosla)
Y la [F]paz, (dánosla, dá[Dm]nosla)
Y la [Gm]paz, [A7] dános[Dm]la.
`
  },
  {
    id: 118,
    titulo: "CORDERO 3",
    autor: "Anónimo",
    categoria: "cordero",
    tonoOriginal: "B",
    letra: `
[B]Cordero de Dios,
Que [G#m]quitas el pecado del [C#m]mundo,
[F#7]Ten piedad, (ten piedad)
De no[B]sotros. (x2)

Cordero de Dios,
Que quitas el pecado del mundo,
Danos, (Danos)
La paz.
`
  },
  {
    id: 119,
    titulo: "CORDERO 4",
    autor: "Alejandro Mejía",
    categoria: "cordero",
    tonoOriginal: "Em",
    letra: `
Cor[Em]dero de Dios que [A]quitas,
[C]El pe[Bm]cado del [Em]mundo.
[Am]Ten pie[D7]dad de no[G]so[C]tros,
[Am]Ten pie[B7]dad de no[Em]sotros. (x2)

[Em]Cordero de Dios que [A]quitas,
[C]El pe[Bm]cado del [Em]mundo.
[Em]Da[E7]nos la [Am]paz, [D7]danos la [G]paz,
[Am]Da[D7]nos, [G]da[C]nos, [Am]da[B7]nos la [Em]paz, [E7]
[Am]Da[D7]nos, [G]da[C]nos, [Am]da[B7]nos la [Em]paz.
`
  },
  {
    id: 120,
    titulo: "CORDERO 5",
    autor: "Anónimo",
    categoria: "cordero",
    tonoOriginal: "D",
    letra: `
[D]Cordero de [Bm]Dios,
Que [G]quitas el pe[A]cado del [D]mundo.
Ten pie[Bm]dad de no[G]sotros,
[A]Ten pie[D]dad.

[D]Cordero de [Bm]Dios,
Que [G]quitas el pe[A]cado del [D]mundo.
[Bm]Danos la [G]paz, [A]dános[D]la
`
  },
  {
    id: 121,
    titulo: "CORDERO 6",
    autor: "Anónimo",
    categoria: "cordero",
    tonoOriginal: "D",
    letra: `
Cor[D]dero de [A]Dios,
Que [Bm]quitas el pecado del [F#m]mundo,
[G] Ten piedad de no[D]sotros,
[E]Ten piedad de no[A]sotros. (x2)

Cor[D]dero de [A]Dios,
Que [Bm]quitas el pecado del [F#m]mundo,
[G] Danos la [D]paz, [E]danos la [A]paz. [D]
[C] [G] [A]
`
  },
  {
    id: 122,
    titulo: "CORDERO 7",
    autor: "Anónimo",
    categoria: "cordero, boda",
    tonoOriginal: "G",
    letra: `
Cor[G]dero de Dios, (Cordero de [Bm]Dios)
Tú que quitas el pe[Em]cado, ([C]ten pie[D7]d[C]ad)
Ten pie[D7]dad de no[G]sotr[Em]os, (Ten pie[C]dad)
De no[D]sotros peca[G]dor[Em]es, [A]
Ten pie[D]dad. (x2)

[G] [Em] [C] [D7]
Cordero de Dios, Tú que quitas el pecado,
Ten piedad de nosotros y danos la paz,
Y danos la paz y danos la paz.
`
  },
  {
    id: 123,
    titulo: "CORDERO 8",
    autor: "Anónimo",
    categoria: "cordero",
    tonoOriginal: "E",
    letra: `
Oh cor[E]dero, cor[C#m]dero,
Cor[A]dero de Dios que [B]quitas,
El pe[E]cado del [C#m]mundo,
[A] Ten piedad de no[B]sotros. (x2)
Y danos la [E]paz.
`
  },
  {
    id: 124,
    titulo: "CORDERO 9",
    autor: "P. Cristóbal Fones, La mesa de todos",
    categoria: "cordero",
    tonoOriginal: "Am",
    letra: `
[Am]Cordero de [Em]Dios,
[D]Tú, que quitas el pe[C]cado del [G]mundo,
[Am]Ten piedad de no[B7]sotros

[G]Cordero de [D]Dios,
[Am]Tú, que quitas el pe[Em]cado del [D]mundo,
[G]Ten piedad de no[D7]sotros

[G]Cordero de [Bm]Dios,
[Am7]Tú, que quitas el pe[Em]cado del [D]mundo,
[G]Danos la [D]paz, [C]danos la [G]paz
`
  },
  {
    id: 125,
    titulo: "CORDERO 10",
    autor: "Anónimo",
    categoria: "cordero",
    tonoOriginal: "Em",
    letra: `
Cor[Em]dero de Dios,
Que [Am]quitas el pecado del [Em]mundo.
Ten pie[B7]dad de no[Em]sotros,
Ten pie[B7]dad de no[Em]sotros. (x2)

Cor[Em]dero de Dios,
Que [Am]quitas el pecado del [Em]mundo.
Da[B7]nos la [Em]paz. Da[B7]nos la [Em]paz. Da[B7]nos la [Em]paz.
`
  },
  {
    id: 126,
    titulo: "CORDERO 11",
    autor: "Mario Ramos Palomino, Messe nr.2 G Dur",
    categoria: "cordero",
    tonoOriginal: "G",
    letra: `
Cor[G]dero de Dios, tú que [D]qui-[Em]tas,
El pe[C]cado del [Am]mundo, ten pie[D]dad de nosotros. (x2)

Cor[Em]dero de [Em7]Dios, tú que [Bm]qui-[Cmaj7]tas,
El pe[Am]cado del [D]mundo, danos la [G]paz.
`
  },
  {
    id: 127,
    titulo: "PAZ EN LA TIERRA",
    autor: "Haendel",
    categoria: "cordero",
    tonoOriginal: "C5",
    letra: `
[C5]Paz en la tierra,
[F5]Paz [G5]y [C5]amor,
Que [F5]ya ha na[G5]cido el [C5]Rey,
Cantemos con el coro en los cielos,
Adoremos al nuevo Rey,
Ado[G5]remos al nuevo Rey,
Ado[C5]remos al [F5]nuevo Rey,
Al [G5]Santo [C5]Rey.
`
  },
  {
    id: 128,
    titulo: "CORDERO 13",
    autor: "Anónimo",
    categoria: "cordero",
    tonoOriginal: "G",
    letra: `
Cor[G]de-[Em]ro, [C] [D]cordero de [G]Dios, [Em] [C]
Que [D]quitas el pe[G]caa[Em]aaado del [C]mundo,
Ten pie[D]dad de no[G]so[Em]tros. [C] [D]

Cor[G]de-[Em]ro, [C] [D]cordero de [G]Dios, [Em] [C]
Que [D]quitas el pe[G]caa[Em]aaado del [C]mundo,
Danos la [D]paz, [D7] danos la [G]paz, [Em] [C]
Da[D]nos la [G]paz, [Em] [C] Da[D]nos la [G]paz
`
  },
  {
    id: 129,
    titulo: "CORDERO 14",
    autor: "Betsaida",
    categoria: "cordero",
    tonoOriginal: "D",
    letra: `
[D]Cooor[F#m]dero de [Bm]Dios
Tú que [G]quitas el pe[Em]cado del [A]mundo.
Ten pie[Em]dad, ten pie[A]dad, [Am] de no[Bm]sotros. (x2)

[D]Cooor[F#m]dero de [Bm]Dios
Tú que [G]quitas el pe[Em]cado del [A]mundo.
[G] Danos la [A]paz. Tu paz Se[C]ñor, [D]danos la [E]paz.
`
  },
  {
    id: 130,
    titulo: "DA LA PAZ AL MUNDO",
    autor: "Misa Joven Salesianos",
    categoria: "cordero",
    tonoOriginal: "E",
    letra: `
Da la [E]paz al mundo
Que Tú [F#m]puedes dar,
Paz que [G#m]rompe muros,
Paz de [D]liber[B]tad,
Paz que es [E]de justicia,
Paz que es [F#m]nuestra luz.
Da la [G#m]paz al mundo,
Da la [D]paz, [B]Je[E]sús.

Danos la paz, Señor,
Danos la paz del corazón.
Danos la paz, Señor,
La paz que brota de tu amor.
`
  },
  {
    id: 131,
    titulo: "CORDERO Amigos",
    autor: "Amigos",
    categoria: "cordero",
    tonoOriginal: "Am",
    letra: `
[Am]Cordero de Dios que [G]quitas
El [F]pecado, del [Em]mundo. (x2)

Cordero de Dios que quitas
El pecado del mundo. (x2)

[Dm]Ten piedad de [Am]nosotros
[Em]De nosotros ten [Am]piedad. (x2) ([Am] [G] [F] [Em])

Cordero de Dios que quitas
El pecado del mundo. (x2)

Ten piedad de nosotros
De nosotros ten piedad. (x2)

Cordero de Dios que quitas
El pecado del mundo. (x2)

Ten piedad de nosotros
Y danos de tu paz. (x2)
`
  },
  {
    id: 454,
    titulo: "AGNUS DEI",
    autor: "Comunidade Católica Shalom - Ressuscitou",
    categoria: "cordero",
    tonoOriginal: "Gm",
    letra: `
Intro: [Gm] [Dm] [F] [C] [Eb] [Gm] [D]

[Gm]A [Gm/F]a [Eb]agnus D[D]ei, qu[Gm]i toll[F]is pecc[Edim]ata mu[D]ndi
M[G]iserere n[F]obis, m[Em]iserere n[D/F#]obis

[Gm]A [Gm/F]a [Eb]agnus D[D]ei, qu[Gm]i toll[F]is pecc[Edim]ata mu[D]ndi
M[G]iserere n[F]obis, m[Em]iserere n[D/F#]obis

[Gm]A [Gm/F]a [Eb]agnus D[D]ei, qu[Gm]i toll[F]is pecc[Edim]ata mu[D]ndi [E]
D[A]ona nobis p[Em]acem, d[F#m]ona nobis p[B/D#]acem. P[C#/F]ace [F#]em
`
  },
  
  {
    id: 432,
    titulo: "CORDERO 80S",
    autor: "Anónimo",
    categoria: "Cordero",
    tonoOriginal: "E",
    letra: `
[E] [G#m] [F#m] [B7]
`
  },

    // --- SECCIÓN: CANTOS DE Comunión. Revisado por Muse en 09/12/2026 ---
  {
    id: 132,
    titulo: "ALMA DE CRISTO",
    autor: "Anónimo",
    categoria: "comunion",
    tonoOriginal: "D",
    letra: `
[D] Alma de [Bm]Cristo, [G]santifíca[D]me
[A] Cuerpo de [Bm]Cristo, [G] [A]sálva[D]me.
Sangre de Cristo, [A] embriága[Bm]me.
[G] Agua del costado de [D]Cristo, [A] láva[D]me.

[Em] Pasión de [D]Cristo, [Em] confórta[D]me.
[Em] ¡Oh, buen [D]Jesús!, [Em] óye[D]me.
Y [G]dentro de tus [D]llagas, [A] escónde[Bm]me.
No [G]permitas que me [D]aparte de [A]Ti.

[Em] Del [D]enemigo, [Em]defiénde[D]me.
[Em] En la hora de mi [D]muerte, [Em]lláma[D]me.
Y [G]mándame ir a [D]Ti.
[A]Para con tus [Bm]santos te [G]alabe
Por los [D]siglos de los [A]siglos, [G]Amén. [D]
`
  },
  {
    id: 133,
    titulo: "ALMA DE CRISTO (Pascua Juvenil)",
    autor: "Pascua Juvenil",
    categoria: "comunion, reflexion, boda",
    tonoOriginal: "D",
    letra: `
[D]Alma de Cristo, [C9]santi[G]fíca[D]me.
[D]Cuerpo de Cristo, [C9]sál [G]va [D]me.
[D]Sangre de Cristo, [C9]embriá [G]ga [D]me.
[D]Agua de su costado, [C9]lá [G]va [D]me.

[D]Pasión de Cristo, [C9]con [G]fórta[D]me,
[D]Oh buen Jesús, [C9]ó [G]ye [D]me.

[Bm]Dentro de tus [G]llagas, [D]escónde[A]me.
[Bm]No permitas que [G]me [D]aparte de [A]Ti.
[Bm]Del maligno [G]enemigo, [D]defiénde[A]me.
[Bm]En la hora de mi [G]muerte, [D]lláma[A]me,

[Em]y mándame a ir a Ti
[G]para que con tus [D]santos te [A]alabe
por los [Em]siglos de los [G]siglos.
[C9]A [D]mén.
`
  },
  {
    id: 134,
    titulo: "ANIMA CHRISTI",
    autor: "Mons. Marco Frisina",
    categoria: "comunion",
    tonoOriginal: "Bbm",
    linkPartitura: "https://www.andsolm.info/scores/AnimaChristi.pdf",
    letra: `
[Bbm]Anima [Gb]Christi, [Ab]sanctifica [Bbm]me
[Ebm]Corpus [Bbm]Christi, [Gb7]salva [F]me.
[Bbm]Sanguis [Gb]Christi, [Ab]inebria [Gb]me
[Bbm]Aqua [Ebm]lateris [Bbm]Christi, [F]lava [Bbm]me.

[Bbm]Passio [Gb]Christi, [Ab]conforta [Bbm]me.
[Ebm]O [Bbm]bone Iesu, [Gb7]exaudi [F]me.
[Bbm]Intra [Gb]vulnera [Ab]tu-[Gb]a
[Ebm]Abs--conde [Bbm]abscon-[Gb7]de [F] [Bbm]me.

[Bbm]Ne per[Gb]mittas [Ab]a te me se[Bbm]parari.
[Ebm]Ab hoste ma[Bbm]ligno [Gb7]defende [F]me.
[Bbm]In hora [Gb]mortis [Ab]me[Gb]æ
[Bbm]voca [Ebm]me, [Bbm]vo--[F]ca-[Bbm]me

[Bbm]Et iu[Gb]be me ve[Ab]nire ad [Bbm]te,
[Ebm]ut cum sanctis [Bbm]tuis [Gb7]laudem [F]te
[Bbm]per infi[Gb]nita [Ab]sæcula
sæcu[Gb]lorum. A|----a-men
`
  },
  {
    id: 135,
    titulo: "AQUÍ HAY UN MUCHACHO",
    autor: "Anónimo",
    categoria: "comunion",
    tonoOriginal: "D",
    letra: `
[D]Aquí hay un mu[A]chacho
Que [Bm]solamente [F#m]tiene cinco [G]panes y dos [D]peces
Mas ¿Qué es [Em]eso para [A]tanta gente?
[D]Aquí hay un mu[A]chacho
Que [Bm]solamente [F#m]tiene un [G]corazón dispuesto a [D]dar
Mas, ¿Qué es [Em]eso para [A]tanta gente?
[Em]Aquí está este [F]corazón
Que [G]quiere serte [D]fiel
Mas, ¿Qué es [Em]eso si [A]no tiene a [Em]ti? [G]
[A]¿Si no te tiene [D]a ti? [A]
[D]Toma [A]este cora[Em]zón
[D]Toma [A]cuanto [D]tengo y cuanto [A]soy
[G]Toma mi [A]pasado, mi [F]presente y mi [Bm]futuro
¡Todo [G]cuanto tengo [A]tómalo! [D]

[D]Mi corazón to[A]maste
Mis [Bm]panes ben[F#m]dijiste
A la [G]gente repar[D]tiste, y a [Em]todos alcan[A]zó
Mi [G]vida está en tus [A]manos
Y [F]quieres re[Bm]partirla
Como [G]hiciste con mis [Em]panes
Aquel [G]día, ¡Oh Se[A]ñor!

[D]Aquí están mis pa[A]labras
A[Bm]quí están mis [F#m]acciones, aquí es[G]tán mis ilusi[D]ones
Mas, ¿Qué [Em]es eso sin tu [A]amor Señor?
[Em]Aquí está este [F]corazón que [G]quiere serte [D]fiel
Mas, ¿Qué es [Em]eso si [A]no tiene a [Bm]ti? [G]
¿Si no [Em]te tiene a [A]ti?
Aquí [Bm]está este [F]corazón, con mis [G]panes y mis [D]peces
Toma [Em]todo y [A]¡repártelo, [D]Señor! [A]

[D]Toma [A]este cora[Em]zón
[D]Toma [A]cuanto [D]tengo y cuanto [A]soy
[G]Toma mi [A]pasado, mi [F]presente y mi [Bm]futuro
¡Todo [G]cuanto tengo [A]tómalo! [D]
(Tómalo)
[D]Toma [A]este cora[Em]zón
[D]Toma [A]cuanto [D]tengo y cuanto [A]soy
[G]Toma mi [A]pasado, mi [F]presente y mi [Bm]futuro
¡Todo [G]cuanto tengo [A]tómalo! [D]
¡Todo [G]cuanto tengo [A]tómalo! [D]
{solo Melisa}
[D]Aquí hay un mu[A]chacho
`
  },
  {
    id: 136,
    titulo: "BENDITO",
    autor: "Anónimo",
    categoria: "comunion",
    tonoOriginal: "E",
    letra: `
Ben[E]dito, bendito, ben[A]dito, [B7]sea [E]Dios,
Los [A]ángeles [E]cantan y [B7]alaban a [E]Dios. (x2)

Yo [E]creo Jesús mío que [A]estás en [B7]el [E]altar,
[A]Oculto en la [E]hostia te [B7]vengo a [E]adorar. (x2)

Espera Jesús mío de tu suma bondad,
Poder recibirte con fe y caridad.

Yo te amo Dios mío de mi corazón,
De esto mis culpas te pido perdón.

Por Amor al hombre moriste en la cruz,
Y al cáliz desciendes por nuestra salud.

Quisiera Jesús mío con puro corazón,
Llegarme a tu mesa de santa comunión.
`
  },
  {
    id: 137,
    titulo: "CANTEMOS AL AMOR DE LOS AMORES",
    autor: "Anónimo",
    categoria: "comunion",
    tonoOriginal: "D",
    letra: `
Can[D]temos al [A7]amor de los [Bm]amores,
Can[G]temos [Em]al [A7]Señor.
[D]Dios [Bm]está [Em]aquí, [G]venid [A7]adoradores,
[Bm]Adore – [F#m]mos a [C#7]Cristo [F#m]Redentor.

[A7] [D]Gloria a [B7]Cristo [Em]Jesús, [A7]Cielos y [D]tierra,
[Bm] Bendecid al [A7]Señor.
[G]Honor y [A7]gloria a [D]Ti, [F#7] Rey de la [G]Glo – [B7]ria,
[Em] [A7]Amor por [D]siem [Bm] pre a [D]Ti,
[Em]Dios [D]del [A7]a – [D]mor.

Por nuestro amor oculto en el sagrario,
su gloria y esplendor;
para nuestro bien, se queda en el santuario,
esperando al justo y pecador.
Oh gran prodigio del amor divino,
milagro sin igual;
prenda de amistad, banquete peregrino,
do se come el Cordero celestial.
`
  },
  {
    id: 138,
    titulo: "COMIENDO DEL MISMO PAN",
    autor: "Joaquín Madurga",
    categoria: "comunion",
    tonoOriginal: "Dm",
    letra: `
Co[Dm]miendo del mismo [F]Pan,
Be[A#]biendo del [A7]mismo [Dm]Vino,
Que[Gm]riendo en el [A7]mismo [Dm]Amor,
Se[A7]llamos tu Alianza [Dm]Cristo.

[Dm]La noche de [F]su pasión,
[A#]Tomo Pan en[A7]tre sus [Dm]manos,
[Gm]Y dijo “To[A7]mad, co[Dm]med,
[A7]Este es mi Cuerpo En[Dm]tregado”

[Dm]La noche de [F]su pasión,
[A#]Tomo el Cáliz [A7]entre sus [Dm]manos,
[Gm]Y dijo “To[A7]mad, Be[Dm]bed,
[A7]Es la Sangre que de[Dm]rramo”

[Dm]La noche de [F]su pasión,
[A#]Nos dio el Se[A7]ñor su man[Dm]dato:
[Gm]“amarnos u[A7]nos a [Dm]otros,
[A7]Lo mismo que yo los [Dm]amo”
`
  },
  {
    id: 139,
    titulo: "EL SEÑOR NOS INVITA YA",
    autor: "J. Thien",
    categoria: "comunion",
    tonoOriginal: "D",
    letra: `
[D]El [Bm]Señor [G]nos invita [A]ya,
[D]Con [Bm]Amor su [G]Cuerpo a Comul[A]gar,
[D]Ya no es [Bm]Vino [G]ya no es [A]Pan,
[D]Cristo [Bm]mismo [G]se nos [A]da.
Ale[D]lu, ale[Bm]lu, ale[G]lu-[A]u-[D]ya.

[D]Hoy la Fa[Bm]milia [G]de [A]Dios,
[D]Que en la [Bm]mesa [G]parte el [A]Pan,
[D]Como el [Bm]Cuerpo [G]del Se[A]ñor,
[D]Y con[Bm]vive en u[G]ni[A]dad.

[D]Esta San[Bm]ta Co[G]mu[A]nión,
[D]Es co[Bm]mida Fra[G]ter[A]nal,
[D]Es testi[Bm]monio [G]de A[A]mor,
[D]Es Ban[Bm]quete Fa[G]mi[A]liar.
`
  },
  {
    id: 140,
    titulo: "EN TI SEÑOR",
    autor: "Eduardo Diaz Covarrubias",
    categoria: "comunion",
    tonoOriginal: "G",
    letra: `
En [G]ti Señor encon[Bm]tré la respuesta a mis dudas,
[C]Diste consuelo a mis angustias,
Y ale[Cm]gría en mis momentos de sole[G]dad.
Con[G]tigo Señor tuve [Bm]mil momentos de felici[C]dad,
Y aunque a [Cm]veces tuve que llorar,
Tú lo [G]sabes nunca te dejé de a[D]mar.

Qui[G]siera Señor, pa[Bm]garte lo que has hecho por mí,
[C]Solo te ofrezco mi vida entera,
[Cm]Sé tú ahora el dueño de mi vi[G]vir. [D]

Solo [G]tú Señor me [D]diste el va[C]lor para se[G]guir,
Me diste la ra[D]zón de vi[G]vir, [G7]
Y me [C]mostraste el ca[D]mino para encon[G]trar,
La [Em]ver[C]dad gra[D]cias Se[G]ñor.
[G]Gracias Señor por[D]que puedo [C]verte en mis her[G]manos,
[D]Porque puedo reci[G]bir tu [G7]cuerpo,
[C]Y pe[D]dir perdón por mis pe[G]cados.

Quisiera Señor...

[C] Me has dado [D]tanto en ver[G]dad, [G7]
[C] Que nada [D]te puedo ofre[G]cer, [G7]
[C] Solo te o[D]frezco en mi [G]canto, [G7]
[C] Lo que [D]siente mi [G]ser. [G7]
[C] Y que me empuja a de[D]cir,
Y que me obliga a gri[G]tar:
Que [C]yo te [D]a[G]mo.

Solo tú Señor me diste…
`
  },
  {
    id: 141,
    titulo: "ES MI CUERPO, TOMAD Y COMED",
    autor: "Anónimo",
    categoria: "comunion",
    tonoOriginal: "E",
    letra: `
[E]Es mi Cuerpo, [A]tomad y co[E]med,
[E]Es mi Sangre, [A]Tomad y [B7]Bebed,
Porque [E]yo soy Vida, [A]yo soy A[Am]mor,
Oh Se[E]ñor, nos reu[B7]niremos en tu A[E]mor.

El Se[E]ñor nos da su Amor como [A]nadie nos lo [E]dio.
Él nos [E]guía como estrella en la in[A]mensa oscuri[B7]dad.
Al par[E]tir juntos el Pan, Él nos [A]llena de su A[E]mor,
Pan de [A]Dios, el Pan co[B7]mamos de amis[E]tad.

El Se[E]ñor nos da su Amor como [A]nadie nos lo [E]dio.
[E]Como todos sus a[A]migos traba[B7]jaba en Nazaret,
[E]Carpintero se ale[A]gró, traba[E]jando en su taller:
[A]Con sus manos [B7]Cristo obrero traba[E]jó.

El Se[E]ñor nos da su Amor como [A]nadie nos lo [E]dio.
[E]Era tan grande y tan [A]hondo
que mu[B7]rió sobre una cruz,
[E]Era tan fuerte su A[A]mor, que de la [E]muerte triunfó,
[A]De la tumba [B7]sale libre y vence[E]dor.

El Se[E]ñor nos da su Amor como [A]nadie nos lo [E]dio.
[E]Él reúne a sus a[A]migos en la [B7]mesa del Amor.
[E]En el mundo todos [A]son Carne y [E]Sangre del Señor,
[A]Nada puede sepa[B7]rarnos de su A[E]mor.
`
  },
  {
    id: 142,
    titulo: "ESTÁS AQUÍ",
    autor: "Jeséd",
    categoria: "comunion",
    tonoOriginal: "C",
    letra: `
Intro: [C] [Am] [F] [G]
       [Em] [Am] [F] [G] [C]

Es[C]tás a[Em]quí, aunque [F]no te pueda [G]ver,
Pues es[F]condes tu [Dm]gloria y majes[G]tad.
Es[C]tás a[Em]quí reves[F]tido sola[Dm]mente del a[G]mor,
[F]Bajo la [G]forma de un [C]Pan.

Con [Am]sen[Em]cillez, te me [F]vienes a entre[G]gar,
Y en mi in[Am]terior vas ha[F]ciendo mara[G]villas,
Cora[F]zón con cora[G]zón, en pro[F]funda comu[G]nión, [Am]
Me haces [F]templo de la [G]Santa Trini[C]dad.

[C]Ven y cena con[G]migo,
[F]Ven y mora en mi ho[G]gar,
[C]Ven y nunca me [G]dejes,
Pues sin [F]ti me mori[G]ría.

Me has he[Am]rido con tu a[Em]mor,
Ven y [F]mora en mi inte[G]rior,
De ti [F]quiero comul[G]gar Se[Am]ñor,
De ti [F]quiero comul[G]gar Se[C]ñor.
`
  },
  {
    id: 143,
    titulo: "HACIÉNDOTE PAN",
    autor: "P. Eduardo Meana",
    categoria: "comunion",
    tonoOriginal: "F#m",
    letra: `
[F#m] Comenzaste a hacerte [A]pan, en Be[E]lén,
Sol peque[D]ñito en nuestra [C#7]noche.
[F#m] Aprendiste en Naza[A]ret, de ellos [E]dos,
El gesto [D]manso de la en[C#7]trega.

[F#m] Niño que en Jerusa[D]lén te entre[E]gaste de una [F#m]vez,
A las [D]cosas [E]de tu [F#m]padre. [D] [E] [F#m]
[F#m] Debe tu cuerpo cre[D]cer, para [E]poderse ofre[F#m]cer,
Como [D]pan a [E]nuestra [F#m]hambre. [D] [E] [F#m]

[F#m] Mi Cuerpo es esto, [D] mi Sangre es esta,
[E] Que por ustedes [F#m]doy.
[F#m] Coman y vivan, [D] crean y vivan,
[E] Que para siempre [F#m]soy.
Soy [D]yo, soy [E]yo, soy [F#m]yo.

[F#m] Se multipli[A]có tu amor, se par[E]tió,
[D]Todos saciados y aún so[C#7]braba.
[F#m] Se mostró tu inti[A]midad, eres [E]pan,
[D]Que solo vive por do[C#7]narse.

[F#m] Noches de Jerusa[D]lén, Cristo [E]pan entréga[F#m]te,
[D]Eres [E]tú nuestro cor[F#m]dero.
[F#m] Cena, huerto, [D]beso y Cruz, y tu en[E]trega pan Je[F#m]sús,
[D]Fue más [E]fuerte que el ma[F#m]dero.
`
  },
  {
    id: 144,
    titulo: "IN PERSONA CHRISTI",
    autor: "Jesed",
    categoria: "comunion, boda",
    tonoOriginal: "C",
    letra: `
[C]Ya no soy yo quien [G]vive,
Tú [F]eres quien vive en [C]mí;
mi [Am]vida la he per[Em]dido,
pues [F]todo lo vivo en [G]ti.

[Am]Tú pronuncias con mis [Em]labios,
las pa[Dm]labras de tu [C]boca;
y le[Am]vantas en mis [Em]manos,
el mis[F]terio de tu [Dm]cuer[G]po.
Tu Es[Dm]píritu mora en [G]mí,
Y mi es[F]píritu [G]mora en [C]ti.

[C]In per[Em]sona [F]Chris[G]ti, [Am]in per[Em]sona [F]Chris[G]ti;
[Am]este es mi [Em]cuerpo, [F]esta es mi [C]sangre.
[Am]In per[Em]sona [F]Chris[G]ti.
[Am]Tomen y [Em]coman, [F]tomen y [C]beban;
Que [Dm]este soy [G]yo.
[F]In persona [G]Chris[C]ti.

[C]Ya todo lo he per[G]dido para ga[F]narte a [C]ti,
[Am]Y ahora lo tengo [Em]todo pues todo lo [F]tengo en [G]ti;
[Am]Con tu amor me has se[Em]ducido, me de[Dm]jé sedu[C]cir.
[Am]Mi corazón en[Em]cendido arde de [F]amor por [Dm]ti; [G]
Sólo quiero cono[Dm]certe y solo [G]para [F]ti vi[C]vir.
`
  },
  {
    id: 145,
    titulo: "JESÚS AMIGO",
    autor: "Jaire",
    categoria: "comunion",
    tonoOriginal: "E",
    letra: `
Hoy te quiero con[C#m]tar, Jesús a[B]migo,
Que Con[A]tigo estoy fe[B]liz.
Si tengo tu amis[C#m]tad lo tengo [B]todo,
Pues es[A]tás dentro de [B]mí.

Después de comul[E]gar me haces [B]como Tú,
Me [A]llenas con tu [B]paz,
En cada peda[E]cito de este [B]Pan,
Completo es[A]tás y así te [B]das.

[C#m]Estás ahí por [B]mí, porque co[A]noces,
Que sin ti pe[B]queño soy.
[C#m]De ahora en ade[B]lante nada,
[A]Nos separa[B]rá ya lo verás.

Te escondes en el [E]Pan,
Y [A]aunque no te pueda [B]ver,
Te [G#m]puedo acompa[C#m]ñar, es mi [A]lugar prefe[B]rido.
[E]Hoy quiero comul[B]gar, abrirte mi [A]corazón
Así de par en [B]par, eres mi mejor a[E]migo.

[C#m]Dos mil años a[B]trás a tus amigos,
[A]Invitaste a ce[B]nar y ahí les prome[C#m]tiste,
Que con ellos por [B]siempre ibas a es[A]tar,
Y ahora cada vez que el sa[B]cerdote
[E]Eleva el Pan en el al[B]tar, me pongo de ro[A]dillas
Porque sé que en esa [B]hostia Tú estás.

Te escondes en el [E]Pan,
Y [A]aunque no te pueda [B]ver,
Te [G#m]puedo acompa[C#m]ñar, es mi [A]lugar prefe[B]rido.
[E]Hoy quiero comul[B]gar, abrirte mi [A]corazón
Así de par en [B]par, eres mi mejor a[E]migo.

Me [C]vuelves a sal[F]var [A#]como lo hiciste en la [C]cruz,
En [Am]cada misa [Dm]Tú renuevas [A#]tu sacri[C]ficio.
Hoy quiero comul[F]gar, abrirte mi [A#]corazón
Así de par en [C]par, eres mi mejor amigo,
Je[F]sús.
`
  },
  {
    id: 146,
    titulo: "MILAGRO DE AMOR",
    autor: "Betsaida",
    categoria: "comunion",
    tonoOriginal: "E",
    letra: `
Je[E]sús [B] aquí presente de [C#m]forma real,
Te [A]pido [F#m] un poco más de [D]Fe y de Humil[B]dad.
[E]Quisiera [B]poder ser [C#m]digno de compartir,
[A]Contigo el [F#m]milagro más [D]grande de A[B]mor.

Mi[E]lagro de A[B]mor tan infi[C#m]nito,
En que [B]Tú mi Dios te has [A]hecho,
Tan pe[F#m]queño y tan hu[B]milde, Para entrar en mí.
Mi[E]lagro de A[B]mor tan infi[C#m]nito,
[B]En que Tú mi [A]Dios te olvidas,
[F#m]De tu gloria y de tu ma[B]jestad por mí.

Y hoy [G]vengo [D] lleno de ale[Em]gría,
A reci[C]birte en [Am]esta Eucaris[F]tí[D]a.
[G]Te doy gracias por [D]llamarme a esta [Em]cena,
[D]Porque aunque no soy [C]digno, visi[Am]tas Tú mi [D]alma.

Mi[G]lagro de A[D]mor tan infi[Em]nito,
En que [D]Tú mi Dios te has [C]hecho,
Tan pe[Am]queño y tan hu[D]milde, Para entrar en mí.
Mi[G]lagro de A[D]mor tan infi[Em]nito,
[D]En que Tú mi [C]Dios te olvidas,
[Am]De tu gloria y de tu ma[D]jestad por mí.
`
  },
  {
    id: 147,
    titulo: "PAN DE LOS ÁNGELES",
    autor: "Anónimo",
    categoria: "comunion",
    tonoOriginal: "G",
    letra: `
[G]Tan simple así, tan [D]fácil así
A[C]cepta y [Am]prueba de esa [D]gracia
El [G]pan sustenta al hombre
[D]Jesús sustenta al alma
[Am7]Milagro a[C]sí, no hay quien [D4] [D]haga

[Am7]Cuerpo que era pan, Sangre que era [D]vino
[Am]hacia la eter[C]nidad es el ca[D]mino

[G]Pan que los ángeles comen
Transfor[D/F#]mado en pan del hombre
Son los [Em]hijos que consumen
Pan del [C]alma que tiene [D]hambre

[G]A los mortales das comida, 
das tam[D/F#]bién el pan de vida
Que la [Em7]familia nutrida 
sea un [C]día reuni[D]da en el [G]cielo [C/G] [D/G] [C/G] 

[G]Trigo triturado [D/F#]Cristo inmolado
[Am]Ambos [C]se tornan en [D]pan
[G]Uno que perece [D/F#]Otro que permanece
[Am7]Para [C]nuestra salva[D]ción

[Am7]¡Oh, Señor de la uni[D]dad!
[Am7]Quítanos[C] la orfan[D]dad

[G]Pan que los ángeles comen
Transfor[D/F#]mado en pan del hombre
Son los [Em]hijos que consumen
Pan del [C]alma que tiene [D]hambre

[G]A los mortales das comida, 
das tam[D/F#]bién el pan de vida
Que la [Em7]familia nutrida 
sea un [C]día reuni[D]da en el [G]cielo [C/G] [D/G] [C/G] [bis.]

[G]Tan simple así, tan [D/F#]fácil así [Em7/9] 
`
  },
  {
    id: 148,
    titulo: "PAN TRANSFORMADO",
    autor: "Anónimo",
    categoria: "comunion",
    tonoOriginal: "C",
    letra: `
[C]Pan transfor[Am]mado en el [Dm]Cuerpo de [G7]Cristo,
[C]Vino transfor[Am]mado en la [Dm]Sangre del Se[G7]ñor.

[C]Eucaris[Em]tía Mi[F]lagro de A[C]mor,
[F]Eucaris[C]tía Pre[G7]sencia del Se[C]ñor.

[C]Cristo nos [Am]dice To[Dm]men y Co[G7]man,
[C]Este es mi [Am]Cuerpo que [Dm]ha sido entre[G7]gado.

[C]Cristo en per[Am]sona nos [Dm]viene a libe[G7]rar,
[C]De nuestro ego[Am]ísmo y la divi[Dm]sión fa[G7]tal.

[C]Oh Gran in[Am]vento de [Dm]Cristo sabio y [G7]bueno,
[C]Para alimen[Am]tarnos con su [Dm]Sangre y con su [G7]Cuerpo.

[C]Con este [Am]Pan te[Dm]nemos vida e[G7]terna,
[C]Cristo nos in[Am]vita a la [Dm]gran resurrec[G7]ción.

[C]Este ali[Am]mento re[Dm]nueva nuestras [G7]fuerzas,
[C]Para cami[Am]nar a la [Dm]gran libera[G7]ción.
`
  },
  {
    id: 149,
    titulo: "SEÑOR ¿A QUIÉN IREMOS?",
    autor: "Alejandro Mejía",
    categoria: "comunion",
    tonoOriginal: "D",
    letra: `
Se[D]ñor, ¿A [A]quién i[Bm]remos?
Tú [G]tienes palabras de [A]vida,
No[D]sotros he[A]mos cre[Bm]ído,
Que [G]tú eres el [A]hijo de [D]Dios.

Soy el [D]Pan que os da la vida e[Bm]terna,
El que [G]viene a [E]mí no tendrá [A]hambre,
El que [D]viene a [D7]mí no tendrá [G]sed, [Gm]
A[D]sí ha [Em]hablado Je[A]sús.

[D]No busquéis ali[Bm]mento que perece,
[G]Sino aquel que per[E]dure eterna[A]mente,
[D]El que ofrece el [D7]hijo del [G]hombre, [Gm]
[D]Que el [Em]Padre os ha en[A]viado.

[D]No es Moisés quien os [Bm]dio Pan del cielo,
[G]Es mi Padre quien os [E]da Pan verda[A]dero,
[D]Porque el Pan de [D7]Dios baja del [G]cielo, [Gm]
[D]Y [Em]da la vida al [A]mundo.

[D]Pues si yo he ba[Bm]jado del cielo,
[G]No es para ha[E]cer mi volun[A]tad,
[D]Sino la volun[D7]tad de mi [G]Padre, [Gm]
[D]Que es [Em]dar al mundo la [A]vida.

[D]El que viene al ban[Bm]quete de mi Cuerpo,
[G]En mí vive [E]y yo vivo en [A]Él,
[D]Brotará en [D7]él la vida e[G]terna, [Gm]
[D]Y [Em]lo resuci[A]taré.
`
  },
  {
    id: 150,
    titulo: "UNA ESPIGA DORADA",
    autor: "Cesáreo Gabaráin",
    categoria: "comunion",
    tonoOriginal: "E",
    letra: `
[E]Una es[A]piga do[D]rada por el [A]sol,
[E]El ra[A]cimo que [F#m]corta el vi[E]ñador,
Se con[D]vierten ahora en pan y [A]vino de amor,
En el [Bm]cuerpo y la [E]sangre del Se[A]ñor.

[E]Comul[A]gamos la [D]misma comu[A]nión,
[E]Somos [A]trigos del [F#m]mismo sembra[E]dor,
[D]El molino, la vida, nos tritura con do[A]lor,
[Bm]Dios nos [E]hace euca[A]ristía en el Amor. (x2)

[E]Como [A]granos que ha [D]hecho el mismo [A]Pan,
[E]Como [A]notas que [F#m]tejen un can[E]tar,
[D]Como gotas de agua que se funden en el [A]mar,
[Bm]Los cris[E]tianos un [A]Cuerpo formarán. (x2)

[E]En la [A]mesa de [D]Dios se senta[A]rán,
[E]Como [A]hijos su [F#m]Pan comulga[E]rá,
[D]Una misma esperanza caminando canta[A]rán,
[Bm]En la [E]vida como [A]hermanos se amarán. (x2)
`
  },
  {
    id: 151,
    titulo: "VAMOS CANTANDO A COMULGAR",
    autor: "Julio César Labaké",
    categoria: "comunion",
    tonoOriginal: "Dm",
    letra: `
[Dm]Vamos cantando a comul[F]gar,
[Dm]Con el Señor que nos de[F]jó,
[Dm]La misma Fe para mi[A#]rar
[C] La vida eterna que nos [Dm]dio.

[Dm] Porque tú y [A#]yo,
Somos en [C]Él un solo [Dm]ser. (x2)

[Dm]Vamos her[F]manos a comer,
[Dm]El mismo [F]Cuerpo del Señor,
[Dm]Que compro[A#]mete nuestro amor,
[C]Para que a[Dm]memos como Él.

[Dm]Vamos can[F]tando a comulgar,
[Dm]Para de[F]cirnos con valor,
[Dm]Que si hubo al[A#]gún odio o rencor,
[C]Aquí lo ha[Dm]bremos de olvidar.

[Dm]Vamos can[F]tando a comulgar,
[Dm]A procla[F]mar a decisión,
[Dm]De transfor[A#]mar el mundo actual,
[C]En la fa[Dm]milia del Señor.
`
  },
  {
    id: 152,
    titulo: "VERBUM PANIS",
    autor: "Mite Balduzzi, Verbum Panis",
    categoria: "comunion",
    tonoOriginal: "Em",
    letra: `
[Em]Antes del [D/E]tiempo, mucho [Em]antes que la [D/E]tierra,
Comen[Em]zase a exis[D/E]tir [Em]el Verbo es[D/E]taba junto a [Em]Dios.
[Em]Vino a este [D/E]mundo para [Em]no abando[D/E]narnos,
En el [Em]viaje nos de[D/E]jó, [Em]su Cuerpo [D/E]hecho Pan de [Em]Vida.

[Em] Verbum Caro factum est,
Verbum Panis factum [C]est. (x2) [D4] [D]

[G]Tú [D/F#]sigues repar[C]tiéndonos tu [D]Pan,
Y quien [G]coma de este [D/F#]pan,
[C]No tendrá más [D]hambre.

[G]Tú [D/F#]sigues habi[C]tándonos, Se[D]ñor,
En tu I[G]glesia vives [D/F#]hoy,
[C]Esta es nuestra [D]casa.

Verbum caro factum est….

[Em]Antes del [D/E]tiempo, cuando el u[Em]niverso fue cre[D/E]ado,
[Em]De la os[D/E]curidad, el [Em]Verbo es[D/E]taba junto a [Em]Dios.
[Em]Vino a este [D/E]mundo, en su [Em]gran miseri[D/E]cordia,
[Em]La Pa[D/E]labra se en[Em]carnó: su [D/E]Hijo hecho [Em]Pan de Vida.
`
  },
  {
    id: 153,
    titulo: "YA NO ERES PAN Y VINO",
    autor: "Jorge Luis Bohorquez",
    categoria: "comunion",
    tonoOriginal: "D",
    letra: `
[D]Ya no eres [G]pan y [D]vino,
A[D]hora que eres [G]cuerpo y [D]sangre, vives en [A]mí,
De ro[G]dillas yo caigo al contem[D]plar tu bondad,
[Gdism]Cómo no te voy a ado[A]rar.

[D]Mientras te [G]pierdes en mis [D]labios,
[D]Tu gracia va inun[G]dando [D]todo mi cora[A]zón,
[G]Por esa paz que me llena de ale[D]gría mi ser,
[Gdism]Cómo no te voy a ado[A]rar.

Señor Je[D]sús, mi sal[A]vador,
Amor e[Bm]terno, a[G]mor di[D]vino,
[G]Ya no falta [D]nada, lo tengo [A]todo, te tengo a [Bm]ti
[G]Ya no falta [D]nada, lo tengo [A]todo, te tengo a [D]ti.

[D]Dueño y [G]Rey del uni[D]verso,
[D]Cómo puede ser po[G]sible que [D]busques mi a[A]mor,
[G]Tú tan grande y yo pe[D]queño y te fijas en mí,
[Gdism]Cómo no te voy a ado[A]rar.

[D]De rodillas [G]yo te [D]pido,
[D]Que el día cuando [G]tú me [D]llames sea como [A]hoy,
[G]Para mirarte a los [D]ojos y poderte de[A]cir,
[Gdism]Que cómo no te voy a ado[A]rar.
`
  },
  {
    id: 154,
    titulo: "YO SOY EL PAN DE VIDA",
    autor: "Suzanne Toolan RSM / Cesáreo Gabaráin",
    categoria: "comunion",
    tonoOriginal: "G",
    letra: `
[G]Yo soy el pan de [Bm]vida,
El que [C]viene a [Am]mí no tendrá [D]hambre,
El que [G]viene a [Bm]mí no tendrá [C]sed,
[G]Nadie [G7]viene a [C]mí,
Si mi [Am]Padre [A7]no lo [D]llama. [D7]

Yo lo re[G]su-[D7]ci-ta[G]re, [G7] yo lo re[C]su-[Am]ci-ta[D]ré, [D7]
Yo lo re[G]su-[G7]ci-ta[C]re - [Am]e - en el [D]dí-[D7]a [G]final. (x2)

El pan que yo les daré,
Es mi cuerpo vida del mundo,
El que coma de mi carne,
Tendrá vida eterna, tendrá vida eterna.

Mientras tú no comas,
El Cuerpo del Hijo del hombre,
Y bebas de su sangre,
No tendrá vida en ti, no tendrá vida en ti.

Yo soy la resurrección, yo soy la vida,
El que crea en mí, aunque muriera,
Tendrá vida eterna, tendrá vida eterna.

[G]El pan que [Bm]yo le daré,
[C]Es mi [Am]Cuerpo y la [D]vida del mundo,
[G]El que [Bm]coma de mi [C]carne,
[G]Tendrá [G7]vida e[C]terna,
[Am]Tendrá [A7]vida e[D]terna. [D7]

[G]Si tú no [Bm]te alimentas,
[C]Del [Am]Cuerpo del [D]Hijo del Hombre,
[G]Y no [Bm]bebes de su [C]Sangre,
[G]No ten[G7]drás parte con [C]Él,
[Am]No ten[A7]drás la vida e[D]terna. [D7]

[G]Yo soy la [Bm]Resurrección,
[C]El Ca[Am]mino y la Ver[D]dad.
[G]Todo a[Bm]quel que crea en [C]Mí,
[G]Aunque [G7]muera, tendrá [C]vida,
[Am]Porque [A7]tiene vida e[D]terna. [D7]

[G]Sí, Se[Bm]ñor, yo creo,
[C]Que [Am]Tú eres el [D]Hijo de Dios,
[G]Que en[Bm]viado por tu [C]Padre,
[G]Has ve[G7]nido al [C]mundo,
[Am]Para [A7]darnos vida e[D]terna. [D7]
`
  },
  {
    id: 455,
    titulo: "COMUNIÓN",
    autor: "Betsaida",
    categoria: "comunion",
    tonoOriginal: "E",
    letra: `
[E] Cada vez que te [A]recibo Señor
[B7] algo grande pasa en [G#m]mí
[C#m] cada vez que estoy con[A]tigo, mi Dios
[B7] me acerco un poco más a [G#m]ti.
porque en la [A]hostia estás, mi [B7]Jesús de verdad
yo estoy a un [E]paso del [G#7]cielo [C#m]aquí, [B]
estoy a un [A]paso del [B7]cielo [E]sí.

De [C#m]tanto amor, te entre[B]garás, en la [C#m]cruz y en [G#m]el [A]altar
tu [F#m]cuerpo está, tu [B7]sangre das, tu alma y [E]tu [G#7]divini[C#m]dad, [B]
todo [A]Dios escon[B7]dido en un [E]pan. [C] [F]

Cada vez que te [A#]recibo Señor, [C]
algo grande pasa en [Am]mí, [Dm]
cada vez que estoy con[A#]tigo mi Dios, [C]
me acerco un poco más a [Am]ti.
porque en la [A#]hostia estás, mi [C]Jesús de verdad,
yo estoy a un [F]paso del [A7]cielo [Dm]aquí, [C]
estoy a un [A#]paso del [C]cielo [F]sí. [Dm] [Am] [F]

Al [Dm]comulgar, me [C]abrazará, Jesús en [Dm]santa [Am]trini[A#]dad
me [Gm]inundará, me [C]amará,
Con su alma y su [F]divini[A7]dad [Dm] [C]
todo [A#]Dios para mí en el [C7]pan. [F]

Cada vez que te [A#]recibo Señor, [C]
algo grande pasa en [Am]mí, [Dm]
cada vez que estoy con[A#]tigo mi Dios, [C]
me acerco un poco más a [Am]ti.
porque en la [A#]hostia estás, mi [C]Jesús de verdad,
yo estoy a un [F]paso del [A7]cielo [Dm]aquí, [C]
estoy a un [A#]paso del [C7]cielo [F]aquí. [G7] [A#] [F]
`
  },
  {
    id: 456,
    titulo: "PACTO DE ESPERANZA",
    autor: "Martin Valverde",
    categoria: "comunion",
    tonoOriginal: "D",
    letra: `
Me sor[D]prende [Bm7]Señor,
[Em]Hallarte tan pe[A7]queño
En un [F#m]humilde [Bm]pan
Que mi [Em*]boca puede tri[F#7]turar,
Y poder [Dm*]tener [Em]dentro de [E7]mí,
A un [Em7]amigo de ver[A7]dad.

Me sorprende Señor,
Que siendo tú el más grande puedas ahí estar
Demostrando toda tu humildad
Demostrando cuánto eres capaz de amar

Hoy me a[D]legra [Bm]Señor
[Em]Saberme convi[A7]dado a tu cele[F#m]bración [Bm]
[Em]Sentarme aquí en tu [A7]mesa y de cora[F#m]zón [Bm]
[Bb]Sellar contigo un pacto de espe[D]ranza [Bm]
De [Bb]llevar a los demás tu pan de [D]vida. [Bm]
Y [Em]llenar el cora[A7]zón que triste es[D]tá.

Oh Gran invento de Cristo sabio y bueno,
Para alimentarnos con su Sangre y con su Cuerpo.

Con este Pan tenemos vida eterna,
Cristo nos invita a la gran resurrección.

Este alimento renueva nuestras fuerzas,
Para caminar a la gran liberación.
`
  },
  {
    id: 172,
    titulo: "Banquete Eterno",
    autor: "Comunidad Católica Shalom - Banquete Eterno",
    tonoOriginal: "A",
    categoria: "comunion",
    letra: 
`Intro:
[E] [F#m] [D] 
[A] [Bm] [C#m] [D]

[E]Nuestros ojos te ven ele[F#m]vado en la Cruz, Cor[D]dero inmo[A]lado
[E]Y resucitado vienes a habi[F#m]tar nuestro cora[D]zón [A]
[E/G#]Tu amor rasga el velo
[F#m]Que nos abre las [E]puertas del cielo

[Bm]Y ahora podemos en[A/C#]trar, contem[D]plarte
[E]Y recibir Tu [F#m]cuerpo y sangre
[Bm]Como brasa del [A/C#]santo altar
[G]Tu presencia inflama nuestro cora[E]zón

[A]Comulgamos Tu [F#m]cuerpo y sangre
[Bm]Banquete Eterno que nos [E4]das
[A]En tu altar la Cruz, la Resur[F#m]rección [B]
[D]Irrumpe como un nuevo dia
[E4]Que no terminara

[Bm] [A/C#] [G] [D/F#] [E] (Puente)

[Bm]Y ahora podemos en[A/C#]trar, contem[D]plarte
[F#m]y recibir Tu [A]cuerpo y sangre
[Bm]Como brasa del [A/C#]santo altar
[G]Tu presencia inflama nuestro cora[D/F#]zón [E]

[A]Comulgamos Tu [F#m]cuerpo y sangre
[Bm]Banquete Eterno que nos [E4]das
[A]En tu altar la Cruz, la Resur[F#m]rección [B] [A/D#]
[D]Irrumpe como un nuevo dia
[E4]Que no terminara

[A]Comulgamos Tu [F#m]cuerpo y sangre
[Bm]Banquete Eterno que nos [E4]das
[A]En tu altar la Cruz, la Resur[F#m]rección [B] [A/D#]
[D]Irrumpe como un nuevo dia
[E4]Que no terminara

[D]Irrumpe como un nuevo dia
[E4]Que no terminara

[F#m] [E/G#] [Bm] [E4] [A] (Final)`
},
{
    id: 463,
    titulo: "Al Partir el Pan (Ao partir o Pão)",
    autor: "Walmir Alencar (Comunidad Shalom)",
    tonoOriginal: "E",
    categoria: "comunion",
    letra: 
`Intro: [A9] [E/G#] [F#m7(11)] [B4] [B] 

[E9]¿Quién podría ima[B/D#]ginar
[C#m]que aquella [G#m]cruz
[A9]era solo el co[E/G#]mienzo
[F#m]de una historia de a[B4]mor? [B]

[E9]Comentaban con gran do[B/D#]lor
[C#m7]todo lo que pa[G#m]só
[A9]y jamás espe[E/G#]raban
[F#m7]reencontrar al Se[C#m]ñor. [B]

A[E/G#]conteci[A9]ó sin espe[B/A]rar
Él apareci[G#m]ó entre los di[C#m]scípulos [E/B]a cami[A9]nar
Habla[B/A]ba de amor; tan solo su [G#m]voz
Les ar[C#m7]día el cora[C#]zón
Y de[B/D#]cían [C#/F]

[F#m7]Quédate con[B4] noso[B]tros 
[G#m]Es tarde y el día[C#4] decli[C#]na 
[F#m]Casi sin espe[B4]ranza
[B]Nos vamos sin di[Bm]rección [E]
[F#m7]En torno a la [B7(4/9)]mesa [B]
[G#m]Se abrieron nuestros o[C#4]jos [C#]
[F#m]Te recono[B4]cimos al [B]partir el [E]pan  [B7(4/9)]

[E]Ya no llores, Jerusa[B/D#]lén
[C#m7]La alegría vol[G#m]vió!
[A9]Tu Señor está [E/G#]vivo!
[F#m]Él resuci[C#m]tó! [B]

A[E/G#]conteci[A9]ó sin espe[B/A]rar
Él apareci[G#m]ó entre los di[C#m]scípulos [E/B]a cami[A9]nar
Habla[B/A]ba de amor; tan solo su [G#m]voz
Les ar[C#m7]día el cora[C#]zón
Y de[B/D#]cían [C#/F]

[F#m7]Quédate con no[B4]sotros [B]
[G#m]Es tarde y el día de[C#4]clina [C#]
[F#m]Casi sin espe[B4]ranza
[B]Nos vamos sin di[Bm]rección [E]
[F#m7]En torno a la [B7(4/9)]mesa [B]
[G#m]Se abrieron nuestros o[C#4]jos [C#]
[F#m]Te reconocimos al par[B4]tir el [B]pan [E]

[E]Ya no llores, Jerusa[B/D#]lén

Final:
[C#m7] [E/B] [A] [E/G#] 
[F#m] [C#m] [B] [C] [D] 
[G] [D/F#] [C/E] [G/B] 
[C] [G/B] [Am] [C/G] [D] `
},
  {
    id: 434,
    titulo: "ALTÍSIMO SEÑOR",
    autor: "Anónimo",
    categoria: "comunión",
    tonoOriginal: "D",
    letra: `[D]Altísimo Señor
[A7]que supiste juntar
a un tiempo en el al[D]tar
ser Cordero y Pastor.
[D7]Quisiera con fervor
amar y re[G]cibir
a [D]quien por mí
[A7]quiso [D]morir.

1. [D]Cordero divinal,
[A7]por nuestro sumo bien
inmolado en Sa[D]lén;
en tu puro raudal
[D7]de gracia celestial
[G]lava mi corazón
[D]que fiel te rinde a[A7]doración. [D]

2. [D]Suavísimo maná
[A7]que sabe a dulce miel,
ven, y del mundo [D]vil
nada me gustará;
[D7]ven, y se trocará
[G]del destierro cruel
[D]con tu dulzura la a[A7]marga hiel. [D]

3. [D]Oh convite real,
[A7]do sirve el Redentor
al siervo del Se[D]ñor
comida sin igual;
[D7]pan de vida inmortal,
[G]ven a entrañarte en mí,
[D]y quede yo trocado en [A7]ti. [D]

4. [D]Si osare a ti venir,
[A7]das muerte al pecador,
y de celeste ar[D]dor
das al justo vivir.
[D7]Ay, qué triste morir
[G]de vida en el manjar
[D]de tal veneno, y muerte ha[A7]llar. [D]

5. [D]Los ángeles al ver
[A7]tal gloria y majestad,
con profunda humil[D]dad
adoran su poder,
[D7]sin ellos merecer
[G]la dicha de gustar
[D]el pan del cielo, hecho man[A7]jar. [D]`,
  },
    // --- SECCIÓN: CANTOS DE Reflexión. Revisado por Muse en 12/12/2026 ---
  {
    id: 175,
    titulo: "ALIANZA DE AMOR",
    autor: "Hermana Glenda",
    categoria: "reflexion, boda",
    tonoOriginal: "C",
    letra: `
En la [C]pobreza o en la [G]riqueza te a[C]mare,
En la [C]salud o en la enferme[F]dad yo te a[G]mare,
En la [Am]tristeza o en la ale[G]gría,
En la [F]tormenta o en la [C]paz,
Ante [Am]todo y sobre todo te a[G]mare.

[F]Tú me a[C]maras, [G]yo te a[Am]mare,
[F]Alianza e[Dm]terna entre [G]tú y yo
[F]Tú me a[C]maras, [G]yo te a[Am]mare,
[F]Hasta que la muerte nos [G]una más.

[C]En las buenas o [G]en las malas te ama[C]re
[C]En el pecado o en la [F]gracia te ama[G]re
[Am]En la noche o [G]en el día
[F]En la fuerza o la debili[C]dad
[Am]Ante todo y sobre [G]todo te amare.

{Tonos finales:}
[F]Hasta que la muerte nos [G]una [F] [G] [C] [Am]Más,
[F]Hasta que la muerte nos [G]una [C]Más,
`
  },
  {
    id: 176,
    titulo: "AMAR ES ENTREGARSE",
    autor: "Víctor M. Rangel",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D]Amar es [A]entregarse [D]olvidándose [A]de si [D] [D7]
[G]Buscando lo que a [D]otros [A]pueda hacer fe[D]liz, [D7]
[G]Buscando lo que a [D]otros [A]pueda hacer fe[D]liz.

Qué lindo es [A]vivir para a[D]mar
Qué grande es [A]tener para [D]dar
[D7]Dar ale[G]gría y felici[D]dad
Darse uno [A]mismo eso es a[D]mar,
[D7]Dar ale[G]gría y felici[D]dad
Darse uno [A]mismo eso es a[D]mar.

[D]Si amas como a [A]ti mismo y te en[D]tregas a los de[A]más [D] [D7]
[G]Verás que no hay ego[D]ísmo que no [A]puedas supe[D]rar, [D7]
[G]Verás que no hay ego[D]ísmo que no [A]puedas supe[D]rar.
`
  },
  {
    id: 177,
    titulo: "AMÉMONOS DE CORAZÓN",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "Em",
    letra: `
A[Em]mémonos de Cora[B7]zón,
No de labios ni de o[Em]ídos. (x2)
[E7] [Am]Para cuando Cristo [Em]venga,
Para cuando Cristo [B7]venga,
Nos encuentre bien u[Em]nidos. (x2)

[Em]Cuantas veces de[B7]bo yo,
[Em]Perdonar al que me ofende? (x2)
[E7] [Am]Setenta veces [Em]siete,
[B7]Setenta veces siete,
[Em]Perdonarás a tu hermano. (x2)

[Em]Ven, acércate [B7]a Jesús,
[Em]Y confiesa tus pecados. (x2)
[E7] [Am]Porque justo es nues[Em]tro Dios,
[B7]Porque justo es nuestro Dios,
[Em]Y fiel para perdonarnos. (x2)
[Em]Mandamiento nue[B7]vo os doy:
[Em]Que os améis unos a otros, (x2)
[E7] [Am]Como yo os he a[Em]mado,
[B7]Como yo os he amado,
[Em]Os améis también vosotros. (x2)
`
  },
  {
    id: 178,
    titulo: "ÁMENSE",
    autor: "Martin Valverde",
    categoria: "reflexion",
    tonoOriginal: "A",
    letra: `
Intro: [A] [Dm] [A] [Dm] [A]

[A]Hoy [C#m]que [F#m]juntos están, [Em7] [A7]
U[D]ní-[C#m]dos [Bm]fren-[A]te a [G]él, en su [E]amor, [E7]
[A] hoy que sus manos juntas [Em7/A]van a seguir
A [F#m]luchar hasta el fi[C#m]nal,
[D]Ámense, quié[Bm]ranse, únan[D]se[E]eeee.

[A] HOY QUE LA TIENES JUNTO A [Em7/A]TI
QUE [D]DIOS YA TE LA HA [Dm7]DADO
[A]AMALA, [F#m]HERMANO, [Bm7]AMALA, [E] [E7]
[A] HOY QUE LA TIENES JUNTO A [Em7/A]TI
QUE [D]DIOS YA TE LA HA [Dm7]DADO
[A]AMALO, [F#m]HERMANA, [Bm7]AMALO, [E] [E7]
ÁMENSE [A]SIEMPRE ASI

[A]Dios los ben[C#m]deci[F#m]rá, [Em7] [A7]
[D]Él los ayu[C#m]dará [Bm]sin fa[A]llar, [G] [E] [E7]
[A]Y aunque este mundo [Em7/A]trate de separar,
[F#m]No podrá, jamás po[C#m]drá,
[D]Tú la [Bm]amas, ella te [D]ama, y los dos [E]aman a Dios.

Hoy que se tienen junto, al fin
Que Dios lo ha consagrado
Ámense, hermanos, ámense
Hoy que el Señor ya los unió
Y su amor se ha consumado
Ámense, que su amor no morirá jamás

HOY QUE LA TIENES...
`
  },
  {
    id: 179,
    titulo: "AQUÍ ESTOY SEÑOR",
    autor: "Eduardo Ortiz Tirado",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
[G] Aquí estoy Señor te oi[Bm]ré,
[C] Cumpliré Jesús tu volun[D]tad,
[G] Aquí estoy Señor y há[Bm]blame,
[C] Tu palabra es mi salva[D]ción.

[G] Aquí estoy Señor escucha[Bm]ré,
[C] Tu mensaje que a todos da[D]ré,
[Em] Corazones muertos salva[Bm]ré,
[C] Y a todos los hombres libra[D]re.

[G] Quiero oír tu voz y ala[Bm]barte,
[Em] Y saber que no es mi cora[Bm]zón,
[C] Y poner mi [D]vida en la [G]tuya, [Em]
[C] Y saber que [D]todo tuyo [G]es. [C] [D]
[G]Quiero oír tu [Bm]voz y alabarte,
[Em]Y saber que no es mi cora[Bm]zón,
[C]Y ponernos [D]todos en tus [G]manos, [Em]
[C]Y saber que [D]el mundo salvo [G]es.

[G]Aquí estoy Señor y [Bm]guíame,
[C]Solo un hombre [Cm]es lo que yo [D]soy,
[Em]Pero tú me quieres y [Bm]me llamas,
[C]Aquí estoy [Cm]Señor, si aquí [D]estoy.
`
  },
  {
    id: 180,
    titulo: "BAUTÍZAME, SEÑOR",
    autor: "Anónimo",
    categoria: "reflexion, aspersion",
    tonoOriginal: "Em",
    letra: `
Bau[Em]tízame Señor, con tu es[B7]píritu,
Bautízame Señor, con tu espíri[Em]tu,
Bau[Em]tízame Señor, con tu es[B7]píritu,
Bautízame, bautízame, Se[Em]ñor. [E7]

Y [Am]déjame sentir el [Em]fuego de tu Amor,
[B7]Aquí en mi corazón, Se[Em]ñor [E7] (x2)

[Em]Renuévame Señor, con tu es[B7]píritu...
[Em]Condúceme Señor, con tu es[B7]píritu...
[Em]Abrázame Señor, con tu es[B7]píritu...
`
  },
  {
    id: 181,
    titulo: "CANTO DE LA PASCUA",
    autor: "Anónimo",
    categoria: "pascua, reflexion",
    tonoOriginal: "D",
    letra: `
Intro: [D] [A] [G] [Em] [A] [D]
[Bm] [A] [G] [F#m] [Em] [F#] [Bm]

[G]Renace la esperanza, la vida surge,
crece el a[D]mor, [G]florece la alegría
en medio del [D]pueblo, pues [F#]Jesús resu[Bm]citó.

[G]El dolor y la muerte
y las injusticias no han de ven[D]cer,
si Jesús re[Bm]sucita, [A]otro ma[Bm]ñana,
[A]pueblo que[Bm]rido, tú [F#]vas a [Bm]ver.

Un [D]canto me llena el corazón
y despierta la alegría en todo mi pueblo,
la muerte no es la última palabra,
y tampoco nuestra historia de sufri[Bm]miento,
[G] Ha resuci[D]tado, [Em] derro[F#m]tó a la [Bm]muerte. [A] [Bm] [A]

El [D]que fue crucificado,
surgió triun[Bm]fante como hombre nuevo,
[G]y su [A]buena no[D]ticia [Em]va a[F#m]cabar con los [Bm]miedos.

Un canto de vida y libertad resuena
en nuestro pecho con gozo y fuerza;
los brazos se ponen a luchar
Creemos que la historia puede ser nueva,
Jesús resucita, su misión nos deja.
Podemos también librar
Un mundo esclavo de sus cadenas;
Con Jesús venceremos opresión y miseria.

Un canto de solidaridad ha nacido
de la pascua y se está escuchando,
Jesús nos invita a caminar
y a luchar todos unidos y a dar la mano;
dar la mano al pobre y al desamparado,
Jesús ha resucitado podemos todos ya ser hermanos,
¡Hay que unir nuestras manos!
Nunca más separados.
`
  },
  {
    id: 182,
    titulo: "CON ESTAS CENIZAS SEÑOR",
    autor: "Lourdes C. Montgomery",
    categoria: "cuaresma, reflexion",
    tonoOriginal: "Dm",
    letra: `
Con [Dm]estas ceniza Se[Bb]ñor.
Renun[Csus4]ciamos al pe[Fsus4]ca[F]do. [A7]
Con [Dm]estas ceniza Se[Bb]ñor,
Nos acer[Csus4]camos [C7] a [F]ti.

[Bb]Arrepen[C/Bb]tidos Se[Am7]ñor, [Dm7]
Cami[Bb]namos [Gm7] hacia [A7]ti.

[Dm]Ten piedad Je[Bb]sús,
[Csus4]Porque somos peca[F]dores.
[Dm]Desde lo hondo Se[Bb]ñor.
[Csus4]Hoy cla[C7]mamos tu per[F]dón.

Con las oraciones Señor,
Buscamos tu rostro.

Con el ayuno Señor,
Se alimenta el espíritu.
`
  },
  {
    id: 183,
    titulo: "CREO EN UN SOLO DIOS",
    autor: "Verbum Panis",
    categoria: "reflexion",
    tonoOriginal: "Em",
    letra: `
[Em]Creo en un solo [C]Dios, [G]Padre omnipo[D]tente,
[Em]creo en un solo [C]Dios, [G]creador de cielo y [D]tierra,
[Em]de todo lo invi[C]sible [G]y de todo lo vi[D]sible,
[Am]creo en un solo [C]Dios, [D]A[Em]mén.

[F#m]Creo en un solo [D]Dios, [A]Nuestro Señor Jesu[E]cristo,
[F#m]creo en un solo [D]Dios, [A]Hijo de Dios, uni[E]génito,
[F#m]nacido del [D]Padre [A]antes del [E]tiempo,
[Bm]creo en un solo [D]Dios, [E]A[F#m]mén

[G#m]Creo en un solo [E]Dios, [B]Espíritu [F#]Santo,
[G#m]creo en un solo [E]Dios [B]vivo y vivifi[F#]cante
[G#m]que procede del [E]Padre, [B]Señor y dador de [F#]vida,
[C#m]Creo en un solo [E]Dios, [F#]A[G#m]mén

[Fm]Creo en un solo [C#]Dios, [G#]Padre omnipo[D#]tente;
[Fm]creo en un solo [C#]Dios, [G#]Nuestro Señor Jesu[D#]cristo;
[Fm]creo en un solo [C#]Dios, [G#]Espíritu [D#]Santo;
[A#m]creo en un solo [C#]Dios, [D#]A[Fm]mén.
Aa[Cm]meen A[C#]meee[D#]eeee[G#]een.
`
  },
  {
    id: 184,
    titulo: "DAME UN NUEVO CORAZÓN",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
[G]Dame un nuevo cora[Am7]zón, Se[D7]ñor,
Un corazón para ado[Bm7]rarte, [Em7]
Un corazón para ser[Am7]virte, [D7]
Dame un nuevo cora[G]zón. [G7]

[Cmaj7]Dulce, como la [D9]miel, [Bm7]Limpio como el cris[Em7]tal
[Am7]Un corazón Se[D7]ñor, como el [G]tuyo.
`
  },
  {
    id: 185,
    titulo: "DENLE AL SEÑOR SUS ALABANZAS",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "F",
    letra: `
[F] Den al Señor sus alabanzas,
[Dm] Denle poder honor y gloria,
[A#] A una voz [Gm]canten un himno al Se[C]ñor. (x2)

[F]En siete días Dios cre[Dm]ó al mundo,
[F]Adán pecó y per[Dm]dió el cielo,
[F]Jesús vino para re[Dm]dimirnos,
[A#]Murió en la cruz y nos sal[C]vó.

Dios dijo a Moisés: haz mi pueblo libre.
Yo seré tu guía, siempre sígueme.
Salidos ya de Egipto y el mar pasado
Cantaron y bailaron, se llenaron de júbilo.

Jesús dijo a Pedro: ven te llamo,
El camino es duro más iré contigo.
Pedro respondió soy un pecador,
Tiró sus redes y hacia el Señor corrió.
Entrégate hermano al Señor Jesús.
Él te ama aunque seas pecador,
Él pagó el precio de tu salvación
Y ahora eres una nueva creación.
`
  },
  {
    id: 186,
    titulo: "DIOS ES FIEL",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "Dm",
    letra: `
[Dm]Dios es [Gm]fiel. Guarda [C7]siempre su [F]alianza
[Bb]Libra al [Gm]pueblo de [Am]toda esclavi[Dm]tud
[D7]Su pa[Gm]labra re[C7]suena en los pro[F]fetas
[Gm]Recla[Dm]mando el [A7]bien y la vir[Dm]tud

[Dm]Pueblo en marcha [Gm]por el de[C7]sierto ar[F]diente
[Bb]Horizon[Gm]tes de [Am]paz y liber[Dm]tad
[D7]Asam[Gm]blea de [C7]Dios eterna [F]fiesta
[Gm]Tierra [Dm]nueva pe[A7]renne here[Dm]dad.

[Dm]Si al mirar hacia [Gm]atrás [C7]somos ten[F]tados
[Bb]De vol[Gm]ver a E[Am]gipto seduc[Dm]tor
[D7]El es[Gm]píritu em[C7]puja con su [F]fuerza
[Gm]A avan[Dm]zar por la [A7]vía del a[Dm]mor.

El maná es un don que el cielo envía
Pero el pan hoy se cuece con sudor
Leche y miel nos dará la tierra nueva
Si el trabajo es fecundo y redentor

Y Jesús nos dará en el calvario
Su lección “hágase su voluntad”
Y su sangre vertida por nosotros
Será el precio de nuestra libertad.
`
  },
  {
    id: 187,
    titulo: "EL ENCUENTRO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "Am",
    letra: `
[Am]Señor, per[A7]mite que te [Dm]hable hoy,
[G] Del dulce encuentro que [C]me cambió,
[F] La hora feliz en que [Am]yo escuché,
[E7] Tus palabras de [Am]Amor.

[Am]Dime cómo pudo su[Dm]ceder,
[G]Si en la voz que el sol vierte al sur[C]gir,
[F]O en la claridad que hace [Am]Vivir,
[E7]O fue en la noche al vol[Am]ver.

[Am]Fue cuando una [Dm]rosa deshojé,
[G]O en la fuente el [C]Agua que bebí,
[F]O fue en el ca[Am]lor del dulce hogar,
[E7]Donde por fin te mi[Am]ré.
`
  },
  
  {
    id: 189,
    titulo: "EL LEÓN DE LA TRIBU DE JUDÁ",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "Em",
    letra: `
El [Em]león de la tribu de Judá,
Jesús ven[Am]ció las cadenas y nos liberó,
[Em]Él es nuestra antorcha de victo[B7]ria.
Nuestra for[Em]taleza en tiempos de flaqueza,
Una [Am]torre en tiempos de guerra,
[Em]¡Oh! La espe[B7]ranza de Is[Em]rael. [B7]

[Em]Resucito hoo, hoo,
[D]Resucito hoo, hoo,
[C]Resucito hoo, hoo ale[B7]luya. (x2)

El león de la tribu...

Venció la [Em]muerte con poder,
Venció la [D]muerte con poder,
Venció la [C]muerte con poder, se levan[B7]tó. (x2)

El león de la tribu...

[Em]Huyen los demonios cuando canta el pueblo,
[D]Huyen los demonios cuando cae el fuego,
[C]Huyen los demonios porque no soportan
La [B7]alabanza al Rey. (x2)

Al [Em]rey Yahvé 3 veces santo,
Al [D]rey Yahvé 3 veces santo,
[C]Vida y canto son solo para [B7]él. (x2)

El león de la tribu...
`
  },
  {
    id: 190,
    titulo: "EL SEÑOR ES MI LUZ",
    autor: "A. Taulé",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
El [G]Señor es mi luz y [C]mi sal[G]vación,
El [Em]Señor es la de[A]fensa de mi [D]vida.
Si el [Bm]Señor es mi [Em]luz, ¿a [C]quién teme[G]ré?
¿[C]Quién me ha[D]rá tem[G]blar?

Una [C]cosa [D]pido al Se[G]ñor, [Em]
Habi[Am]tar por [D7]siempre en su [G]casa,
Gozar [C]de la dul[D]zura del Se[G]ñor [Em]
Contem[C]plando su [Am]rostro [D7]santo.

[C]No me es[D]condas tu [G]rostro Se[Em]ñor
[Am]Buscaré to[D7]do el día tu [G]rostro;
[C]Si mi padre y mi [D]madre me aban[G]donan [Em]
[C]El Se[Am]ñor me re[D7]cogerá.

[C]Oh Se[D]ñor en[G]séñame el ca[Em]mino
[Am]Guíame por la [D7]senda verda[G]dera
[C]Gozaré de la [D]dicha del Se[G]ñor [Em]
[C]En la [Am]tierra de la [D7]vida.
`
  },
  {
    id: 191,
    titulo: "EL SEÑOR ES MI PASTOR",
    autor: "Alejandro Mejía",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D]El Señor es [Bm]mi Pastor,
La [G]vida ha [E]dado por [A]mí.
[D]Yo su voz he [Bm]de escuchar,
Y [G]suyo por [A]siempre se[D]ré.

[D]Yo Soy El Buen Pas[F#m]tor,
[G]Doy la vida a mis o[A]vejas,
[D]Por su nombre yo las [F#m]llamo,
[G]Y con gran [E]Amor me si[A]guen. [Dmaj7]

[D]Yo no soy el merce[F#m]nario,
[G]Que aban[A]dona a las ovejas,
[D]Cuando ve venir al [F#m]lobo,
[G]Que las [E]mata y las dis[A]persa.

[D]Mis ovejas mi voz [F#m]oyen,
[G]Y me [A]siguen por doquiera,
[D]Yo les doy la vida e[F#m]terna,
[G]Ellas [E]no ve[A]rán la muerte.
`
  },
  {
    id: 192,
    titulo: "EN JESÚS PUSE TODA MI ESPERANZA",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
En Je[G]sús puse toda mi espe[Bm]ranza-[A#m]aa-[Am]aa,
Él se [D7]inclinó hacia [G]mí [G7] [C] y es[D7]cucho mi cla[G]mo-o-[Em]or.
[C] Y es[D7]cucho mi cla[G]mor. [C] [D] [G]

Me sa[G]co de la fosa [Bm]fata-[A#m]a-[Am]aa-al,
Del fango [D7]cena[G]go[G7]so,
[C] Asentó mis [D7]pies sobre la [G]ro-o-[Em]ca,
[C] Mis [D7]pasos conso[G]lido. [C] [D] [G]

[G]Puso en mi [Bm]boca un [A#m]canto [Am]nuevo,
[D7]Una alabanza a [G]nues[G7]tro Dios,
[C]Muchos ve[D7]rán y cre[G]e[Em]rán,
[C]Y en Je[D7]sús confia[G]rán. [C] [D] [G]

[G]En ti se [Bm]gocen y [A#m]se [Am]alegren,
[D7]Todos los [G]que te [G7]buscan,
[C]Repitan [D7]sin ce[G]sar: [Em]
[C]¡Qué [D7]grande es nues[G]tro Dios! [C] [D] [G]
`
  },
  {
    id: 194,
    titulo: "GLORIA",
    autor: "Martin Valverde",
    categoria: "reflexion",
    tonoOriginal: "Dm",
    letra: `
[Dm]Gloria, [Dm/C] [Bb]Glooo[A]ria,
[Dm]Gloria, [Dm/C] [Bb]Glooo[A]ria.

A Je[Gm]sús el Se[C]ñor,
Al [F]Cordero de [Dm]Dios.
Al [Gm]nombre sobre [A9]todo [Dm]nombre. [D7]
`
  },
  {
    id: 195,
    titulo: "HIMNO PASCUAL",
    autor: "Alejandro Mejía",
    categoria: "reflexion",
    tonoOriginal: "Dm",
    letra: `
[Dm]Cristo Je[C]sús el cual exis[Am]tía en la forma de [Dm]Dios,
[Dm]No exigió [G]tener la gloria de[C]bida a su divini[E7]dad. [Am]

Se anonadó tomando la forma del siervo de Dios,
Y se asemejó a todos los hombres en su Condición.

[Dm]Haciéndose [Am]hombre [E7]se humi[Am]lló,
[Dm]Se hizo obe[Am]diente [F]hasta mo[E7]rir en la [Am]cruz.

Por eso Dios de modo admirable a Cristo exaltó
Y le otorgó un nombre tan alto que a todo excedió.

Para que así el cosmo entero se centre en Jesús
Él es el Señor que a todos conduce al Padre: AMÉN.
`
  },
  {
    id: 196,
    titulo: "HOY EN ORACIÓN",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "E",
    letra: `
Hoy en ora[E]ción, [A] quiero pregun[E]tar Señor,
[A] quiero escu[E]char tu voz, [A] tus palabras [B]con amor.
[E]Ser como eres tú, [A] servidor de [E]los demás,
[A]dime cómo en [E]qué lugar, [A]te hago [B]falta [E]más. [E7]

[A]Dime Se[B]ñor en qué te [G#m]puedo ser[C#m]vir,
[A]déjame co[B]nocer tu volun[E]tad. [E7]
[A]Dime Se[B]ñor, en ti yo [G#m]quiero vi[C#m]vir,
[A]quiero de [B]ti aprender [E]saber amar.

[E]Hoy quiero se[A]guir, tu ca[E]mino junto al mar,
[A]Tus pala[E]bras, tu ver[A]dad, ser imagen [B]de ti.
[E]Ser como [A]eres tú, servi[E]dor de los demás,
[A]Dime cómo en [E]qué lugar, [A]te hago [B]falta [E]más.
`
  },
  {
    id: 197,
    titulo: "JUNTO A LA CRUZ",
    autor: "Emilio Vicente Matéu",
    categoria: "reflexion",
    tonoOriginal: "Em",
    letra: `
[Em]Cuando el Se[Bm]ñor va a la [C]muerte,
[Am]Junto al Se[C]ñor [D7]estás [G]tú.
[Am]Lloran tus [Em]ojos de madre;
[C]Lloran mi[D]rando a la [Em]Cruz.

[Am]Pero [Em]tú, junto a la cruz,
[B7]Olvidas el [Em7]dolor,
[Am]Y nos [Em]das en tu mirar
La [B7]fuerza del a[Em]mor.

[Em]Virgen que [Bm]sufres y [C]lloras, junto a la [Am]Cruz
[C]Tu do[D7]lor; [G]dime si [Am]ves a los [Em]hombres,
[C]O sólo [D]ves al Se[Em]ñor.

[Em]Ves el do[Bm]lor de los [C]hombres,
[Am]Hombres cla[C]vados en [D7]cruz; [G]
[Am]Hombres que [Em]miran al cielo;
[C]Hombres se[D]dientos de [Em]luz.

[Em]Ves esta [Bm]tierra gas[C]tada,
[Am]En una [C]lucha sin [D7]fin. [G]
[Am]Ves a los [Em]hombres que pasan,
[C]Sin ilu[D]sión de vi[Em]vir.

[Em]Virgen que [Bm]sufres y [C]lloras,
[Am]Junto a la Cruz tu dolor;
[C]Sufres por ver a los [Em]hombres,
[C]No porque [D]muere el Se[Em]ñor.
`
  },
  {
    id: 198,
    titulo: "LA LLAMADA",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
Se[D]ñor, algo nuevo sen[A]tí dentro de [Bm]mí, [F#m]
Y [G]pensé que [Em]yo era tu mo[A]rada,
[G]Cuando en ver[A]dad te cono[D]cí, [Bm]
Pude [G]ver que [Em]Tú me lla[A]mabas.

A ser[D]virte a ti estoy pre[A]destinado,
[Bm]Llegaré hasta [F#m]ti,
[G]Escucharé tu lla[Em]mada,
Ama[A]ré hasta morir. (x2)

[D]Antes nada ve[A]ía pues ciego es[Bm]taba [F#m]
[G]Me inun[Em]dó la fuerza de tu a[A]mor,
[G]Seré fe[A]liz cumpliendo tus pre[D]ceptos, [Bm]
[G]Enseñaré al [Em]mundo el mensaje con ca[A]lor.

A servirte a ti…

[D]Mi corazón no es [A]mío, sino del [Bm]mundo, [F#m]
[G]Lo ofre[Em]cí por Cristo ilusio[A]nado,
[G]El me com[A]pensa cada nuevo [D]día, [Bm]
[G]Está con[Em]migo en cualquier sitio en que es[A]té.

[D]Señor por ti ofre[A]ceré mi [Bm]vida, [F#m]
[G]Canta[Em]ré mi can[A]ción,
[G]Lleva[A]ré mi ale[D]gría [Bm]
[G]Al más o[Em]culto rin[A]cón. (x2)
`
  },
  {
    id: 199,
    titulo: "MISIONERO AMIGO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
Un nuevo [G]día, un [D]nuevo cami[Em]nar,
Un nuevo [C]sol que ilu[Am7]mina cada desper[D]tar,
Con[Em]tigo hoy vuelvo a empe[C]zar,
Cada [Am7]paso que he de encon[D]trar.

A[G]quí estás misio[Em]nero amigo,
Cami[C]nando una vez [Am7]más,
Al [D]lado mío.
A[G]quí en[B7]trego mi cora[Em]zón,
Y otra [C]vez en tus [D]manos Se[G]ñor. [D] (x2)

[G]No importa [D]cuán difícil [Em]es,
[C]El camino [Am7]que yo en Ti con[D]fío,
[Em]Misionero de Amor, me lla[C]mas Señor,
[Am7]Para entregar tu pala[D]bra Hoy.
`
  },
  {
    id: 200,
    titulo: "NADIE TE AMA COMO YO",
    autor: "Martin Valverde",
    categoria: "reflexion",
    tonoOriginal: "C",
    letra: `
[C] Cuánto de espe[Em]rado este mo[Am]mento,
[F] Cuánto he espe[Dm]rado que estu[G]vieras así,
[C] Cuánto he espe[Em]rado que me ha[Am]blaras,
[F] Cuánto he espe[Dm]rado que vi[G]nieras a mí.

[C]Yo sé [Em]bien lo que has vi[Am]vido,
[F]Yo sé [Dm]bien lo que has llo[G]rado,
[C]Yo sé [Em]bien lo que has su[Am]frido,
[F]Pues de tu [Dm]lado, no me he [G]ido.

Pues nadie te [C]ama [G] [Am]yo,
Pues nadie te [F]ama [Dm]como [G]yo,
Mira la [C]cruz esa es [G]mi más grande [Am]prueba,
[F] Nadie te [Dm]ama como [G]yo.

[C]Pues nadie te [G]ama como [Am]yo,
[F]Pues nadie te [Dm]ama como [G]yo,
[C]Mira la [G]cruz fue por ti, fue porque te [Am]amo,
[F]Pues nadie te [Dm]ama como [G]yo.

[C]Yo sé [Em]bien lo que me [Am]dices,
[F]Aunque a [Dm]veces no [G]hablas,
[C]Yo sé [Em]bien lo que tú [Am]sientes,
[F]Aunque [Dm]nunca lo com[G]partas.

[C]Yo a tu [Em]lado he cami[Am]nado,
[F]Junto a [Dm]ti yo siempre he [G]ido,
[C]Aún a [Em]veces te he car[Am]gado,
[F]Yo he sido [Dm]tu mejor a[G]migo.
`
  },
  {
    id: 201,
    titulo: "PERDÓN OH DIOS MÍO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "Em",
    letra: `
Per[Em]dón oh Dios [B7]mío, per[Em]dón e indul[D]gencia,
Per[G]dón y cle[D]mencia, Per[Em]dón y [B7]piedad. [Em]

[Em]Pequé ya mi [B7]alma, su [Em]culpa con[D]fiesa,
[G]Mil veces me [D]pesa de [Em]tanta mal[B7]dad. [Em]

[Em]Mil veces me [B7]pesa, de [Em]haber obsti[D]nado,
[G]Tu pecho ras[D]gado ¡Oh [Em]suma bon[B7]dad! [Em]

[Em]Yo fui quien del [B7]duro ma[Em]dero incle[D]mente,
[G]Te puso pen[D]diente con [Em]vil impie[B7]dad. [Em]

[Em]Por mí en el tor[B7]mento, tu [Em]sangre ver[D]tiste,
[G]Y prenda me [D]diste de a[Em]mor y humil[B7]dad. [Em]

[Em]Y yo en recom[B7]pensa, pe[Em]cado a pe[D]cado,
[G]La copa he lle[D]nado de [Em]ini[B7]quidad. [Em]

[Em]Mas ya arrepen[B7]tido, te [Em]busco llo[D]roso,
[G]¡Oh padre a[D]moroso! ¡Oh [Em]Dios de bon[B7]dad! [Em]
`
  },
  {
    id: 202,
    titulo: "PERDONA A TU PUEBLO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "Em",
    letra: `
Per[Em]dona a tu pueblo Se[B7]ñor,
Perdona a tu [Em]pueblo Per[Am]dóna[B7]le Se[Em]ñor.

[Em]No estés eterna[C]mente eno[D]ja-[G]ado,
No estés eterna[D]mente eno[Em]jado,
Per[B7]dónale Se[Em]ñor.

[Em]Por tus profundas [C]llagas [D]cru[G]eles
[D]Por tus sali[Em]vas y por tus hieles
[B7]Perdónale Se[Em]ñor

[Em]Por tus heridas de [C]pies y [D]ma[G]nos
[D]Por los azotes [Em]tan inhumanos
[B7]Perdónale Se[Em]ñor

[Em]Por los tres clavos que [C]te cla[D]va[G]ron
[D]Por las es[Em]pinas que te punzaron
[B7]Perdónale Se[Em]ñor

[Em]Por las tres horas de [C]ago[D]ní[G]a
[D]En que por [Em]madre diste a María
[B7]Perdónale Se[Em]ñor

[Em]Por la abertura de [C]tu cos[D]ta[G]do
[D]No estés eter[Em]namente enojado
[B7]Perdónale Se[Em]ñor
`
  },
  {
    id: 203,
    titulo: "PESCADOR DE HOMBRES",
    autor: "Cesáreo Gabaráin",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D]Tú [A7] has venido a la o[D]rilla, [D7]
No has bus[G]cado ni a sabios ni a [A]ricos,
Tan solo [D]quieres [A] que yo te [D]siga. [D7]

Se[G]ñor, [A] me has mirado a los [F#m]ojos, [Bm]
Son[G]riendo [A] has dicho mi [D]nombre. [D7]
En la [G]arena [A] he dejado mi [F#m]barca, [Bm]
Junto a [G]ti [A] buscaré otro [D]mar.

[D]Tú sabes bien lo que [A7]tengo, [D] [D7]
[G]En mi barca no hay [A]oro ni plata,
[D]Tan solo [A]redes y mi tra[D]bajo. [D7]

[D]Tú necesitas mis [A7]manos, [D] [D7]
[G]Mi cansancio que [A]otros descanse,
[D]Amor que [A]quiera seguir a[D]mando. [D7]

[D]Tu pescador de otros [A7]mares, [D] [D7]
[G]Ansia eterna de [A]almas que esperan,
[D]Amigo [A]bueno que así me [D]llamas. [D7]
`
  },
  {
    id: 204,
    titulo: "¿QUÉ SERÍA DE MÍ?",
    autor: "Jesús Adrián Romero",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
[G] ¿Qué sería de [D]mí, si no me hubieras [C]alcanzado?
[G] ¿Dónde estaría [D]hoy, si no me hubieras [C]perdonado?

Ten[G]dría un vacío en mi [D]corazón Va[Em]garía sin rumbo,
Sin di[C]rección.

Si no [G]fuera por tu [D]gracia y por tu [C]Amor. (x2)

Se[Am]ría como un pájaro [Em]herido,
Que se muere en el [D]suelo,
Se[Am]ría como un siervo que [Em]brama,
Por agua en un de[D]sierto.

Si no [C]fuera por tu [D]gracia y por tu [Em]Amor.
Si no [C]fuera por tu [D]gracia y por tu [G]Amor.
`
  },
  {
    id: 205,
    titulo: "QUE VIVA MI CRISTO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "E",
    letra: `
Que [E]viva mi Cristo, que viva mi [B7]rey
¡Que im[A]pere do[E]quiera triun[B7]fante su [E]ley!
¡Viva Cristo [B7]rey! ¡Viva Cristo [E]rey!

Mexi[E]canos un padre [A]tenemos,
Que nos [B7]dio de la patria la uni[E]ón,
A ese [E7]padre gozoso can[A]te[Am]mos,
Empu[E]ñando con [B7]fe su pen[E]dón.

El formó con voz hacedora,
cuanto existe debajo del sol,
De la inercia y la nada incolora,
formó luz en candente arrebol.

Nuestra Patria, la Patria querida,
que arrulló nuestra cuna al nacer,
A Él le debe cuanto es en la vida,
sobre todo el que sepa creer.

Del Anáhuac inculto y sangriento,
en arranque sublime de amor,
formó un pueblo, al calor de su aliento,
que lo aclame con fe y con valor.

Su realeza proclame doquiera,
este pueblo que en el Tepeyac,
tiene enhiesta su blanca bandera,
a sus padres la rica heredad.

En vano que cruel enemigo,
nuestro Cristo pretende humillar,
de este rey llevarán el castigo,
los que intenten su nombre ultrajar.
`
  },
  {
    id: 206,
    titulo: "QUISIERA SER TU CRUZ",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
[G] Quisiera ser puen[Bm]te de amor,
Donde [Em]tú y el hombre se encon[C]traran,
Y darlo [D]todo hasta la [G]cruz,
Pa[G7]ra que el mundo en[C]tienda [D]cuanto lo [C]amas. [G]

[G]Quisiera ser [Bm]fuente de paz,
[Em]Donde aquél que [C]busca te encontrara,
[D]Tomar del [G]hombre su dolor,
[G7]Para que por tu a[C]mor se [D]vuelva [C]gracia.[G]

[C] Quisiera [D]ser tu [Bm]cruz,
Quisiera [Em]ser tu cruz,
[C] Donde tu [D]corazón ar[G]diera,
Y se a[F]briera para a[D]mar,
[Em] Donde [F]sólo quede de [C]mí tu [D]volun[C]taaad. [G]

Quisiera ser fuente de luz,
Que en La duda te transparentara,
Para que en la obscuridad,
El hombre siempre encuentre tu mirada.

Quisiera ser tu corazón,
Donde brote el agua y el espíritu,
Donde se pueda lavar,
Toda nuestra impureza y egoísmo.
`
  },
  {
    id: 207,
    titulo: "RENUÉVAME",
    autor: "Marcos Witt",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
Re[D]nuéva[G]me, [A] Señor Je[D]sús,
[G] Ya no [Em]quiero ser i[A]gual.

[D]Renuéva[G]me, [A]Señor Je[D]sús,
[G]Pon en [Em]mí tu cora[A]zón.

Porque [D]todo lo que [A]hay den[Bm]tro de [F#m]mí,
[G] Ne[Em]cesita ser cam[A]biado Señor.
Porque [D]todo lo que [A]hay dentro de [Bm]mi Cora[F#m]zón,
[G] ne[A]cesita más de [D]ti. [A]
Porque [D]todo lo que [A]hay den[Bm]tro de [F#m]mí,
[G] Ne[Em]cesita ser cam[A]biado Señor.
Porque [D]todo lo que [A]hay dentro de [Bm]mi Cora[F#m]zón,
[G] ne[A]cesita más de [D]ti. [Bm]
[G] ne[A]cesita más de [D]ti.
`
  },
  {
    id: 208,
    titulo: "RESUCITÓ",
    autor: "Kiko Argüello",
    categoria: "salida",
    tonoOriginal: "Em",
    letra: `
Resu[Em]cito, Resu[D]cito, Resu[C]cito, Alelu[B7]ya,
Alelu[Em]ya, Alelu[D]ya, Alelu[C]ya, resuci[B7]to.

La [Em]muerte. ¿Dónde está la [D]muerte?
¿Dónde está mi [C]muerte?
¿Dónde es su vic[B7]toria?

Gracias, sean [D]dadas al Padre,
[C]Que nos pasó a su reino,
[B7]Donde se vive de Amor,

Alegría, ale[D]gría hermanos,
[C]Que si hoy nos queremos.
[B7]Es que resucitó.

Si con él morimos,
Con él vivimos,
Con él cantamos,
Aleluya.
`
  },
  {
    id: 209,
    titulo: "SACERDOTE PARA SIEMPRE",
    autor: "Jésed",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
Porque [G]eres la razón de mi [D]vida
Mi [C]fuerza con[D]suelo y ale[G]gría
Porque [C]eres el amor que yo so[G]ñé
Y sin [Em]Ti estoy perdido y nada [D]soy.

Aquí es[G]toy Señor toma mi [D]vida
Sacer[C]dote para [D]siempre quiero [G]ser
Aquí estoy Señor toma mi [D]vida
Sacer[C]dote para [D]siempre quiero [Em]ser. [A] [C] [D]

Al pos[G]trarme en tu presencia estoy tem[D]blando
Con[C]sciente de mi [D]nada y peque[G]ñez
Y al levantarme con tu Espíritu Di[D]vino
Tu [C]siervo consa[D]grado yo se[Em]ré [D]
Mi [G]vida como santo reli[D]cario
Tu pre[C]sencia a los [D]hombres lleva[G]rá
Y en mis [C]manos, tus manos los bendeci[G]rán
Y en [Em]mí, tu corazón los ama[D]rá

De tu amor estoy sediento oh Señor
En ti todo lo encuentro y soy feliz
Y en mi pecho tu palabra incontenible
Con su fuego al mundo entero abrazaré
Y no importan ya las dudas y el temor
Con tu amor todo lo puedo y venceré
Y no importa lo que venga si a mi lado
Paso a paso contigo contaré

Tú eres [G]digno de ser prefe[D]rido,
A[C]mado y ser[D]vido sobre [G]todo oh Señor
Aquí es[G]toy Señor toma mi [D]vida
Sacer[C]dote para [D]siempre quiero [Em]ser [A] [C] [D]
`
  },
  {
    id: 211,
    titulo: "SI CONOCIERAS EL DON DE DIOS",
    autor: "Hermana Glenda",
    categoria: "reflexion",
    tonoOriginal: "C",
    letra: `
Si cono[C]cieras como te amo,
Si cono[Em]cieras como te amo,
Deja[F]rías de vivir sin [G]Amor.

[C]Si conocieras como te amo,
[Em]Si conocieras como te amo,
[F]Dejarías de men[G]digar cualquier amor.

Si cono[Am]cieras como te [Em]amo, como te [F]amo,
Se[G]rías más fe[C]liz.

[C]Si conocieras como te busco, (x2)
[Em]Dejarías que te alcanzara mi voz.
[F]Si conocieras como te busco, (x2)
[G]Dejarías que te hablara al corazón.
Si conocieras como te busco, como te busco.
Escucharías mi voz.

Si conocieras como te sueño, (x2)
Me preguntarías lo que espero de ti.
Si conocieras como te sueño, (x2)
Buscarías lo que he pensado para ti.

Si conocieras, como te sueño, como te sueño,
Pensarías más en mí.
`
  },
  {
    id: 212,
    titulo: "SI YO NO TENGO AMOR",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "E",
    letra: `
Si [E]yo no tengo A[C#m]mor, yo [F#m]nada [F#7]soy Se[B]ñor,
Si [E]yo no tengo A[C#m]mor, yo [F#m]nada [B7]soy Se[E]ñor.

El [E]Amor es compren[G#m]sivo, el [A]Amor es servi[E]cial,
El [A]Amor no tiene en[F#m]vidia, el [A]Amor no busca el [B7]mal.

[E]El Amor nunca se i[G#m]rrita, [A]el Amor no es descor[E]tés,
[A]El Amor no es ego[F#m]ísta, [A]el Amor nunca es do[B7]blez.

El Amor disculpa todo, El Amor es caridad,
No se alegra de lo injusto, Sólo goza en la verdad.

Nuestra fe, nuestra esperanza,
Frente a Dios terminarán,
El Amor es algo eterno, Nunca, nunca pasará.
`
  },
  {
    id: 213,
    titulo: "SUMÉRGEME",
    autor: "Jesús Adrián Romero",
    categoria: "reflexion",
    tonoOriginal: "A",
    letra: `
Can[A]sado del camino,
Se[C#m]diento de ti.
Un de[D]sierto he cruzado,
Sin [Bm]fuerzas he quedado, [E]vengo a ti.

[A]Luché como un soldado, [C#m]Y a veces sufrí,
[D]Y aunque la lucha he ganado, [Bm]mi armadura he desgas[E]tado, Vengo a ti.

Su[A]mérgeme,
En el río de tu Es[C#m]píritu,
Nece[D]sito refrescar,
Este [Bm]seco corazón,
Se[E]diento de ti.
`
  },
  {
    id: 214,
    titulo: "TAN CERCA DE MÍ",
    autor: "Cesáreo Gabaráin",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D]Tan [A]cerca de [D]mí, [Am] [D7]
[G]Tan [E]cerca de [A]mí,
[D]Que hasta le [D7]puedo to[G]car, [Gm]
Je[D]sús es[A]tá a[D]quí.

Mí[D]ralo a tu [A]lado por la [D]calle, [D7]
Ca[G]minando en[A]tre la multi[D]tud,
[G]Muchos ciegos [A]van [F#m]sin quererlo [Bm]ver,
[Em]Llenos de ce[E]guera espiri[A]tual. [A*]

[D]Le hablaré muy [A]quedo al o[D]ído, [D7]
[G]Le diré las [A]cosas que hay en [D]mí,
[G]Y que [A]solo a [F#m]Él, le interesa[Bm]rán,
[Em]Él es un a[E]migo para [A]mí.

No busquéis a Cristo en lo alto,
Ni le busques en la oscuridad,
Muy dentro de ti, en tu corazón,
Puedes adorar a tu Señor.
`
  },
  {
    id: 215,
    titulo: "TESTIGO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
Un [D]día como [A]hoy que me lla[Bm]maste,
A se[G]guir cami[E]nando tras de [A]ti,
Y al mi[G]rarte yo a los [A]ojos,
Deci[F#m]dí decirte [Bm]sí,
Y en mi [G]corazón,
Una [E]paz pusiste [A]Tú.

[D]Buscando por las [A]calles y ve[Bm]redas,
[G]A esa gente que una [E]vez rezó con[A]migo,
[G]Y al gri[A]tarles se olvidaron, [F#m]se olvida[Bm]ron de ti,
[G]Se olvidaron de [E]ese Cristo que vi[A]ví.

[G] Yo quiero [A]ser testigo [D]del Amor de [Bm]Dios,
[G] Buscar con[A]tigo la ver[D]dad, [D7]
[G] Ser en el [A]mundo
Instru[F#m]mento de tu [Bm]paz,
Y hacia [G]ti Señor, cami[A]nar. (x2)

De ahora en adelante he comprendido,
Que en las cruces, que se cargan estás Tú,
Que moriste perdonado,
Diste la vida por mí,
No te olvidaré, hoy he vuelto a sonreír.
`
  },
  {
    id: 216,
    titulo: "TRANSFÓRMAME",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D]Señor tu gusano sueña ser mari[Em]posa,
[A7] Ya no quiero arras[D]trarme,
[A7] Tengo ansias de [D]volar.

[D]Busco tu rostro, ardo en de[Em]seos,
De contem[A7]plarte, Suelta ya mis ca[D]denas,
[A7]Hazme sentir tú Ver[D]dad.

Trans[Em]fórmame, [A7] y reina en mi [D]vida,
Mi [Em]Dios y Señor [A7] conviérteme a [D]ti,
Trans[Em]fórmame [A7] y quema mis [D]alas,
Que [Em]ya no viva yo, [A7] que tú vivas en [D]mí.

Ser como vela, juntar mi llama, junto a la tuya,
Que se funda en una, para más claridad.
Ser como río a donde caiga, agua del cielo,
Sin que nadie nos pueda, dividir ni separar.
`
  },
  {
    id: 217,
    titulo: "TÚ ESTÁS AQUÍ",
    autor: "Jesús Adrián Romero",
    categoria: "reflexion",
    tonoOriginal: "E",
    letra: `
Aunque mis [E]ojos, no te puedan [C#m]ver,
Te puedo sen[A]tir, sé que estás [E]aquí.
Aunque mis [E]manos, no pueden to[C#m]car,
Tu rostro Se[A]ñor, sé que estás [E]aquí. [B]

Mi cora[C#m]zón, puede sen[A]tir Tú presencia,
[E]Tú estás aquí, [B]Tú estás aquí.
[C#m]Puedo sentir [A]tu majestad,
Tú estás [E]aquí, Tú estás [B]aquí.

Mi corazón, puede mirar Tu hermosura,
Tú estás aquí. (x2)
Puedo sentir, Tu gran Amor, Tú está aquí. (x2)
`
  },
  {
    id: 218,
    titulo: "TU ME TRANSFORMAS",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D] Si no soy capaz de dar mi [A]vida por amor,
[Bm] si no puedo yo entregarme [F#m]todo a los demás,
[G] si al abrir los [A]labios no pre[D]dico la ver[Bm]dad,
[G] soy hoja en el viento nada [A]soy.

[D]Si no puedo a[A]mar más que a mi propio corazón,
[Bm]si no entiendo [A]pleno la palabra caridad,
[D]si cuando he ca[A]ído no hago nada por cambiar,
[Bm]soy grano de a[A]rena nada soy.

Tú me trans[D]formas Señor, a cada ins[A]tante,
por ti yo [Bm]puedo cambiar, para sal[A]varme,
dame tu [D]mano y veraz, dame espe[A]ranza,
como la [Bm]lluvia a la flor, tú me haces [A]falta,
soy otro [G]yo, ya lo [A]ves, tengo un [D]nuevo [A]cora[Bm]zón,
tú [G]tienes tantas [A]formas de [D]amar.

Ahora junto a ti, yo venzo al odio con perdón,
soy fermento nuevo de una gran masa de pan,
sé que has operado el cambio en mi alma para amar,
gracias por amarme, tuyo soy.

Ahora sé que debo amar más al pecador,
que el cielo se gana día a día en los demás,
que yo he de salvarme con mi gran comunidad,
que puedo entregarme tuyo soy.
`
  },
  {
    id: 219,
    titulo: "TU REINARÁS",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "E",
    letra: `
Tú rei[E]narás este el grito,
Que ardiente ex[A]hala nuestra [B7]fe,
Tu rei[E]narás oh Rey Bendito,
Pues tú di[F#]jiste rei[B]naré.

[E]Reine Jesús por [B7]siempre,
Reine su cora[E]zón en nuestra patria,
En [E7]nuestro [A]suelo es de [E]María [F#]la [B7]nación.
En nuestra [A]patria en nuestro [E]suelo,
Es de [B7]María la [E]nación.

[E]¡Tú reinarás! Dulce es[A]peranza [B7]
[E]que al alma llena de pla[F#]cer. [B]
[E]Habrá por fin paz y bo[A]nanza, [B7]
[E]felicidad habrá por do[F#]quier. [B]

[E]¡Tú reinarás! Dicho[A]sa era, [B7]
[E]dichoso pueblo con tal [F#]Rey; [B]
[E]será tu cruz nuestra ban[A]dera, [B7]
[E]Tu amor será la nuestra [F#]ley. [B]

[E]¡Tú reinarás! Toda la [A]vida, [B7]
[E]trabajaremos con gran [F#]fe, [B]
[E]en realizar y ver cum[A]plida, [B7]
[E]la gran promesa: ¡Reina[F#]ré! [B]

¡Tú reinarás! Reina ya ahora,
en esta casa y población;
Ten compasión del que te implora,
y acude a Ti en la aflicción.
`
  },
  {
    id: 220,
    titulo: "TU SEÑOR",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
Tú Se[G]ñor, sabes [D]bien,
Lo que [C]yo tengo guar[D]dado en mi inte[G]rior, [G7]
Todo a[C]quello que me a[D]turde,
Lo que [G]no puedo cam[Em]biar,
Esas [C]cosas que no [D]dejan cami[G]nar.

[G]Tú Señor, [D]hasta hoy,
[C]Me has seguido en cada [D]paso de mi [G]vida, [G7]
[C]Y me has dado grandes [D]cosas,
[G]Que no puedo olvi[Em]dar,
[C]Los momentos que en mi [D]vida queda[G]rán.

[G7] Por eso, [C]ven Señor Je[D]sús,
Que te [G]quiero hoy de[Em]cir
Que mis [C]ojos se han a[D]bierto
Y que sin [G]ti no puedo [G7]más seguir.
[C]Ven Señor Je[D]sús,
Que ahora [G]tengo el cora[Em]zón
En un [C]grito que te [D]pide tu a[G]mor.
`
  },
  {
    id: 221,
    titulo: "TÚ Y YO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D] Cuánto he querido yo a[F#m]marte Jesús,
Como me [G]amas tú a [A]mí.
[D] En todo momento he que[F#m]rido Jesús,
Que me son[G]rías y me hagas muy fe[A]liz.

[G]Tú y Yo,
Siempre a[A]delante, hasta el fi[F#m]nal,
Tú y yo sin sepa[Bm]rarnos,
Cada mo[G]mento pienso en ti un poco [A]más. (x2)
Un poco [D]más.

[D]Hoy volveré a recor[F#m]darte Jesús,
[G]Te sentiré [A]dentro de mí, te cantaré.
[D]Porque tú me has transfor[F#m]mado Jesús,
[G]Me has ayudado a perdo[A]nar a los demás.
`
  },
  {
    id: 222,
    titulo: "UN DÍA CAMINABA",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "C",
    letra: `
Un día cami[C]naba, muy triste por a[Am]hí Señor,
Mi corazón gri[Dm]taba, ya no quiero vi[G7]vir así.
Sintiendo mil tris[C]tezas, oí hablar de [Am]ti Jesús,
Decían que me a[Dm]mabas,
Que habías muerto por [G7]mí en la cruz.

Lloré en ese mo[C]mento, al recordar el [Am]tiempo,
Ese tiempo que per[Dm]dí sin saber de [G7]ti.

Y aquí es[C]tá mi vida y mi [Am]voz, para can[Dm]tar,
Para ala[G7]barte Señor,
Y aquí es[C]tán mis ansias de a[Am]mar,
De vi[Dm]vir y de perdo[G7]nar.
`
  },
  {
    id: 223,
    titulo: "UNA ALIANZA DE AMOR",
    autor: "Eduardo Ortiz Tirado",
    categoria: "reflexion, boda",
    tonoOriginal: "E",
    letra: `
Una a[E]lianza los dos,
Una a[B]lianza de amor,
Una a[C#m]lianza de fe y de es[A]peran[B]za,
Una a[E]lianza, Señor,
Hoy que[B]remos en ti empe[C#m]zar,
Y ya [A]nunca [B]termi[E]nar. [E7]

[A] Es la res[B]puesta de un cora[G#m]zón, [C#m]
Que has for[A]mado [B]Tú,
Que has u[E]nido [E7]Tú,
[A] Es vida [B]nueva que [G#m]nace [C#m]hoy,
Y que [A]sólo en Ti se puede vi[B7]vir.

[E]Una alianza los dos,
[B]Una alianza de amor,
[C#m]Una alianza de fe y de es[A]peran[B]za,
[E]Una alianza, Señor,
[B]Hoy queremos en Ti empe[C#m]zar,
[A]Y ya [B]nunca termi[E]nar. [E7]

[A]Es darte [B]gracias porque tu a[G#m]mor, [C#m]
[A]Hoy po[B]demos ver,
[E]En no[E7]sotros dos,
[A]Ver el fu[B]turo con ilu[G#m]sión, [C#m]
[A]Y saber que nunca nos falla[B7]rás.
`
  },
  {
    id: 224,
    titulo: "UNA VEZ MÁS REZARÉ",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "C",
    letra: `
Una [C]vez más rezaré,
De ro[G]dillas me pondré,
Puede [F]ser que una vez [G]más Él me per[C]done. [G]

[C]Le diré que soy hu[G]mano,
que pequé, que lucho en [F]vano,
[G]Puede ser que una vez [C]más Él me perdone.

Para un [C]Dios que cono[G]ció,
La tenta[Am]ción, del a[Em]migo la trai[F]ción,
Yo no [Dm]dudo me per[G]dones Dios Amigo. (x2)

[C]Yo vi Su[G]frir a mi her[F]mano,
y no le ten[G]dí la mano,
[G]Puede ser que una vez [C]más Él me per[G]done.
[C]Lo vi solo y desahu[G]ciado,
y yo de [F]brazos cruzados,
[G]Puede ser que una vez [C]más Él me per[G]done.
`
  },
  {
    id: 225,
    titulo: "VASO NUEVO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D]Gracias quiero darte,
Por [G]a[A]marme,
[G]Gracias quiero [Gm]darte, Yo a [D]ti Señor.
[D]Hoy soy fe[D7]liz,
[G]Porque te cono[Gm]cí,
[D]Gracias por a[A]marme a mí tam[D]bién.

Yo quiero [D]ser,
Se[D7]ñor a[Em]mado, como el [G]barro,
En las manos [A] del alfa[D]rero
Toma mi vida, [D7] y hazla de [G]nuevo, [Gm]
Yo quiero [D]ser, yo quiero [A7]ser,
Un vaso [D]nuevo.

[D]Te conocí y te a[G]me-[A]e,
[G]Te pedí per[Gm]dón y me escu[D]chaste.
Hoy soy fe[D7]liz, por[G]que te cono[Gm]cí,
[D]Gracias por a[A7]marme a mí tam[D]bién.
`
  },
  {
    id: 226,
    titulo: "VEN PRONTO SEÑOR",
    autor: "Emilio Vicente Matéu",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
Que los [G]cielos [D7]lluevan al [G]justo,
Que la [Em]tierra [G7]brote al salva[C]dor, [E7]
[Am]Que nos ilumine el [D]sol de la jus[Em]ticia, [G]
[D]¡Ven [D7]pronto Se[G]ñor!

¡[G7]Oh [C]Señor [G]Pastor de la [A7]casa de Is[D]rael,
[D7]Ven a resca[Em]tarnos por el po[Bm]der
[A7]De tu [D]Brazo! [D7]

[G7]¡Oh sabi[C]duría, sa[G]lida de la [A7]boca del [D]Padre,
[D7]Ven a en[Em]señarnos el ca[Bm]mino de sa[A7]lud! [D] [D7]
`
  },
  {
    id: 227,
    titulo: "VEN SALVADOR",
    autor: "Carmelo Erdozain",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
[G]Ven salvador, [Em]ven [C]sin tar[D]dar,
Danos tu [D7]gracia y tu [G]paz.
[G]Ven salvador, [Em]ven [C]sin tar[D]dar,
Danos tu [D7]fuerza y ver[Em]dad.

Nos [Em]diste tu palabra,
Es [B]firme nuestra es[B7]pe[Em]era,
[G]Iremos tras tus huellas,
Sa[D]bemos que ven[Em]drás,
[B]Ven, [B7]ven Señor Je[Em]sús. [D7]

[Em]Los hombres de mi pueblo, [B]Esperan que [B7]tú ven[Em]gas,
[G]Que se abran horizontes, [D]Por donde cami[Em]nar:
[B]Ven, [B7]ven Señor Je[Em]sús.
`
  },
  {
    id: 228,
    titulo: "VEN SEÑOR JESÚS",
    autor: "Hermana Glenda",
    categoria: "reflexion",
    tonoOriginal: "C",
    letra: `
Ven Señor Je[C]sús porque sin [G]ti,
Ya no hay pai[Am]saje, [G]ven Señor Je[F]sús,
Porque sin [Dm]ti no hay melo[G]día.

[C]Ven Señor Jesús [G]porque sin ti,
[Am]No encuentro [G]paz, nada,
[F]Sin ti ya mis [Dm]ojos no [G]brillan.

[Am]La vida es [Em]poca cosa sin [F]ti,
[C]Sin ti, sin [Dm]ti, sin ti,
[G] La vida es poca [C]cosa. [G] [Am]

[G]Ven Señor Je[F]sús, ven pronto a mi [Dm]vida, [G]
[G7]Ven pronto Se[C]ñor, ven [G]pronto, [Am]

Porque sin [C]ti, ya no [G]quiero la [Am]vida,
Ya no [G]Canto con [F]alma, ya mis [Dm]manos no [G]sirven,
Ya no es[G7]cucho la[C]tidos, ya no a[G]brazo con
[Am]Fuerza, mi cora[G]zón no se en[F]sancha, mi
Son[Dm]risa no es [G]plena.
Y [G7]todo sin [C]ti, nada [G]vale la [Am]pena,
[G]Porque sin [F]ti, ya no [Dm]me llena [G]nada
[G7]Porque sin [C]ti, todo [E]suena va[Am]cíiio [G]
Sin [F]ti, todo me [Dm]deja tris[G]teza.

[C]Porque sin ti ya no re[G]spiro hondo,
[Am]Porque sin ti [G]todo me cansa,
[F]Porque sin ti me falta [Dm]todo y me [G]sobra,
Todo, todo sin ti, sin ti...

[G]Ven Señor Je[F]sús, ven pronto a mi [Dm]vida, [G]
[G7]Ven pronto Se[C]ñor, ven [G]pronto, [Am]
[G]Porque sin [F]ti no me importa mi [Dm]hermano,
[G]No me importa el que [G7]sufre, porque sin [C]ti,
Mi corazón es de [G]piedra, a [Am]quien todo,
Resbala, acostum[F]brada a los pobres,
Acomo[Dm]dada en su casa, sin ju[G]garse la vida,
Sin gas[G7]tarla por nada,
Sin gastarla por nada.
Ven Señor Jesús, ven pronto a mi vida
Ven pronto Señor, ven pronto...huuuu
`
  },
  {
    id: 229,
    titulo: "YO TE BUSCO",
    autor: "Marcos Witt",
    categoria: "reflexion",
    tonoOriginal: "D",
    letra: `
[D]Yo te [G]busco, [D](x2) con fuego [G]en mi cora[D]zón.
[D]Yo te [G]busco, [D](x2) recibe [G]mi adora[D]ción.

Te [A]an[G]helo, te ne[Bm]ce[A]sito, te [G]amo,
[Em]Más que a mi [D]ser.
`
  },
  {
    id: 458,
    titulo: "ESTA ES LA LUZ DE CRISTO",
    autor: "Anónimo",
    categoria: "reflexion",
    tonoOriginal: "A",
    letra: `
[A]Esta es la luz de Cristo,
[D]Yo la haré bri[A]llar, (x2)
Brilla[D]rá, Brilla[A]rá, [E]sin ce[A]sar. (x2)

Entre mis hermanos...
Entre mi familia...
Entre mis amigos...
`
  },
  {
    id: 459,
    titulo: "LA PUERTA DE LA FE",
    autor: "Jésed",
    categoria: "reflexion",
    tonoOriginal: "E",
    letra: `
Intro: [E]

1) Es [A/E*]una vi[E]sión,
un nuevo [G#m7]cono[C#m7]cimiento
el [C#m+6]fruto [C#m]de un gran [A9]encuentro
[A9+6] es nacer de lo [B]alto.

Es [A/E]contempla[E]ción
que nos cambia la [G#m7]vida y las [C#m7]obras
que nos [C#m+6]llena de [C#m]luz y de [A9]fuerza
[A9+6] ¡Es un nuevo [B]aliento!

Es la [A9]fe que Cristo nos [E/B]da
es un [A]don que viene del [B6/G#]cielo
[A9+6]ver la creación con los [C#m9]ojos de su Crea[B]dor
La [A]Puerta [F#m7/C#]de la [D9]Fe cru [B+4] [E]zaremos
¡Así conoc[G#m7]eremos al [C#m9]Padre
Así seremos uno con [A]Cristo,
el Pa[F#m+4]ráclito nos inspira[B]rá!
nuestra [A]fe es [A/F#]nuestra vic[E]toria.

[E] [E/G#]

Es conversión,
es volver a los brazos del Padre
renovar nuestro amor como hijos
regresar al camino.

Es revelación
y semilla de sabiduría
de ella brota una nueva alegría
¡Sabernos salvados!

{CORO 2}

Es la fe que Cristo nos da
es un don que viene del cielo
ver la creación con los ojos de su Creador

La Puerta de la Fe cruzaremos
¡Así conoceremos al Padre

Así seremos uno con Cristo,
el Paráclito nos inspirará!
La Puerta de la Fe cruzaremos
buscando en nuestra vida el destino
en unidad con toda la Iglesia:
resucitar con Cristo Jesús.
nuestra fe es nuestra victoria.

[E] [G#m7] [A] [Am7]

3) Es invitación
a anunciar por el mundo esta dicha
proclamar esta buena noticia
por toda la Tierra
Es fecundidad
en la vida de quienes creemos
pues así damos hoy testimonio
amando con obras
`
  },
  {
    id: 460,
    titulo: "POSTRADO ANTE LA CRUZ",
    autor: "Joaquín Madurga",
    categoria: "reflexion",
    tonoOriginal: "Em",
    letra: `
Pos[Em]trado ante la cruz en la que has [G]mue-[B7]er-[Em]to,
[G]Y a la que yo te he condena-[D]a-[G]do,
[D]Solo puedo decirte que lo [D]sie-ento,
[B7]Solo puedo decirte que hoy te a-a-mo.

[Em]Y te pido perdón por mis e[G]rro-[B7]o-[Em]res,
[G]Y te pido perdón por mis peca-[D]a-[G]dos,
Per[D]dóname Señor, hoy me arre[G]pie-[D]en-[G]to,
Per[B7]dóname mi Dios crucifi[Em]ca-[B7]a-[Em]do.

[Em]Yo he cargado de espinas tu ca[G]be-[B7]e-[Em]aza,
[G]Cuando he vuelto la espalda a mis herma-[D]a-[G]nos
[D]Yo he llenado tu cuerpo de tor[D]me-en-tos
[B7]Cuando algún semejante he desprecia-a-do.

[Em]Y yo clavo en la cruz tus manos [G]y [B7]tus [Em]pies,
[G]Siempre que a mis amigos yo defra-[D]a-[G]udo
Per[D]dóname Señor, hoy me arre[G]pie-[D]en-[G]to,
Per[B7]dóname mi Dios crucifi[Em]ca-[B7]a-[Em]do.

[Em]Yo he colmado tu faz de sufri[G]mi-[B7]en-[Em]tos,
[G]cuando he visto injusticias y he calla-[D]a-[G]do;
[D]yo he sembrado tu alma de amar[D]gu-u-ra
[B7]al fingir siempre ser un buen cristia-a-no.

[Em]Yo atravieso tu pecho con la [G]la-[B7]an-[Em]za,
[G]Siempre que espero amor y yo no a-[D]a-[G]mo,
Per[D]dóname Señor, hoy me arre[G]pie-[D]en-[G]to,
Per[B7]dóname mi Dios crucifi[Em]ca-[B7]a-[Em]do.
`
  },
  {
    id: 461,
    titulo: "QUÉDATE JUNTO A NOSOTROS",
    autor: "E. Vicente Mateu",
    categoria: "reflexion",
    tonoOriginal: "A",
    letra: `
Qué[A]date junto a no[D]so[A]tros,
Que la [D]tar[A]de está ca[D]yen[A]do;
Pues sin [A]ti a nuestro [D]la[A]do,
Nada hay [Bm]justo, nada hay [E7]bue[A]no.

Cami[A]namos [F#m]solos por [D]nuestro ca[A]mi[E]no,
[E]Cuando vemos [C#m]a la ve[E]ra un pere[D]gri[A]no,
Nuestros ojos, [A7]ciegos de tanto pe[D]nar,
Se nos llenan de [A]vida, [E7] se nos llenan de [A]paz.

Buen amigo, quédate a nuestro lado,
Pues el día ya sin luces se ha quedado;
Con nosotros quédate para cenar,
Y comparte mi mesa y comparte mi pan.

Tus palabras fueron la luz de mi espera
Y nos diste una fe más verdadera;
Al sentarnos junto a ti para cenar,
Conocimos quién eras al partirnos el pan.
`
  },
  {
    id: 462,
    titulo: "RESUCITÓ EL SEÑOR",
    autor: "P. Cristóbal Fones",
    categoria: "reflexion",
    tonoOriginal: "G",
    letra: `
Cristo, el Señor, resucitó; su amor fue más fuerte
que la muerte.

[G] [C*] [G] [C*] [G] [C*] [G] [C*]

[Am7] La Iglesia [D4]canta de ale[G]gría, [C*]
[Am7] los pobres [C]saltan de con[D(I-0-2)]tentos.
[Em] Encuentran [D]paz los perseguidos;
[C] consuelo y per[D(I-0-2)]dón los peca[G]dores. [C]

[G] Cristo, el Se[C*]ñor, resucitó;
[G] su amor fue más [C*]fuerte que la muer[G]te. [C*]
[G] Cristo, el Se[C*]ñor, resucitó;
[G] su amor fue más [C]fuerte [D]que la muer[G]te. [C]

[C-Em7/B]

[Am7] Se alegran por [D4]fin los olvi[G]dados, [C]
[Am7] se ponen de [C]pie los humi[D(I-0-2)]llados;
[Em] los pobres se [D(I-0-2)]sientan a la mesa,
[C] encuentran lu[D(I-0-2)]gar los poster[G]gados. [C]

[G] Cristo, el Se[C*]ñor, resucitó;
[G] su amor fue más [C*]fuerte que la muer[G]te. [C*]
[G] Cristo, el Se[C*]ñor, resucitó;
[G] su amor fue más [C]fuerte [D]que la muer[G]te. [C]

[Bm] Jesús, el Se[C]ñor crucifi[G]cado
vive glo[Am7]rioso para [D(I-0-2)]siempre.
[C] Cristo Je[D]sús, hermano [G]nuestro, [D7*]
[C] está con no[D]sotros para siem[G]pre.

[G] [C*] [G] [C*]

[Am7] Se alejan con[D4]fusos los so[G]berbios, [C]
[Am7] se enreda el sa[C]ber de los doc[D(I-0-2)]tores,
[C] entienden los [Am7]pobres la Pa[D(I-0-2)]labra.
[A] La Iglesia, [D]sorprendida en [E]adulterio,
[A] recibe el per[D]dón estre[A]me[D]cida. [D7/9]

Cristo, el Señor, resucitó…
`
  },
  {
    id: 401,
    titulo: "Quien pierde su vida",
    autor: "Hermana Glenda",
    categoria: "comunion, reflexion",
    tonoOriginal: "D",
    letra: `
Intro:
Intro
e|-------5--------------3---------------|
B|-7--7-5--3--3---7--------7-5-3-3---3--|
G|--------------6---4--4-----------6----|
D|--------------------------------------|
A|--------------------------------------|
E|--------------------------------------|

Quien [D]pierde su [A]vida por [Bm]mí,
La en[F#m]contra[G]rá,
La encontra[A]rá, La encontra[D]rá.

Quien [D]deja su [A]padre por [Bm]mí,
su [F#m]madre por [G]mí,
me encontra[A]rá, me encontra[D]rá.

No [A]tengas [Bm]miedo, no [F#m]tengas [G]miedo
yo estoy [A]aquí, yo estoy [D]aquí.

Quién [D]deja su [A]tierra por [Bm]mí,
sus [F#m]bienes por [G]mí,
sus hijos por [A]mí la encontra[D]rá.

No t[A]engas [Bm]miedo, 
[F#m]yo [G]conozco a quienes ele[A]gí,
a quienes ele[D]gí.

Quien [D]pierde su [A]vida por [Bm]mí,
La en[F#m]contra[G]rá,
La encontra[A]rá, La encontra[D]rá.
`
  },
  {
  id: 403, 
  titulo: "A Ti siempre iré",
  autor: "Verónica Sanfilippo",
  tonoOriginal: "C (capo2)",
  categoria: "reflexion, adoracion",
  letra: `
[C]Hoy quiero elevar esta ora[Am]ción
para mi [F]padre, para mi [G]Dios.

Con [C]ella quiero pedirte un nuevo cora[Am]zón.
Que pueda [F]verte y escuchar tu [G]voz.

[Am](Quiero abrirme al misterio de tu amor.
Sentir tu pre[F]sencia en mi corazón.
Que reveles tu [C]gloria y majestad en mi [G]alma.
Dame la [Am]gracia de tu pequeñez
para bus[F]carte y poderte ver
y en ti encon[C]trar mi paz,
en ti des[G]cansar mi corazón. (x2)

A ti siempre [Am]iré, contigo [F]me quedaré
tengo la cer[C]teza de que me amas
en ti pongo [G]mi confianza.
A ti siempre [Am]iré. [F] [C] [G] [Am]`
},
{
    id: 419,
    titulo: "Shemá Israel",
    autor: "Anónimo",
    categoria: "reflexión",
    tonoOriginal: "Am",
    letra: `
[Am]Shema Israel, [G]shema Israel
[F]Adonai elohenu, [E]adonai [Am]ejad.
[Am]Escucha Israel, [G]escucha israel
[F]el señor nuestro Dios, el [E]señor es [Am]uno.

[Am]Amarás al Señor tu Dios[A7]
[Dm]con todo tu cor[G]azón[Am] [A7]
[Dm]con toda[G] tu men[Am]te
[F]con todas tus [E]fuer[E7]zas.

[Am]Graba estas [A7]mis pal[Dm]abras
[G]marca con ellas tus [Am]manos
[Am]ponlas f[A7]rente a tus[Dm] ojos
[F]en el umbral de tu casa y en las [E]puertas[E7]

Ins[Am]truye a tus hijos Israel[A7]
comp[Dm]artelo e[G]n tu c[Am]asa[A7]
pre[Dm]dícalo en[G] las ca[Am]lles
[F]en la noche al acostarte al desper[E]tar[E7]

El pri[Am]mer mandamiento es [A7]este en la [Dm]vida
el se[G]gundo al primero es seme[Am]jante
A tu pró[Am]jimo amarás[A7] como a ti [Dm]mismo
[F]con esto alcanzarás la vida [E]eterna[E7].

[Am]Shema Israel, [G]shema Israel
[F]Adonai elohenu, [E]adonai [Am]ejad.
[Am]Escucha Israel, [G]escucha israel
[F]el señor nuestro Dios, el [E]señor es [Am]uno.`
},
{
  id: 426,
  titulo: "Jesús es el Rey",
  autor: "Verónica Sanfilippo",
  categoria: "adoracion,reflexion",
  tonoOriginal: "A",
  linkYoutube: "https://www.youtube.com/watch?v=WmF_pt5TjZs",
  letra: `{Intro:}
[A] [D] [A] [D]

Sé que el [A]día llegará
En que al [D]fín podré contemp[A]lar
Cara a c[D]ara la gran[F#m]deza de mi [E]Rey
Mientras [A]ando por la fe
Esper[D]ando volver a [A/C#]Él    [A]
En la t[D]ierra por su [F#m7]reino
trabaja[E]ré


{coro}{bold}
Porque Je[A]sús es el [D]Rey
El Rey de mi [A]vida
Él es mi cam[Bm]ino, consuelo y ver[G]dad
Quien sana toda her[E]ida.[A]
Jes[A/C#]ús es el R[D]ey
Y reina por s[A]iempre
en aquel cora[Bm]zón que se abre a su am[G]or
y en Él perma[A]nece.{/bold}

{intrumental}
[D] [A]
Y su ro[A]stro buscaré
en c[D]ada coraz[A]ón
que tan s[D]olo neces[F#m]ite
un poco de am[E]or

{coro}{bold}
Porque Je[A]sús es el [D]Rey
El Rey de mi [A]vida
Él es mi cam[Bm]ino, consuelo y ver[G]dad
Quien sana toda her[E]ida.[A]
Jes[A/C#]ús es el R[D]ey
Y reina por s[A]iempre
en aquel cora[Bm]zón que se abre a su am[G]or
y en Él perma[A]nece.{/bold}

[D]Je[A]sú[D]s [A]es el Rey
No hay otro como Él

{coro}{bold}
Porque Je[A]sús es el [D]Rey
El Rey de mi [A]vida
Él es mi cam[Bm]ino, consuelo y ver[G]dad
Quien sana toda her[E]ida. [A]
Jes[A/C#]ús es el R[D]ey
Y reina por s[A]iempre
en aquel cora[Bm]zón que se abre a su am[G]or
y en Él perma[A]nece.{/bold}

{final}
[D] [A]`
},

    // --- SECCIÓN: CANTOS DE Adoración. Revisado por Muse en 12/12/2026 ---
{
    id: 337,
    titulo: "AL CONTEMPLARTE EN LA CRUZ",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "F",
    letra: `
Intro: [Dm] [Bb] [F] [C]

Siendo [F]Dios
Fuiste [C]tan humilde
Hombre [Gm]tu te hiciste
Traicionado [C]y rechazado

Siendo [F]Dios
Tomaste [C]mi lugar
Cargaste [Gm]en tus hombros
mis heri[C]das y pecados

Fue [Gm]por mi, Te entre[Dm]gaste
[Bb]Para darme [Gm]vida nueva
Y res[C]catarme

Al contemplar[F]te en la Cruz
Al contemplar[C] tanto amor
No puedo [Gm]más que Adorarte
Y [Am]mi vida [Bb]entre[C]garte
Al contemplarte [F]en la Cruz
Al contemplar [C]tanto amor
No puedo más [Gm]que Adorarte
Y [Am]mi vida [Bb]entre[C]garte, [F]Jesús

[Dm] [Bb] [F] [C]

Siendo [F]Dios
Tomaste [C]mi lugar
Cargaste [Gm]en tus hombros
mis heri[C]das y pecados

Fue [Gm]por mi
Te entre[Dm]gaste
[Bb]Para darme [Gm]vida nueva
Y res[C]catarme

Al contemplar[F]te en la Cruz
Al contemplar[C] tanto amor
No puedo [Gm]más que Adorarte
Y [Am]mi vida [Bb]entre[C]garte
Al contemplarte [F]en la Cruz
Al contemplar [C]tanto amor
No puedo más [Gm]que Adorarte
Y [Am]mi vida [Bb]entre[C]garte

(suave / forte) [Bb/D] [C/E] [F]
Al contemplar[F]te en la Cruz
Al contemplar[C] tanto amor
No puedo [Gm]más que Adorarte
Y [Am]mi vida [Bb]entre[C]garte
Al contemplarte [F]en la Cruz
Al contemplar [C]tanto amor
No puedo más [Gm]que Adorarte
Y [Am]mi vida [Bb]entre[C]garte, [F]Jesús

[F] [Bb] [F] [C] [F]
`
  },
{
    id: 338,
    titulo: "ANÍMATE",
    autor: "Verónica Sanfilippo",
    categoria: "adoracion",
    tonoOriginal: "Am (capo 1)",
    letra: `
Intro: [Am] [G] [C] [F] [G]

[Am]Ya confe[G]se mi fe ante [C]ti,
[Am]Hoy me re[G]velaste el ca[C]mino que ele[F]gí.
[Am]Que es renun[G]ciar a todo [C]lo que un día fui,
[Am]Cargar mi [G]cruz y segui[C]rte hasta el [F]fin.

[Am]Y en esta [G]vida junto a [C]ti,
[Am]Me en[G]sañas que no [C]solo se trata de [F]mi.
[Am]Me invitas [G]a que abra el [C]corazón,
[Am]Para mir[G]ar al otro y [C]ver en su inte[F]rior.

Lo que lo hace [Am]sufrir,
Lo que hiere su [F]sentir,
Lo que le quita la [C]paz,
Lo que no puede car[G]gar.

Y tú me dices a[Am]ní[G]ma[C]te,
A sal[F]ir de ti, [G]a morir a tí.
Ohh a[Am]ní[G]ma[C]te,
a car[F]gar tu cruz,
Ven y [G]sígueme,
Oh a[Am]ní[G]ma[C]te,
A perde[F]rte en mí,
una y [G]otra vez.
Oh a[Am]ní[G]ma[C]te,
a que tu [F]vida sea mi res[G]puesta de amor.
[Am] [G] [C] [F] [G]

Y con tu gracia yo me a[Am]ni[G]ma[C]ré,
A sa[F]lir de mí, [G]de morir a mi.
Yo me a[Am]ni[G]ma[C]ré,
Cargar[F]é mi cruz [G]y te seguiré.
Yo me a[Am]ni[G]ma[C]ré,
a perde[F]rme en ti, Una u [G]otra vez.
Yo me a[Am]ni[G]ma[C]ré,
a que mi [F]vida sea respu[G]esta de amor.
[Am] [G] [C] [F] [G]

Ooh
Yo [Am]quiero que mi [F]vida sea resp[G]uesta de amor.
[Am] [G] [C] [F] [G] [Am]
`
  },
  {
    id: 339,
    titulo: "APÓSTOL DE TU LUZ",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C (capo 1)",
    letra: `
Intro: [C] [F] [G] (x2)

[C]Sentí muy dentro la[F]tir mi cora[G]zón
[C]mire tu rostro y [F]luego oí tu voz y te [Dm]creí
creí en tu forma de a[G]mar y en tu forma de [C]vivir [F] [G]

[C]Dijiste vayan yo [F]los envío a[G]hí
[C]Donde tu hermano ne[F]cesite oír hablar de [Dm]mi
del [G]amor

[C]Le digo si a tu en[F]vío
ya [G]quiero empezar a [C]andar,
decirle al mundo que estas [F]vivo
que el ca[G]mino y la ver[Am]dad eres [Dm]tu
quiero [G]ser apóstol de tu [Am]luz [G] [F]

[F]bajo tu luz mi [G]fe no tiene [C]lími[Am]tes
[F]bajo tu luz mi [G]fe no tiene [C]límites [F] [G]

[C]Mi voz se ha vuelto un [F]eco de tu [G]voz
[C]Y en cada paso encu[F]entro una razón para [Dm]seguir,
para nunca du[G]dar, yo sé que hablas por [C]mi [F] [G]
[C]Me has dado fuerzas para [F]poder cam[G]biar,
[C]Sé que mis ojos te [F]pueden reflejar, Señor yo [Dm]estoy
[G]dispuesto.

[C]Le digo si a tu en[F]vío
ya [G]quiero empezar a [C]andar,
decirle al mundo que estas [F]vivo
que el ca[G]mino y la ver[Am]dad eres [Dm]tu
quiero [G]ser apóstol de tu [Am]luz [G] [F]

[F]bajo tu luz mi [G]fe no tiene [C]lími[Am]tes
[F]bajo tu luz mi [G]fe no tiene [C]lími[Am]tes [F] [G]
`
  }, 
  {
    id: 340,
    titulo: "AQUÍ ESTOY YO",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "G",
    letra: `
Intro: [G] [C]

No [G]quiero perder
Las cosas que [Em]me quedan por hacer
Las cosas que me [C]quedan por vi[G]vir en ti
[G]No quiero olvidar
Las cosas que planeaste [Em]para mí
Los sue[C]ños que me diste lograré, por [D]ti

[G]No tienes que buscar a nadie más
Yo quie[D]ro ir
Aquí está mi tiempo, Aquí están mis [C]horas
Aquí es[D]toy yo
Mi [G]vida es para ti
Y en ti la quiero inver[D]tir, Aquí están mis manos
Aquí está mi [C]voz
Aquí estoy [D]yo, aquí es[C]toy [D]yo

[G]Listo quiero estar, [Em]los dones que me diste voy a usar,
[C]los años que me has dado vi[G]viré por ti.
[G]Voy a conquistar [Em]la tierra que me diste sin dudar,
[C]viviré por [G]ti.
`
  },
  {
    id: 342,
    titulo: "CONFESIÓN DE FE",
    autor: "Verónica Sanfilippo",
    categoria: "adoracion",
    tonoOriginal: "C (capo 1)",
    letra: `
Intro: [F] [G] [C] [Am] [G] [C]

[F]Muchas coas me [G]han contado de [C]ti
[Am]Tus milagros y lo [G]que hiciste por [C]mi
[F]Sin embargo no [G]supe de ti, [C]Señor
[Am]Hasta que porfin [G]tu amor me conquis[C]to

[F] [G] [C] Ohh [Am]oohh [G]oohh [C]ooohh

Y si preguntas ¿[F]quien [G]eres [C]tu?
[Am]Quien [G]es Je[C]sús
[F]Es quien me sal[G]va, me da vida y [C]paz
[Am]El hijo de Dios vi[G]vo, mi camino y [C]mi verdad

[F] [G] [C] Ooh [Am]oooh [G]ooh [C]oooh

[F]Es esta mi confe[G]sión de fe, Se[C]ñor
[Am]Se que habitas en mi [G]cora[C]zón
[F]Me has dado un nombre que [G]marca mi mi[C]sión
[Am]Y quieres que se cumpla en [G]mi tu plan de a[C]mor

[F]Y si pre[G]guntas ¿[C]quien eres tu?
[Am]Quien [G]es Jesús
[F]Es quien me [G]salva, me da [C]vida y paz
[Am]El hijo de Dios [G]vivo, mi camino y mi ver[C]dad (x2)

[F] [G] [C] Ooooh [Am]oooh [G]oooh [C]oooh

[F]Es esta mi confe[G]sión de fe, Se[C]ñor
[Am]Se que habitas en mi [G]cora[C]zón
`
  },
  {
    id: 343,
    titulo: "DÉJATE",
    autor: "Pais misión",
    categoria: "adoracion",
    tonoOriginal: "C (capo 1)",
    letra: `
Hace ya tiempo que compren[C]dí
[F]Tú me buscaste [G]en todas [C]partes
[Am]La llama que un día empezó a [Em]fallar
[F]Tú no dejaste se apa[G]gase

[C]Yo lo contemplo y digo ¿qué será?
[F]Será que es[G]taba equi[C]vocado
[Am]Y he descubierto que este [Em]loco está
[F]De amor mu[G]riendo porque le [C]ame

[C]Yo no he querido saber más
[F]De la lo[G]cura que me [C]late
[Am]Pero la fiebre quiere re[Em]gresar
[F]Y Él no de[G]jó de predi[C]carme

Y Tú me dices…
[C]Dé[G]jate, [F]que [G]te consuma [Am]este [Em]fuego
[F]No [G]apagues ya más esta [Am]ho[Em]guera
[F]Que si no hay fuego no ha[G]brá luz

[C]Créeme que estoy clavado
[F]Porque te [G]amo [C]
[Am]No encontrarás en [Em]otro lado
[F]Quien quiera [G]ya morir por [C]ti

[C]No tengas miedo no te deja[G]ré
[Am]Las veces [Em]que tú me reclames
[C]Yo gozo al ver que quieres re[G]gresar
[Am]Déjame [Em]que Yo te levante

[F]Señor no ves que quiero re[C]gresar
[Dm]Pero me [G]pesa mi pasado
[C]Acaso pides lo que no [G]sé dar
[Am]El tiempo me ha lim[Em]piado el alma

[F]Tanto he besado el suelo ¿no lo [C]ves?
[Dm]Mis manos se han ce[G]rrado tanto
[Am]No te preocupes no te deja[Em]ré
[F]Mi vida [G]cambio por la [C]tuya

Y tú me dices… [C]Déja[G]te… [F]No apa[G]gues ya más esta ho[C]guera
[F]Que Yo en[G]cendí en tu cora[C]zón.
`
  },
  {
    id: 344,
    titulo: "DELANTE DEL REY",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "A",
    letra: `
[A]Ven [E]Señor Jesús
El [F#m]corazón ya late fuerte [C#m]al verte a ti
tu gra[D]cia quiero en [A]mi vida recibir,
sin tu [Bm]bendición Se[E]ñor, no se vivir.

[A]Ven [E]Señor Jesús,
Mirar [F#m]el pueblo entorno a ti [C#m]me hace acordar,
la [D]multitud que aguardaba [A]tu llegar,
Ven Oh [Bm]Santo de Israel, pasa también
[E]en este lugar.

Es el [D]Rey, y al fren[E]te nuestro está,
es [C#m]feliz quien [D]le adora,
Es [D]Jesús el [E]gran maestro y Rey,
que [C#m]aquí, muy cer[D]ca se deja encontrar,
delan[D]te del Rey de Reyes,
las [Bm]rodillas [E]se han [A]de doblar.

Es el [D]Rey, y al fren[E]te nuestro está,
es [C#m]feliz quien [D]le adora,
Es [D]Jesús el [E]gran maestro y Rey,
que [C#m]aquí, muy cer[D]ca se deja encontrar,
[delan[D]te del Rey de Reyes,
las [Bm]rodillas [E]se han [A]de doblar.] x3
`
  },
  {
    id: 345,
    titulo: "DIGNO DE ALABAR",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "A (capo 2)",
    letra: `
[A]Levanto mis manos
Cierro [F#m]mis ojos,
[D]Para proclamar [E]tu nombre,
Dios de po[A]der. (x2)

Digno de [D]alabar, [E]Señor,
Gloria y [F#m]majestad, [E] [A]sean a ti,
Rey de la cre[D]ación,
Por [E]siempre [F#m]A[E]me[A]eeen

[A]Levanto mis manos
Cierro [F#m]mis ojos,
Para proclamar tu [E]nombre,
Dios de po[F#m]de[E]eeeee[A]er.

Digno de [D]alabar, [E]Señor,
Gloria y [F#m]majestad, [E] [A]sean a ti,
Rey de la cre[D]ación,
Por [E]siempre [F#m]A[E]me[A]eeen

Rey de la cre[D]ación,
Por [E]siempre [F#m]A[E]me[A]eeen
`
  },
  {
    id: 346,
    titulo: "DIME PADRE",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Bm",
    letra: `
Intro: [Bm]

Dime [Bm]Padre ¿Qué [Em7]podemos hacer? [A]Tus [F#]hijos [Bm]se [A]
pierden y no entiendo por qué
Dime [Bm]Padre, cada [Em7]día se alejan más y de [A]verdad [F#]que
no he hecho nada mal,
pero [Bm]curan sus heridas [A]con lo que [G]no les curará.

Les di [G]el Mandamien[Bm]to del amor me crucifica[A]ría
mil veces más,
pero [D]ellos huyen de su [F#]creador y de [G]su eterna
felicidad.
[G]Y es que los hemos [Em]hecho tan libres que [A]a veces
me duele pensar
que este [F#]don, que este regalo lo utili[Bm]cen para el mal.

Dime [Bm]Padre, ¿Cómo a [Em7]nuestra familia reunir?,
les ofre[A]cemos la eter[F#]nidad, pero pre[Bm]fieren [A]huir.
Dime [Bm]Padre, ¿Cómo ablan[Em7]dar su corazón?
¿Cómo qui[A]tar esta co[F#]raza formada por el do[Bm]lor?

[G]Si supieran cuánto les a[Em]mamos, si supieran que
todo tiene un por qué
Dime [A]Padre, ¿Cómo sus [D]almas acoger?.
[Em]Si supieran que [F#]ahora somos depen[Bm]dientes [A]de que [G]nuestra creación nos quiera
[Gm]Nuestro único deseo es que sus [A]almas estén llenas.

Dime [Bm]Padre, ¿Cómo les expli[Em7]camos que son [A]lo que [F#]más a[Bm]mamos? [A]
Dime [Bm]Padre, ¿Cómo les [Em7]guiamos a a[A]quello que les com[F#]pleta
si es que se [Bm]refugian en [A]falsas metas?

[G]Y nos destroza [Gm]verles odiarse, verles o[Bm]diarse con tanta fuerza.
[Em]Dime Padre, ¿[F#]Cómo parar este do[Bm]lor?
[Em]Quiero que me [F#]quieran pero no es obli[Bm]gación. [B7]
[Em]Les mi[A]ro con mis ojos, [D]llenos de compasión
[Em]y te aseguro que a[Em]cepto cualquier tipo de per[D]dón.

[Em]Solo nos queda espe[Bm]rar a que escuchen nuestra voz
[D]y que vean las puertas a[A]biertas de este cielo acogedor.
[Em]Qué siempre serán bienve[Bm]nidos a los brazos de este corazón
[D]que solo quiere [A]verlos unidos en la [G]tierra con su Salva[Gm]dor.

[Bm]Y me hago pan, pero no me [Em]ven. Me cuelo en sus pensamientos, pero no me ven
[A]Me meto en sus entrañas una y otra [D]vez. [A/C#]Lloro todos los días pero no me ven
[Bm]Dime Padre qué puedo ha[Em]cer, tus hijos se pierden y se alejan
[F#]y me da miedo que no [Bm]sepan volver.

(Instrumental: [Em] [F#m] [Bm] - [G] - [A] | [Em] [F#m] [Bm] - [D] - [E] x2 [B])

[G]Pa[A]pá, deja[D]rán de llorar.
[G]Espero que esos ca[A]minos vacíos se [D]puedan solucionar.
[G]Espe[A]raré hasta el [D]último se[A]gundo para [G]volverlo a intentar,
[A]no me rendiré, quiero a tus [Gm]hijos [Em]de ver[A]dad.

No [G]ven qué [A]bien ya he venci[D]do a la [A/C#]serpiente [Bm]que
les hace temblar.
Ya la ha pi[G]sado mi Madre, [A]solo [D]tienen que
mirarme y vivirán.
`
  },
  {
    id: 347,
    titulo: "EL CIELO EN LA TIERRA",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "G",
    letra: `
Intro: [G] [D] [Em] [C]
[G]En el silencio, [D]Espero respuestas, [Em]Señor háblame, [C]Señor háblame.
[G]Aquí en tu casa, [D]Veo tu belleza, [Em]Y tu corazón, [C]Y tu corazón.

[G]Es el cielo en la tierra, Aquí veo tu gloria,
[D]Regalo de amor, de tu corazón,
[Em]Es el cielo en la tierra, [C]este es mi lugar. (x2)

[G]Mi alma sedienta, [D]De misericordia, [Em]Necesita de ti, [C]Señor ven a mi.
[G]Pobre te busco, [D]humilde me acerco, [Em]A ti oh Jesús, [C]a tu inmenso amor.

[G]Es el cielo en la tierra, Aquí veo tu gloria,
[D]Regalo de amor, de tu corazón,
[Em]Es el cielo en la tierra, [C]este es mi lugar. (x2)

[G]Maestroooo, que [D]bueno,
[Em]Que bello, que bello estar a[C]quí (x3)

[G]Es el cielo en la tierra, Aquí veo tu gloria,
[D]Regalo de amor, de tu corazón,
[Em]Es el cielo en la tierra, [C]este es mi lugar. (x2)
`
  },
  {
    id: 348,
    titulo: "EL QUE MUERE POR MI",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "D",
    letra: `
[D]Todo empezó en [G]una cruz
Donde un hombre mu[Bm]rió y un Dios se entre[A]gó
[D]Silenciosa la muerte [G]llegó
Extinguiendo la [Bm]luz que en un grito se aho[A]gó

[D]Viendo su faz [G]de dolor
Una madre [Dm]lloró y su [A]amigo calló
[D]Pero siendo una entrega [G]de amor
Su camino [Bm]siguió [A]y en algún otro [G]lado
Una [A]luz se encen[D]dió [A]

[G]Siendo hombre, [A]amigo, esclavo y maes[Bm]tro
Siendo carga pesada, profe[A]sor y apren[G]diz
[A]Entregó hasta su cuer[A]po en el pan y en la [D]vid

[Bm]Desde [G]entonces lo he [D]visto caminar [A]a mi [Bm]lado
A [G]ese Dios que se [D]humilla y [A]muere por [Bm]mí
Es la [G]barca en mi [D]playa, el [A]ruido del [Bm]silencio
Que se [G]acerca a su [D]hijo y me [A]abraza [Em]feliz
[G]Que se acerca a su [A]hijo y me abraza fe[D]liz

Viendo un humilde calvario
Con un rostro cansado, soporta la cruz
Y al verme rezando a sus pies
Se olvida de Él, me toma en sus brazos
Me acoge otra vez

Siendo fuego, paloma, el agua, y el viento
Siendo un niño inocente, un padre y pastor
Voy a aceptar mi ofrenda que mi vida Señor

Desde entonces lo he visto caminar a mi lado
A ese Dios que se humilla y muere por mí
En la barca en mi playa, el ruido del silencio
Que se acerca a su hijo y me abraza feliz
Que se acerca a su hijo y me abraza feliz

[G]Y si ahora yo [A]acepto esa cruz
[F#m]Fue por esa per[Bm]sona, ese Dios [A] [G]
[A]Fue por Cristo Je[D]sús [A]

Desde entonces lo he visto caminar a mi lado
A ese Dios que se humilla y muere por mí
En la barca en mi playa, el ruido del silencio
Que se acerca a su hijo y me abraza feliz
Que se acerca a su hijo y me abraza feliz
`
  },
{
    id: 349,
    titulo: "ENCONTRÉ MI LUGAR",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C",
    letra: `
[C]A Tus pies, [Am]Soy feliz,
Jesús mi [F]Rey, [G]Vivo por Ti.
[C]Encontré, [Am]Mi lugar,
Tu [F]corazón, [Dm]Es mi hogar.

Bendita la [Am]hora en que me [G]acer[Dm]qué,
Bendito el [Am]momento en [G]que Te [Dm]escuché,
Que hermoso [Am]llamado, que [G]hermosa Tu [Dm]voz,
Me Llama mi [Am]Amado,
Y yo te [C]digo [G]Señor:

Aquí [F]estoy [Am]
A [G]ofrecerme,
Aquí [F]estoy [Am]
A [G]entregarme,
Aquí [Dm]estoy [Am]
A [G]servirte,
Aquí [F]estoy [C]
A [G]adorarte.

Aquí está mi [Dm]tiempo,
[Am]Aquí está mi [G]historia,
Aquí está mi [Dm]vida,
[Am]A Tu disposi[G]ción. (x2)
Mi [Dm]vida es tuya [Am]Señor [G] [Dm] [Am] [G]
`
  },
  {
    id: 350,
    titulo: "ES EL SEÑOR",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Dm",
    letra: `
Intro: [Bm] [F] [C] [C]

[Dm]Confiaré y no [Bb]temeré,
Porque él es mi [F]fuerza
Y mi [C]protección
Aunque [Dm]oscuros, Sean los [Bm]cielos
O [Gm]fuerte sople el viento, Dios [C]tiene el control

Es el [Bm]Señor
Quien conduce mi [F]barca
En medio de [C]tormentas
En medio de las [Dm]aguas
Es el [Bm]Señor
De la tierra y los [F]mares
Quien tiene el [C]timón
Quien tiene el [Dm]control
Y [Bm]yo descansaré [F]en su volun[C]tad

Confiaré, En él esperaré
Porque él va conmigo
Mi guardián y salvador
Aunque el futuro
Hoy sea incierto, Y más allá del miedo
Sé que él tiene el control

Es el Señor
Quien conduce mi barca
En medio de tormentas
En medio de las aguas
Es el Señor
De la tierra y los mares
Quien tiene el timón
Quien tiene el control
Y yo descansaré en su voluntad

Oh-oh
A la otra orilla cruzaré
Aunque hoy no pueda ver
En cada prueba mi Señor
Ha sido fiel
Una palabra bastará
Y calmará la tempestad
En cada prueba en Jesús
Yo confiaré

A la otra orilla cruzaré
Aunque hoy no pueda ver
En cada prueba mi Señor
Ha sido fiel
Una palabra bastará
Y calmará la tempestad
En cada prueba en Jesús
Yo confiaré

Es el Señor
Quien conduce mi barca
En medio de tormentas
En medio de las aguas
Es el Señor
De la tierra y los mares
Quien tiene el timón
Quien tiene el control
Y yo descansaré en su voluntad…
`
  },
  {
    id: 351,
    titulo: "ESTOY A LA PUERTA Y LLAMO",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C (capo1)",
    letra: `
Capo 1
Intro: [Am] [G] [Am] [G]

[C]Estoy a la [Em]puerta y [F]llamo [C]
Espera[Em]ndo a que me [F]a[Dm]bras
Ábreme que quiero ent[G]rar
Que es[F]toy a la puer[G]ta y [F]llamo [Am] [G]

El [C]cora[Em]zón que te he [F]dado
[C]Es mo[Em]rada que yo [F]anhelo
[Dm]Pero es tan digno y s[G]agrado
Que esto[F]y a la [G]puerta y [F]llamo

[C]Si me abres ent[G]raré [Dm]
Y yo cenaré con[Am]tigo [G] [F]
Sino me [G]abres segui[D]ré [F]
[Dm]Afuera como un men[G]digo [Am] [G]

L[C]laman[Em]do, ll[F]amand[G]o
L[Am]laman[G]do, l[F]lamand[G]o
`
  },
  {
    id: 352,
    titulo: "ETERNO VIAJERO",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "D",
    letra: `
[D]Redes al [C]hombre [G]sol bajo,
cierto [A]extraño se [D] [C] [G] [A]embarcó,
con su mirada a lo largo,
con el viento se alejó,
Después de haber navegado,
solitario se encontró,
muy pocos peces quedaron,
atrapados en su amor.

[A]Quiero ir [G]contigo, Espé[A]rame Señor,
Aun no [G]termino, es[A]pera por favor,
Escucha el [G]canto que [A]nace de mi voz.

[D]Te quie[G] [A]rooo[G]oooo, [D]Señor yo te [G] [A] [G]quiero,
[D]Te quie[G] [A]ooo[G]ooo, [D]eterno [G] [A] [G]viajero.

Con su mirada de niño,
izó velas y marchó,
y un ave vino y me dijo,
que en su rostro había dolor.
Es noche y duerme cansado,
otro día terminó,
tal vez mañana a su lado,
pescador me vulva yo.

Quiero ir contigo, Espérame Señor,
Aun no termino, espera por favor,
Escucha el canto que nace de mi voz.

Te quiero, Señor yo te quiero,
Te quiero, eterno viajero.

[D]Pienso y [G]no dejo de [A]pensar,
en el [G]extraño que [D] [G] [A] [G]embarcó,
quiero y no quiero recordar,
el recuerdo de su voz.

Te quiero, Señor yo te quiero,
Te quiero, eterno viajero.
`
  },
  {
    id: 354,
    titulo: "HURACÁN",
    autor: "Hakuna",
    categoria: "adoracion",
    tonoOriginal: "G (capo 4)",
    letra: `
Cejilla en 4
Intro: [G] [D] [Em] [C] (x2)

[G]Me he hecho [D]tantas preguntas
[Em]intentando [C]entender
[G]Me he lanzado a [D]buscarte
[Em]sin saberte [C]ver
[G]Me he asomado al [D]abismo
[Em]me he atrevido a [C]saltar
y [G]caer [D] [Em]

[G]Y un huracán
[D]romperá
el [Em]cielo desde mi [C]garganta
[G]gritándote
¿dónde [D]estás cuando [C]me haces falta?

Me han dado respuestas
pero no sé qué hacer
He prometido seguirte
sin entender
Y hay un eco en lo hondo
que me empuja hacia ti
y aunque sea sin sentirte
te buscaré

Y un huracán, romperá
el cielo desde mi garganta, gritándote
¿dónde estás cuando me haces falta?

[G]Estoy aquí, soy [D]el silencio
[Em]Estoy aquí, soy [C]este viento
[G]Estoy aquí, soy [D]este [C]trozo de pan
[G]Estoy aquí, soy [D]tu lamento
[Em]Estoy aquí, soy [C]este eco
[G]Estoy aquí, soy [D]este [C]trozo de pan

Y un huracán, romperá
el cielo desde mi garganta, gritándote
¿dónde estás cuando me haces falta?

Y un huracán
(estoy aquí)
romperá
(estoy aquí)
el cielo desde mi garganta
gritándote
(estoy aquí)
¿dónde estás cuando me haces falta?
(soy este trozo de pan)

[G]Y tú huracán
[D]romperá
el [Em]cielo desde mi [C]garganta
[G]gritándome
cuánto [D]me [C]haces falta
`
  },
  {
    id: 355,
    titulo: "JESÚS CARPINTERO",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "E",
    letra: `
Intro: [A] [E] [A] [B] (x2)

[A]En el bosque perdido de mi cora[E]zón,
[A]No hay camino ni sentido ni una [E]dirección.
[A]Me has amado siempre y yo te di la [E]espalda,
[F#m]Ahora soy un madero en medio de la [B]nada.

[A]Vacío sin forma sólo y sin [E]amor,
[A]Astillado y malherido invadido por el [E]temor.
[A]Tú me tomas en tus manos, clavas tu [E]mirada,
[F#m]Me renuevas todo, vuelve la espe[B]ranza.

[E]Tómame, [G#m]Conviérteme
[Am]Como tú me pen[A]saste,
Como tú me [B]soñaste.
[E]Tállame, [C#m]Transfórmame
[Am]Vuelve a hacer que yo [A]crea,
[E]Con tus manos [C#m]moldea,
[E]Jesús Carpintero.

Instrumental: [E] [C#m7] [A] [B]

[F#m]Y ahora que estoy contigo
Ya no hay nada que me pueda der[C#m]rumbar [B]
[F#m]Ahora eres mi camino
Encontré un sentido [C#m]para cami[B]nar.
[F#m]Invítame a tu barca
Ahora yo ya estoy [C#m]listo para nave[B]gar,
[A]Señor.

[E]Tómame, [G#m]Conviérteme
[Am]Como tú me pen[A]saste,
Como tú me [B]soñaste.
[E]Tállame, [C#m]Transfórmame
[Am]Vuelve a hacer que yo [A]crea,
[E]Con tus manos [C#m]moldea,
[E]Jesús Carpintero.
`
  },
  {
    id: 356,
    titulo: "LLEGAS TÚ (Pedro)",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Bb",
    letra: `
Intro: [Bb] [F/A] [Gm] [Bm] [Eb] [Bb/D] [Eb] [F] (x2)

[Bb]Tú me has [F/A]enviado mar [Gm]adentro [F]
[Eb]Aun sa[Bb/D]biendo mi [F]fragilidad.
[Bb]Yo no sé si [F/A]es el mo[Gm]mento [F]
[Eb]Pero tú [Bb/D]conoces mi [F]verdad.
[Bb]Y este [F/A]viaje yo lo [Gm]emprendo [F]
[Eb]Confiando [Bb/D]en que tú [F]me guiarás.

[Gm]Pero azota el [F]viento [Eb]en mí,
[Gm]No te encuen[F]tro a[Eb]quí.

[Bb]Llegas [F]Tú, me le[Gm]vantas Se[Dm]ñor,
[Eb]Pues mi poca fe no me deja [F]ver
[Eb]tu milagro en [F]mí.
[Bb]Ven a [F]Mí, [Bb]no temas [Bb]más
[Eb]pues estoy aquí,
[Dm]junto a ti [Eb]caminando cruce[F]mos el mar [Bb]

[Bb]Esa voz que [F/A]calma el [Gm]viento [F]
[Eb]Es la [Bb/D]misma que calma mi [F]mar.
[Bb]Y si clavo la mi[F/A]rada en [Gm]ti [F]
¿[Eb]Cómo puedo [Bb/D]ver la tempes[F]tad?

Y ahora azota el viento en mí
Sé que tú estás aquí.

[Bb]Llegas [F]Tú, me le[Gm]vantas Se[Dm]ñor,
[Eb]Pues mi poca fe no me deja [F]ver
[Eb]tu milagro en [F]mí.
[Bb]Ven a [F]Mí, [Bb]no temas [Bb]más
[Eb]pues estoy aquí,
[Dm]junto a ti [Eb]caminando cruce[F]mos el mar [Bb]

[Db]Tu presencia en mí [Eb]será
[Db]Fuerza para [Eb]a[F]mar.

[Bb] [F/A] [Gm] [Bm] [Eb] [Bb/D] [Eb] [F] (x2)

[Bb]Ven a [F]Mí, [Bb]no temas [Bb]más
[Eb]pues estoy aquí,
[Dm]junto a ti [Eb]caminando cruce[F]mos el mar [Bb]
`
  },
  {
    id: 357,
    titulo: "LO PEQUEÑO",
    autor: "Verónica Sanfilippo",
    categoria: "adoracion",
    tonoOriginal: "C (capo2)",
    letra: `
Capo 2
Intro: [C] [Am] [F] [G]

[C]Gracias Señor, por sem[Am]brar en mi interior
[F]Regalando tu palabra
[G]Que renueva el corazón
[C]Quiero recibir, tu se[Am]milla en mí
Para que crezca, y permanezca

Y transforme mi [Am]ser
En un nuevo [F]amanecer
Dejando [C]atrás
Toda [G]oscuridad

[C]Mmmh [Am]mmmh [F]oooh [G]ooh

Gracias Señor por hablar al corazón
Y enseñar que en lo pequeño
Está la clave de tu reino
Quiero recibir, tu gracia en mí
Para que crezca y permanezca

Esa pequeñez, que encierra inmensidad
Esa pequeñez, que todo puede transformar
Mmmh mmmh ooh ooh

Gracias Señor, por hablar al corazón
Y enseñar que en lo pequeño
Está la clave de tu reino
`
  },
  {
    id: 358,
    titulo: "ME RINDO ANTE TI",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Ab",
    letra: `
[Ab]Cuán[Cm]tas vir[Bb]tudes [Ab]han de adornar
Mi [Cm]corazón al [Bb]consagrarse [Ab]en el altar
Al Dios [Fm]indefenso que ha nacido [Bb]en un portal
Y ha muerto [Fm]en la cruz para [Bb]las almas salvar

¿Será [Gm]posible tanto amor [Ab]para mí?
¿Tendré yo el [Fm]valor [Fm7]para amarte [Bb]solo a ti?

Me [G]rindo [Ab]ante [Bb]ti, Jesús
Me [Cm7]rindo ante ti
Me rindo [Ab]ante [Bb]ti, Jesús
Me rindo [Cm]ante ti
Con todo [Ab]mi ser
Y mi [Bb]amor
Te [Eb]consagro [Bb]el [Cm]corazón
Me [Bb]rindo [Ab]ante ti
Mi dulce [Bb]Jesús, me [Eb]rindo ante ti

¿Será posible tanto amor para mí?
¿Tendré yo el valor para amarte solo a ti?

Me rindo ante ti, Jesús
Me rindo ante ti
Me rindo ante ti, Jesús
Me rindo ante ti
Con todo [Ab]mi ser
Y mi [Bb]amor
Te [Eb]consagro [Bb]el [Cm]corazón
Mi dulce Jesús, me rindo ante ti

Con todo [Ab]mi ser
Y mi [Bb]amor
Te [Eb]consagro [Bb]el [Cm]corazón
Me [Bb]rindo [Ab]ante ti
Mi dulce [Bb]Jesús, me [Eb]rindo ante ti
`
  },
  {
    id: 359,
    titulo: "NECESITO DE TU AMOR",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "G (capo 1)",
    letra: `
Capo 1
Intro: [G] [C] [G] [C]

[G]Una vez más, tu palabra me [C]enseña
[G]Una vez más, en ella te [C]revelas
[G]Una vez más, puedo escuchar [C]tu voz
[G]Que me llama a toda [C]hora
[G]Porque quieres, regalarme tu [C]amor

[G] [C] [G] [C]

[G]Siempre estás, buscando mi [C]alma
[G]Sin mirar, cuántas horas tra[C]baja
[G]Porque a ti no te importa el [C]tiempo
[G]Tu bondad supera todo porque [C]quieres
[G]Para mí el [C]cielo

[G]Hoy vuelvo a ti con mi huma[C]nidad
[G]Dejo atrás mi justicia y mi [C]verdad
[Am]Quiero abrir mi cora[G]zón
[F]A esta desproporción [C]del amor de [G]Dios

[C]Necito de tu amor, [G]Señor
Necito de tu amor, Señor (x2)

[G]Hoy vuelvo a ti con mi huma[C]nidad
[G]Dejo atrás mi justicia y mi [C]verdad
[Am]Quiero abrir mi cora[G]zón
[F]A esta desproporción [C]del amor de [G]Dios
[Am]Quiero abrir mi cora[G]zón
[F]A esta desproporción [C]del amor de [G]Dios
`
  },
  {
    id: 360,
    titulo: "NOCHE",
    autor: "Hakuna",
    categoria: "adoracion",
    tonoOriginal: "Dm",
    letra: `
Intro: [Dm] [Bb] [F] [Am]

Por tu [Dm]iglesia que te espera a [Bb]oscuras
Por tu [F]pueblo que te [Am]reza aguardando la aurora
[Dm]Te ro[Bb]gamos, [F]te [Am]rogamos.

Por las [Dm]naciones paganas,
[Bb]que tienen sed de ti sin [F]saberlo
Ten [Am]piedad, ten piedad.

Por los [Dm]pueblos oprimidos [Bb]por el [F]totalitarismo,
Y la [Am]opresión de la mentira
Por [Dm]aquellos perseguidos [Bb]por tu nombre
Que se ocultan [F]para orar
Y aquellos [Am]extraídos de su hogar.
Por [Dm]sus persegui[Bb]dores, cegados por el odio
[F]Perdonales Padre, no [Am]saben lo que hacen.

Por los [Dm]que no nos aman,
Por los [Bb]que no sabemos amar
Por los [F]que sufren y agonizan
Y hoy [Am]duermen en el hospital.
Por los [Dm]que hoy es su última noche
[Bb]Y cuyos ojos no verán el [F]nuevo día
Ten [Am]piedad, ten piedad.

Por [Dm]todos los que sufren la [Bb]tentación del suicidio,
Por los [F]dispuestos a dejar [Am]ganar al mal.
[Dm]Por aquellos cuyas [Bb]noches son interminables
Y [F]a los que la angustia [Am]les ha [A7]quitado [A]la [Dm]paz.

Kyrie [Bb]Eleison, [F]Kyrie [Am]Eleison [A7]
Kyrie [Dm]Eleison, [Bb]Kyrie Eleison, [F]Kyrie [Am]Eleison [A7]

[Dm]Por aquellos que trabajan en la prostitución
Y se [Bb]ven obligados a vender su amor
Por [F]los que caen en la trampa
[Am]Del vicio y las drogas.
[Dm]Por los que hoy duermen en prisión
Por los [Bb]que hoy esperan su ejecución
Por [F]aquellos a los [Am]que torturan.
Por [Dm]criminales, por los ladrones,
Por los [Bb]que erran en soledad
Por los [F]que sufren la [Am]indiferencia [A7]de [A]los [Dm]demás.

Kyrie [Bb]Eleison, [F]Kyrie [Am]Eleison [A7]
Kyrie [Dm]Eleison, [Bb]Kyrie Eleison, [F]Kyrie [Am]Eleison [A7]

Por la [Dm]ciudad, por [Bb]todos sus habitantes
Que [F]en sus sueños [Am]solo existas tú.
[Dm]Por nuestros difuntos,
[Bb]que aún no han visto tu rostro
Por [F]los alejados entre la [Am]multitud.

Por los [Dm]niños que descansan [Bb]en el seno de su madre,
Por las [F]mujeres que van [Am]a dar a luz.
Para [Dm]que reine tu paz en [Bb]cada hogar,
Por los [F]que quieren saciar su [Am]sed [A]de [Dm]amar.

Kyrie [Bb]Eleison, [F]Kyrie [Am]Eleison [A7]
Kyrie [Dm]Eleison, [Bb]Kyrie Eleison, [F]Kyrie [Am]Eleison [A7]

Ten [Dm]piedad, ten piedad, ten piedad x3
Ten piedad, Señor, ten piedad.
`
  },
{
    id: 361,
    titulo: "NOMBRE SOBRE TODO NOMBRE",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Am",
    letra: `
Intro: [Dm] [G] [C] [Am] (x4)

[Am]La verdad en la [G]que vivimos,
[Am]Cristo, a pesar de [G]su condición Divina,
[Am]por amor [G]se despren[C]dió de su rango
[D]pasando por [F]uno de tantos
y tomó condi[G]ción de esclavo.
[Am]Y así, ac[E]tuando
[F]como un [C]hombre cual[G]quiera,
[Dm]se rebajó [Em]hasta someterse incluso a la
[F]muerte,
y una [G]muerte en la cruz.

[Am]Por eso Dios lo levan[F]tó
[C7]sobre el mundo en[G]tero.
[Am]Por eso Dios le conce[F]dió
[C]el nombre sobre todo [G]nombre.
[Am]Por eso Dios lo levan[F]tó
[C7]sobre el [G]universo.
[Am]Por eso Dios le conce[F]dió
[C]el nombre sobre todo [G]nombre.

[Am]Al nombre de Jesús,
[F]toda [G]lengua proclame:
[Am]¡Cristo es el [F]Señor!
para glo[G]ria del Padre.
[Am]Toda rodilla [G]se doble [C]en el Cielo,
[D]en el cielo, [F]tierra y abismo,
que se [G]grite su nombre:

[F] [Am] [C] [E]

[Dm]Nombre sobre [G]todo nombre
[C]y Salva[Am]dor.
[Dm]Nombre sobre [G]todo nombre,
[C]mi Reden[Am]tor.
[Dm]Nombre sobre [G]todo nombre,
[C]sobre [E7]todo, te levan[Am]tó.

[Dm] [G] [Am]
`
  },
  {
    id: 362,
    titulo: "PAJARITO",
    autor: "Hakuna",
    categoria: "adoracion",
    tonoOriginal: "E",
    letra: `
Intro: [C#m] [E] [A] [B] [C#m] [E] [A] [Am]

[E]Pajarito no [B]sabe volar
[C#m]y se pregunta cuándo podrá des[A]pegar.
[E]Él quisiera ser [B]una águila,
pero com[C#m]prende lo que puede [A]dar.

[E]Dime que misterio es [C#m]este,
que, aunque [A]sea pequeñito,
[E]te fijas en [B]él.
[C#m]Y aunque sea dis[A]traído,
[E]no lo moverán de su lu[B]gar.

[C#m]Quiere seguir mirando [A]al divino
[E]sol que le brinda su a[B]mor.
[C#m]Nada podrá asustarlo: [A]ni el viento, ni la [E]lluvia,
ni nada que sa[B]cuda.

[C#m]Más allá de la nubes [A]oscuras,
sigue [E]brillando su sol
de [B]verano.
Pajarito [C#m]sabe muy [A]bien que le cuida [E]el momento
para des[B]pegar.

[C#m]Pajarito se queda mi[A]rando a lo alto,
[E]a ver si logra algún [B]día volar.
[C#m]Y aunque los buitres [A]vengan, no les temerá;
[E]sus amigas las águilas [B]lo protege[C#m]rán.

{Pre coro}
{Coro}
`
  },
  {
    id: 363,
    titulo: "PERDONAR DE CORAZÓN",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C",
    letra: `
[C]Cuántas veces mi humani[C]dad
[C]no me deja pro[F]clamar tu ver[G]dad.
[C]Cuántas veces no hablé de [C]ti,
cuando [F]frente a mi her[G]mano no me compade[C]cí.

[C]Hoy me enseñas que hay que perdo[C]nar
[C]y no importa la can[F]tidad,
[C]sino ser como [C]tú,
[F]que tanto a[G]maste que te diste en la [C]cruz.

[F]Yo quiero [G]ser como tú,
[F]quiero que mi vida sea un reflejo de tu [G]luz.
[F]Quiero de tu paz, [G]en mi inte[Em]rior [Am]
[F]para ver a mi hermano y per[G]donar de cora[C]zón.

[F]Yo quiero [G]ser como tú,
[F]quiero que mi vida sea un reflejo de tu [G]luz.
[F]Quiero de tu paz, [G]en mi inte[Em]rior [Am]
[F]para ver a mi hermano y per[G]donar de cora[C]zón.
`
  },
  {
    id: 364,
    titulo: "POR EL RESTO DE MIS DÍAS",
    autor: "Anónimo",
    categoria: "adoracion, boda",
    tonoOriginal: "C",
    letra: `
Intro: [F] [G] [C]

[F]A partir de este [G]momento una [C]vida comenzamos,
[F]por el resto de mis [G]días estaré junto a tu [C]lado.
[F]Una alianza [Em]eterna de [Am]amor
[F]que nos une y nos ben[G]dice desde [C]hoy.

[F]Compartiendo día a [G]día eres mi felici[C]dad,
[F]y aunque estés a la dis[G]tancia en mi mente siempre es[C]tás,
[F]hoy de[Em]cido a[Am]marte por la eternidad,
[F]mi amor por [G]ti no perece[C]rá.

[F]Eres [G]mi [C]luz, [F]mi ins[G]pira[C]ción,
[F]el regalo que [Em]llega del [Am]cielo
[F]y que llena de ale[G]gría mi cora[C]zón.

[F]Y que todo el mundo [G]sepa que te [C]amo,
[F]y que tu pre[G]sencia es el mejor re[C]galo.
[F]En las [Em]pruebas y ale[Am]grías,
[F]en tris[G]tezas y poe[C]sías, te amaré.
`
  },
  {
    id: 365,
    titulo: "PORQUE TE AMO",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Bm (capo 4)",
    letra: `
Capo 4
Intro: [Bm] [G] [D] [A]

[Bm]Hoy que te veo a[G]sí,
no puedo más que mi[D]rarte con dulzura y su[A]frir
con[Bm]tigo.
Quiero que sepas que [G]siempre estado a tu la[D]do,
lo que has llo[A]rado lo he llorado también, [Bm] [G] [D] e[A]ee.

[Em]Y date cuenta que tu sole[A]dad, que tu
incompre[Bm]nsión,
han [G]sido [A]mías [Em]también; que ningún hombre [A]por
más que amo,
se hubiera entregado al [Bm]dolor, como [G]yo por [A]ti.

[Bm]Porque te a[G]aamoo, y [D]fue por [A]amor que yo te
[Bm]creé.
Mírame en la [G]cruuzz, [D]no hay nada que yo no ha[A]ga
por [Bm]ti.
[Bm]Eeeee [G]uuuu [D]uu [A]

[Bm]Déjame entrar en tu vida [G]ooo [D]quiero vendar
[A]tus heridas,
[Bm]traigo las mías [G]para curar las [D]tuyaaas,
pues vengo hacer [A]mío todo tu do[Em]lor.
Y vengo a re[Bm]novarte y darte [G]nueva vida,
quiero que [D]seas [A]eterno y [Em]feliz.

No temas que a mi [Bm]lado no hay viento ni
[G]tormenta,
yo te [D]protejo con [A]el muro de mi a[Bm]mor.
Y es que te [G]aaaamooo y [D]fue por [A]amor
que yo te [Bm]creee.
Mírame en la [G]cruuzz, [D]no hay nada que yo no ha[A]ga
[Bm]por tii.

Y ábreme tu [G]corazón y déjame en[D]trar,
[A]quiero que seas fe[Bm]liz.
Y abre tus [G]ojos, camina en mi [D]senda
y yo te [A]guiaré hasta el fin.
[Bm]Te a[G]amooooo
y es que [D]te a[A]moooooooooo
[Bm]asiiiiiiiiieee [G]ooooooooooo [D] [A]
`
  },
  {
    id: 366,
    titulo: "QUE BIEN SE ESTÁ AQUÍ (Transfiguración)",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "G",
    letra: `
Intro: [C] [D]

Que bien se está [Am]aquí, [D]Señor,
no hay otro [G]lugar donde es[D]tar me[Em]jor.
Tus manos nos [A]guían,
tu amor nos pro[C]tege,
confiamos [D]en [G]ti. (x2)

Seremos tus [C]manos
para [D]construir un mundo [G]nuevo,
seremos tu [C]boca
para no [D]callar la ver[G]dad.
Seremos tus ojos [C]para mi[Bm]rarnos con ter[A]nura
y tu mise[Am]ricordia
para es[C]cuchar sin [F]juzgar… [D]
`
  },
  {
    id: 367,
    titulo: "QUE BIEN SE ESTÁ AQUÍ",
    autor: "Athenas",
    categoria: "adoracion",
    tonoOriginal: "A (capo 1)",
    letra: `
Capo 1
Intro: [A] [D] [Bm] [E]

[A]Qué bien se está aquí,
en [D]tu presencia,
[Bm]glorioso por siem[E]pre Señor.
Qué [A]bien se está aquí,
a [D]tu lado,
[Bm]sintiendo tu paz [E]y tu amor.

Cuán [D]hermoso eres, Se[A]ñor,
tú no [D]tienes compara[A]ción.
[D]Quiero [E]perma[F#m]necer
por [D]siempre en tu a[E]mor.

[A]Qué bien se está aquí,
en [D]tu presencia,
[Bm]glorioso por siem[E]pre Señor.
Qué [A]bien se está aquí,
a [D]tu lado,
[Bm]sintiendo tu paz [E]y tu amor.

Cuán [D]hermoso eres, Se[A]ñor,
tú no [D]tienes compara[A]ción.
[D]Quiero [E]perma[F#m]necer
por [D]siempre en tu a[E]mor.

Cuán [D]hermoso eres, Se[A]ñor,
tú no [D]tienes compara[A]ción.
[D]Quiero [E]perma[F#m]necer
por [D]siempre en tu a[E]mor.

[D]Con [A]todo,
[E]mi cora[F#m]zón
te [D]a[A]doro, Se[E]ñor.

Cuán [D]hermoso eres, Se[A]ñor,
tú no [D]tienes compara[A]ción.
[D]Quiero [E]perma[F#m]necer
por [D]siempre en tu a[E]mor.

[D]Con [A]todo,
[E]mi cora[F#m]zón
te [D]a[A]labo, Se[E]ñor.

Cuán [D]hermoso eres, Se[A]ñor,
tú no [D]tienes compara[A]ción.
[D]Quiero [E]perma[F#m]necer
por [D]siempre en tu a[E]mor.

[A]Qué bien se está aquí,
en [D]tu presencia.
`
  },
  {
    id: 368,
    titulo: "QUEBRÁNTAME",
    autor: "Jésed",
    categoria: "adoracion",
    tonoOriginal: "C",
    letra: `
Intro: [Am] [C] [F]

Oh, [C]Señor mi Dios,
te he buscado tanto tiempo
y te en[Am]cuentro hoy.
Y te hablo en oración, pero en mi cora[F]zón
[Dm]hay heridas sin sanar,
y en mi [Fm]alma solo hay oscuri[G]dad.

[C]Oh, Jesús mi Señor,
tú moriste en una [Am]cruz para mi salvación.
[F]Y tu sangre derramaste por mi re[Dm]dención.
Solo tú tienes po[Fm]der,
solo en ti mi alma puede [G]renacer.

[C]Quebrántame, toma lo que soy y
[Am]renuévame, hazme como tú, Señor.
[F]Transfórmame, [Dm]a tu [G]imagen,
quiero renacer en ti.

[C]Oh, Señor mi Dios,
me abandono en tus [Am]manos pues de barro soy,
[F]y tú eres el alfarero,
vuelve a ha[Dm]cerme, oh, Dios.
[Fm]Reconstrúyeme, Señor,
[G]y mi ser proclamará tu salvación.

[F]Toma lo que soy, [G]quiero re[Am/G]nacer en ti.
`
  },
  {
    id: 369,
    titulo: "QUÉDATE SEÑOR (Oración de los esposos)",
    autor: "Verónica Sanfilippo",
    categoria: "adoracion, reflexion, boda",
    tonoOriginal: "C",
    letra: `
Intro: [C] [Am] [F] [C] [G]

[C]Hoy venimos a tu casa,
[Am]a ofrendarte nuestro amor.
Queremos que tu [F]gracia nos inunde
y con[C]sagre nuestra u[G]nión… [Am]uohh.
[C]Te entregamos los que somos,
[Am]te abrimos nuestro corazón.
Ven entra a [F]nuestra ca..sa,
ven y [C]quédate, Se[G]ñor.

[G]Y [Am]dannos de tu paz,
alumbra [F]con tu luz,
bendice [C]nuestro hogar,
ven y [G]quédate, Jesús.
Y enciende en nuestro cora[Am]zón
el [F]fuego de tu amor,
para que [C]esta familia
sea un reflejo [G]de tu luz.
Ven y [Am]quédate, Jesús… [F]Mmm,
ven y [C]quédate, Je[G]sús… Ohhh.

Bendice a [C]este esposo,
bendice a [Am]esta esposa,
bendice a esta [F]familia que hoy
te con[C]sagra su a[G]mor. Ohh.
Ven y [Am]quédate, Se[F]ñor… Ohh… ohh,
ven y [C]quédate, Se[G]ñor, ahh ahh,
ven y [C]quédate, Señor.
`
  },
  {
    id: 370,
    titulo: "RECIBE MI CORAZÓN",
    autor: "Verónica Sanfilippo",
    categoria: "comunion, adoracion",
    tonoOriginal: "D",
    letra: `
[D]En la intimidad de tu pre[G]sencia,
te [D]rindo hoy mi ser y mi cora[G]zón.
No hay [Bm]lugar me[A]jor que [G9]ha tus [D]pies, Señor,
[D]en ti encuentro paz, encuentro a[A]mor.
{coro}
{bold}
Recibe mi co[Bm]razón, Je[G]sús, mi [D]buen pas[A]tor,
recibe mi o[Bm]ración, te [G]entrego [D]hoy mi cora[A]zón.
{/bold}
{da capo}
{coro 3x}
En la [D]intimidad de tu pre[G9]sencia.
`
  },// --- revisado até aqui ---
  {
    id: 371,
    titulo: "SENCILLAMENTE",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Em",
    letra: `
[Em]Creo [C]sencilla mente,
[G]quiero disfrutar de la sere[B7]nidad del cre[Em]er,
[Em]desligar el creer del sen[C]tir,
[G]creo, mi [B7]Dios, ¡y basta!

[Em]Te creo en tus misterios
[C]sin entenderlos.
[G]Te creo en mí y en el [B7]Pan Blanco,
en el [Em]prójimo y en la crea[C]ción
[G]sin verte en [B7]ningún lado.

[Em]Creo, Señor, sencilla[C]mente
[G]porque creer es confiar.
[B7]¡Y como me gusta creerte
sintiendo [Em]dudas,
sintiendo [C]dudas,
sintiendo [G]du[B7]das!

[Em] [C] [G] [B7]

[Em]Digo que eres amor,
[C]escucho que soy tu amado,
[G]no siento y ¡qué más da!
¡Te quiero y eso [B7]basta!

[Em]Amo, Señor, sencilla[C]mente
[G]porque amar, es entregarse.
[B7]¡Como me gusta amarte
estando [Em]frío,
estando [C]frío,
estando [G]frí[B7]o!

[Em]Espero en tu Palabra,
[C]vivo en tu Promesa.
[G]¡Gozo en [B7]ti lo que aún me falta!
[Em]Espero, Señor, sencilla[C]mente
[G]porque esperar es descansar.
[B7]¡Y como me gusta, esperaré
sintiendo [Em]miedo,
sintiendo [C]miedo,
sintiendo [G]mie[B7]do!

[Em]Creo, [C]amo, [G]espero.
[B7]¡Como me gusta seguirte
sintiendo [C]dudas,
estando [G]frío,
sintiendo [B7]miedo!
¡Como me [Em]gusta!
¡Como me [C]gusta!
[G]Quererte, amarte y espe[B7]rarte.

[Em]Te sigo sencilla mente.
`
  },
  {
    id: 372,
    titulo: "SI TIENES FÉ",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Bm",
    letra: `
[Bm]Cada noche o[A]ré,
[F#m]no sé si alguien [Bm]me escucho.
[Bm/A]En el alma una can[G]ción
[Em]que nunca enten[F#m]dí.
No hay miedo en mi interior,
aunque haya tanto que temer.
Moverás montañas
porque en ti está el poder.

[D]Habrá milagros hoy
si [A]tienes fe.
[Bm]La ilu[F#m]sión
[G]no ha de morir.
[D]Un gran milagro hoy
al [A]fin veré.
[Bm]Si tienes [F#m]fe,
[G]lo lograrás.
[Em]Podrás si [A]tienes [Bm]fe.

[Em]Malos tiempos [A]son,
[F#m]ni la oración ayu[Bm]da ya.
[Em/A]La esperanza puede [G#7]huir
[Em]cual pájaro y vo[F#m]lar.
Mas hoy yo sigo aquí (hoy yo sigo aquí),
creciendo en gozo y en amor,
con la fe y la devoción
que nunca imagine.

[D]Habrá milagros hoy
si [A]tienes fe (si tienes fe).
[Bm]La ilu[F#m]sión
[G]no ha de morir (no ha de morir).
[D]Un gran milagro hoy
al [A]fin veré (al fin veré).
[Bm]Si tienes [F#m]fe,
[G]lo lograrás.
[Em]Podrás si [A]tienes [Bm]fe.

[D]Habrá milagros hoy
si [A]tienes fe (si tienes fe).
[Bm]La ilu[F#m]sión
[G]no ha de morir (no ha de morir).
[D]Un gran milagro hoy
al [A]fin veré (al fin veré).
[Bm]Si tienes [F#m]fe,
[G]lo lograrás.
[Em]Podrás si [A]tienes [Bm]fe.

[A]Asi sera,
([F#m] [A]) lo veras.
[F#m]Será si [Bm]tienes [Em]fe,
[F#m]será si [Bm]tienes [Em]fe.
`
  },
{
    id: 373,
    titulo: "SIEMPRE",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "A",
    letra: `
Intro: [A] [D] [A] [D]

[A]Siempre, te he buscado [D]a ti
[A]Siempre, he soñado [D]en ti
Y aunque mi con[F#m]ciencia, no [E]entendía
[D]Cual era tu melo[A]día
[F#m]Y mi ignorancia me impe[E]día cono[D]certe de verdad

[A]Siempre me vas a espe[D]rar
[A]Siempre me protege[D]rás
Y aunque mi con[F#m]ciencia, no [E]entendía
[D]Cual era tu melo[A]día
[F#m]Y mi ignorancia me impe[E]día cono[D]certe de verdad

Tu fi[A]delidad [E]me com[D]pleta mas
No quiero seguir per[F#m]dido en[E] el ruido [D]del afán
Y no [A]tendré [E]miedo
[D]Aunque a veces nos sepa hablar
Pues tu no me [F#m]hablas tu me cantas [E]
Y me [D]enseñas a bai[Dm]lar

[A]Nunca me sepa[D]raré de ti
[A]Nunca mori[D]rá el amor por ti
Y ahora que te [F#m]tengo
Y comprendo donde es[E]ta tu melo[D]día
Mi ignorancia termina y comienza tu canción

Tu fi[A]delidad [E]me com[D]pleta mas
No quiero seguir per[F#m]dido en[E] el ruido [D]del afán
Y no [A]tendré [E]miedo
[D]Aunque a veces nos sepa hablar
Pues tu no me [F#m]hablas tu me cantas [E]
Y me [D]enseñas a bai[Dm]lar

Te quiero encon[A]trar, se[E] que es[D]tas aca
Y todas las co[A]sas que [E]oigo y [D]que veo
No voy a espe[A]rar a que[E] me vuelvas a [D]llamar
Eres mi pa[A]pa y me [E]quieres a[D]brazar
Para conso[A]larme y de[E]cirme cuanto me [D]amas

Tu fi[A]delidad [E]me com[D]pleta mas
No quiero seguir per[F#m]dido en[E] el ruido [D]del afán
Y no [A]tendré [E]miedo
[D]Aunque a veces nos sepa hablar
Pues tu no me [F#m]hablas tu me cantas [E]
Y me [D]enseñas a bai[Dm]lar

[A]Siempre, me vas a espe[D]rar
[A]Nunca, mori[D]rá el amor por ti
`
  },
  {
    id: 374,
    titulo: "SIEMPRE TE AMARÉ",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "G",
    letra: `
[G]Te conozco des[D]de antes que nacieras
Se tu [Em]historia, cono[C]zco tus problemas
Vi tus [G]llantos y tus a[D]legrías
Y aún [Am]así te amo. [C](x2)

Te [G]amo, no impor[D]ta lo que hagas
Te [Em]amo, no importa [C]donde vayas
Te [G]amo, no impor[D]ta lo que digas
Por siempre [Am]te amo, y siem[C]pre te amaré.

Te conozco...

[Em]Nunca temas, [D]siempre es[C]taré [D]
[Em]Y en mi [D]mano yo te sos[C]tendré.
`
  },
  {
    id: 375,
    titulo: "SIENTO",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C#m",
    letra: `
Intro: [C#m] [A] [E] [G#7]

[C#m]Cuántas veces me hablaron de felicidad
[A]Que podía encontrarla en la fiesta, en el bar
[E]Al principio lo disfrutaba, y pen[G#]saba que me
Sa[G#m]ciaba
[C#m]Pero en mí encontraba jamás la razón
[A]Porque fue más profunda la desilusión y el [E]miedo
De no ser un [B]hombre nuevo

Ahora [A]siento que eres más que un senti[B]miento
Tu plenitud más que un mo[E]mento
[B]Porque no había [C#m]nadie más
Contigo yo descanso y [A]siento
Que tú te mueves en el [B]viento
Tanta sole[E]dad clamaba un a[B]brazo
Que [C#m]faltaba y que [B]siempre lo so[F#m]ñé
[A]Estaba muerto, pero en [B]ti, volví a na[C#m]cer.

[C#m]Oooh [A]ooh [E]ooooh [B]oooh

[C#m]Volví a nacer cuando tú me miraste y viste mi dolor
[A]Entendiste que soy frágil, pero a ti no te importó
[E]¿Quién diría que algún día yo podría conocer
A un amor sin condiciones para volver a cre[B]er?

Tú no, no me quieres soltar
Te necesito a mi lado, porque a tu lado yo quiero estar
Por qué tú, no me quieres soltar
En el pasado fui esclavo

Hoy de tu mano, vuelvo a empezar
Ahora [A]siento que eres más que un senti[B]miento
Tu plenitud más que un mo[E]mento
[B]Porque no había [C#m]nadie más
Contigo yo descanso y [A]siento
Que tú te mueves en el [B]viento
Tanta sole[E]dad clamaba un a[B]brazo
Que [C#m]faltaba y que [B]siempre lo so[F#m]ñé
[A]Estaba muerto, pero en [B]ti, volví a na[C#m]cer.
`
  },
  {
    id: 376,
    titulo: "TEMPLO DE ALABANZA",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C",
    letra: `
[C]Señor, puedes con[G]vertir mi cora[Am]zón
En un [F]templo de a[C]labanza
Y [F]continua ado[G]ración (x2)

[F]He pasado [G]por la puerta [Em]que es Je[Am]sús
[F]He tomado [G]el sacrificio [Em]de la cruz [Am]
[F]Caminaré [G]hacia tu [C]luz [G]

[C]Mírame y que[G]brántame
[Am]Hazme humilde y pe[Em]queño
[F]Aquí estoy Señor, [C]hazlo hoy
[F]Esta es mi vida, te la o[G]frezco [D](x2)

[D]Mírame y que[A]brántame
[F]Hazme humilde y pe[F#m]queño
[G]Aquí estoy Señor, [D]hazlo hoy
[G]Esta es mi vida, te la o[A]frezco (x2) [A7]
`
  },
  {
    id: 377,
    titulo: "TODA TUYA",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Em",
    letra: `
[Em]Tengo ya desde hace [G]tiempo
[Bm]Mi mirada en el [A]cielo
[Em]Más tu amor voy co[G]nociendo
[Bm]Más misericordia en[A]cuentro

[Em]Oh Jesús, tu dime a [A]quién i[D]remos
Si en [Bm]tí, todo lo [A]encuentro
Quiero [Em]estar, contigo [A]cada [D]día
Hoy y [Bm]toda mi [A]vida

[G]Yo, toda [Em]tuya, [Bm]Tu, todo [A]mio
[G]Eternamente [Em]tuya, [Bm]Eternamente, eterna[A]mente
[G]Yo, toda [Em]tuya, [Bm]Tu, todo [A]mio
[G]Eternamente [Em]tuya, [Bm]Eternamente, eterna[A]mente
[Em]Mío…

[Em]Tanto amor me ha conquis[G]tado
[Bm]Cristo rey Eucaris[A]tía
[Em]De la fuente de este a[G]mor
[Bm]Brota el fruto de mi [A]vida

[Em]Oh Jesús
Por ti todo lo entrego
De ti, todo lo espero
Por amor, tú por mí
Diste la vida
Por amor
Te doy yo la mía

[G]Yo, toda [Em]tuya
[Bm]Tu, todo [A]mio
[G]Eternamente [Em]tuya
[Bm]Eternamente, eterna[A]mente (x3)
[Em]Mío…
`
  },
  {
    id: 378,
    titulo: "TÓMAME",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C",
    letra: `
Intro: [C] [G] [Am] [F] (x2)

[C]Cuanto es[G]peré
Encontrar[Am]me contigo otra [F]vez
[C]Alumbras [G]mi fe
Y con[Am]tigo yo siempre esta[F]ré
[C]Vienes, me buscas, aunque huya de [G]ti
[Am]Conquistas mi alma, y me vuelvo hacia [F]ti

[F]Tu mi Se[G]ñor
Has [Em]venido para que[Am]darte
[G]Por a[F]mor
[F]Hoy vengo a pe[Fm]dirte:

[C]Tómame todo como soy
[G]Transforma mi vida y mi interior
[Am]Enséñame a amarte
[F]Como sólo tú amaste Señor
[C]Me entrego confiado a ti mi Dios
[G]Abraza mi alma por favor
[Am]Enséñame a amarte
[F]Como sólo tu a[Fm]maste Señor [C]

[C] [G] [Am] [F] (x2)
Solo: [Am] [G] [F] [Fm] [Am] [G] [F] [G]
`
  },
  {
    id: 379,
    titulo: "TRANQUILO",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "D",
    letra: `
Intro: [D] [Gmaj7] [D] [Gmaj7]

[D]Miras al frente y no sabes [G]dónde vas
Propones planes que [D]no logras realizar
Será el miedo el que te [G]nuble la razón
Te paraliza y con[A]gela el corazón
No te [D]rindas hay [F#m]mucho [G]más por conocer
[A]En la pa[D]ciencia tu [F#m]corazón [G]vuelve a [A]ver

[Bm]¡Tranquilo!
Que no [G]estás solo siempre hay alguien con[D]tigo
Y que [A]en sus brazos te carga ren[Bm]dido
Te [G]vuelves más ligero si te aban[D]donas en [A]mi
[Bm]No te agites
Cierra [G]los ojos, abre el alma y ven con[D]migo
Soy [A]tu refugio, tu resguardo, y tu a[Bm]migo
En [G]mi palabra sabrás donde es[D]ta el ca[A]mino

Te [D]vi llorar en tu ha[A]bitación
Buscando [Bm]respuesta en el [G]dolor
No [D]veas el pasado, ca[A]mina a mi lado
Yo [Bm]te levantaré, aunque [G]caigas mil veces
[A]No te rin[D]das hay [F#m]mucho [G]más por conocer
[A]En la pa[D]ciencia tu [F#m]corazón [G]vuelve a ver

[Bm]¡Tranquilo!
Que no [G]estás solo siempre hay alguien con[D]tigo
Y que [A]en sus brazos te carga ren[Bm]dido
Te [G]vuelves más ligero si te aban[D]donas en [A]mi
[Bm]No te agites
Cierra [G]los ojos, abre el alma y ven con[D]migo
Soy [A]tu refugio, tu resguardo, y tu a[Bm]migo
En [G]mi palabra sabrás donde es[D]ta el ca[A]mino
Aunque [Bm]todos te aban[G]donen
Yo es[D]taré a tu lado
Es[A]taré a tu lado
Aunque [Bm]todos te aban[G]donen
Yo es[D]taré a tu lado
Es[A]taré a tu lado (Silencio)

¡Tranquilo!
Que no estás solo siempre hay alguien [D]contigo
Y que [A]en sus brazos te carga ren[Bm]dido
Te [G]vuelves más ligero si te aban[D]donas en [A]mi
[Bm]No te agites
Cierra [G]los ojos, abre el alma y ven con[D]migo
Soy [A]tu refugio, tu resguardo, y tu a[Bm]migo
En [G]mi palabra sabrás donde es[D]ta el ca[A]mino
Aunque [Bm]todos te aban[G]donen
Yo es[D]taré a tu lado
Es[A]taré a tu lado
Es[A]taré a tu lado (x3)
`
  },
  {
    id: 380,
    titulo: "TRES CORAZONES",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Eb",
    letra: `
Intro: [Eb] [Gm] [Bb] [F]

[Eb]Su corazón acep[Gm]taba
Vivir la a[Bb]legría
Ligada al do[F]lor
[Eb]En sueños le confir[Gm]maban
[Bb]Y aún con temor aceptó la mi[F]sión

[Eb]Dos corazones u[Gm]nidos
[Bb]Entrelazados rogaban a [F]Dios
[Eb]Cuidar del tesoro más [Gm]grande
[Eb]Ofrenda divina
[F]El Hijo de Dios

[Bb]Son los cora[Eb]zones
[Gm]Que le dan vida a lo que [F]soy
[Bb]Jesús, José y Ma[Eb]ría
[Gm]Tres Corazones, en un solo A[F]mor

[Eb]Dónde cabe tanto a[Gm]mor
Que un [Bb]único Dios quiso un Cora[F]zón
[Eb]Un Corazón prisio[Gm]nero
Se que[Bb]dó en la tierra
Ex[F]puesto al do[Eb]lor

[Eb]Dos corazones u[Gm]nidos
[Bb]Entrelazados rogaban a [F]Dios
[Eb]Cuidar del tesoro más [Gm]grande
[Eb]Ofrenda divina
[F]El Hijo de Dios

[Bb]Son los cora[Eb]zones
[Gm]Que le dan vida a lo que [F]soy
[Bb]Jesús, José y Ma[Eb]ría
[Gm]Tres Corazones, en un solo A[F]mor

[Eb]Entrega[Bb]ré
[Gm]Confia[F]ré
[Eb]Descansa[Bb]ré
[Gm]Unido a [F]ellos (x2)

[Bb]Son los cora[Eb]zones
[Gm]Que le dan vida a lo que [F]soy
[Bb]Jesús, José y Ma[Eb]ría
[Gm]Tres Corazones, en un solo A[F]mor

[Bb]Son los cora[Eb]zones
[Gm]Que le dan vida a lo que [F]soy
[Bb]Jesús, José y Ma[Eb]ría
[Gm]Tres Corazones, en un solo A[F]mor
`
  },
  {
    id: 381,
    titulo: "TÚ EN MÍ, YO EN TI",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C",
    letra: `
Intro: [C] [Em] [D] (4x)

Me [C]amas tanto que te [Em]das para [D]mí
Te [C]haces pequeño para ha[Em]bitar en [D]mí
[C]Tú en [Em]mí
[D]Yo en Ti
[C]Tú en [Em]mí
[D]Yo en Ti

Me [C]amas tanto que qui[Em]siste que[D]darte
[C]Vives verdaderamente en [Em]cuerpo y [D]sangre
[C]Tú en [Em]mí, [D]Yo en Ti
[C]Tú en [Em]mí, [D]Yo en Ti

[Am]No soy [G]digno
De que [C]entres
En mi [D]casa
Pero una pa[Am]labra basta[G]rá
Para sa[C]narme
[Am]Quiero que [G]entres
[C]Solo una palabra basta[D]rá
[C]Tú en [Em]mí
[D]Yo en Ti
[C]Solo una palabra basta[D]rá
[C]Tú en [Em]mí, [D]Yo en Ti
[C]Solo una palabra basta[D]rá

Me [C]amas tanto que te [Em]das para [D]mí
Te [C]haces pequeño para ha[Em]bitar en [D]mí
[C]Tú en [Em]mí, [D]Yo en Ti
[C]Tú en [Em]mí, [D]Yo en Ti

Me [C]amas tanto que qui[Em]siste que[D]darte
[C]Vives verdaderamente en [Em]cuerpo y [D]sangre
[C]Tú en [Em]mí, [D]Yo en Ti
[C]Tú en [Em]mí, [D]Yo en Ti

No soy digno…
[C] [Em] [D] (2x)
[Am] [G] [C] (2x)
No soy digno…
`
  },
  {
    id: 382,
    titulo: "UNA LUZ",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "C (capo 5)",
    letra: `
Intro: [C] [F] [G] [F] [C] [F] [C]

Hay una [C]luz que i[F]lumina mis ca[C]minos [F] [C]
Que me a[C]compaña [F]en la oscuri[G]dad
Aunque ca[F]mine por de[G]siertos y mon[Am]ta[G]ñas [C]
Es [F]esa luz la que [G]siempre esta[C]ra.

Él es [F]Jesús mi a[G]migo incompa[C]rable
Y [F]de su mano a[G]prendo a cami[C]nar
Cuando me [F]caigo [E7]él es quien me le[Am]van[D9]ta
Él [F]va conmigo, me [G]cubre con su [C]paz. (x2)

[F]Luz que ilumina, [G]luz que da vida, [C]luz que [G]llena [Am]mi exis[G]tir
[F]Luz que [G]me alumbra, [C]luz [G]de mi [Am]vi[G]da.

Él es [F]Jesús mi a[G]migo incompa[C]rable
Y [F]de su mano a[G]prendo a cami[C]nar
Cuando me [F]caigo [E7]él es quien me le[Am]van[D9]ta
Él [F]va conmigo, me [G]cubre con su [C]paz. (x2)
`
  },
  {
    id: 383,
    titulo: "VIDA EN ABUNDANCIA",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "G (capo 1)",
    letra: `
[G]Los lirios del [C]campo y las [D]aves del cielo
[G]No se preo[C]cupan por que es[D]tán en mis manos
[Em]Tené con[C]fianza en mí
A[G]cá estoy [D]junto a vos

[G]Amá lo que [C]sos y tus circuns[D]tancias
[G]Estoy con [C]vos, con tu cruz en mi es[D]palda
[Em]Todo termi[C]nará bien
Yo [G]hago nuevas [D]todas las cosas

[Em]Yo [C]vengo a tra[G]erte [D]vida
Vida en [Em]abun[C]dancia
En a[D]bundancia
Yo soy [Em]el [C]camino
La ver[G]dad y [D]la vida
Vida en [Em]abun[C]dancia
En a[D]bundancia

([G] [C] [D] [D])

[G]No hice al [C]hombre para que es[D]té solo
[G]Caminen [C]juntos [D]como hermanos
[Em]Sopórtense mu[C]tuamente
[G]Ámense [D]unos a otros

[G]La felici[C]dad de la [D]vida eterna
[G]Empie..[C]za con[D]migo en la tierra
[Em]Senti..[C]te vivo
[G]La fiesta del [D]reino comienza acá

[Em]Yo [C]vengo a tra[G]erte [D]vida
Vida en [Em]abun[C]dancia
En a[D]bundancia
Yo soy [Em]el [C]camino
La ver[G]dad y [D]la vida
Vida en [Em]abun[C]dancia
En a[D]bundancia

[Em]Yo [C]vengo a tra[G]erte [D]vida
Vida en [Em]abun[C]dancia
En a[D]bundancia
Yo soy [Em]el [C]camino
La ver[G]dad y [D]la vida
Vida en [Em]abun[C]dancia
En a[D]bundancia
`
  },
  {
    id: 384,
    titulo: "YO TE MIRO (Pan del cielo)",
    autor: "Anónimo",
    categoria: "adoracion",
    tonoOriginal: "Am (capo 3)",
    letra: `
Intro: [Am] [F] [C] [G]

[Am]Ahí estas yo te [F]miro
[C]Tu me miras a mí, nos mi[G]ramos así

Una con[Am]quista, un a[F]mor
Que por las [C]grietas tu en[G]tras
A lo [Am]más pro[F]fundo
[D]De mi cora[G]zón

[F]Pan del [G]cielo, pan de a[Am]mor
Alimento de mi [C]vida
[F]Pan del [G]cielo, pan de a[Am]mor
Sangre y cuerpo del [C]Señor
[F] [G] [Am]Ooh

No hay a[Am]mor, más [F]grande
[C]Que el que has Dado por [G]mi
Te de[Am]jaste, tu [F]cuerpo
[D]Para poderte mirar [G]así

[F]Pan del [G]cielo, pan de a[Am]mor
Alimento de mi [C]vida
[F]Pan del [G]cielo, pan de a[Am]mor
Sangre y cuerpo del [C]Señor
[F] [G] [Am]Oohh

([Am] [F] [C] [G])

[Am]Yo te miro, [F]Tu me miras
[C]Nos miramos así, es[G]tás ahí (x3)

[F]Pan del [G]cielo, pan de a[Am]mor
Alimento de mi [C]vida
[F]Pan del, [G]pan de a[Am]mor
Sangre y cuerpo del [C]Señor (x2)

[F]Pan del [G]cielo, pan de a[Am]mor
Sana todas mis he[C]ridas
[F]Pan del [G]cielo, pan de a[Am]mor
Hasta que se apague mi [C]voz

[Am]Ahí estas, yo te [F]miro
[C]Tu me miras a mí, es[G]tás ahí
`
  },
  {
  id: 387,
  titulo: "Derrama tu gracia",
  autor: "Verónica Sanfilippo",
  tonoOriginal: "Em",
  categoria: "adoracion",
  letra: `[Intro] Em - C - D (x2)

[C] Tu pre[D]sencia es [Em] como un [D] manan[C]tial de agua [G] viva que fluye sobre mí.
[Em] Un fuego ar[D]diente que re[C]aviva y quema mi exis[Em]tir.

[C] Oh [Em] oh [D] oh (x2)

[C] Derrama tu [D] gracia, [Em] bendita pre[D]sencia,
[C] resguardo de mi [G] alma, [D] quiero ala[Em]barte por la eternidad.

[C] Oh [Em] oh [D] oh (x2)

[Em] Como jar[D]dín en [C] prima[G]vera florece en mi interior,
[Em] como el in[D]cienso que se [C] quema, eleva mi ora[Em]ción.

[C] Oh [Em] oh [D] oh (x2)

[C] Derrama tu [D] gracia, [Em] bendita pre[D]sencia,
[C] resguardo de mi [G] alma, [D] quiero ala[Em]barte.
[C] Derrama tu [D] gracia, [Em] bendita pre[D]sencia,
[C] resguardo de mi [G] alma, [D] quiero ala[Em]barte por la eternidad.

[C] Oh [G] oh [D] (x2)

[C] Rey de [G] reyes; Se[D]ñor de se[Em]ñores,
[C] Rey de la cre[G]ación; [D] Todopode[Em]roso [D].
[C] Cristo [G] Rey; Cor[D]dero de [Em] Dios,
[C] Vida de ver[G]dad; [D] Príncipe de [Em] paz.`
},
{
  id: 388,
  titulo: "Instrumento de tu amor",
  autor: "Verónica Sanfilippo",
  tonoOriginal: "A",
  categoria: "adoracion",
  letra: `[A] Así como el [E] ave vuela y la [F#m] flor crece
[Bm] todo porque tu amor lo [E] quiere.
[A] Así como el [E] árbol es re[F#m]fugio cuando llueve
[D] porque tu amor todo lo [Bm] puede.

[D] [E] Puedo [F#m] oír tu voz [D] [E] llamán[F#m]dome al desierto
[D] [E] no puedo de[F#m]cir no, [D] te [Bm] sigo aún sin [E] verlo.

Porque [Bm] sé que [A] tus [D] brazos me le[Bm]vantan [A] si me [E] caigo
[Bm] [A] quiero [D] ir contigo cami[E]nando.

[F#m] Aquí [E] está mi [D] voz [E] úsala y [F#m] hazla un [E] instru[D]mento de tu [E] amor.
[F#m] Contigo [E] yo [D] voy, [E] tu gracia [F#m] me sos[E]tiene y [D] forta[E]lece el corazón.

[D] [E] A todo lu[F#m]gar [D] [E] donde [F#m] quieras llegar
[D] [E] mi vida es [F#m] para ti, [Bm] te quiero se[E]guir.`
},
  {
    id: 389,
    titulo: "Sopla",
    autor: "Verónica Sanfilippo",
    categoria: "adoracion, espiritusanto",
    tonoOriginal: "F",
    letra: `
[Dm] Sopla, como [Bb] suave brisa [C] siempre [Dm] sopla
[Bb] Como viento [C] que renueva [F] sopla,
[Gm] y cambia [Dm] todo de lugar.

[Dm] Inunda, cada [Bb] espacio de mi [C] ser [Dm] inunda
[Bb] Con su fuego [C] abrazador [F] inunda,
[Gm] y llena [C] todo de su paz.

[F] Es el Espíritu de [C] Dios
[Dm] Luz que penetra el [Bb] corazón
[F] Y toca mi [C] alma
[Dm] Y toca mi [Bb] alma

[F] Ven a morar en [C] mí
[Dm] Inúndame y cambia
[Bb] Todo mi existir
[F] Ven a morar en [C] mí
[Dm] Inúndame y cambia
[Bb] Todo mi existir

[F] Sopla sobre [C] mí
[Gm] Llena [F] mi exis[C]tir
[Gm] Toca mi [F] alma; toca, Se[C]ñor
[Bb] Toca mi [C] alma

[F] Ven a morar en [C] mí
[Dm] Inúndame y cambia
[Bb] Todo mi existir
[F] Ven a morar en [C] mí
[Dm] Inúndame y cambia
[Bb] Todo mi existir

[C] Espíritu de [F] Dios [C] 
[Dm] Espíritu [Bb] Santo
[F] Espíritu de [C] Dios
[Dm] Espíritu [Bb] Santo

[F] Toca mi [C] alma
[Dm] Toca mi [Bb] alma
[F] Toca mi [C] alma
[Dm] Toca mi [Bb] alma
[F] Espíritu de Dios
`
  },
  {
  id: 390,
  titulo: "EN TI PERFECTO",
  autor: "Trigo 13",
  tonoOriginal: "G (capo 3)",
  categoria: "adoracion",
  letra: `
[C]Cuantas veces le he pre[D]guntado la ra[G]zón de mi exis[Em]tir,
[C]cuantas veces he du[D]dado de por [G] qué me hizo a[C]sí.
[G]Tan desnudo, tan he[D]rido,
[G]incapaz de dar a[C]mor,
[D]hoy te pido de ro[G]dillas un por [C] qué Se[D]ñor.

[Em]Pues Yo te hice a[C]sí per[G]fecto, de ver[D]dad,
[Em]pensé en cada [C] uno de tus [G] gestos para a[D]mar,
[Em]pues en ti están mis [C] huellas
[G]para que otros puedan [D] ver
[C]a través de alguien pre[G]cioso
[D]maravillas que cre[C]é. (x2)

[D]Que tú eres mi re[C]flejo... [D] aquí tienes tu por[C]qué.`
},
{
  id: 404,
  titulo: "(Tú) El único Rey",
  autor: "Tuyo",
  categoria: "adoracion",
  tonoOriginal: "A (capo 1)",
  letra: `
{Estribillo}
[A]Tú, el [E/G#]Único [F#m7]Rey
Que tiene que rei[D2]nar
El Único Se[E]ñor al que voy a ala[A]bar
Hoy levanto el cora[E/G#]__zón[F#m7]
Al que lo conquis[D2]tó
Simplemente por[E4]que Tú eres [A]Dios

{Interludio 1} [A2]
{Primera Parte}
[A2]Quiero ponerte
Por encima de [D2(6)]todo
En cada mo[F#m7(11)]mento
Sentarte en el [E11]trono

Que tu ala[A2]banza
Esté siempre en mi [D2(6)]boca
Y reco[F#m7(11)]nocer que [E11]Tú eres Dios

{Pre-Estribillo - piano y voz}
Que ala[D]barte a Ti, Se[E11]ñor
Sea [A]siempre lo [E/G#]prime[F#m7(11)]ro [A/C#]
[D]Fijo mi mirada en el [E]cielo

{Estribillo}
[A]Tú, el [E/G#]Único [F#m7]Rey
Que tiene que rei[D2]nar
El Único Se[E]ñor al que voy a ala[A]bar
Hoy levanto el cora[E/G#]__zón[F#m7]
Al que lo conquis[D2]tó
Simplemente por[E4]que Tú eres [A]Dios

{Interludio 2}
[A] [D] [A/C#] [Bm7] [E]

{Segunda Parte}
Y a [D]Ti, toda la ala[C#m]banza
Todo el po[Bm7]der y el honor
Toda la [E]gloria al Señor

Y a [D]Ti, toda la ala[C#m]banza
Todo el po[Bm7]der y el honor
Toda la [E]gloria al Señor

Y a [D]Ti, toda la ala[C#m]banza
Todo el po[Bm7]der y el honor
Toda la [E]gloria al Señor

Y a [D]Ti, toda la ala[C#m]banza
Todo el po[Bm7]der y el honor
Toda la [E]gloria al Señor

{Estribillo Final}
[A]Tú, el [E/G#]Único [F#m7]Rey
Que tiene que rei[D2]nar
El Único Se[E]ñor al que voy a ala[A]bar
Hoy levanto el cora[E/G#]__zón[F#m7]
Al que lo conquis[D2]tó
Simplemente por[E4]que Tú eres...

[A]Tú, el [E/G#]Único [F#m7]Rey
Que tiene que rei[D2]nar
El Único Se[E]ñor al que voy a ala[A]bar
Hoy levanto el cora[E/G#]__zón[F#m7]
Al que lo conquis[D2]tó
Simplemente por[E4]que Tú eres [A]Dios

{Final}
[D] [A] [D] [A]
`
},
{
  id: 412,
  titulo: "Solo por Ti, Jesús (Só por Ti, Jesus)",
  autor: "Eugenio Jorge",
  categoria: "reflexion, adoracion",
  tonoOriginal: "G",
  linkYoutube: "https://www.youtube.com/watch?v=g2KAY2Txk2w",
  letra: `
[G]Solo por ti, Je[C]sús,
me quiero consu[Bm]mir,[Em] 
como el cirio se [C]quema en tu altar,
[Am]consumirme de a[D]mor.

[G]Solo por ti, Je[C]sús,
me quiero hoy entre[Bm]gar,[Em] 
como el río se [C]entrega al mar,
[D]entregarme de a[G]mor.[G7]

Pues tu [C]eres mi amparo y mi re[D]fugio,
la alegría de mi [Em]alma.
Solo en [C]ti reposa toda mi espe[D]ranza,
no vacila[G]ré en el do[Em]lor.
Te segui[C]ré, hasta el [F]fin.[D]`
},
{
  id: 425,
  titulo: "Cuando los angeles cantan gloria",
  autor: "letra: Dalvimar Gallo (Anjos de Resgate) / traduc: Martín Valverde",
  categoria: "reflexion, adoracion",
  tonoOriginal: "E",
  linkYoutube: "https://www.youtube.com/watch?v=mGPoCMm0Mqs",
  letra: `[E]Conversando con dos [A]angeles   [F#m7]
[E]   que del cielo descend[A]ieron[F#m7]
[E]   con curiosidad les p[A]regunté[F#m7]
[E]   si conmigo siempre e[A]staban.[G#m7]

[C#m7]      Me respondieron casi s[G#m7]iempre si
[F#m7]    solo un mo[A]mento te dejam[E]os [G#m7]
[C#m]    y preocupado yo pe[G#m7]nsaba así
[F#m7]    es cuando e[A]ntra el pecado en [B]mi.

[E]   Los dos me vieron a los [A]ojos  [F#m7]
[E]   Me respondieron dicien[A]do que no [F#m7]
[E]   y dibujando una son[A]risa [F#m7]
[E]    le revelaron a mi co[A]razón [G#m7]

[C#m7]    Al recibir a Cristo E[G#m7]ucaristía
[F#m7]   quedas env[A]uelto en una  luz di[E]vina[G#m7]
[C#m]    y alrededor de ustedes[G#m7] nos quedamos
[F#m7]    todos los á[A]ngeles cantaaaaaa[B]ndo

[E]Glo oo[A]o ri[B]a,
Glo[C#m]or[A]ia,
Gl[F#m]oori[B]aa
{se repite}
A Jesú[E]s`
},
    // --- SECCIÓN: CANTOS DEL Espíritu Santo status:terminado. Revisado por Muse en 12/12/2026 ---
    {
    id: 255,
    titulo: "EL ROCK DEL ESPÍRITU SANTO",
    autor: "Anónimo",
    categoria: "alabanza, espiritusanto",
    tonoOriginal: "D",
    letra: `
Es como un [D]río, es la [G]lluvia,
Es un [A]soplo, es el [D]fuego… ¿Qué es?,
Es el [A]Espíritu de Dios que quiere [D]actuar.

Ay va [D]bajando, va cayendo,
Va [G]soplando, va ardiendo,
Es el [A]Espíritu de Dios que quiere [D]actuar.

[D]Bajando en ti, (Bajando en ti)
[G]Cayendo en ti, (Cayendo en ti)
[A]Soplando en ti, (Soplando en ti)
[D]Ardiendo en mí. (Ardiendo en mí) (x2)
`
  },
    {
    id: 266,
    titulo: "YA LLEGÓ YA LLEGÓ EL ESPÍRITU SANTO",
    autor: "Anónimo",
    categoria: "alabanza, espiritusanto",
    tonoOriginal: "G",
    letra: `
Ya [G]llegó, ya [D7]llegó, El Espíritu Santo ya [G]llegó (x2)
Lo siento en las manos, lo siento en los [D7]pies
Lo siento en el alma y en todo mi [G]ser (x2)

Aquel que [D7]caminó sobre las [G]aguas (x2)
Está [D7]aquí, está a mi [G]lado (x2)
Como un [D7]rayo cayendo sobre [G]mí (x2)
Me quema, me quema, [D7]me quema
Me quema, me quema, [G]me quema (x2)
`
  },
    {
    id: 263,
    titulo: "PENTECOSTÉS DÍA DE FIESTA",
    autor: "Anónimo",
    categoria: "alabanza, espiritusanto",
    tonoOriginal: "G",
    letra: `
[G]Pentecostés día de fiesta,
[G]Pentecostés día de gozo. [G7]
[C]Pentecostés día de la [G]Iglesia,
De la [D7]Iglesia del [G]Señor. [G7] {x2}

Ya [D7]se derrama, ya se [G]derrama,
Ya se [D7]derrama el Espíritu de [G]Dios. {x2}

[D7]Ya se siente, ya se siente...
[G]Aleluya, aleluya, Aleluya al Espíritu de Dios.
`
  },
    {
    id: 270,
    titulo: "ENCIÉNDEME",
    autor: "Hakuna",
    categoria: "adoracion, espiritusanto",
    tonoOriginal: "E",
    letra: `
[E]Hoy quiero, [A]Señor, ponerlo todo en tu presencia
[C#m]Darme hasta [B]gastarme contigo y por Ti.
[E]Hoy quiero, [A]Señor, ponerlo todo ante tu puerta
[C#m]Para en todo [B]amarte y ser[E]vir.

[B]Enciéndeme y déjame [A]arder donde haga falta,
[E]Enciéndeme y [A]déjame ser tu luz,
Y así [B]poder llevarte [A]hasta todas las almas,
Saciar [E]la sed [B]que tienes [E]Tú desde la cruz.

[E]Hoy quisiera [A]Madre, poner todo en tu presencia,
[C#m]Darme hasta [B]gastarme, decirle que sí,
[E]Hoy te pido [A]Madre, que dejes mi puerta abierta,
[C#m]Para en todo [B]amarle y ser[E]vir

[B]Enciéndeme y déjame [A]arder donde haga falta,
[E]Enciéndeme y [A]déjame ser tu luz,
Y así [B]poder llevarte [A]hasta todas las almas,
Saciar [E]la sed [B]que tienes [E]Tú desde la cruz.
`
  },
    {
    id: 271,
    titulo: "EL ESPÍRITU DE DIOS",
    autor: "Anónimo",
    categoria: "espiritusanto, reflexion",
    tonoOriginal: "D",
    letra: `
El Es[D]píritu de Dios es[G]tá en este lu[D]gar, [G]
El Es[D]píritu de Dios se [G]mueve en este lu[A]gar,
Está a[D]quí para con[G]solar, está a[D]quí para libe[G]rar,
Está a[D]quí para guiar,
El Es[G]píritu de Dios es[A]tá a[D]quí. (x2)

[D7] Muévete en [G]mi-[A]ií, Muévete en [D]mí, [Bm]
Toca mi [G]mente, mi cora[A]zón,
Llena mi [F#m]vida de tu A[Bm]mor,
Muévete en [G]mi Dios Es[A]píritu muévete en [D]mi. [Bm]
Muévete en [G]mi Dios Es[Am]píritu muévete en [G]mi. [Gm] [D]
`
  },
  {
    id: 272,
    titulo: "VEN ESPÍRITU SANTO",
    autor: "Cristóbal Fones",
    categoria: "espiritusanto",
    tonoOriginal: "D",
    letra: `
[D]Ven, Espíritu [Am7]Santo Crea[G]dor
Ven, Fuego que a[Bm]lienta la [A]vida
[F]Ven, Agua que [Cm]limpia y nos fe[Dm]cunda
[Bb]Soplo [Gm]que nos hace an[C]dar

[F]Empujas la his[Bb]toria hacia la liber[Gm7]tad
Deshaces los [F]miedos que a[C]tan
Derribas los [Dm]yugos que o[Bb]primen la [F]voz [Cm7]
Sacudes [Bb]las cobar[A7]días

[F]Más dentro de [Cm7]mí que yo [Bb]mismo
Me [A]habitas, Es[Gm7]píritu de amor
[F]Me mueves por [Cm7]dentro, me [Bb]lanzas a amar
Me [A]llenas de [Gm7]gracia y ternura.

[F]Me alzas del [Cm7]polvo, me [Bb]pones de pie
Me [A]abres de [Gm7]nuevo el camino
[F]Me imprimes a [Cm7]fuego en el [Bb]corazón
El [A]rostro de [Gm7]Cristo el Se[F]ñor.

[F]Ven, Espíritu [Cm7]Santo Crea[Bb]dor
Ven, Conso[Gm7]lador de los [A]pobres.
`
  },
    {
    id: 273,
    titulo: "ESPÍRITU DE DIOS",
    autor: "Anónimo",
    categoria: "espiritusanto, reflexion",
    tonoOriginal: "Em",
    letra: `
Es[Em]píritu de Dios,
Llena mi [D]vida,
Llena mi [C]alma,
Llena mi [B7]ser.

[Em]Lléname, lléname,
Con tu pre[D]sencia, lléname,
Lléname con tu [C]poder, lléname,
Lléname con tu bon[B7]dad.

[Em]Si Dios no vive en mí,
[D]Vivo sin rumbo,
[C]Vivo sin calma,
[B7]Vivo sin luz.
`
  },
    {
    id: 274,
    titulo: "ESPÍRITU SANTO (Athenas)",
    autor: "Athenas",
    categoria: "espiritusanto",
    tonoOriginal: "G",
    letra: `
Intro: [Em] [G] [D]

[D]Espí[Em]ritu de [G]Dios, espí[D]ritu santo
[Em]Mi alma tiene [G]sed de ti, [A]mi alma tiene sed
[Em]Espíritu de [G]Dios, espí[D]ritu santo
[Em]Mi alma tiene [G]sed de ti, [A]mi alma tiene sed

[D/F#]Espí[G]ritu santo ven a ar[A]der
[Bm]Derrama tu [G]fuego y tu po[A]der
[G]Actúa en [Bm]mí, actúa en [A]mí, actúa en mí

[D]Espí[Em]ritu de [G]Dios, espí[D]ritu santo
[Em]Mi alma tiene [G]sed de ti, [A]mi alma tiene sed
[D/F#]Espí[G]ritu santo ven a ar[A]der
[Bm]Derrama tu [G]fuego y tu po[A]der
[G]Actúa en [Bm]mí, actúa en [A]mí, actúa en mí

[Em]Estás derra[Bm]mando la un[A]ción aquí (x4)

[D/F#]Espí[G]ritu santo ven a ar[A]der
[Bm]Derrama tu [G]fuego y tu po[A]der
[G]Actúa en [Bm]mí, actúa en [A]mí, actúa en mí
[Em]Espíritu de [G]Dios, espí[D]ritu santo
`
  },
    {
    id: 275,
    titulo: "INUNDA ESTE LUGAR",
    autor: "Anónimo",
    categoria: "espiritusanto",
    tonoOriginal: "G",
    letra: `
Intro: [Am] [C] [G] [D]

[G]Tú eres la fuente de [D]vida que brota sin cesar
[Am]Inunda este lu[C]gar, Espíritu Santo
[G]Tú eres el río que [D]corre llevando vida donde no hay
[Am]Inunda este lu[C]gar, Espíritu Santo
[Em]Ven sobre nos[D]otros, llenar este lugar
[C]Con lluvia de gracia
[Am]Oh, oh ven

[G]Espí[D]ritu Santo, yo quiero cantar
[Am]Libre de todo y lleno de tu un[C]ción (x2)

( [Am] [C] [G] [D] )

[G]Tú eres la fuente de [D]vida que brota sin cesar
[Am]Inunda este lu[C]gar, Espíritu Santo
[G]Tú eres el río que [D]corre llevando vida donde no hay
[Am]Inunda este lu[C]gar, Espíritu Santo
[Em]Ven sobre nos[D]otros, llenar este lugar
[C]Con la lluvia de gracia
[Am]Oh, oh ven

[G]Espí[D]ritu Santo, yo quiero cantar
[Am]Libre de todo y lleno de tu un[C]ción (x2)

[Am]Derrama tu gloria
[C]Derrama tu fuerza
[G]Derrama tu po[D]der, Señor (x3)
[G]Espí[D]ritu Santo, yo quiero cantar
[Am]Libre de todo y lleno de tu un[C]ción (x2)
`
  },
    {
    id: 276,
    titulo: "LENGUAS DE FUEGO",
    autor: "Anónimo",
    categoria: "espiritusanto",
    tonoOriginal: "G",
    letra: `
Intro: [C9] [G/B] [D]

[C9]Como en Pentecos[G]tés estamos aquí
[C9]Todos ren[G/B]didos a tu amor
[C9]Ven sobre nos[G/B]otros, Espíritu Santo
[Am]Derrama tu [D]gloria aquí
[C9]Como en Pentecos[G]tés estamos aquí
[C9]Todos ren[G/B]didos a tu amor
[C9]Ven sobre nos[G/B]otros, Espíritu Santo
[Am]Derrama tu [C9]gloria aquí

[C9] [G] [Em] [D]
Ven, Santo Espíritu
[C9] [G] [Em] [D]
Derrama tus dones aquí
[C9]Con lenguas de [D/F#]fuego
[G]Reposa tu [C]glo[G/B]ria [Am]
[D]¡Oh ven! (x2)

[Am]Llénanos con tu po[G/B]der [D]
[Am]Llénanos con tu un[G/B]ción [D]
[Am]Llénanos con tu a[G/B]mor [D]
[C]Hasta desbor[G/B]dar [D]

[Am]Llénanos con tu po[G/B]der [D]
[Am]Llénanos con tu un[G/B]ción [D]
[Am]Llénanos con tu a[G/B]mor [D]
[C]Hasta desbor[G/B]dar [D]

[C9] [G] [Em] [D]
Ven, Santo Espíritu
[C9] [G] [Em] [D]
Derrama tus dones aquí
[C9]Con lenguas de [D/F#]fuego
[G]Reposa tu [C]glo[G/B]ria [Am]
[D]¡Oh ven! (x2)

Ven, Santo Espíritu…
`
  },
    {
    id: 277,
    titulo: "MIX DEL ESPÍRITU SANTO",
    autor: "Anónimo",
    categoria: "espiritusanto",
    tonoOriginal: "E",
    letra: `
[E]Manda el fuego, Señor
[A]Manda el [Am]fuego, Señor
[E]Y bautí[B7]zanos con tu poder (x2)

[E]Señor libéranos,
[A]Señor libéranos
[B7]Señor libéranos con tu po[E]der (x2)

El Señor nos da su amor como nadie nos lo dio
Él nos guía como estrella en la inmensa oscuridad
Al partir juntos el pan él nos llena de su amor
Pan de Dios, el pan comamos de amistad

Es mi cuerpo tomad y comed
Es mi sangre tomad y bebed
Porque yo soy vida, yo soy amor
Oh Señor, nos reuniremos en tu amor

Yo tengo un gozo en el alma ¿dónde?
gozo en el alma ¿dónde?
gozo en el alma y en mi ser
¡aleluya! ¡gloria a Dios!
es como ríos de agua viva
ríos de agua viva, ríos de agua viva en mi ser

[E]El amor de Dios es maravi[B7]lloso x3
Grande es el amor de [E]Dios
[E]Tan alto que no puedes ser más [B7]alto que él
[E]Tan bajo que no puedes ser más [B7]bajo que él
[E7]Tan ancho que no puedes estar a[A]fuera de él
[B7]Grande es el amor de [E]Dios

MANDA EL FUEGO SEÑOR…
`
  },
    {
    id: 278,
    titulo: "SECUENCIA DEL ESPÍRITU SANTO",
    autor: "Anónimo",
    categoria: "espiritusanto",
    tonoOriginal: "Am (capo 1)",
    letra: `
[Am]Ven, dulce [C]huésped del [Am]alma,
descanso de [C]nuestro [Am]esfuerzo.
tregua en el [C]duro [Am]trabajo,
brisa en las [C]horas de [Am]fuego,
gozo que [C]enjuga las [Am]lágrimas,
y [C]reconforta en los [E]duelos.

[A] - [A] - [A] - [F+] [F+] [G+] [G]

[Am]Ven, Espíritu Santo de [C]Dios,
mándanos [Am]tu luz.
Padre amoroso [Am] [F]del pobre,
[C]don, en tus [Dm]dones [E]espléndidos.
[Am]Luz que penetra en las [C]almas:
te [Am]necesitamos.
Fuente del mayor [Am] [F]consuelo. [C]Ven
[Dm]Espíritu [E]Divino.
[Am]Ven Espíritu [F]Santo de Dios
[Am]Ven Espíritu [F]Santo de Dios
[Am]Ven Espíritu [F]Santo de Dios

[Am]Entra hasta el [C]fondo del [Am]alma,
[C]divina [Am]luz y enriquécenos.
[C]Mira el va[Am]cío del hombre
[C]Si tú le [Am]faltas por dentro;
[C]mira el po[Am]der del pecado
[C]cuando no en[E]vías tu aliento.
[Am]Ven, Espíritu Santo de [C]Dios,
mándanos [Am]tu luz ...

[Am]Riega la [C]tierra en se[Am]quía,
[C]sana el co[Am]razón enfermo,
[C]lava las [Am]manchas, infunde
[C]calor de [Am]vida en el hielo,
[C]doma al Es[Am]píritu indómito,
[C]guía el que [E]tuerce el sendero.

[Am]Reparte tus [C]siete [Am]dones
[C]según la [Am]fe de tus siervos.
[C]Por tu bon[Am]dad y tu gracia
[C]dale al es[Am]fuerzo su mérito;
[C]salva al que [Am]busca salvarse
[C]y danos tu [E]gozo eterno.
[Am]Ven, Espíritu Santo de [C]Dios,
mándanos [Am]tu luz ...
`
  },
    {
    id: 279,
    titulo: "SANTO ESPÍRITU",
    autor: "Anónimo",
    categoria: "espiritusanto",
    tonoOriginal: "C",
    letra: `
Intro: [C] [F] [C] [G] [C] [Am] [F] [C]

[C]Santo espíritu ven, santo espíritu [G]ven a [C]mí
Santo espíritu [Am]ven a [F]mí (x2)

[C]Ven espíritu santo, ven a [G]llenar mi corazón
[Am]Y enciende en el fuego de tu [F]amor
[C]Envía hoy tu espíritu. Tu espíritu [G]creador
[Am]Y renueva hoy la tierra y tu [F]creación

[C]Santo espíritu ven, santo espíritu [G]ven a [C]mí
Santo espíritu [Am]ven a [F]mí (x2)

[C]Oh Dios que ilumi[G]naste mi cora[C]zón
[Am]Conduce tu espí[F]ritu consola[C]dor.
[C]Hazme más dócil [G]a tu inspira[C]ción [F#m]
[Am]Quiero gozar [F]siempre de bien y de tu con[C]suelo.

[C]Santo espíritu ven, santo espíritu [G]ven a [C]mí
Santo espíritu [Am]ven a [F]mí (x2)

Puente: [Am] [Em] [F] [Fm] / [Am] [C] [F] [G]

Santo espíritu [D]ven (santo espíritu ven (ven a mi))
santo espíritu [A]ven a mi
Santo espíritu [Bm]ven (santo espíritu ven (a mi)) [G]a mi

[C]Oh Dios que ilumi[G]naste mi cora[C]zón
[C]Hazme más dócil [G]a tu inspira[C]ción
`
  },
  // Agregar esta estructura dentro del arreglo 'canciones' en lista_canciones.js

{
    id: 418,
    titulo: "Fuego",
    autor: "Don Fer / Luz de Jesús",
    categoria: "espiritusanto",
    tonoOriginal: "A",
    letra: `
{Intro:}
[||:] [Bmaj7] [Amaj7] [|] [Bmaj7] [Amaj7] [:||]
[||:] [G#dis] [C#7] [|] [G#dis] [C#7] [:||]
[F#maj7] [E13] [|%|]

[F#maj7]Fuego, [E13]de paz y amor
[F#maj7]Fuego, [E13]del corazón

Fuego que penetra en la mente
en el cuerpo y en el corazón
Fuego que me enciende la vida
Renueva mi esperanza

[F#maj7]Fuego, [E13]de Vino y Pan
[F#maj7]Fuego, [E13]de luz y sal
Fuego que libera ataduras
Que van matando el alma
Fuego que me quita los miedos
Que siento que me atrapan

[Bm7]      [F#maj7] [E13]
Mi Señor, fuego de amor
Mi Señor, fuego de amor
[Dmaj7]
En las noches que me inquietan

[C#m7]Las sombras del dolor
[Dmaj7]Este fuego se me adentra
[C#m7]Me abraza y da calor        
[Bm7]Amoroso me [E7]cobija      
[Aadd9]Me alumbra el [Dmaj7]corazón
[Bm7]Y me guía por caminos        
[C#7]Que llevan al [D7]amor [C#7] [C#dis] [F#7#5] [F#7]

{silencio una vez
puente = intro
Silencio una vez}

Fuego, carisma y don
Fuego, sudor y sal

Fuego que me da la confianza
de andar en esta barca
Fuego que me lleva a los mares
Profundos por las almas

[Bm7]Mi Señor, [F#maj7]fuego de amor[E13]
[Bm7]Mi Señor, [F#maj7]fuego de amor[E13]
{3x}
`
},
    // --- SECCIÓN: CANTOS DE Salida. Revisado por Muse en 12/12/2026 ---
  {
    id: 230,
    titulo: "ÁNGELES DE DIOS",
    autor: "Dei Verbum",
    categoria: "salida",
    tonoOriginal: "E",
    letra: `
[E]Si sentí su murmullo muy cerca de [B]ti,
Un ángel llegando para reci[A]bir,
Todas tus oraciones y llevarlas [E]al [B]cielo.
[E]Así abre el corazón y comienza alabar
[B]el gozo del cielo todo sobre el altar
[A]hay un ángel llegando y bendiciones en sus [B]manos.

[E]Hay ángeles volando en este [B]lugar
En medio del pueblo y junto al [A]altar
Subiendo y bajando en todas las [E]direccio[B]nes
No [E]sé si la iglesia subió o si el cielo [B]bajó
Si sé que está lleno de ángeles de [A]Dios
Porque el mismo [B]Dios está a[E]quí.

[E]Cuando los Ángeles pasan la iglesia se alegra,
[B]Ella canta ella llora ella ríe y congrega,
[A]Enfrenta el infierno disipa el mal.
[E]Siente la brisa del vuelo de tu ángel ahora,
[B]Confía hermano pues esta es tu hora,
[A]La bendición llegó y [B]te la vas a lle[E]var.
`
  },
  {
    id: 231,
    titulo: "DEMOS GRACIAS AL SEÑOR",
    autor: "Cesáreo Gabaráin",
    categoria: "salida",
    tonoOriginal: "A",
    letra: `
Demos [A]gracias al Señor, [D]demos [A]gracias;
Demos [D]gracias [E]al Se[A]ñor. (x2)

Por las ma[D]ñanas las aves can[A]tan,
Las ala[E]banzas a Cristo Salva[A]dor;
Y tú, her[D]mano, ¿por qué no [A]cantas
Las ala[E]banzas a Cristo Salva[A]dor?

Por las tar[D]des las flores can[A]tan,
Las ala[E]banzas a Cristo Salva[A]dor:
Y tú, her[D]mano, ¿por qué no [A]cantas
Las ala[E]banzas a Cristo Salva[A]dor?

Por las no[D]ches los cielos can[A]tan,
Las ala[E]banzas a Cristo Salva[A]dor;
Y tú, her[D]mano, ¿por qué no [A]cantas
Las ala[E]banzas a Cristo Salva[A]dor?
`
  },
  {
    id: 232,
    titulo: "ÉXODO Y LIBERACIÓN",
    autor: "Alejandro Mejía",
    categoria: "salida",
    tonoOriginal: "Dm",
    letra: `
Peregrino a dónde [Dm]vas, Si no [F]sabes a [Gm]dónde [A7]ir,
Peregrino por un [Dm]camino, Que [C]va a mo[Dm]rir.
[Dm]Si el desierto [F]es un arenal,
[Gm]El desierto de [A7]tu vivir
[Dm]Quien te guía y te a[C]compaña, En tu sole[Dm]dad.

Solo [Gm]Él mi [Dm]Dios, que me [F]dio la liber[A7]tad
Solo [Gm]Él mi [Dm]Dios, [C]me guia[Dm]rá.

[Dm]Peregrino que a [F]veces vas,
[Gm]Sin un rumbo en tu [A7]caminar,
[Dm]Peregrino que vas, [C]Cansado de tanto an[Dm]dar.
[B7]Busca [Em]fuentes para tu [G]sed
Y un [Am]rincón donde descan[B7]sar,
Vuelve [Em]amigo que aquí en mi [D]casa
Lo encontra[Em]rás.

Solo [Am]Él mi [Em]Dios, que me [G]dio la liber[B7]tad
Solo [Am]Él mi [Em]Dios, [D]me guia[Em]rá. (x2)
`},
  {
    id: 234,
    titulo: "OH PECADOR",
    autor: "Anónimo",
    categoria: "salida",
    tonoOriginal: "Em",
    letra: `
[Em]¡Oh! pecador ¿dónde vas errante?,
[D]¡Oh! pecador ¿dónde vas errante?,
[Em]¡Oh! pecador ¿dónde vas errante?,
¿[C]A [B7]dónde [Em]irás?

[Em]De tu ambición el amor se esconde,
[D]De tu ambición el amor se esconde,
[Em]De tu ambición el amor se esconde,
¿[C]A [B7]dónde [Em]irás?

[Em]Busca la paz el mal te está asechando,
[D]Busca la paz el mal te está asechando,
[Em]Busca la paz el mal te está asechando,
¿[C]A [B7]dónde [Em]irás?
`
  },
  {
    id: 235,
    titulo: "QUIERO ALABARTE",
    autor: "Maranatha, Eduardo Ortiz Tirado",
    categoria: "salida",
    tonoOriginal: "E",
    letra: `
Quiero ala[E]barte más y más aún,
Quiero ala[C#m]barte más y más aún,
[A]Buscar tu voluntad, tu [F#m]gracia cono[F#]cer,
Quiero ala[B]barte.

Quiero ser[E]virte más y más aún,
Quiero ser[C#m]virte más y más aún,
[A]Buscar tu voluntad, tu [F#m]gracia cono[F#]cer,
Quiero ser[B]virte.

Quiero a[E]marte más y más aún,
Quiero a[C#m]marte más y más aún,
[A]Buscar tu voluntad, tu [F#m]gracia cono[F#]cer,
Quiero a[B]marte.

Las [E]aves del cielo cantan para ti,
Las [C#m]bestias del campo reflejan su poder,
[A]Quiero cantar, [F#m]quiero le[F#]vantar mis manos a [B]ti. (x2)

[E]Gloria a Dios Aleluya,
[C#m]Gloria a Dios Aleluya,
[A]Gloria a Dios Aleluya,
[B]Gloria a Dios Alelu[E]ya.
`
  },
  {
    id: 236,
    titulo: "TE DOY GRACIAS JESÚS",
    autor: "Anónimo",
    categoria: "salida",
    tonoOriginal: "D",
    letra: `
Te doy gracias Je[D]sús,
Por haberme encon[Bm]trado,
Por haberme sal[G]va[A]do,
Te doy gracias Je[D]sús. (x2)

Hoy ya sé el ca[D]mino,
Y hacia él me di[Bm]rijo,
Por la senda ben[G]dita,
Que representa al [A]hijo.

[D]Mi amor era pequeño,
[Bm]Ya lo he encontrado,
[G]Y ese pequeño amor,
[A]Ya se ha agigan[D]tado.
`
  },
  {
    id: 237,
    titulo: "TUS MARAVILLAS",
    autor: "Anónimo",
    categoria: "salida",
    tonoOriginal: "Am",
    letra: `
Intro: [Am] [Em] [F] [C] [Dm] [Am] [F] [G] (x2) [Am]

Ahora [F]puedes [G]dejarme
Ir en paz, [Em]oh, Se[Am]ñor,
Porque he visto [Dm]tus [C]maravi[Bb]llas [G]
Y tu pueblo [F]en [G]fiesta
Por las calles [Em]marcha[Am]rá
Cantará todas [Dm]tus [C]maravi[Bb]llas. [G]

[Am]En [Em]tu presencia [F]que llena de [C]amor
[Am]Toda la [Em]vida y [F]cada jor[C]nada
[Bb]Contigo un alma [F/A]sola
[Gm]Somos un solo [F]corazón
[Bb]La luz que en ti re[F/A]splandece
[Gm]Por siempre ilumi[C]nará.

Ahora [F]puedes [G]dejarme
Ir en paz, [Em]oh, Se[Am]ñor,
Porque he visto [Dm]tus [C]maravi[Bb]llas [G]
Y tu pueblo [F]en [G]fiesta
Por las calles [Em]marcha[Am]rá
Cantará todas [Dm]tus [C]maravi[Bb]llas. [G]
`
  },
  {
    id: 238,
    titulo: "TOMADO DE LA MANO",
    autor: "Brotes de Olivo",
    categoria: "salida",
    tonoOriginal: "C",
    letra: `
[C]Tomado de la [F]mano con Jesús yo [G]voy,
Le sigo como o[Em]veja que encontró al pas[Am]tor.
Tomado de la [F]mano con Jesús yo [G]voy,
A donde Él [C]va. (x2)

[C]Si Je[F]sús me dice a[G]migo,
Deja [Em]todo y ven con[Am]migo,
Donde [F]todo es más her[G]moso y más fe[C]liz.

[C]Si Je[F]sús me dice a[G]migo,
Deja [Em]todo y ven con[Am]migo,
Yo mi [F]mano pondré en la [G]suya e iré con [C]Él.

[C]Yo te lle[F]varé a[G]migo,
[Em]A un lugar [Am]junto conmigo,
[F]Donde el sol ya [G]las estrellas, aún bri[C]llan más.

[C]Yo te lle[F]varé a[G]migo,
[Em]A un lugar [Am]junto conmigo,
[F]Donde todo es [G]más hermoso y más fe[C]liz.
`
  },
  {
    id: 239,
    titulo: " Uno (versión estudio)",
    autor: "Kayrós",
    categoria: "salida",
    tonoOriginal: "G(capo3)",
    letra: `
Intro: [G] [C] [Em] [D]

[G]En un [C]mundo que no [Em]gira en mi [D]dirección,
[G]sobre ca[C]minos que no of[Em]recen una [D]solución.
[G]No [C]voy pues [Em]sé que hay [D]algo mejor,
[G]y en [C]mi inte[Em]rior es[D]cucho tu voz.

[G]Y al est[C]ar yo camin[Em]ando en contra [D]del reloj,
[G]fui un i[C]luso al pen[Em]sar que estaba [D]solo yo.
[G]Tu f[C]uego en [Em]mí lo es[D]tá pidiendo:
[G]un[C]irme en [Em]ti, ser [D]uno solo.[Am]

[Am]Ven a nuest[Em]ra presen[G]cia,
danos [C]esa fuerza de gri[D]tar a una voz.

[G]Danos[C] un [Em]solo cora[D]zón
[G]y[C] una [Em]sola [D]alma Señor,
[G]que [C]tu amo[Em]r sea [D]de nosotros,
uno [D]solo y el mismo
[G]Dios. [C]EOoh [C]eooo [D]eooo

[G]Y ahora u[C]nidos con el [Em]fuego de tu Es[D]píritu,
[G]ya no hay [C]miedo de tor[Em]mentas pues a[D]quí estás Tú.
[G]¿Quién [C]contra [Em]mí?, si es[D]tás conmigo,
[G]tu ha[C]blar en [Em]mí es [D]mi destino.

[Am]Ven a nuest[Em]ra presen[G]cia,
danos [C]esa fuerza de gri[D]tar a una voz.

[G]Danos[C] un [Em]solo cora[D]zón
[G]y[C] una [Em]sola [D]alma Señor,
[G]que [C]tu amo[Em]r sea [D]de nosotros,
uno [D]solo el reino de
[G]Dios. [C]EOoh [C]eooo [D]eooo

[G]Uno solo [C]y el mismo [Em]Dios, [D]
[G]Uno solo [C]y el mismo [Em]Dios. [D]
([Am]Ven a nuestra pre[Em]sencia, [G]ven a [C]mí) [D]
[G]Uno solo [C]y el mismo [Em]Dios. (x5) [D]`
},
  {
    id: 240,
    titulo: "VEN Y SÍGUEME",
    autor: "Anónimo",
    categoria: "salida",
    tonoOriginal: "G",
    letra: `
Ven y [G]sígueme, no [D]mires a[C]trás
Que de[D]lante está el [G]reino, mi [C]reino de [D]paz. (x2)

[G] [C] [G] [D]

[G]Desde antes de for[C]marte, aún
[G]En mi mente te te[D]nía ya
[Em]Ya te[Bm]nía asig[D]nado para [C]ti, [G] [Am]
un lla[D]mado.

Ven y [G]sígueme, no [D]mires a[C]trás
Que de[D]lante está el [G]reino, mi [C]reino de [D]paz. (x2)

[G]Y ahora, a ti te [C]toca actuar
[G]Da el paso que [D]tienes que dar
[Em]Deja [Bm]todo, [D]Toma [C]tu cruz [G] [Am]
Y [D]sígueme.

Ven y [G]sígueme, no [D]mires a[C]trás
Que de[D]lante está el [G]reino, mi [C]reino de [D]paz. (x2)

[G]Es tan grande mi a[C]mor por ti
[G]Que para que pu[D]dieras tú vivir
[Em]Mi [Bm]sangre, cla[D]vado en la [C]cruz [G] [Am]
Yo ver[D]tí.

Ven y [G]sígueme, no [D]mires a[C]trás
Que de[D]lante está el [G]reino, mi [C]reino de [D]paz. (x2)

[G]Ahora esta es tu [C]decisión
[G]Tú sabes lo que para [D]ti es mejor
[Em]Rec[Bm]uerda que por [D]siempre [C]estaré[G] [Am]
junto a [D]ti.

Ven y [G]sígueme, no [D]mires a[C]trás
Que de[D]lante está el [G]reino, mi [C]reino de [D]paz. (x2)
`},
  {
    id: 174,
    titulo: "ALMA MISIONERA",
    autor: "P. Enrique García Vélez",
    categoria: "salida",
    tonoOriginal: "G",
    letra: `
Se[G]ñor, toma mi vida [C]nueva
antes de que la es[G]pera
desgaste años en [D]mi [C] [D]
Es[G]toy dispuesto a lo que [C]quieras
no importa lo que [G]sea
[D] tu llámame a ser[G]vir. [D]

Llé[G]vame donde los [D]hombres
nece[Em]siten tus [C]palabras
nece[G]siten mis ganas de vi[D]vir
donde [G]falte la espe[D]ranza
donde [Em]falte la ale[C]gría
simple[G]mente [D] por no saber de [G]ti. [C] [D]

[G]Te doy, mi cora[C]zón sincero
[G]para gritar sin miedo,
[D]tu gran[C]deza, Se[D]ñor.
[G]Tendré, mis manos [C]sin cansancio,
[G]tu historia entre mis labios,
[D]y fuerza en la ora[G]ción. [D]

[G]Y así, en marcha [C]iré cantando,
[G]por calles predicando.
[D]Lo be[C]llo que es tu [D]amor.
[G]Señor, tengo alma [C]misionera,
[G]condúceme a la tierra,
[D]que tenga sed de [G]Dios.
`
  },
  {
    id: 155,
    titulo: "Resucitó",
    autor: "Comunidad Católica Shalom - Ressuscitou",
    tonoOriginal: "G",
    categoria: "pascua, salida",
    letra: 
`[G] [D/F#] [Em] [D] [C] [G/B] [Am7] [D4] (Intro)
[G] [D/F#] [Em] [D] [Am] [G/B] [C] [A/C#] [D4] [D]

[G]Nuevo día sur[D]gió 
Y el [Em]pueblo que en las ti[C]nieblas vió
Una in[G]tensa luz, tu [D]brillo
Y Tu [C]gloria [Am] a resplande[D]cer

[G]Todos a cami[D]nar
Un ca[Em]mino abierto por [C]tus manos
Nueva [G]obra al fin ya po[D]demos ver,
[C]nueva cre[G/B]ación

[Am]Nosotros somos los al[Em]canzados por tu [G]luz [D]
[Am]Fruto de [C]tu [Em]obra en la [D4]cruz [D]

El Se[G]ñor, [D/F#]nuestro Dios
Quien me[Em]rece el loor, todo [C]nuestro amor
Es el [G]Rey que ven[D/F#]ció 
Al Cor[Em]dero, Vic[C]toria, po[D]der, honor, gloria (x2)
Resuci[G]tó! [D/F#] [Em] [C]

[G]Solo un pueblo, un [D/F#]cuerpo, un [Em]canto a Tu lo[C]or
[G]Tu Iglesia, tu es[Am]posa ce[Em]lebra Tu a[C]mor

[G]Soberano / [D]Majestuoso / [Em]Glorioso / [C]Ven[G/B]-[Am]ce-[D]dor!
[G]Todos juntos / [D]Y en fiesta
[Em]Un banquete que [C]no ce[D4]sa[D]rá. (Repite Coro)

[E4]¡Que no ce[E]sará!

El Se[A]ñor, [E/G#]nuestro Dios
Quien me[F#m]rece el loor, todo [D]nuestro amor
Es el [A]Rey que ven[E/G#]ció 
Al Cor[F#m]dero, Vic[D]toria, po[E]der, honor, gloria.

El Se[A]ñor, [E/G#]nuestro Dios
Quien me[F#m]rece el loor, todo [D]nuestro amor
Es el [A]Rey que ven[E/G#]ció 
Al Cor[F#m]dero, Vic[D]toria, po[Bm]der, [F#m]honor, [E]gloria 

Resuci[A]tó! [E/G#] [F#m] [D]
Resuci[A]tó! [E/G#] [F#m] [D]
Resuci[A]tó!`
},
{
    id: 398,
    titulo: "Corazón de Padre (San José)",
    autor: "Anónimo",
    tonoOriginal: "C (capo 1)",
    categoria: "reflexion, salida",
    letra:` (capo 1)
[C]Venimos a ti San [G]José, 
con [Am]un corazón de [Em]madera,
para que [F]talles en tu [C]taller,
Humil[F]dad, [C]ternura, pu[G]reza.

[C]Queremos de ti [G]aprender 
a soñar sin dar [Am]paso a la[Em]duda,
a ser [F]fiel sin dejarse [C]vencer por el
[F]camino, la fa[C]tiga, la [G]lucha.

    [F]Escucha nuestra ora[C]ción,
    [G]Fiel custodio de Ma[C]ría,
    [F]Modela en nuestros cora[C]zones
    [F]El Rostro del Me[G]sías.

[C]Enséñanos, Buen Jo[G]sé,
[Dm]cómo hacer frente a tanta desesper[Am]anza,
[F]cómo se sirve sin mirar a [C]quién,
[F]cómo en silencio se vive, se a[G]vanza.

[C]Enséñanos cómo a[G]mar
[Dm]con libertad y ternura de [Am]madre,
[F]Cómo se puede ser luz sin bri[C]llar,
[F]cómo tener como [G]tú,
un corazón de [C]padre.

[C]Venimos a ti, San [G]José,
[Am]para escucharte hablar con tu [Em]vida,
[F]porque tú sabes obe[C]decer,
[F]sin protestar, sin [C]que haya he[G]ridas.

[C]Queremos de ti apren[G]der
[Am]a morir en dulce aban[Em]dono
[F]Y en los brazos de la Buena [C]Madre,
[F]como tú, ce[C]rrar los [G]ojos.

[F]Escucha nuestra ora[C]ción,
[G]Fiel custodio de Ma[C]ría,
[F]Modela en nuestros cora[C]zones
[F]El Rostro del Me[G]sías.

{Sube un tono}
[G]Escucha nuestra ora[D]ción,
[A]Fiel custodio de Ma[D]ría,
[G]Modela en nuestros cora[D]zones
[G]El Rostro del Me[A]sías. [D] 
`},
{
id: 399,
titulo: "El profeta",
autor: "Anónimo",
categoria: "salida",
tonoOriginal: "Am (capo6)",
letra: `
{Intro}
[Am] [C] [G] [C] [Dm] [Am] [E7] [Am]
 
{Verse}
[Am]Antes que te [C]formaras dentro del 
[G]vientre de tu [C]madre
[Dm]Antes que tú [Am]nacieras te 
[E7]conocía y te [Am]consagré
[Am]Para ser mi [C]profeta de las 
[G]naciones yo te [C]escogí:
[Dm]Irás donde te [Am]envíe lo que te 
[E7]mande [Am]proclamarás.
 
{Coro}{bold}
[Am]Tengo que gritar, [C]tengo que arriesgar. 
[G]¡Ay de mí si no lo [C]hago!
[G]¿Cómo [Am]escapar de tí?, 
[G]¿cómo no [Am]hablar?, 
[E7]¡si tu voz me quema [Am]dentro! [(bis)]{/bold}

{Verse}
[Am]No temas [C]arriesgarte porque 
[G]contigo yo [C]estaré.
[Dm]No temas [Am]anunciarme porque en tu 
[E7]boca yo [Am]hablaré.
[Am]Te encargo hoy mi [C]pueblo para 
[G]arrancar y [C]derribar.
[Dm]Para [Am]edificar 
[E7]destruirás y [Am]plantarás.

[Coro]
[Am]Tengo que gritar, [C]tengo que arriesgar. 
[G]¡Ay de mí si no lo [C]hago!
[G]¿Cómo [Am]escapar de tí?,
[G]¿cómo no [Am]hablar?, 
[E7]¡si tu voz me quema [Am]dentro! [(bis)]

{verso}
[Am]Deja a tus [C]hermanos, deja a tu 
[G]padre y a tu [C]madre,
[Dm]Abandona tu [Am]casa porque la 
[E7]tierra gritando [Am]está.
[Am]Nada traigas [C]contigo porque a tu 
[G]lado yo [C]estaré.
[Dm]Es hora de [Am]luchar porque mi 
[E7]pueblo sufriendo [Am]está.

{Coro}{bold}
[Am]Tengo que gritar, [C]tengo que arriesgar. 
[G]¡Ay de mí si no lo [C]hago!
[G]¿Cómo [Am]escapar de tí?, 
[G]¿cómo no [Am]hablar?, 
[E7]¡si tu voz me quema [Am]dentro! [(bis)]{/bold}
`
},
{
  id: 424,
  titulo: "¡Ríndete! (Renda-se!)",
  autor: "Walmir Alencar / Ministério Adoração e Vida",
  categoria: "salida, alabanza",
  tonoOriginal: "Bm",
  linkYoutube: "https://www.youtube.com/watch?v=ioXBp05lIQk",
  letra: `
{intro: Kike}
{Oliver}
Reina e[Bm]l Se[G]ñor![A]	Toda la tierra verá
e-Él v[Em7]olverá [G]con gl[Bm]oria, fuer[A]za y poder
De cad[Em7]a  nac[G]ión,	tod[Bm]os ac[A]udiran
Al oír a[Em] los		[D/F#]ángele[G]s  anu[Bm]nciando[A]
Y a[Em7]sí delante [G]del Rey de r[Asus4]eyes tem[A]blarán

{Walace}
[D]Gloria y m[A/C#]ajestad [Bm]al Re[F#m]y,	Cristo [G]Jesus
[D/F#]Cordero[Em] Santo, [C]Raiz d[D]e David
Que am[A/C#]ó al m[Bm]undo y[F#m] abrió las[G] puertas del cielo
[D/F#]A todo a[Em]quel que[A] El re[G]dimir

{da capo}
{Oli}
[A][Bm]Ríndete! Aún [F#m]hay tiempo de retornar
{Walace}
[Em]Ríndete! V[F#m]ida nueva recibirás
{Kike}
[G]Ríndete![F#m] Abandónat[Em7]e sin re[F#]servas
{Oliver}
[Bm]Ríndete! el[A9] Señor dice y cumplirá
{Walace}
[Em7]Ríndete! To[F#m]da lágrima enjugará
{Kike}
[G]Ríndete[F#m]! a aqu[Em7]el que er[G]a, qué es [F#]y que ha de venir!

{solo}
D  A/C#  Bm  A
[G] [Em] [F#] [Bm]
[D] [Em] [Bm]
[G] [Em] [F#]

{Kike}
Reina el[Bm] Señ[G]or!	[A]Toda la tierra verá
e-El v[Em7]olverá [G]con gl[Bm]oria, fuer[A]za y poder
De cad[Em7]a   na[G]ción,	to[Bm]dos a[A]cudiran
Al oír a[Em] los		[D/F#]
{todos}
ángele[G]s  anu[Bm]nciando[A]
Y a[Em7]sí delante [G]del Rey de r[Asus4]eyes tem[A]blarán
[D]Gloria y m[A/C#]ajestad [Bm]al Re[F#m]y,	Cristo [G]Jesus
[D/F#]Cordero[Em] Santo, [C]Raiz d[D]e David
Que am[A/C#]ó al m[Bm]undo y[F#m] abrió las[G] puertas del cielo
[D/F#]A todo a[Em]quel que[A] El re[D]dimir {x2}
[G][Bm][A]
[Em][Bm][A]
[Em][G]R[Bm]índete!
`
},
{
  id: 427,
  titulo: "Viva Cristo Rey",
  autor: "Jésed",
  categoria: "entrada, salida, alabanza",
  tonoOriginal: "G",
  letra: `G D C D (x2)

[G]un grito de guerra
se e[D]scucha en la faz de la t[C]ierra
y en todo l[D]ugar

los p[G]restos guerreros
emp[D]uñan su espada
y se en[C]listan para pe[D]lear

para [G]eso han [D]sido entre[Em]nados
defe[C]nderan la ve[D]rdad
y n[G]o les se[D]ra arreb[Em]atado
el [C]fuego que en su sangre e[D]sta

{coro}{bold}
Viva Cristo [G]Rey, Viva Cr[D]isto R[Em]ey
el g[C]rito de guerra que enci[D]ende la tierr[G]aaaaa
Viva Cr[D]isto R[Em]ey, nue[C]stro soberano Se[D]ñor,
nu[C]estro capitan y ca[D]mpeon,
pele[C]ar por [D]Él, es todo un ho[G]nor[D][C][D]{2x}{/bold}

sabemos que esta batalla no es facil
y muchos se acobardaran
y bajo los dardos de nuestro enemigo
sin duda pereceran

yo tendre mi espada en alto
como la usa mi Señor
a el nada lo ha derrotado
su fuerza es la de Dios

{coro}

no conocemos mayor alegria
no existe mas honroso afan
que con mis hermanos estar en la liena
y juntos la vida entregar

a El que merece la gloria
y nos recluto por amor
ante El la rodilla se dobla
y se postra el corazon

{coro x2}`
},
{
  id: 429,
  titulo: "REGALO DEL CIELO",
  autor: "Athenas",
  categoria: "salida, boda",
  tonoOriginal: "G (capo 2)",
  linkYoutube: "https://www.youtube.com/watch?v=YucOQDsNhog",
  //linkPartitura: "",
  letra: `
Intro: [G] [G/B] [C] [C]

Estrofa 1:
[G]Lo que alguna vez soñaba
[Bm]Lo que yo me imaginaba
[C]Lo que le pedía al Señor en un [G]amor
[Em]No se compara
Con lo que [Bm]vivimos vos y yo
[C]No se compara
[G]Un cuento de hadas,
[Bm]Una historia de princesas,
[C]O el mejor el final feliz que se [G]escribió
[C]No se comparan
Con lo que [Bm]vivimos vos y yo
[C]No se comparan

{coro}{bold}
[G]Regalo del [C]cielo
[G]Luz de mis [C]ojos
[Em]Gracias le [Bm]doy a [C]Dios
Porque [Am]sos vos
Una [D]prueba de su [G]amor{/bold}

Estrofa 2:
[Em]En los días más felices
[C]Y aún si se pone difícil
[G]Yo prometo siempre amarte y serte [D]fiel
[Em]Juntos iremos de la mano
[Bm]Hacia el Cielo vos y yo
[C]Juntos [D]iremos

{coro}{bold}
[G]Regalo del [C]cielo
[G]Luz de mis [C]ojos
[Em]Gracias le [Bm]doy a [C]Dios
Porque [Am]sos vos
Una [D]prueba de su [G]amor{/bold}

{coro}{bold}
[G]Regalo del [C]cielo
[G]Luz de mis [C]ojos
[Em]Gracias le [Bm]doy a [C]Dios
Porque [Am]sos vos
Una [D]prueba de su [G]amor{/bold}

{final:}
[Em]Gracias le [Bm]doy a [C]Dios
Porque [Am]sos vos
Una [D]prueba de su [G]amor`
  },
    // --- SECCIÓN: CANTOS DE La Pasión. Revisado por Muse en 12/12/2026 ---
  {
    id: 156,
    titulo: "¿QUÉ VISTE EN MI? (“I” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "F",
    letra: `
[F]Ahí estás [F]Tú, esperando [Dm]la sentencia en silencio
Se alza [Am]un grito entre la gente,
que pre[A#]fiere a un criminal [C]antes que a ti.

[F]Y allí estás [F]Tú, tan llagado que [Dm]cuesta
reconocerte,
entre [Am]burlas e insultos, [A#]sin amor sin amigos,
[A#]hemos huido todos [C]de la cruz.

Pues [A#]yo también he [C]sido uno de ellos
he pre[F]ferido cual[C]quier cosa antes [Dm]que, a ti,
te he da[A#]do la espalda un [C]sinfín de veces,
no [F]he dejado [C]que te muevas [Dm]en mí
y [A#]aun así dices que [C]me amas, no [F]sé qué viste en
mí.

[F]¿Qué viste en [F]mí? Sabes [Dm]que yo no merezco
tanto,
pero [Am]yo necesito, [A#]tu amor infinito
Por [A#]favor, no me [C]dejes sin ti.

Ayú[A#]dame a que val[C]ga la pena,
me he da[F]do [C]cuenta que no [Dm]puedo estar sin ti.
Que [A#]valga la pena: que [C]viva tu condena,
[F]junto a María [C]de rodillas [Dm]ante ti.
[A#]Perdóname, a[C]hora aquí me tienes, derra[F]mado a
tus pies.

Sé que [A#]cometí el [C]error [F]de antepo[C]ner [Dm]a tus
caminos la razón.
Sé que [A#]volveré a [C]caer, [F]más de [C]mil ve[Dm]ces fallaré a
tu perdón,
y [A#]aun así dices [C]que me amas, no [F]sé qué viste en
mí.
`
  },
  {
    id: 157,
    titulo: "MI PESO EN TUS HOMBROS (“II” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "G",
    letra: `
[G]¡Pero qué hace tirado,
de[D]jando que le aten un ma[Em]dero a las espa[D]ldas!
[C]Si es [Am]Dios... ¿Qué [Dsus2]hace a[D]hí? ¿Por qué [G]está ahí?

[G]Él quiso morir
a[D]tado a nuestro peso [Em]en sus espal[D]das.
[C]Y Tú [Am]te ataste a [Dsus2]mí, te [D]ataste [G]a mí.

Hoy quiero de[G]cirte, Señor,
Que te [Dsus2]doy las gracias,
que re[Em]cuerdo mi peso en tus hombros, [C]
pues [G]lo único que [Dsus2]te ata al leño es tu a[Em]mor. [C]

[G]No puedes dejar de atarte,
ni de to[D]marte tan en [Em]serio mi pe[D]cado:
[C]¡sólo [Am]quieres [Dsus2]verme li[D]berada! [G]

[G]No es un "amor de quita y pon";
Me quie[D]res como un [Em]ciego apasionado. [D]
[C]Señor, [Am]contá[Dsus2]giame [D]de tu [G]pasión.

Hoy quiero [G]decirte Señor,
que te [Dsus2]doy las gracias,
que re[Em]cuerdo mi peso en tus hombros, [C]
pues [G]lo úni[Dsus2]co que te ata al [Em]leño es tu [C]amor.

[C]Unos tontos te a[D]tamos a un madero, [Em]otros
ignorándote;
[C]Arrastrados por [D]el placer, por la muer[Em]te nos
dejamos vencer.
[G]¡Y tan fuerte es [Fmaj7]tu amor, que [C]no te puedes desatar!
[G]¡Y aún conocién[Fmaj7]dome, no [C]me puedes de[Dsus2]jar de
amar!

Hoy quiero [G]decirte, Señor,
que te [Dsus2]doy las gracias,
[Em]que recuerdo mi peso en tus [C]hombros,
pues [G]lo [Dsus2]único que [Em]ten[C]go es [G]tu amor
`
  },
  {
    id: 158,
    titulo: "PARAÍSO SIN TU ROSTRO (“III” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "C",
    letra: `
Intro: [C] [Dm] [F] [G]

[C]Busqué paraísos sin tu [Am]Rostro,
[Dm]Horizontes sin tu [G]Luz.
[C]Pinté de colores mis pe[Am]cados;
[Dm]Pero el cielo no era [G]azul

[Dm]Caí, resba[Am]lé en la noche y vi
[Em]Un abismo [F]grande en [G]mí.
[C]Regálame la [Am]vida, [Em]otro Cielo más;
[F]Un fu[G]turo junto a [C]Ti.
[C]Seguiré tus [Am]pasos, se[Em]guro,
[F]Me le[G]vanto siempre en [C]Ti.

[Am] [Dm] [G]

[C]Soñé que me alzabas con tu [Am]mano,
[Dm]Me librabas del te[G]mor.
[C]Sentí mi camino más li[Am]gero,
[Dm]Llevadero mi do[G]lor.
Caí, [Dm]resbalé [Am]en la noche y vi
[Em]Un abismo grande [F]en mí. [G]
Regá[C]lame [Am]la vida, [Em]otro Cielo más;
Un [F]futuro [G]junto a [C]Ti.
Segui[C]ré [Am]tus pasos, [Em]seguro,
Me [F]levanto [G]siempre en [C]Ti.

Dame [C]tú la [Am]vida, [Em]otro Cielo más;
Un [F]futuro [G]junto a [C]Ti.
Segui[C]ré [Am]tus pasos, [Em]seguro,
Me le[F]vanto siempre [G]en Ti.
[Dm]Resbalé [Am]en la noche y vi
[Em]Un abismo grande en [F]mí.
[G]Sé mi luz para [C]salir.

[Am] [Dm] [G]
[C] [Am] [Dm] [G]

Me [F]levanto [G]siempre en [C]Ti
`
  },
  {
    id: 159,
    titulo: "UN DIOS DÉBIL (“VI” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "C",
    letra: `
Intro: [C] [F] [C] [F]

Esto sí que lo entien[C]do, y como me gus[F]ta
ver un Dios débil, ni[C]ño desnudo en tus bra[F]zos
Y rehén aplastado por la [C]cruz y en ago[F]nía
Pero siempre [C]necesitado de ti Marí[F]a
Como [C]cambia el espíritu de un niño
una noche de [F]miedo cuando se arropa
Bajo las sába[C]nas, de su ma[F]dre.

Est[Am]ás ahí, te necesi[G]to
No te va[F]yas, no te va[G]yas
Tu [F]calor tacto vista, [G]tu cercanía
No [C]cambian [Em]nada
y [Am]lo cambias to[G]do
Tu [F]calor tacto vista, [G]tu cercanía
No [C]cambian [Em]nada
y [Am]lo cam[G]bias to[F]do
lo cam[G]bias todo

Esto sí que lo entien[C]do, y como me gus[F]ta
ver un Dios dé[C]bil, naturalmente dé[F]bil
Un Dios necesi[C]tado de compa[F]ñía
De una ma[C]dre, de mirada y cerca[F]nía
Como cam[C]bia el dolor del enfermo
cuando entrela[F]za sus dedos con
los de o[C]tra mano conoci[F]da

Est[Am]ás ahí, te necesi[G]to
No te va[F]yas, no te va[G]yas
Tu [F]calor tacto vista, [G]tu cercanía
No [C]cambian [Em]nada
y [Am]lo cambias to[G]do
Tu [F]calor tacto vista, [G]tu cercanía
No [C]cambian [Em]nada
y [Am]lo cam[G]bias to[F]do
lo cam[G]bias todo

[Am]En un momento difícil, todos
[Em]piden llaman gritan
[F]Queremos [C]recibir tu consu[G]elo
[Am]Sabernos acompañados por una
[Em]madre inseparable
Oja[F]lá tus hijos [C]te sientan a su [G]lado

[F] [C] [E7] [Am] (X2)

Tu [F]calor tacto vista, [G]tu cercanía
No [C]cambian [Em]nada
y [Am]lo cambias to[G]do
Tu [F]calor tacto vista, [G]tu cercanía
No [C]cambian [Em]nada
y [Am]lo cam[G]bias to[F]do
lo cam[G]bias todo

[F]Ooooh lo cambias to[G]do
[F]Ooooh lo cambias to[G]do
[C]lo cambias todo
`
  },
  {
    id: 160,
    titulo: "CIRINEO (“V” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "G (capo 4)",
    letra: `
Intro: [G] [Em] [C] [D]

¿Quién [G]ayuda [D]a [Em]quién?
¿Quién me [Am]abrió los [C]ojos a la eter[D]nidad?
[C]¿Quién lavó con [D]sangre mi fragilidad? [G] [D] [Em]
¿Quién me [Am]ama hasta la [C]muerte de [D]verdad?

¿Quién [G]abraza [D]a [Em]quién?
[Am]Qué ligero el [C]peso si lo lle[D]vas Tú.
[C]¿Cuánto suman [D]dos miradas y una [G]Cruz? [D] [Em]
[Am]Quiero ser un [C]Cirineo de Je[D]sús,
[C]Quiero ser tu [D]Cirineo, mi Je[G]sús. [C] [D]

[G]Dame tu [Em]vida, Señor, [Bm] [D]
[G]Dame tus [Em]brazos, tu [Bm]voz. [D]
Sobre la [C]Cruz, mi cora[D]zón
se hace [G]grande [D]en tu [Em]dolor,
por [Am]amor, [C]por a[D]mor

¿Quién [G]espera [D]a [Em]quién?
¿Quién [Am]me llama [C]por mi nombre [D]como Tú?
[C]¿Quién amó su [D]noche para darme [G]luz? [D] [Em]
[Am]Quiero ser un [C]Cirineo de Je[D]sús,
[C]Quiero ser tu [D]Cirineo, mi Je[G]sús. [C] [D]

[G]Toma mi [Em]vida, Señor, [Bm] [D]
[G]Toma mis [Em]brazos, mi [Bm]voz. [D]
Sobre la [C]Cruz, mi cora[D]zón
se hace [G]grande [D]en tu [Em]dolor,
por [Am]amor, [C]por a[D]mor

[G]Toma mi [Em]vida, Señor, [Bm] [D]
[G]Toma mis [Em]brazos, mi [Bm]voz. [D]
Sobre la [C]Cruz, mi cora[D]zón
se hace [G]grande [D]en tu [Em]dolor,
por [Am]amor, [C]por a[D]mor

[G] [Em] [C] [D]
`
  },
  {
    id: 161,
    titulo: "VERÓNICA (“VI” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "F",
    letra: `
Intro: [F] [Gm] [F] [Bb]
[F] [Gm] [F] [Bb]

No hay en Él pare[Bb]cer,
No hay en Él hermosu[F]ra,
No hay belleza algu[Gm]na
Capaz de atraer nuestra mira[F]da.
No hay un rostro que agra[Bb]de,
Desfigurada la ca[F]ra,
Conocedor de quebr[Gm7]antos,
Menospreciado, estimado en na[F]da.

Éste es el Hijo de [Dm]Dios,
Que carga con nuestras cul[F]pas.
Misericordia encarna[Dm]da,
¡limpia mi pobre interi[F]or!
Yo sólo quiero vivi[Gm]rte,
Amar y dejarme a[Bb]mar...

Que enjugue ca[F]da gota de san[Gm]gre
Que acari[Bb]cia tu fren[C]te.
Ínfima y pe[F]queña, entrega consuma[Gm]da,
Amor de [Bb]sangre: ¡Mi aman[C]te!
Transfór[Dm]mame en tu paño,
Tatúame tu [C]rostro,
Empápalo sin mie[Bb]do, ahógalo en tu san[Gm]gre.
Que sea yo tu [F]paño, es mi íntimo dese[Gm]o,
¡tengo [Bb]sed [C]de cada gota! [F]

[Gm] [F] [Bb]
[F] [Gm] [F] [Bb]

Que sea esa go[Bb]ta,
Que en su peque[F]ñez,
Siendo tan senci[Gm]lla
refleja lo bello del univer[F]so.
¡Que lim[Cm]pies mi [Bb]yo, y no dejes na[F]da!
Yo te lo su[D#]plico tatú[Bb]a tu rostro en mi [C]alma

Éste es el Hijo de [Dm]Dios,
Que carga con nuestras cul[F]pas.
Misericordia encarna[Dm]da,
¡limpia mi pobre interi[F]or!
Yo sólo quiero vivi[Gm7]rte,
Amar y dejarme a[Bb]mar...

Que enjugue ca[F]da gota de san[Gm]gre
Que acari[Bb]cia tu fren[C]te.
Ínfima y pe[F]queña, entrega consuma[Gm]da,
Amor de [Bb]sangre: ¡Mi aman[C]te!
Transfór[Dm]mame en tu paño,
Tatúame tu [C]rostro,
Empápalo sin mie[Bb]do, ahógalo en tu san[Gm]gre.
Que sea yo tu [F]paño, es mi íntimo dese[Gm]o,
¡ten[Bb]go [Csus4]sed de [C]cada gota! [F]

[Gm] [F] [Bb]
[F] [Gm] [F] [Bb]
`
  },
  {
    id: 162,
    titulo: "Y TE CAES (“VII” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "C#m",
    letra: `
Me vuelvo a [C#m]caer, me invade el fra[B]caso,
y no encuentro [A]una ra[B]zón para se[C#m]guir.
Pero eres tan cer[C#m]cano que vienes a mi encuen[B]tro
Porque sa[A]bes que yo [B]solo no [C#m]podré.

Y [A]te [B]caes para levan[C#m]tarme,
Y [A]lim[B]pias mis heri[C#m]das con tu sangre.

Vuelvo a trope[C#m]zar con la misma pie[B]dra,
y me cues[A]ta hasta [B]pedirte per[C#m]dón.
Me dices al oí[C#m]do que tú no me despre[B]cias,
Que tu amor [A]no sabe lo [B]que es el [C#m]rencor.

Y [A]te [B]caes para levan[C#m]tarme,
Y [A]limpias mis [B]heridas con tu [C#m]sangre.
Y [A]me [B]miras para alen[C#m]tarme,
Sin pala[A]bras me das [B]fuerzas para conti[C#m]nuar.

Yo so[A]lía pensar que e[B]ras un Dios indiferente,
Per[A]o no, hoy me doy [B]cuenta de mi error.
So[C#m]lía pensar que para [B]ti yo era un extraño,
Y ahora [A]sé, siempre has estado jun[B]to a mí.

Yo solo no [C#m]puedo, yo solo no pue[B]do,
Yo solo no [A]puedo, ven [B]Señor a resca[C#m]tarme.
Yo solo no [C#m]puedo, yo solo no pue[B]do,
Yo solo no [A]puedo, ven [B]Señor a resca[C#m]tarme.

Y [A]te [B]caes para levan[C#m]tarme,
Y [A]limpias mis he[B]ridas con tu [C#m]sangre.
Y [A]me [B]miras para alen[C#m]tarme,
Sin pala[A]bras me das [B]fuerzas para conti[C#m]nuar.
`
  },
  {
    id: 163,
    titulo: "JERUSALÉN (“VIII” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "C#m",
    letra: `
Intro: [Dbsus2] [Dbsus2]

[C#m]Busqué sentido [A]en cada [E]piedra,
[C#m]Con lógica [A]quise en[E]tender
[C#m]Por qué [A]tu celestial [E]Alteza
Se [C#m]rompió [G#m]en [Amaj7]Jerusalén.

[C#m]Eres piedra [A]donde [E]tropieza
[C#m]Mi sentido [A]y mi ra[E]zón.
[C#m]Martirio [A]de un cora[E]zón,
[C#m]Que mira [G#m]al cielo y [A]reza. [B]

[G#m]Ojalá algún día pu[C#m]diera
[Amaj7]Entender [B]tu deci[E]sión,
[G#m]De abrazarte a esa ma[C#m]dera
[Amaj7]Y hacerla [B]trono de tu [Amaj7]Amor.

[C#m]Quiero besarte [A]las he[E]ridas
[C#m]Y ser el bálsamo [A]de tu do[E]lor.
[C#m]Que por una vez [A]tu ca[E]ricia
[C#m]Me vuelva [G#m]loca de a[Amaj7]mor.
[C#m]Estaba sola y llena [A]de repro[E]ches,
[C#m]No había consuelo [A]en mi cora[E]zón.
[C#m]Y al cruzar nuestras [A]mira[E]das,
[C#m]Sentí tu [G#m]perdón. [Amaj7] [B]

[G#m]Mi dolor en tu fla[C#m]queza
[Amaj7]Encontró a [B]su salva[E]dor.
[G#m]Y estas lágrimas des[C#m]hechas
[Amaj7]Hoy se encuen[B]tran con [C#m]su Dios.

[F#]¿Por qué abra[A]zas tu do[E]lor?
[C#m]¿Por qué te de[A]jaste lle[E]var?
¿Por qué al mo[A]rir [B]en una [E]cruz
com[C#m]praste [G#m]mi liber[A]tad?
[B]¿Por qué lo hiciste Je[E]sús?
[C#m]¿Por qué abra[A]zas tu do[E]lor?
[C#m]¿Por qué te de[A]jaste lle[E]var?
¿Por qué al mo[A]rir [B]en una [E]cruz
com[C#m]praste [G#m]mi liber[A]tad?
[B]¿Por qué lo hiciste Je[E]sús?
`
  },
  {
    id: 164,
    titulo: "¿POR QUÉ? (“IX” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "C",
    letra: `
[C]Qué fácil es ca[G]er una, [D]dos y tres [Em]veces
[C]Llevando una gran [G]cruz sobre [D]ti.
[C]En el punto más os[G]curo te levan[B7]taste y cami[Em]naste:
[C]¿Qué pen[G]saste para se[D]guir hasta el final?

[C]¿Por qué, mi [G]Cristo roto, [D]sigues?
[Am]¿Por qué cuando te des[B7]precian tú a[Em]precias?
[C]¿Por qué cuando no se [D]puede, [B7]Tú sí [Em]puedes?
[C]¿Por [G]qué? ¿Por [D]qué? ¿Por qué?

[C]Qué fácil es ca[G]er una, [D]dos y tres [Em]veces
[C]Llevando una gran [G]cruz sobre [D]ti.
[C]Levantabas al hombre [G]caído,
[B7]Hacías nuevas todas las [Em]cosas,
[C]Nos dices así a [G]todos: [D]"Yo he venido para ser[Em]vir".

[C]¿Por qué, mi [G]Cristo roto, [D]sigues?
[Am]¿Por qué cuando te des[B7]precian tú a[Em]precias?
[C]¿Por qué cuando no se [D]puede, [B7]Tú sí [Em]puedes?
[C]¿Por [G]qué? ¿Por [D]qué? ¿Por qué?

[C]¿Por qué, mi [G]Cristo roto, [D]sigues?
[Am]¿Por qué cuando te des[B7]precian tú a[Em]precias?
[C]¿Por qué cuando no se [D]puede, [B7]Tú sí [Em]puedes?
[C]¿Por [G]qué? ¿Por [D]qué? ¿Por qué?

Yo quie[C]ro llevar tu cruz. ([G]Yo quiero llevar tu cruz)
Yo quie[D]ro llevar tu [Em]cruz. (Yo quiero llevar tu cruz)
Yo quie[C]ro llevar tu cruz. ([G]No me dejes caer)
Yo quie[D]ro llevar tu [Em]cruz. (Una dos y tres)
Yo quie[C]ro llevar tu cruz. ([G]Yo quiero llevarla)
Yo quie[D]ro llevar tu [Em]cruz.
[C]Yo quiero lle[G]var tu [D]cruz. (Y estar cerca de ti)
`
  },
  {
    id: 165,
    titulo: "DESPOJADO (“X” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "D",
    letra: `
Intro: [Bm] [F#m] [G] [D]
[Bm] [Em] [A] [D]

[D]Déjame Señor poder es[Bm]tar
[Em]abrazado al madero de tu [A]cruz
[G]no hay prueba de [A]amor que [D]pueda supe[Bm]rar
lo que por [G]mí hiciste [A]tú.

[D]Déjame Señor poder sen[Bm]tir
[Em]hace tiempo que no consigo llo[A]rar
[G]mis pecados despo[A]jaron tu ves[D]tir [Bm]
dejando a [G]trozos tu digni[A]dad.

y a[D]hora [A]quiero [Bm]subir [B]
hasta la [Em]cruz que tú me [A]das
gastar [D]mi vida [F#]para [Bm]ti
yo tengo [G]sed de eter[Em]nidad [A]
y a[D]hora [A]quiero [Bm]gritar [B]
hasta [Em]perder la ra[A]zón
mi [D]alma entera [F#]despo[Bm]jar
y como [G]tú morir de a[A]mor [D]

[D]Déjame Señor poder cu[Bm]brir
[Em]el desnudo de tu cuerpo en sole[A]dad
[G]no tengo más [A]manto para [D]darte a[Bm]quí
que un corazón en liber[G]tad [A]

[D]déjame Señor po[Bm]derte dar
[Em]mi presente mi futuro y mi a[A]yer
[G]es mi vida en[A]tera que [D]quiero o[Bm]frendar
a ti mi Dios mi único [G]rey [A]

y a[D]hora [A]quiero [Bm]subir [B]
hasta la [Em]cruz que tú me [A]das
gastar [D]mi vida [F#]para [Bm]ti
yo tengo [G]sed de eter[Em]nidad [A]
y a[D]hora [A]quiero [Bm]gritar [B]
hasta [Em]perder la ra[A]zón
mi [D]alma entera [F#]despo[Bm]jar
y como [G]tú morir de a[A]mor [D]

[Bm] [F#m] [G] [D]
[Bm] [Em] [A] [D]
`
  },
  {
    id: 166,
    titulo: "LA MEDIDA DEL AMOR (“XI” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "Gm",
    letra: `
Intro: [Gm] [Dm] [A]

[Gm]¿Cuál es la medida del a[Dm]mor?
¿Cuánto al[A]canzan los [Dm]latidos del do[D]lor?
[Gm]"Padre mío, dales tu per[Dm]dón.
[A]Aún no saben que esas manos son de Dios".

Se con[D]mueve el universo en cada [Bm]golpe
y el si[A]lencio deja hablar al co[D]razón.
Un ma[Bm]dero y unos clavos em[Em]papados
de la [A]sangre del más bello Re[D]dentor.

Tu do[D]lor me vuelve loco,
me da [Gm]vida, y sin hablar me en[D]seña todo
[Bm]lo que puede un cora[Em]zón,
la me[G]dida sin medida del A[A]mor.

[Gm]En la Cruz clavaron el a[Dm]mor,
y un a[A]brazo se hizo eterno en mi do[D]lor.
[Gm]Clávame contigo, mi Je[Dm]sús, quiero darme y [A]darlo
todo como Tú.

Se con[D]mueve el universo en cada [Bm]golpe
y el si[A]lencio deja hablar al co[D]razón.
Un ma[Bm]dero y unos clavos em[Em]papados
de la [A]sangre del más bello Re[D]dentor.

Tu do[D]lor me vuelve loco,
me da [Gm]vida, y sin hablar me en[D]seña todo
[Bm]lo que puede un cora[Em]zón,
la me[G]dida sin medida del A[A]mor.

Tu do[D]lor me vuelve loco,
me da [Gm]vida, y sin hablar me en[D]seña todo
[Bm]lo que puede un cora[Em]zón,
la me[G]dida sin medida del A[A]mor.

[Gm] [G] [D] [Bm] [Em] [A] [D]
`
  },
  {
    id: 167,
    titulo: "EXPIRÓ (“XII” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "C",
    letra: `
(Instrumental)
`
  },
  {
    id: 168,
    titulo: "MADRE (“XIII” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "C",
    letra: `
Intro: [C] [G] [Am] [G6] [F] [G] [C] [G]

[C]Madre, ¿qué [G]vale todo el universo y el [Am]poder [G6]
Frente a [F]una sola llaga de tu [G]Hijo?
[C]Madre, ¿qué [G]ven tus ojos cuando lloras junto a [Am]Él, [G6]
Cuando le [F]besas todas las heridas?
[Fm]Madre, quiero ver lo que tú [G]ves.

[C]Madre, ¿a [G]dónde fueron las palabras que es[Am]cuché?, [G6]
¿a dónde [F]fue el calor de sus la[G]tidos?
[C]Madre, ¿a [G]dónde fue tu Amado?, yo lo bus[Am]caré, [G6]
Y lo pondré al a[F]brigo de tus brazos,
[Fm]Madre, donde Dios quiso [G]nacer.

[Am]Mécele en tus [Em]brazos esta [F]noche como [C]ayer,
Bajo el [F]frío y el mis[Am]terio de Be[G]lén.
[Am]Sólo con su [Em]sangre volve[F]remos a na[C]cer,
[A#]Con la sangre de Jesús de Naza[G]ret.

[D]Madre, yo ba[F#m]jaré temblando a Cristo de la [Bm]Cruz, [A]
[G]Lo cubriremos juntos de ca[A]ricias.
[D]Madre, me aso[F#m]maré al costado abierto de su a[Bm]mor, [A]
Y mi[G]raré los cielos nuevos
Donde a[Gm]doran a tu Hijo ven[A]cedor.

No hay do[Bm]lor tan [A]grande compa[G]rable a tu [D]dolor,
No hay más [G]vida que la [Bm]muerte por [A]amor.
Cuando [Bm]todos [A]huyan, cuando [G]pierdan la [D]razón,
Velaré [C]contigo el [A]Rostro de mi [B]Dios.

[E]Madre, áta[G#m]me fuerte con tus brazos a la [C#m]Cruz, [B]
No quiero [A]más tesoro que sus [B]clavos.
[E]Madre, quiero mi[G#m]rarte cuando no encuentre la [C#m]luz, [B]
Y reco[A]rrer contigo cada paso,
[Am]Madre, del camino de la [B]Cruz.

[C#m]Guárdame en tus [B]brazos esta [A]noche junto a [E]Él,
[A]Venceremos a la [C#m]muerte con la [B]fe.
[C#m]Calmaremos [B]juntos el deseo que [A]escuché [E]
De sus [D]labios que aún repiten "Tengo [B]sed",
De sus [A]labios que aún me dicen "Tengo [B]sed". [A] [Am] [E]
`
  },
  {
    id: 169,
    titulo: "DONDE ESTÁS TU (“XIV” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "Am",
    letra: `
[Am] [C] [F] [C]
[Am] [C] [F] [Am]

[Am]Sin nada vi[Em]niste al mundo, [F]sin nada te [C]vas,
[Dm]Ni tan [G]solo donde re[C]posar. [Em]
[Dm]En hora de sole[G]dad, de aban[C]dono to[Em]tal, [Am]
[F]Yo quiero dar la [G]cara por [C]ti.

Quiero [F]estaaaar donde [G]estás [C]Tú, [C]
Descla[F]vaaaarte [G]de la [C]cruz. [C]
Con todo [Dm]eeel [G]amor que me [C]das Tú, [C]
Envol[F]veeerte [G]con mi [C]vida, [C]
Enterra[F]aaarte [G]dentro de [C]mi [Em]cora[Am]zón,
[Dm]De donde [G]nadie te pueda sa[C]car,
[F]Para que [G]así puedas descan[Am]sar.

[Am]Ahora todo ya ha pa[Em]sado, ya somos [F]hijos de [C]Dios,
[Dm]Se ha cum[G]plido nuestra [C]redención. [Em]
[Dm]Tú has muerto por mí, [G]Jesús, mi espe[C]ranza está [Em]en la [Am]cruz,
¡quiero que en mi [F]alma [G]vivas [C]Tú!

Quiero [F]estaaaar donde [G]estás [C]Tú, [C]
Descla[F]vaaaarte [G]de la [C]cruz. [C]
Con todo [Dm]eeel [G]amor que me [C]das Tú, [C]
Envol[F]veeerte [G]con mi [C]vida, [C]
Enterra[F]aaarte [G]dentro de [C]mi [Em]cora[Am]zón,
[Dm]De donde [G]nadie te pueda sa[C]car,
[F]Para que [G]así puedas descan[Am]sar.

[G] [F] [C] [C]
Oooh
[G] [F] [C] [C]
Oooh
[G] [E] [Am] [G] [F]
Oooh
[G] [F] [C] [C]
Oooh

[F]Quiero ser como tu [G]madre, que te [E]cuidó hasta el [Am]final.
[F]Ser como [G]Tú y dar la vida para [E]acabar con el [Am]mal. [G] [F]
¡Resucita en [F]mí! ¡Ven [G]ya!

Quiero [F]estaaaar donde [G]estás [C]Tú, [C]
Descla[F]vaaaarte [G]de la [C]cruz. [C]
Con todo [Dm]eeel [G]amor que me [C]das Tú, [C]
Envol[F]veeerte [G]con mi [C]vida, [C]
Enterra[F]aaarte [G]dentro de [C]mi [Em]cora[Am]zón,
[Dm]De donde [G]nadie te pueda sa[C]car,
[F]Para que [G]así puedas descan[Am]sar.
`
  },
  {
    id: 170,
    titulo: "SOY LIBRE (“XV” ESTACIÓN)",
    autor: "Anónimo",
    categoria: "pasion",
    tonoOriginal: "G (capo2)",
    letra: `
Intro: [G] [Em] [C] [D]

[G]Mi mejor a[Em]migo de[C]cidió morir por [D]mí
[G]Cargó con mi cas[Em]tigo para [C]que yo pudiera vi[D]vir
[G]No viniste a juz[Em]garme, me vi[C]niste a sal[D]var
[G]Y ahora lo que [Em]más quieres [C]es que yo me [D]deje amar.

A[C]brá[D]zame, [Em]
hoy me [C]dejo [D]que[G]rer
[G]Todos mis pecados [C]arden
[Em]En el fuego de tu a[C]mor
[G]Y siempre que yo me [C]caiga
[Em]Tú me levan[D]tarás.

[G]Coronado con es[Em]pinas, [C]vestido de dolor[D]
[G]En tu último suspi[Em]ro [C]mi mundo se apa[D]gó
[G]Pero al tercer [Em]día, un gran [C]ruido se escu[D]chó
[G]Fueron ángeles can[Em]tando: [C]¡Jesús resuci[D]tó!

Oh a[C]brá[D]zame, [Em]
hoy me [C]dejo [D]que[G]rer
[G]Todos mis pecados [C]arden
[Em]En el fuego de tu a[C]mor
[G]Y siempre que yo me [C]caiga
[Em]Tú me levan[D]tarás.

[G]Quiero volver a nacer en ti
[C]Quiero volver a nacer en ti
[Em]Quiero volver a nacer en [D]ti

Uohh ¡Ahora soy libre!
Uohh ¡Ahora soy libre!
¡Porque tú me haces libre!

[G]Todos mis pecados [C]arden
[Em]En el fuego de tu a[D]mor
`
  },
  {
    id: 171,
    titulo: "VIA CRUCIS",
    autor: "Verónica Sanfilippo",
    categoria: "pasion",
    tonoOriginal: "Bm",
    letra: `
[Bm]Oh, mi buen Jesús, la [A]culpa asumiste
Inclinando tu ca[G]beza
Aceptaste la sen[D]tencia. [A]
[Bm]Oh, qué amor tan grande el [A]tuyo Jesús
Que aceptaste la [G]cruz
Para cumplir la pro[D]mesa. [A]

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Con la cruz en los [A]hombros rumbo al calvario
[G]Cargaste al pecado, de los [D]hombres de este [A]mundo
[Bm]Aunque estabas ex[A]hausto besaste esa cruz
[G]Abrazaste esa cruz, y la lle[D]vaste con ter[A]nura
inefable

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Cae rendido Jesús ante el [A]peso de la cruz
[G]Aun herido y maltratado
Sigue cargando los pe[D]ca[A]dos
[Bm]No hay quien tienda una [A]mano, al rey de los cielos
[G]Al que sostiene el madero, y aguanta el do[D]lor [A]

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Entre la multitud, aparece la [A]luz
[G]Es la mirada de una madre, que da [D]fuerza al cami[A]nante
[Bm]Oh, dulce María, recuerda el [A]mensaje
[G]Una espada de dolor cruzará tu cora[D]zón [A]

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Ayudar con la cruz, es forzado Si[A]món
[G]Que con enojo y desagrado, acepta el man[D]da[A]to
[Bm]Pero al ver a Jesús, él compren[A]dió
[G]Cuál es la gracia y el valor
De caminar junto al crucifi[D]ca[A]do

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]No hay figura ni belleza en tu [A]rostro Jesús
[G]Tan maltratado y marcado
Lleno de heridas te han de[D]ja[A]do
[Bm]Pero aquella Verónica su [A]manto ofreció
[G]Y ante tanta compasión, tu rostro en él has
impreg[D]na[A]do

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Vuelve a caer mi Señor frente a [A]tanto dolor
[G]Tan deshonrado y ultrajado
Ya no soporta el can[D]san[A]cio
[Bm]Nuevas heridas y golpes, tanta mal[A]dad
[G]Que solo intentan apagar la muestra de amor más
[D]gran[A]de

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Qué caridad tan ardiente mi buen Je[A]sús
[G]Que, olvidando la cruz, consuela a aquellas
mu[D]je[A]res
[Bm]Alza la voz y les dice, no lloren por [A]mí
[G]Lloren más bien por ustedes
Lloren más bien por sus [D]hi[A]jos

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Al suelo cae rendido por tercera [A]vez
[G]El hombre fuerte que una vez
Calmó las aguas de los [D]ma[A]res
[Bm]No hay clemencia ni perdón para el [A]santo valor
[G]Indiferencia e ingratitud solo lo quieren en la [D]cruz [A]

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Con fiereza y frialdad arrancan sin [A]más
[G]Sus vestiduras que ya no tienen hermo[D]su[A]ra
[Bm]Se repartieron sus ropas, sortearon su [A]túnica
[G]Así los soldados cumplieron con las escri[D]tu[A]ras

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Sobre un lecho de dolor es clavado el Se[A]ñor
[G]Clavan su mano omnipotente que había sanado a
[D]tanta [A]gente
[Bm]Traspasado y mutilado queda ten[A]dido
[G]Aquel rey de los judíos, el santo de Is[D]ra[A]el

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Se ha apagado la luz ya lloran los [A]cielos
[G]Por aquel hombre del madero
Que por amor su vida [D]dio [A]
[Bm]Con su último aliento al cielo excla[A]mó
[G]Padre en tus manos, encomiendo mi espíritu
El velo del templo en dos se partió, cuando el
Señor en un suspiro expi[D]ró [A]

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Junto a la madre vuelve el Señor oh cuánto do[A]lor
[G]Habita en ese corazón
Oh, dulce María la sierva fiel, carga en sus [D]bra[A]zos
[Bm]otra vez, al rey del [A]mundo
[G]Madre llena de bondad es justo el llorar, es justo
lamentar la ausencia de tu hijo a[D]ma[A]do
[Bm]A pesar del dolor ella nunca du[A]dó
[G]Nunca se apartó, hasta el final se que[D]dó [A]

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.

[Bm]Oh, valiente José, gracias por ofre[A]cer
[G]Un nuevo lugar, para su cuerpo descan[D]sar [A]
[Bm]Oh sepulcro sagrado que alojas al a[A]mado
[G]Al que pronto volverá, al que resucita[D]rá [A]

[G]Te adoramos Je[A]sús, te [D]bendeci[A]mos Je[Bm]sús
[G]Porque por tu santa [A]cruz redimiste al [D]mundo.
`
  },
    // --- SECCIÓN: CANTOS Marianos. Revisado por Muse en 12/12/2026 ---
  {
    id: 280,
    titulo: "¿ACASO NO ESTOY YO AQUÍ?",
    autor: "Athenas",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
Intro: [G] [Em] [C] [G]

Hijo [G]mío, lo que te aflige [Em]y asusta
Se encuentra en las manos [C]de Dios
Se encuentra en las manos [G]de Dios
Hijo mío, no temas ninguna angustia.
No se turbe tu corazón,
No se turbe tu corazón

Acaso no es[C]toy yo aquí que soy tu [G]madre?
Bajo mi [Am]manto y en mi re[Em]gazo Te cuida[D]ré
Acaso no es[C]toy yo aquí que soy tu [G]madre?
Toma mi [Am]mano y hacia mi Hijo Te lleva[Em]ré [D]

Hijo [G]mío, lo que te aflige [Em]y asusta
Se encuentra en las manos [C]de Dios
Nada es imposible para nuestro [G]Dios
Hijo mío, no temas ninguna angustia.
No se turbe tu corazón
No se turbe tu corazón

Acaso no es[C]toy yo aquí que soy tu [G]madre?
Bajo mi [Am]manto y en mi re[Em]gazo Te cuida[D]ré
Acaso no es[C]toy yo aquí que soy tu [G]madre?
Toma mi [Am]mano y hacia mi Hijo Te lleva[Em]ré [D]

[C]Déjame consolarte [Em]Déjame a Jesús llevarte
[C]Déjame ser tu [D]madre [Em] [G] (x2)

Acaso no es[C]toy yo aquí que soy tu [G]madre?
Bajo mi [Am]manto y en mi re[Em]gazo Te cuida[D]ré
Acaso no es[C]toy yo aquí que soy tu [G]madre?
Toma mi [Am]mano y hacia mi Hijo Te lleva[Em]ré [D]
[G] [C] [G] [C] [G]
`
  },
  {
    id: 281,
    titulo: "ACASO NO ESTOY YO AQUÍ QUE SOY TU MADRE",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "C",
    letra: `
Intro: [C] [G] [D]

Hijo [C]mío el más pe[G]queño de mis [D]hijos
No te an[C]gusties [G]nada tienes que te[D]mer
Ninguna [C]pena te aflija yo te vengo a soco[G]rrer

Tú es[C]tás bajo mi [G]manto yo te [D]cuido
En el [C]hueco de mis [G]manos siempre es[D]tás
Te encuentras [C]bajo mi sombra no te falta [G]más

¿Acaso [C]no estoy yo a[G]quí que soy tu [D]madre?
¿Acaso [C]no soy tu ale[G]gría y tu protec[D]ción?
¿Acaso [C]no estoy yo a[G]quí que soy tu [D]madre?
¿Acaso [C]no soy la ale[G]gría de tu cora[D]zón?

Niña [C]mía la más pe[G]queña de mis [D]hijas
Madre [C]mía virgen[G]cita aquí es[D]toy yo
Son tantos [C]tus emisarios y me escoges por tu a[G]mor

Ven y a[C]tiende mi ora[G]ción oh madre [D]mía
Ven y [C]sana mi an[G]gustia y mi do[D]lor
Yo seré [C]tu misionero pregonero de tu a[G]mor

¿Acaso [C]no estoy yo a[G]quí que soy tu [D]madre?
(Yo sé que voy bien guardado en tu corazón)
¿Acaso [C]no soy tu ale[G]gría y tu protec[D]ción?
(Confío en tu mano santa y tu intercesión)
¿Acaso [C]no estoy yo a[G]quí que soy tu [D]madre?
(Tú eres la madre santa de mi Señor)
¿Acaso [C]no soy la ale[G]gría de tu cora[D]zón?
(Solo tú eres la alegría en mi corazón) (x2)
`
  },
  {
    id: 282,
    titulo: "ADIÓS REINA DEL CIELO",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "C",
    letra: `
A[C]diós, reina del cielo [C7]Madre del sal[F]vador,
A[Dm]diós, ¡OH madre [G7]mía!, adiós, adiós, a[C]diós.

De [C]tu divino rostro, la be[C7]lleza al de[F]jar,
Per[Dm]míteme que vuelva tus [G7]plantas a be[C]sar.

A [C]dejarte ¡OH María! No a[C7]cierta el cora[F]zón,
Te [Dm]lo entrego, señora, [G7]dame tu bendi[C]ción.

A[C]diós hija del Padre, [C7]madre del hijo A[F]diós,
Del Es[Dm]píritu Santo, ¡OH [G7]casta esposa! A[C]diós

A[C]diós, ¡OH madre virgen!, [C7]más pura que la [F]luz,
Ja[Dm]más, jamás me olvides de[G7]lante de Je[C]sús.

A[C]diós, del cielo encanto, [C7]del universo ho[F]nor,
A[Dm]braza el alma mía, en tu [G7]gloria y a[C]mor.
`
  },
  {
    id: 283,
    titulo: "ALABEMOS A MARÍA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
Ala[D]bemos a María, [G]la [A]Madre de [D]Dios,
Ensal[D]cemos a María, [G]la [A]Madre de [D]Dios,
Glorifi[D]quemos a María, [G]la [A]Madre de [D]Dios. [D7]

Ala[G]bémosla, [A] Ensal[D]cémosla, [Bm]Glorifi[G]quémosla,
[A]Eternamente [D]Amén. (x2)
`
  },
  {
    id: 284,
    titulo: "AVE MARÍA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
[D] A [A] v e [Bm] M a [G] r í [D] a, [A] A [Em] v [G] e
[D] A [A] v e [Bm] M a [G] r í [D] a, [A] A [D] v e

[D]Madre de la espera y [Bm]mujer de esperanza
[A]Ora por [G]nobis
[D]Madre de sonrisa y [Bm]mujer de los silencios
[A]Ora por [G]nobis
Madre de [D]frontera y [A]mujer apasionada
[A]Ora por [G]nobis
Madre de [D]descanso y [A]mujer de los cambios
[A]Ora por [G]nobis

[D] A [A] v e [Bm] M a [G] r í [D] a, [A] A [Em] v [G] e
[D] A [A] v e [Bm] M a [G] r í [D] a, [A] A [D] v e

[D]Madre del respiro y [Bm]mujer de los desiertos
[A]Ora por [G]nobis
[D]Madre del ocaso y [Bm]mujer de los recuerdos
[A]Ora por [G]nobis
[D]Madre del presente y [Bm]mujer de los retornos
[A]Ora por [G]nobis
[D]Madre del amor y [Bm]mujer de la ternura
[A]Ora por [G]nobis

[D] A [A] v e [Bm] M a [G] r í [D] a, [A] A [Em] v [G] e
[D] A [A] v e [Bm] M a [G] r í [D] a, [A] A [D] v e
`
  },
  {
    id: 285,
    titulo: "BENDITA MARÍA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "C",
    letra: `
[C]Oh madre mía, ben[Em]dita seas tú,
[F]Por habernos dado a tu [G]hijo Jesús,
[C]Yo tu ejemplo quisie[Em]ra seguir,
[F]Siendo humilde como [G]lo fuiste tú.

Oh se[C]ñora que linda eres [Em]tú,
Madre [C]mía que buena eres [Em]tú.

Ma[C]ría, ma[Em]ría, [F]tú que nos llenas de [G]todo tu amor,
Ma[C]ría, ma[Em]ría, [F]con tu dulzura nos [G]llevas a Dios.
(Oh ben[C]dita) [Em] [F] [G]

[C]Tanta alegría que ema[Em]na mi ser,
[F]Solo es decir que eres mi [G]madre también,
[C]Hoy me doy cuenta que no [Em]valgo aquí,
[F]Si yo no tengo a Dios [G]y a ti.
`
  },
  {
    id: 286,
    titulo: "CONTIGO MARÍA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
Intro: [D] [G] [D] [G]

Quiero ca[D]minar con[G]tigo María
Pues tú e[D]res mi Madre e[G]res mi guía
[A]Tú eres para mí el [G]más grande ejemplo
de san[D]tidad, de hu[A]mildad.
[D] [G] [D] [G]

Quiero ca[D]minar con[G]tigo María
No solo un mo[D]mento, todos los [G]días
[A]Necesito tu amor de [G]Madre
Tu interce[D]sión ante el [A]Señor.

Guía [D]mis pasos [G]Llévame [D]al [(A)]cielo
Bajo tu [Bm]manto [G]No tengo [A]miedo
Llena [D]de gracia [G]Ave [D]María [(A)]
Hoy yo te o[Bm]frezco [A]toda mi [D]vida
[D] [G] [D] [G]

Quiero ca[D]minar con[G]tigo María
Madre en el do[D]lor y en la ale[G]gría
[A]Tú que fuiste fiel hasta el [G]extremo
Fiel en la [D]cruz, fiel a Je[A]sús.

Guía [D]mis pasos [G]Llévame [D]al [(A)]cielo
Bajo tu [Bm]manto [G]No tengo [A]miedo
Llena [D]de gracia [G]Ave [D]María [(A)]
Hoy yo te o[Bm]frezco [A]toda mi [D]vida

[Em]Celestial princesa, mí[Bm]rame con compa[(A)]sión
[G]Hoy te doy mi alma, vida y [A]corazón

Guía [D]mis pasos [G]Llévame [D]al [(A)]cielo
Bajo tu [Bm]manto [G]No tengo [A]miedo
Llena [D]de gracia [G]Ave [D]María [(A)]
Hoy yo te o[Bm]frezco [A]toda mi [D]vida (x2)
`
  },
  {
    id: 287,
    titulo: "DE PIEL MORENA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "Am",
    letra: `
[Am]Camino a [G]Tlatelolco [(Em)]iba Juan [Am]Diego
Su [Em]fe inquebrantable su mo[Am]tor
El [F]viento trajo [G]música del [C]cielo [Am]
[F]Visión maravillosa a[G]nuncio del amor.

[Am]Andante de [G]mi pueblo [(Em)]fiel tes[Am]tigo
Men[Em]saje de un kerigma Salva[Am]dor
Re[F]vuelo de cam[G]panas en el cora[C]zón [Am]
[F]Presencia majestuosa:
La [G]madre del Señor.

De piel mo[C]rena apa[Am]reció
Amor materno de rosas y de [Em]color
[F]Camino del Ce[G]rrito María se mos[C]tró [Am]
[F]Cenzontles de mi tierra en ora[G]ción

De piel mo[C]rena; su cora[Am]zón
Preñada del mesías, de mi Reden[Em]tor
[F]Vestida de mi [G]tierra, cubierta por el [C]sol [Am]
[F]Manos morenas en acto de ora[G]ción

[Am]Cubierto de un a[G]yate [(Em)]por el [Am]frío
Lle[Em]vando entre sus brazos el a[Am]mor
[F]Corriendo con las [G]rosas del mi[C]lagro. [Am]
[F]Un gran portento: ¡la i[G]magen se grabó!

[Am]María de Guada[G]lupe [(Em)]virgen [Am]madre
A[Em]mor que con nosotros se que[Am]dó
[F]Imagen que a la [G]gente le re[C]cuerda [Am]
[F]Que para Dios no im[G]porta el color.

De piel mo[C]rena...
[Am]Virgen [G]de Guada[Am]lupe,
[F]Reina de [G]mi na[C]ción.
`
  },
  {
    id: 288,
    titulo: "DIOS TE SALVE (Novena)",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
Dios te [G]salve María, María,
Llena [C]eres de [D]gracia de [G]gracia,
El [G]Señor es contigo es contigo,
Y ben[C]dita, ben[Am]dita tú [D]eres.

Entre [C]todas las mu[G]jeres,
Y ben[C]dito es el [G]fruto,
De tu [Am]vientre [D7]Jesús. [G]

[G]Santa María [C]madre [D]de [G]Dios,
Ruega por nosotros [C]los [D]peca[G]dores.
[C]Ahora y en la [G]hora [C]de nuestra [G]muerte,
[D7]Amén [G]Jesús, [D7]Amén [G]Jesús.
`
  },
  {
    id: 289,
    titulo: "DIOS TE SALVE MARÍA",
    autor: "Cristóbal Fones",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
[D]Dios te [A]sal[A#/D]ve, [Bm]María,
[G]llena [E]eres de [A]gracia,
[G]el [A]Señor es con[D]tigo, [Bm]
[Em]el [A]Señor es con[D]tigo.

[D]Bendita [A]e[A#/D]res, [Bm]María,
[G]entre [E]todas las mu[A]jeres,
[G]y ben[A]dito es el [D]fruto, [Bm]
[Em]de tu [A]vientre, Je[D]sús.

[D]Santa [A]Ma[A#/D]dre de [Bm]Dios,
[G]por no[E]sotros, peca[A]dores,
[G]ruega [A]ahora y en la [D]hora, [Bm]
[Em]de nues[A]tra muerte, a[D]mén.
`
  },
  {
    id: 290,
    titulo: "DULCE MADRE",
    autor: "Jesed",
    categoria: "marianos",
    tonoOriginal: "C",
    letra: `
{intro:}??
Dulce [C]Madre,
No te a[Em]lejes, tu [F]vista de [G]mí no a[C]partes,
[F]Ven con[Em]migo a todas [Am]partes y [F]solo nunca me [G]dejes.

Y [F]ya que me [G]proteges [C]tanto,
[F]Como ver[G]dadera [C]Madre,
[F]Haz que me [Em]bendiga el [Am]Padre,
El [F]Hijo y el Es[G]píritu [C]Santo.
{da capo}
`
  },
  {
    id: 291,
    titulo: "ELLA ES",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "A",
    letra: `
[A]Era como la ma[F#m]ñana [D]y con [E]ella amanecía
Ese [A]Sol que al mi[F#m]rarla en sus [D]brazos se dor[E]mía.

Ella [A]es, Ella [C#m]es, Ella [D]es [E]María.
Ella [A]es, Ella [F#m]es, Ella [D]es [E]Marí[A]iiia.

[A]Aquella que en sus [F#m]brazos a [D]Dios lo acari[E]ciaba
[A]Ese Sol que al mi[F#m]rarla en sus [D]brazos se dor[E]mía.

Ella [A]es, Ella [C#m]es, Ella [D]es [E]María.
Ella [A]es, Ella [F#m]es, Ella [D]es [E]Marí[A]iiia.

[A]Luego de su[F#m]frir la muerte de ese [D]Hijo que ella a[E]maba
[A]Llevó en si[F#m]lencio al mundo la ver[D]dad de sus pa[E]labras.

Ella [A]es, Ella [C#m]es, Ella [D]es [E]María.
Ella [A]es, Ella [F#m]es, Ella [D]es [E]Marí[A]iiia.

[A]Dame tus [F#m]fuerzas María para que [D]pueda encon[E]trar,
El ca[A]mino que en su [F#m]vida Dios nos [D]quiso seña[E]lar.

Ella [A]es, Ella [C#m]es, Ella [D]es [E]María.
Ella [A]es, Ella [F#m]es, Ella [D]es [E]Marí[A]iiia.
Ella [A]es, Ella [C#m]es, Ella [D]es [E]María.
Ella [A]es, Ella [F#m]es, Ella [D]es [E]Marí[A]iiia.
`
  },
  {
    id: 292,
    titulo: "HIMNO A LA GUADALUPANA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
[G]Desde el cielo una hermosa mañana. (x2)
La Guadalu[C]pana, [D]la Guadalu[G]pana,
[Em]La Guadalu[C]pana bajó al [D]Tepe[G]yac.

[G]Suplicante juntaba sus manos, (x2)
Y eran mexi[C]canos, (x3) [D]Su porte y su [G]faz.

[G]Su llegada llena de alegría, (x2)
De luz y armo[C]nía, (x3) [D]Todo el A[G]náhuac.

[G]Junto al monte pasaba Juan Diego, (x2)
Y se acercó [C]luego, (x3) [D]Al oír can[G]tar.

[G]Juan Dieguito, la virgen le dijo, (x2)
Este cerro e[C]lijo, (x3) [D]Para hacer mi al[G]tar.

[G]Y en la tilma entre rosas pintadas, (x2)
Su imagen a[C]mada, (x3) [D]Se dignó de[G]jar.

[G]Desde entonces para el mexicano, (x2)
Ser guadalu[C]pano, (x3) [D]Es algo esen[G]cial.
`
  },
// Borrador parcial de correcciones de la sección Marianos, parte 2 (ids 293-304), pendiente de aprobación de Walace. Sin commit. Hecho por Muse.
  {
    id: 293,
    titulo: "HIMNO DE NUESTRA SEÑORA DEL SAGRADO CORAZÓN",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
[D]Que tu amable protección
[D]Nos asista a cada hora
[A]Soberana señora
[G]Del sagrado cora[D]zón

[D]La reina la dulce madre
[D]Desde su trono amorosa
[A]Se muestra hoy bondadosa
[G]Cual celesta apari[D]ción

[D]Miradla, vírgenes castas, alzad
[D]Vuestros ojos, doncella, salve
[A]Cantad virgen bella del
[G]Sagrado cora[D]zón

[D]Oh María en tus encantos
[D]Cautivan los corazones en
[A]Tan amables prisiones
[G]Queremos siempre vi[D]vir

[D]Contemplando hermosura
[D]De tu rostro inmaculado
[A]Bajo tu manto azulado
[G]Lograremos todos mo[D]rir

[D]Aurora pura y risueña
[D]Que al sol divino sustentas
[A]Y en tus manos nos presentas
[G]Su sagrado cora[D]zón

[D]Tú formarás nuestro cielo
[D]Tú formarás nuestra alegría
[A]De tus hijos oh María
[G]Tú serás la salva[D]ción

[D]Salve del mar dulce estrella
[D]Salve refulgente aurora
[A]Salve reina bienhechora
[G]Salve madre de a[D]mor

[D]Tú del corazón de Cristo
[D]Eres madre tesorera
[A]Sé también la medianera
[G]Que nos lleve hasta el Se[D]ñor
`
  },
  {
    id: 294,
    titulo: "JUNTO A TI MARÍA",
    autor: "Kairoi",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
[G]Junto a ti [D]María,
Como [Em]niño quiero es[Bm]tar,
[C]Tómame en tus [G]brazos,
[Am]Guíame en mi cami[D7]nar.

[G]Quiero que me e[D]duques,
Que me [Em]enseñes a re[Bm]zar,
[C]Hazme transpa[G]rente,
[D]Lléname de [G]paz.

[G] [D]Madre, [Em] [Bm]madre, [C] [G]Madre, [Am] [D7]madre. (x2)

[G]Gracias madre [D]mía, por lle[Em]varnos a Je[Bm]sús,
[C]Haznos más hu[G]mildes, tan sen[Am]cillos como [D7]tú.
[G]Gracias madre [D]mía, por a[Em]brir tu cora[Bm]zón,
[C]Porque nos con[G]gregas y nos [Am]das tu a[D7]mor.
`
  },
  {
    id: 295,
    titulo: "EL DIARIO DE MARÍA",
    autor: "Martín Valverde",
    categoria: "marianos",
    tonoOriginal: "Am",
    letra: `
[E7]Te miro a los [Am]ojos [A7]y entre tanto [Dm]llanto
Parece [G]mentira que te [G7]hayan cla[C]vado [C7]
Que seas el pe[F]queño [G]al que he a[Em]cunado [Am]
Y que se dor[Dm]mía [G]tan pronto en mis [C]brazos, [C7]
El que se re[F]ía [G]al mirar el [Em]cielo, [Am]
y cuando re[Dm]zaba [G]se po[C]nía se[E7]rio.

[Am]Sobre ese ma[A7]dero, veo al pe[Dm]queño
[G]Que entre los doc[G7]tores ha[C]blaba en el [C7]templo
[F]Que cuando pregun[G]té, respon[Em]dió con [Am]calma
[Dm]Que de los a[G]suntos de [C]Dios se en[C7]cargaba,
[Em]Ese mismo [Am]niño, el que [F]está en la [G]cruz
[Dm]El Rey de los [G]hombres se [C]llama Je[E7]sús.

[Am]Ese mismo [A7]hombre,
[Dm]Ya no era un niño,
[G]Y en aquella [G7]boda le pe[C]dí más [C7]vino,
[F]Que dio de co[G]mer a un mi[Em]llar de [Am]gente,
[Dm]Y a pobres y en[G]fermos los mi[C]ró de [C7]frente,
[Em]rió con a[Am]quellos a [F]quienes más [G]quiso,
[Dm]Y lloró en si[G]lencio al mo[C]rir su a[E7]migo.

[Am]Ya cae la [A7]tarde, se [Dm]nublan los cielos
[G]Pronto volve[G7]rás a tu [C]Padre e[C7]terno.
[F]Duérmete pe[G]queño, duérme[Em]te mi [Am]niño
[Dm]Que yo te he en[G]tregado [C]todo mi ca[C7]riño
[Em]Como en Naza[Am]ret a[F]quella ma[G]ñana
[Dm]He aquí tu [G]sierva,
he a[C]quí tu es[E7]clava.
`
  },
  {
    id: 296,
    titulo: "LA FE DE MARÍA",
    autor: "Son by Four",
    categoria: "marianos",
    tonoOriginal: "Dm",
    letra: `
Intro: [Dm] [C] [Bb]

Que hubiese pa[Dm]sado
Si [Bb]ella hubiese di[C]cho que [F]no, [C]o igno[Dm]rado
O di[Bb]latado, el a[Gm]nuncio de tu [C]ángel de a[F]mor.
[C]En cambio cre[Dm]yó, en tu pa[Dmmaj7]labra [Dm7]
Y se [Dm6]hizo tu es[Bb]clava, en un [Gm]acto per[Bb]fecto y de [C]fe. [A7]

[A7] [Dm]Y hoy, quiero [Dmmaj7]ser como [Dm7]ella
Y a[Dm6]marte aunque [Bb]duelan, las es[Gm]pinas y el ca[C]mino de la [F]cruz.

Dame la [Bb]fe Se[C]ñor, la [F]fe de [C]Ma[Dm]ría
[Bb]Para decirte [C]sí, oh sí, un sí [F]sin me[C]di[Dm]das.
Dame la [Bb]fe Se[C]ñor, la [F]fe de [C]Ma[Dm]ría
Para re[Bb]nunciar a [Cadd2]mí y [C]entregarte mi [F]vida. [Bb] [C]

Aunque traspa[Dm]saron con una es[Bb]pada su cora[C]zón [F]
Y su [C]alma llo[Dm]ró, el dolor de tus he[Bb]ridas
A los [Gm]pies del ma[C]dero se que[F]dó.
[C]Y hoy ella [Dm]es nuestra [Dmmaj7]reina y se[Dm7]ñora
Y [Dm6]tú nos incor[Bb]poras a tu e[Gm]terna fami[Bb]lia de a[C]mor. [A7]

[A7] [Dm]Y yo en tu a[Dmmaj7]mor quiero perma[Dm7]necer [Dm6]postrado a tus [Bb]pies
Es lo [Gm]único que un [C]día lle[F]varé.

Dame la [Bb]fe Se[C]ñor, la [F]fe de [C]Ma[Dm]ría
[Bb]Para decirte [C]sí, oh sí, un sí [F]sin me[C]di[Dm]das.
Dame la [Bb]fe Se[C]ñor, la [F]fe de [C]Ma[Dm]ría
Para re[Bb]nunciar a [Cadd2]mí, a mí y entre[F]garte mi [C] [Bb] [F]vida.
`
  },
  /*{
    id: 297,
    titulo: "LETANÍAS A LA VIRGEN",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "Dm",
    letra: `
[Dm]Hoy te digo, cosas bo[A7]nitas,
Cosas bonitas te digo [Dm]hoy, [D7]
[Gm]Y te digo con ale[Dm]gría, Santa María,
[A7]Te digo hoy. [Dm] [D7]

[Gm]Eres María de do[Dm]lores,
[A7]María de las flores,
[Dm]Nos diste el a[D7]mor,
[Gm]Eres Arca de la A[Dm]lianza
[A7]Y eres esperanza para el peca[Dm]dor.

[Gm]Eres la puerta del [Dm]cielo,
[A7]Salud del enfermo,
[Dm]Estrella del [D7]mar,
[Gm]Eres María Inmacu[Dm]lada
[A7]Por Dios preservada, eres sole[Dm]dad.

[Gm]Eres Virgen pode[Dm]rosa,
[A7]Misericordiosa,
[Dm]Eres Virgen [D7]Fiel,
[Gm]Eres la Madre admi[Dm]rable,
[A7]Solo comparable con el mismo E[Dm]dén.

[Gm]Eres la casa de [Dm]oro,
[A7]Eres un tesoro
[Dm]Torre de mar[D7]fil,
[Gm]Eres la Reina del [Dm]Cielo,
[A7]Y eres el Consuelo, Torre de Da[Dm]vid.

[Gm]Eres Reina de Pa[Dm]triarcas,
[A7]Reina de Profetas,
[Dm]Madre del Crea[D7]dor,
[Gm]Vaso precioso de [Dm]Gracia,
[A7]Madre del consejo, Vaso de Elec[Dm]ción.

[Gm]Eres de Sabidu[Dm]ría,
[A7]El Trono María, Reina de la Paz,
[Dm]Eres de Apóstoles [D7]Reina,
[Gm]Madre de la I[Dm]glesia,
[A7]Eres Virgi[Dm]nal.

[Gm]Eres causa de Ale[Dm]gría,
[A7]Contigo María,
[Dm]Queremos vi[D7]vir,
[Gm]Eres el Trono de [Dm]Gracia,
[A7]Y el Alma se sacia si está junto a [Dm]Ti.

[Gm]Eres la Hija del [Dm]Padre,
[A7]La Madre del Hijo,
[Dm]Que vino a sal[D7]var,
[Gm]Y del Espíritu Es[Dm]posa,
[A7]Virgencita Hermosa, eres mi can[Dm]tar.
`
  },*/
  {
    id: 297,
    titulo: "LETANÍAS A LA VIRGEN",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
[D]Hoy te digo, cosas bonitas,
Cosas bonitas te digo [A7]hoy,
Y te digo con alegría, Santa María,
Te digo [D]hoy. [D7]

[G]Eres María de do[D]lores,
María de las [A7]flores,
Nos diste el a[D]mor, [D7]
[G]Eres Arca de la A[D]lianza
Y eres espe[A7]ranza para el peca[D]dor.

[G]Eres la puerta del [D]cielo,
Salud del [A7]enfermo,
Estrella del [D]mar, [D7]
[G]Eres María Inmacu[D]lada
Por Dios preservada,
[A7]Eres sole[D]dad.

[G]Eres Virgen pode[D]rosa,
Misericor[A7]diosa,
Eres Virgen [D]Fiel, [D7]
[G]Eres la Madre admi[D]rable,
Solo comparable
[A7]Con el mismo E[D]dén.

[G]Eres la casa de [D]oro,
Eres un te[A7]soro
Torre de mar[D]fil, [D7]
[G]Eres la Reina del [D]Cielo,
Y eres el Consuelo
[A7]Torre de Da[D]vid.

[G]Eres Reina de Pa[D]triarcas,
Reina de Pro[A7]fetas,
Madre del Crea[D]dor, [D7]
[G]Vaso precioso de [D]Gracia,
Madre del consejo,
[A7]Vaso de Elec[D]ción.

[G]Eres de Sabidu[D]ría,
El Trono María [A7]Reina de la Paz,
Eres de Apóstoles [D]Reina, [D7]
[G]Madre de la I[D]glesia,
[A7]Eres Virgi[D]nal.

[G]Eres causa de Ale[D]gría,
Contigo Ma[A7]ría,
Queremos vi[D]vir, [D7]
[G]Eres el Trono de [D]Gracia,
Y el Alma se sacia
[A7]Si está junto a [D]Ti.

[G]Eres la Hija del [D]Padre,
La Madre del [A7]Hijo,
Que vino a sal[D]var, [D7]
[G]Y del Espíritu Es[D]posa,
Virgencita Hermosa
[A7]Eres mi can[D]tar.
`
  },
  {
    id: 298,
    titulo: "LLENA DE GRACIA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "C",
    letra: `
Intro: [C] [Am] [F] [G]

[C]No existe un cora[Am]zón que ame más
[C]que aquel que dijo [Am]sí hasta el final,
no des[F]cansó, nunca du[G]dó,
lo [Dm]hizo todo con [G]fe y con amor.

[C]Desde el principio reci[Am]bió
la gracia que [F]viene solo de [G]Dios.
[C]Con su pequeñez y su humil[Am]dad
nos [F]muestra el camino a la santi[G]dad.

[C]uhuhu [Am]oohoh [F]uhuhu [G]oohoh

[F]Madre de Dios, [Am]llena de gracia,
[Dm]Reina de paz, [G]Consuelo del alma,
[F]María cuídame, [C]con tu manto cúbreme,
[Dm]sé mi puente al cielo, llé[G]vame a Dios.

y [F]así como Tú [C]quiero llenarme de su gracia
que se re[Dm]fleje en mi alma
la a[G]legría de su amor,
[F]De su a[Am]mor, de su a[Dm]mor. [G]

[C] [Am] [F] [G]
[C]uhuhu [Am]oohoh [F]uhuhu [G]oohoh
[F]María cuídame, [C]con tu manto cúbreme,
[Dm]Transforma mi corazón, sé mi compa[G]ñía.

[F]Madre de Dios, [Am]llena de gracia,
[Dm]Reina de paz, [G]Consuelo del alma,
[F]María cuídame, [C]con tu manto cúbreme,
[Dm]sé mi puente al cielo, llé[G]vame a Dios.

y [F]así como Tú [C]quiero llenarme de su gracia
que se re[Dm]fleje en mi alma
la a[G]legría de su amor,
[F]De su a[Am]mor, de su a[Dm]mor. [G]
`
  },
  {
    id: 299,
    titulo: "MADRE ERES TERNURA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
[G]Madre eres ter[Am]nura,
[D7]Eres una [G]flor,
[Em]Blanca y pre[Am]ciosa,
[D7]Llena de a[G]mor. [C] [D7]

[G]Sí, [Am]señora ven a mí,
[D7]Ven, ven a [G]mí,
[Em]Cúbreme con tu [Am]manto,
[D7]Lleno de a[G]mor. [C] [D7] [G]

[G]Madre eres ter[Am]nura,
[D7]Eres una [G]flor,
[Em]Blanca y pre[Am]ciosa,
[D7]Llena de a[G]mor.
`
  },
  {
    id: 300,
    titulo: "MAGNIFICAT",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "E",
    letra: `
[E]Proclama mi alma la grandeza de Dios
Se [B]alegra mi espíritu en Dios mi Salva[C#m]dor
Porque ha mirado mi humi[A]llación.

[E]Desde ahora me felicitarán todas las genera[B]ciones
Porque el Señor ha [C#m]hecho obras grandes [A]por mí
[A]Su nombre es Santo y Su Misericordia [E]llega a sus fieles
[A]De generación [F#m]en genera[B]ción

[E]PROCLAMA [B]MI [C#m]ALMA LA [A]GRANDEZA DE [E]MI [B] [C#m] [A]
DIOOOOOOS
[E]PROCLAMA [B]MI [C#m]ALMA LA [A]GRANDEZA DE [E]MI [B] [C#m] [A]
DIOOOOOOS

[E]Él hace proezas con su [B]brazo,
[C#m]Dispersa a los soberbios de [A]corazón.
[E]Derriba del trono a los pode[B]rosos y enaltece a los hu[C#m]mildes. [A]
[E]A los hambrientos los colma de [B]bienes, a los ricos des[C#m]pide va[A]cíos.
[E]Auxilia a Israel acordándose de [B]Su Misericordia
[C#m]Según lo había prometido a [A]nuestros padres en favor de Abraham
[E]Y su descendencia [B]por siempre. [C#m] [A]

[E]PROCLAMA [B]MI [C#m]ALMA LA [A]GRANDEZA DE [E]MI [B] [C#m] [A]
DIOOOOOOS
[E]PROCLAMA [B]MI [C#m]ALMA LA [A]GRANDEZA DE [E]MI [B] [C#m] [A]
DIOOOOOOS (x2)
`
  },
  {
    id: 301,
    titulo: "MARÍA",
    autor: "Verónica Sanfilippo",
    categoria: "marianos",
    tonoOriginal: "C",
    linkYoutube: "https://www.youtube.com/watch?v=FbzrfArbs9A",
    letra: `
Intro: [C] [G] [C] [Dm] [F]

[C]Ella co[G]noce mis fla[Dm]quezas y mi pobre cora[F]zón y aun así me llama
[C]Estrella...que [G]guía en la tor[Dm]menta y apaga el te[F]mor
lo llena de su Gracia

[Am]solo un [Dm]paso debo dar
[Am]si con [Dm]ella quiero estar
[Am]no me solta[Dm]ré jamás
[F]con ella al cielo [G]quiero llegar..

{bold}
[C]de su mano [G]voy hasta la [Dm]puesta de sol Ma[F]ría...
[C]ella es fiel es[G]trella que guía [Dm]hacia Dios Ma[F]ría...
[C]su pro[G]mesa regala en [Dm]nombre del Amor Ma[F]ría...
[Am]que ja[G]más perece[F]rá un hijo de Ma[C]ría... [G]mmm [Dm]tatata… [F]ah
[C]María . . . . . [G] [Dm] [F]
{/bold}

[C]ella es la [G]luz que [Dm]guía mi ca[F]mino
[C]segura es[G]toy que [Dm]siempre está con[F]migo
[C]siento su a[G]mor pues [Dm]Ella es madre de la Crea[F]ción
[C]transforma mi [G]corazón cuida de sus [Dm]hijos los [G]vuelve hacia [C]Dios..

{coro}
{bold}
[C]de su mano [G]voy hasta la [Dm]puesta de sol Ma[F]ría...
[C]ella es fiel es[G]trella que guía [Dm]hacia Dios Ma[F]ría...
[C]su pro[G]mesa regala en [Dm]nombre del Amor Ma[F]ría...
[Am]que ja[G]más perece[F]rá un hijo de Ma[C]ría... [G]mmm [Dm]tatata… [F]ah
[C]María . . . . . [G] [Dm] [F]
{/bold}
`
  },
  {
    id: 302,
    titulo: "MARÍA MÍRAME",
    autor: "Betsaida",
    categoria: "marianos, boda",
    tonoOriginal: "C",
    letra: `
{versión 1}
[G#sus4]María [C]mírame, [G]
María [Am]mírame, [Em]
Si tú me [C]miras Él tam[F]bién me mi[Dm7]rará. [Gsus4]
[G]Madre mía [Am]mírame, [F]
De la mano [C]llévame, [F]
Muy cerca de [C]Él que ahí me [Dm7]quiero [G]que[C]dar.

[Gsus4]María [Em]cúbreme con [Dm]tu [Am]manto,
Que tengo [F]miedo, [G]no sé re[C]zar. [G]
Que por tus [F]ojos [Em]misericordiosos, [Dm] [Am] [F]
Tendré la [C]fuerza [G]tendré la [C]paz.

[Gsus4]Madre [Em]consuélame de [Dm]mis [Am]penas,
Es que no [F]quiero [G]ofenderle [C]más, [G]
Que por tus [F]ojos [Em]misericordiosos, [Dm] [Am] [F]
Quiero ir al [C]cielo [G]y verlos [C]ya.

[F]En tus brazos [C]quieroooo,
[Dm7]Des [G]can [F]saaaaaaaaaar. [C] [G] [C]

{versión 2}
[C]María míra[G]me,
[Am]María míra[G]me,
[C]Si tú me miras [F]Él también me mira[G]rá.
[Am]Madre mía míra[F]me,
[C]De la mano lléva[F]me,
[C]Muy cerca de [G]Él que ahí me quiero que[C]dar.

[Am]María [Dm]cúbreme con tu [Am]manto,
[F]Que tengo [G]miedo, no sé re[C]zar. [C7]
[F]Que por tus [G]ojos miseri[C]cordi[Am]osos,
[F]Tendré la [G]fuerza tendré la [C]paz.

[Am]Madre con[Dm]suélame de mis [Am]penas,
[F]Es que no [G]quiero ofen[C]derle [C7]más,
[F]Que por tus [G]ojos miseri[C]cordi[Am]osos,
[F]Quiero ir al [G]cielo y verlos [C]ya.

[F]En tus brazos [C]quieroooo,
[Dm]Des [G]can [F]saaaaaaaaaar. [C] [G] [C]
`
  },
  {
    id: 303,
    titulo: "MÁS CERCA DE JESÚS",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "F",
    letra: `
[F]Tú lo tuviste más [C]cerca que nadie
Llevaste en tu [Am]vientre al mismo Je[G]sús
Con Él com[F]partiste hasta tu [C]sangre
que años más tarde de[Am]rramó en la [G]Cruz.

[F]Un solo cora[C]zón, [G]un solo la[F]tido
Entre [C]Tú y el Se[G]ñor.

[F]Escuchar tus pa[C]labras
Es hacer lo que [G]Él nos [Am]diga
[F]Caminar a tu [C]lado
Es caminar junto al Se[G]ñor
[F]Estar cerca [C]tuyo, [G]Madre [Am]mía [Em]
[F]Es estar más [C]cerca... [G]más cerca de Je[F]sús.

[D] [G]Más cerca [F]de [C]Jesús. [G]
[F]Más [C]cerca, [G]cerca de Je[Am]sús [Em]
[F]María, lléva[C]me más cerca de Je[G]sús (x3)

[F]Escuchar tus pa[C]labras
Es hacer lo que [G]Él nos [Am]diga
[F]Caminar a tu [C]lado
Es caminar junto al Se[G]ñor
`
  },
  {
    id: 304,
    titulo: "MI ALMA GLORIFICA AL SEÑOR",
    autor: "Alejandro Mejía",
    categoria: "marianos",
    tonoOriginal: "E",
    letra: `
Mi [E]alma glorifica al Se[C#m]ñor, mi [B7]Dios,
[C#m]Gózase mi espíritu en mi Salva[G#m]dor.
[A]Él es mi ale[B7]gría, [E]es mi plenitud, [C#m]
[F#7]Él es todo [B7]para [E]mí.

Ha mi[G#7]rado la bajeza de su es[C#m]clava,
Muy di[B7]chosa me dirán todos los [E]pueblos
Porque en [C#7]mí ha hecho grandes mara[F#m]villas
El que [C#m]todo puede, [B7]cuyo [G#7]nombre es [C#m]Santo. [B7]

[G#7]Su cle[C#m]mencia se derrama por los siglos,
[B7]Sobre aquellos que le [E]temen y le aman,
[C#7]Desplegó el gran po[F#m]der de su derecha,
[C#m]Dispersó a los [B7]que [G#7]piensan que son [C#m]algo. [B7]

[G#7]Derri[C#m]bó a los potentados de sus tronos,
[B7]Elevó a los hu[E]mildes y a los pobres,
[C#7]Los hambrientos se sa[F#m]ciaron con sus bienes,
[C#m]Y ale[B7]jó de [G#7]sí, vacíos a los [C#m]ricos. [B7]

[G#7]Aco[C#m]gió a Israel, su humilde siervo,
[B7]Acordándose de su miseri[E]cordia,
[C#7]Como había prometido a [F#m]nuestros padres,
[C#m]A Abra[B7]ham y descen[G#7]dencia para [C#m]siempre. [B7]
`
  },
// Sección Marianos, parte 3 — draft corregido (sin commit)
// 2014 nº 14-21 / 2024 nº 25-36 -> ids 305-316 (307, 310, 311 y 314 solo en 2024).
// El id 1000 "Mi alma glorifica" no está en los PDFs y no entra en este draft.
// Ver marianos-parte3.md para correcciones y dudas.
  {
    id: 305,
    titulo: "MI VIRGEN BELLA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
[D]Tú eres la Es[D7]peranza que a nos[Em]otros,
En [A7]forma de mujer, mandó el Se[D]ñor,
Le pides con paciencia [D7]que su e[Em]nojo,
No [A7]caiga sobre el mundo peca[D]dor.

[D]Tan puro es tu a[D7]mor y tan her[Em]moso,
[A7]que, humildes, nos pos[D]tramos a tus pies.
[D7]No me atrevo a mi[Em]rarte a los ojos,
[A7]indigna que me siento ante tu [D]ser.

Co[D7]mo qui[Em]siera, ¡ayy!, [A7]_mi Virgen [D]Bella,
Que [D7]mi [Em]cariño se convir[G]tiera en una o[A7]frenda,
Y así entre[D]gártelo.
[D7]Reina del [Em]cielo, [A7]_ la más a[D]mable,
[D7]Como un lu[Em]cero maravillo[G]so
Que siempre es[A7]tá...Cui[D]dándonos.

[D]Hoy ante tu al[D7]tar, y en tu pre[Em]sencia,
[A7]Te quiero regalar mi cora[D]zón.
Va lleno de [D7]oraciones y pro[Em]mesas,
[A7]Para que se lo entregues al Se[D]ñor.

[D7]Tú eres la espe[Em]ranza de mi [A7]pueblo,
[D]pues México esco[D7]giste para [Em]ser,
[A7]Lugar en que los pobres tú pu[D]dieras
[A7]Tu amor y bendi[D]ciones conce[Bm]der.
`
  },
  {
    id: 306,
    titulo: "OH MARÍA MADRE MÍA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
¡OH Ma[D]ría, Madre m[G]ía!
¡OH con[D]suelo del mor[A]tal!
Ampar[D]adme y gui[A]adme,
A la [G]patria celesti[D]al,
Amparadme y gui[A]adme,
A la [G]patria celesti[D]al.

[D]Con el [G]ángel de Ma[D]ría,
[A]Las gran[D]dezas cele[A]brad,
Transportados de ale[G]gría,
[D]Sus fi[A]nezas publi[D]cad.

[D]Salve [G]júbilo del [D]cielo,
[A]Un ex[D]celso dulce i[A]mán,
Salve hechizo de este [G]suelo,
[D]Triunfa[A]dora de sa[D]tán.

[D]Quien en [G]ti ferviente [D]clama,
[A]Halla [D]gloria en el pe[A]nar,
Pues tu nombre luz de[G]rrama,
[D]Gozo [A]bálsamo sin [D]par.
`
  },
  {
    id: 307,
    titulo: "PADRE AMERINDIA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
Quiero [G]decirte Padre en [E]Aimara
Quiero [C]cantarte [A]Padre en [C]Arau[A]cano
Quiero [G]mostrarte Padre mi [E]Otavalo
Quiero [C]darte las gracias por mi [D]amerindia

Quiero [G]decirte fuerte que te amo en [E]Quechua
Quiero [C]sembrar tu [A]reino con trigo [C]Maya [A]
Quiero [G]darte mi vida como [E]Azteca
Quiero [C]adornar tu frente con oro [D]Inca

Mi [G]Padre en tu [Em7]corazón [E]encuentro
[C]mi sintonía, [A]mi sinto[D]nía
Y [G]puedo consagrar [Em7]ahora a mi [E]pueblo
[C]Todo a [A]María, [G]todo [D]a Ma[G]ría

Quiero [G]decirte Padre en [E]Guaraní
Quiero [C]nombrarte [A]Padre con mi alma [C]Shuara [A]
Quiero [G]mostrarte Padre sierra y [E]mares
Quiero [C]darte las gracias por mi [D]amerindia
Quiero [G]decirte fuerte que te amo en [E]quechua…

Mi [G]padre en tu [Em7]corazón [E]encuentro… (x2)
`
  },
  {
    id: 308,
    titulo: "QUIÉN SERÁ LA MUJER",
    autor: "Cesáreo Gabaráin",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
Quién se[G]rá la mu[G7]jer que a [C]tantos inspi[G]ró,
[C]Poemas [A7]bellos de a[D7]mor.
Le [C]rinden ho[B7]nor la [Em]música, la [G]luz,
El [C]mármol, la pa[A7]labra y el co[D7]lor.

Quién se[G]rá la mu[G7]jer que el [C]rey y el labra[G]dor,
[C]Invocan [A7]en su do[D7]lor;
El [C]sabio, el igno[B7]rante, el [Em]pobre y el se[G]ñor,
El [C]santo al i[A7]gual que el peca[D7]dor.

María [G]es [G7]esa mu[C]jer,
Que desde [D7]siempre el Señor se prepa[G]ró,

Para na[G]cer co[G7]mo una [C]flor,
En el jar[D7]dín que a Dios enamo[G]ró. (x2)

Quién se[G]rá la mu[G7]jer ra[C]diante como el [G]sol,
[C]Vestida [A7]de resplan[D7]dor,
La [C]luna a sus [B7]pies, el [Em]cielo en derre[G]dor,
Y [C]ángeles can[A7]tándole su a[D7]mor.

Quién se[G]rá la mu[G7]jer hu[C]milde que vi[G]vió,
[C]En un pe[A7]queño ta[D7]ller,
A[C]mando sin mi[B7]lagro, vi[Em]viendo de su [G]Fe,
La es[C]posa siempre a[A7]legre de Jo[D7]sé.
`
  },
  {
    id: 309,
    titulo: "SALUTACIÓN",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
[D]Buenas noches paloma blanca,
Hoy te [A]vengo a salu[D]dar,
Contem[G]plando la be[D]lleza de tu
[A]Rostro celes[D]tial.

[D]Dulce amor de mis a[A]mores,
No des[D]precies mi cantar,
[D]Y mira [G]desde tu trono,
[A]Mi aflicción me hace llo[D]rar.

[D]Si me siento atribu[A]lado,
Si me a[D]gobia algún pesar,
[D]A tus [G]plantas, Madre mía,
[A]Vengo cantos a ento[D]rar.

[D]Tierra Madre del im[A]perio,
Madre de [D]Dios inmortal,
[D]No me [G]dejes padeciendo,
[A]Un tormento sin i[D]gual.

[D]Tu cuerpo bello y gracioso,
Tu dul[A]císimo mi[D]rar,
Me llevan [G]hacia tu [D]trono,
[A]Para tus plantas be[D]sar.
`
  },
  {
    id: 310,
    titulo: "SALVE REGINA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
[G]Saaaaal[D]ve Re[C]gina, [Bm]Madre [Am]de [G]misericordia
Vida y [D]dulzura, [C]esperanza nuestra, [G]Salve (x2)

Salve [D]Regina
[G]A ti lla[Am]mamos los deste[D]rrados hijos de [G]Eva
A ti suspi[Bm]ramos y [C]lloramos
[Am]En este valle de [D]lágrimas
Abo[G]gada [Am]nuestra vuelve a [D]nosotros tus [G]ojos
Muéstranos tras este [Bm]destierro el [C]fruto
[Bm]De [Am]tu vientre [D]Jesús
[G]Saaaaal[D]ve Re[C]gina, [Bm]Madre, [A7]de [G]misericordia
Oh cle[D]mente, oh [C]pía, oh [G]dulce Virgen María

Salve [D]Regina
[G]Salve [D]Regina, [C]Saaa[Bm]aaaa[Am]aaaaaa[G]lve
`
  },
  {
    id: 311,
    titulo: "SANTA GEMMA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "Bm (capo 1)",
    letra: `
Intro: [Bm] [A] [D] [G]

[Bm]Parecía que cada [A]mañana
Su [D]corazón se [G]preparaba
[Bm]No importaba la [A]condición
Pues [D]sabía quien la [G]esperaba

[A]A pesar de lo que [G]sufría
[D]Entendía muy bien la [A]misión
[A]En su mirada estaba la [G]herida
[D]De aquel que murió en la [A]cruz

[D]Oh princesa, [A]santa Gemma
[G]Enséñame a [A]amar la cruz
[D]Oh princesa, [A]santa Gemma
[G]Muéstrame a [A]Jesús
[D]Oh princesa, [A]santa Gemma
[G]Como puedo [A]soportar
[D]Cada sufrimiento, en [A]cada día
[G]Para poderlo [A]consolar

[D]Ahhh [A] [G] [A]

Las espinas y clavos agradaban su corazón
Aprender antes a sufrir
El sufrir te enseñará a amar

[A]A pesar de lo que [G]sufría
[D]Entendía muy bien la [A]misión
[A]En su mirada estaba la [G]herida
[D]De aquel que murió en la [A]cruz

[D]Oh princesa, [A]santa Gemma
[G]Enséñame a [A]amar la cruz
[D]Oh princesa, [A]santa Gemma
[G]Muéstrame a [A]Jesús
[D]Oh princesa, [A]santa Gemma
[G]Que quisiste ser la hija del [A]dolor
[D]Oh, princesa, [A]santa Gemma
[G]Como puedo [A]soportar
[D]Cada sufrimiento, en [A]cada día
[G]Para poderlo [A]consolar

[D]Ahhh [A] [G] [A]

[Bm]Y mientras ella se humi[A]llaba
[D]Tu amor en ella se desbor[G]daba
[Bm]Unida siempre a la [A]Cruz
[D]Su alma entera te entre[G]gaba.
`
  },
  {
    id: 312,
    titulo: "SANTA MARÍA DEL CAMINO",
    autor: "Juan Antonio Espinosa",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
[D]Mientras recorres la [G]vi-[D]da,
[G]Tú nunca [A]solo es[D]tás,
[G]Contigo por el ca[D]mi-[Bm]no,
[G]Santa Ma[A]ría [D]va.

[G]Ven con nosotros a ca[D]mi-[Bm]nar,
[A]Santa María [D]ven. (x2)

[D]Aunque te digan al[G]gu-[D]nos,
[G]Que nada [A]puedes cam[D]biar,
[G]Lucha por un mundo [D]nue[Bm]vo,
[G]Lucha [A]por la ver[D]dad.

[D]Si por el mundo los [G]hom-[D]bres,
[G]Sin cono[A]cerse [D]van,
[G]No niegues nunca tu [D]ma[Bm]no,
[G]Al que con[A]tigo es[D]tá.
`
  },
  {
    id: 313,
    titulo: "SEA BENDITO Y ALABADO",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "G",
    letra: `
Sea [G]bendito y [C]ala[G]bado [D]por [Em]toda la [D]eterni[G]dad,
Del [G]divino [C]sacra[G]mento, [D]sacro[Em]santo [D]del al[G]tar.

Y Ma[G]ría [C]conce[G]bida [D]sin pe[Em]cado origi[D]nal[G],
Desde a[G]quel [C]primer ins[G]tante [D]de su [Em]ser natu[D]ral[G].

Amén Je[G]sús [C]y Ma[G]ría, [D]Jesús, [Em]María [D]y Jo[G]sé,
Así [G]sea [C]por los [G]siglos [D]y de [Em]los [D]siglos A[G]mén.
`
  },
  {
    id: 314,
    titulo: "TRAIGO UNA ROSA BLANCA",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "Db",
    letra: `
Intro: [Db] [Gb] [Db] [Gb]

[Db]Traigo una rosa [Db/F]blanca para [Gb]María,
[Ab]para [Db]María, para [Ab7]María.
[Db]Es una rosa [Db/F]suave y sin [Gb]espinas,
[Ab]y sin [Db]espinas y sin [Ab7]espinas

porque el pe[Gb]cado no ha co[Ab]nocido,
porque sin [Fm7]mancha ella ha [Bbm]vivido,
por su pu[Gb]reza, su ser mater[Ab]nal,
por su [Db]dulzura y su [Db7]santidad; (x2)

[Db]Traigo una rosa [Db/F]roja para [Gb]María,
[Ab]para [Db]María, para [Ab7]María.
[Db]Como ella [Db/F]quiero darle [Gb]toda mi vida,
[Ab]toda mi [Db]vida, toda mi [Ab7]vida

porque al mi[Gb]rar a su hijo en la [Ab]Cruz
su cora[Fm7]zón traspasado que[Bbm]dó
y aquella he[Gb]rida se transfor[Ab]mó
en el ca[Db]mino más grande de a[Db7]mor; (x2)

[Db]Traigo una rosa [Db/F]blanca para [Gb]María,
[Ab]para [Db]María, para [Ab7]María.
[Db]Como ella [Db/F]quiero darle [Gb]toda mi vida,
[Ab]toda mi [Db]vida, toda mi [Ab7]vida.
`
  },
  {
    id: 315,
    titulo: "Y UNA VEZ MÁS",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "Em",
    letra: `
Quizá no [Em]soy, (Quizá no [D]soy)
Quien quise [G]ser, (Quien quise [Em]ser)
Pero ahora [Am]soy, (Pero ahora [B7]soy)
Quien tú dejas de [Em]ser.
Las gracias te [Em]doy, (Las gracias te [D]doy)
Madre por tanto a[G]mor, (Madre por tanto a[Em]mor)
Por lo que [Am]soy, (Por lo que [B7]soy)
Y por lo que se[Em]ré.

Madre te pido [Em]hoy, (Madre te pido [D]hoy)
Por toda la ni[G]ñez, (Por toda la ni[Em]ñez)
Por la juven[Am]tud, (Por la juven[B7]tud)
Y por la ve[Em]jez.

Y [Em]una vez más madre te [C]voy a pedir,
Que por [D]favor tú nunca nos de[G]sampares,
Y nos [Em]cubras de amor con tu [C]manto por favor,
Y [D]ruegues por nosotros a [G]nuestro padre,
Oh [B7]gracias [Em]madre.

Te dedico [Em]hoy, (Te dedico [D]hoy)
Una dulce ora[G]ción, (Una dulce ora[Em]ción)
De mi can[Am]tar, (De mi can[B7]tar)
Y mi cora[Em]zón.

Oh madre de bon[Em]dad, (Oh madre de bon[D]dad)
Sé que me escucha[G]rás, (Sé que me escucha[Em]rás)
Y a la inmensi[Am]dad, (Y a la inmensi[B7]dad)
Te apiada[Em]rás.
`
  },
  {
    id: 316,
    titulo: "YO LE QUIERO CANTAR",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "A",
    letra: `
[A]Yo le quiero can[D]tar,
A la Virgen [A]María, una can[E]ción. (x2)

[D]Canta, canta, [A]canta, canta,
[E]Cántale una can[A]ción, a Ma[A7]ría. (x2)

[A]Tú le quieres can[D]tar…
[A]Todos le quieren can[E]tar…
`
  },
   {
    id: 1000,
    titulo: "Mi alma glorifica",
    autor: "Misionario Shalom - Fuego",
    categoria: "marianos",
    tonoOriginal: "Am",
    letra: `
[Am] [G] [F] [E7] 
Estoy aquí
Porque sobreviví a la tempestad
Que cayó sobre mí
Los poderosos no mi dieron la victoria
Fue mi confianza puesta en Rey de la gloria

Voy a alabar y el desierto atravesar
Voy a danzar, hasta que se abre el mar
Voy a cantar, nada me abalará
Derribó los poderosos, y exaltó a los humildes
El poder de su brazo nos liberó

Oh, oh, oh, mi alma glorifica al señor
Oh, oh, oh, mi espíritu se alegra en Dios, mi salvador
Oh, oh, oh, mi alma glorifica al señor
Oh, oh, oh, mi espíritu se alegra en Dios, mi salvador.
{da capo ad fine}
{interludio musical}
Correré apresuradamente para proclamar
Correré apresuradamente para anunciar
Correré y ya no puedo contener
La alegría que vive en mí {x3}
`
  },
  {
    id: 457,
    titulo: "SENDA DE JUAN DIEGO",
    autor: "Anónimo",
    categoria: "marianos",
    tonoOriginal: "D",
    letra: `
{bold}
[D]MARÍA DE GUADALUPE, [F#m7]POR LA
SENDA DE JUAN [Bm]DIEGO, [G]SEÑORA DE
NUESTRA AMÉRICA, VIENE [A]HOY
CANTANDO TU [D]PUEBLO, VIENE [Bm]HOY
REZANDO TU [E]PUEBLO, VIENE HOY
CANTANDO TU [A]PUEBLO. [Gm]MARÍA DE
GUA[Dm]DALUPE, POR LA [A]SENDA DE
JUAN [Dm]DIEGO
{/bold}

Sobre la manta del [Gm]indio tu [C]imagen
hecha del [F]cielo, [Dm]en el fondo de tus [E]ojos
la [A7]figura de [Dm]Juan Diego; Madre doble
fue el [Gm]retrato, dulce es [C]tu rostro [F]moreno,
en que [Dm]Dios quiso [E]entregarnos vivo su
santo [A]evangelio.

Por el agua del [Gm]bautismo somos [C]hijos
herederos, [F]si somos [Dm]pueblo de her[E]manos
Todos [A7]juntos somos [Dm]templo, mientras
duren los [Gm]caminos clamarás en [C]nuestro [F]templo
esos [Dm]títulos de [E]gloria que Jesús
pagó [A]alto precio.

Míranos Madre y [Gm]escucha, América [C]tiene
un sueño, [F]nació de [Dm]tu pro[E]mesa
Para los [A7]pobres y en[Dm]fermos, sueña con
una gran [Gm]fiesta en la mesa [C]ancha del [F]reino,
míranos [Dm]Madre y es[E]cucha el
clamor que [A]tanto anhelo.
`
  },
    // --- SECCIÓN: CANTOS DE Adviento, Navidad y Villancicos. Revisado por Muse en 12/12/2026 ---
{
  id: 393,
  titulo: "Vamos a ver al Rey",
  autor: "Comunidade Catótica Shalom",
  tonoOriginal: "A",
  categoria: "entrada, navidad",
  letra: `
{bold}[A]Vamos a ver al [C#m]rey
[D]Vamos a ver al [E]rey
[A]Vamos a ver al [C#m]rey
[D]Vamos a ver al [E]rey
[Bm]Tanto tiempo esperamos llegar este [C#m]dia
[D]Ver la esperanza na[C#m]cer
[Bm]Tanto tiempo esperamos llegar este [C#m]dia
[G]Vamos a ver al [E]rey{/bold}

[A]Ya podemos sen[C#m]tir
[D]Una nueva mañana lle[E]gando
[A]Una nueva luz clarea el cora[C#m]zón
[D]Que en la sombra estaba cami[E]nando
[Bm]Nuestros ojos por fin pueden
[C#m]Contempla[D#m]aar
[D]el niñito rey con nosotros vino a
[E]Habitar

  {bold}[A]Vamos a ver al [C#m]rey
  [D]Vamos a ver al [E]rey
  [A]Vamos a ver al [C#m]rey
  [D]Vamos a ver al [E]rey
  [Bm]Tanto tiempo esperamos llegar este [C#m]dia
  [D]Ver la esperanza na[C#m]cer
  [Bm]Tanto tiempo esperamos llegar este [C#m]dia
  [G]Vamos a ver al [E]rey{/bold}

  {voz y piano}
[D]¿Como puede haber tanta gran[C#]deza
[F#]en tan pequeñito y frágil be[D#]bé?
{todos los instrumentos}
[Bm]Paradoja de amor, nuestro [C#m]Dios se encarnó
[D]Vamos a ver al [E]rey

{bold}[A]Vamos a ver al [C#m]rey
[D]Vamos a ver al [E]rey
[A]Vamos a ver al [C#m]rey
[D]Vamos a ver al [E]rey
[Bm]Tanto tiempo esperamos llegar este [C#m]dia
[D]Ver la esperanza na[C#m]cer
[Bm]Tanto tiempo esperamos llegar este [C#m]dia
[G]Vamos a ver al [E]rey{/bold}`
},
    {
    id: 107,
    titulo: "Piel de porcelana",
    autor: "Arturo Estrella",
    categoria: "navidad, villancico",
    tonoOriginal: "G",
    letra: `
[C] [D] [Em] [C] [D]\n
[C]Piel de porce[D]lana, o[Em]jitos de [C]miel[D]
[C]Vámonos via[D]jeros a [Em]ver a Emma[C]nuel[D]
Para es[C]tar [D]con [G]él.\n
[G]Vamos aparceros vamos a Belén
[C]Vamos sin du[D]dar
[G]Por el caminito que está iluminado
[C]Por el Sirio es[D]telar
[B4]Vamos pere[Em]grinos
[C]Tocando el tam[D]bor
[B4]Llevemos bai[Em]lando y chiflando
[C]Una bella can[D]ción
Para el [C]salva[D]dor[G]\n
[C]Piel de porce[D]lana, o[Em]jitos de [C]miel[D]
[C]Toma lo que [D]tengo para ofre[Em]cer[C] [D]
[C]Piel de porce[D]lana o[Em]jitos de [C]miel[D]
[C]Vámonos via[D]jeros a [Em]ver a Emma[C]nuel[D]
Para es[C]tar [D]con [G]él.\n
[G]Llegamos al portalito
Para encon[C]trar[D]
Que [G]todos se inclinan al ver al niñito
Que llo[C]rando es[D]tá
La [B4]luna le [Em]canta 
Un a[C]rrullo al be[D]bé
A mi [B4]niñito del [Em]alma 
Al [C]niño Emma[D]nuel 
Le can[C]taré [D]a [G]Él\n
[G]Traemos de ofrendas 
[C]Pan, atolito y [D]mucho amor 
Y [G]aunque somos pobres niño hermoso 
[C]Te entrego el cora[D]zón
Pues lle[B4]gaste al [Em]mundo
Para ilu[C]mi[D]nar
Con tu [B4]dulce mi[Em]rada
Nuestra humani[C]dad[D]
Nuestra eterni[C]dad[G]\n
[G]Que tu llegada [D]traiga [Em]esperanza al cora[Bm]zón
[C]Descansa mi [D]niño, des[Em]cansa mi [Bm]Dios
[C]Gracias por tu son[D]risa, [Em]Nuestro reden[Bm]tor.
[C]Gracias por tu a[D]mor.[G]
    `
},
  {
    id: 317,
    titulo: "AGUINALDO INDÍGENA",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "C",
    letra: `
[C]DUM-DU-RU-DUM, [G]DUM-DU-RU-DUM
DUM-DU-RU-DUM, [C]DUM-DU-RU-DUM

[C]Co[G]rramos, corramos la música [C]suena,
[C]Co[G]rramos, corramos la música [C]suena.
A Cantar al [F]Niño [G]en La Noche[C]buena,
A Cantar al [F]Niño [G]en La Noche[C]buena.

Venid, venid, [G]pastores Venid a [C]adorar,
Venid, venid, [G]pastores Venid a [C]adorar.
Que el Rey de los [F]cielos [G]ha nacido [C]ya,
Que el Rey de los [F]cielos [G]ha nacido [C]ya,

Hace mucho [G7]frío el Niño ti[C]rita,
Hace mucho [G7]frío el Niño ti[C]rita.
Y no hay quién le [F]dé [G]una cobi[C]jita,
Y no hay quién le [F]dé [G]una cobi[C]jita,

Venid, Venid pastores…
`
  },
  {
    id: 318,
    titulo: "ALEGRES DE CORAZÓN (Adeste Fideles)",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "G",
    letra: `
A[G]deste fi[D]deles,
[G]laeti trium[D]phantes,
Ve[Em]nite, ve[D]nite 
in [A7]Bethle[D]hem.

[G]Natum vi[D7]dete 
[G]Regem [Em]ange[A]lor[D]um.
Ve[G]nite ado[D7]remus, 
Ve[G]nite ado[D7]remus,
Ve[C]nite ado[D]remus
[C]Do---[D]omin[G]um.

A[G]legres de [D]corazón,
[G]Llenos de espe[D]ranza,
Ve[Em]nimos has[D]ta Belén 
para [A7]ver a Je[D]sús.

[G]Sue[D7]nen [G]cam[D7]pa[G]nas,
[D]Que [G]ya es[Em]tá aquí el [A]niño [D]Dios,
Los [G]án[D]ge[G]les [D7]del [G]cie[D]lo,
[G]Can[D]tan [G]de [D7]con[G]ten[D]tos,
Que [C]sepa el mundo en[D]tero,
Que [C]Dios, [D]Lle[G]gó.
`
  },
  {
    id: 319,
    titulo: "ARRE BORRIQUITO",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "G",
    letra: `
Tengo [G]puesto un nacimiento,
En un [D]rincón de mi [G]casa,
Con pastores y pastoras,
Y un pa[C]lacio en [D]la mon[G]taña,
Allí [C]vive el rey He[G]rodes,
Allí [D]viven sus sol[G]dados,
Todos es[C]tán espe[G]rando
Que [D]lleguen Los Reyes [G]Magos.

[C]Arre borriquito,
Arre burro arre,
[F]Anda más de [G]prisa,
Que lle[F]ga-[G]mos [C]tarde.
[C]Arre borriquito,
Vamos a Belén,
[F]Que mañana es [G]fiesta,
Y al otro tam[C]bién.

[G]En el cielo hay una estrella,
[D]Que a los Reyes Magos [G]guía,
Hacia Belén para ver,
[C]A Dios hijo de Ma[G]ría,
[C]Cuando pasan los mo[G]narcas,
[D]Sale la gente al ca[G]mino,
[C]Y alegres se van con [G]ellos,
[D]Para ver al tierno [G]niño.

[G]Hacia el portal de Belén,
[D]Se dirige un pastor[G]cito,
Cantando de esta manera,
[C]Para alegrar el ca[G]mino,
[C]Ha nacido el niño [G]Dios,
[D]En un portal mise[G]rable,
[C]Para enseñar a los [G]hombres,
[D]La humildad de su li[G]naje.
`
  },
  {
    id: 320,
    titulo: "BIENVENIDO A CASA NIÑO",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "D",
    letra: `
[D]Bienvenido [A7]a casa [D]Niño,
Te queremos desde [A7]hoy,
Ya están abiertas las [D]puertas,
Ven, ven a [A7]mi cora[D]zón.

[G]Al coro de los [D]ángeles,
[A7]Quiero unir mi [D]voz,
[E]Y cantarle a [A7]Dios muy fuerte,
[D]Gracias por [A7]tu gran a[D]mor.

[D]Llevo [A7]junto a Ma[D]ría,
[A7]Mi gran ilusión,
[D]Es decirte despacito,
[A7]Mamá tu hijo [D]soy.

[D]Yo traigo [A7]para [D]darte,
[A7]Todo el corazón,
[D]Y al calor de mis canciones,
[A7]Duerme mi Niño [D]Dios.
`
  },
  {
    id: 321,
    titulo: "CAMPANA SOBRE CAMPANA",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "D",
    letra: `
[D]Campana sobre cam[A]pana,
Y sobre campana [D]una,
Asómate a la ven[A]tana,
Verás al niño en la [D]cuna.

Be[D]lén cam[G]panas de Be[D]lén,
Que [G]los ángeles [D]tocan,
Que [A]nuevas nos [D]traes.

[D]Recogido tu rebaño,
[A]A [E]dónde vas [A]pastorcillo,
[D]Voy a llevar al portal,
[A]Requesón, man[E]teca y [A]vino.

[D]Campana sobre cam[A]pana,
Y sobre campana [D]dos,
Asómate a la ven[A]tana,
Verás al Niño [D]Dios.
`
  },
  {
    id: 322,
    titulo: "CHOCOLATE CON PAN BUENO",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "D",
    letra: `
{bold}[D]Chocolate con [A]pan bueno le [Bm]vengo a [F#m]traer
Al [G]portal [Em]donde ha na[A]cido
[D]Vengo de un [A]pueblo lejano y le [Bm]quiero o[F#m]frecer
Mi ca[G]riño y mi [A]canción [D]

[D]Ciricote para [A]dulces y arepas [Bm]con [F#m]miel
Arepas a mi [G]niño que ha ve[Em]nido [A]
[D]Él es muy chiquito [A]tal vez no [Bm]pueda co[F#m]mer,
A su [G]madre le i[A]rá [D]bien{/bold}

[D]Una es[Bm]trella guió
[G]A ese gran Moloch de [A]gente
Que al [D]niño [Bm]llevó
Rega[G]los del [A]mundo 
que [F#m]no ima[Bm]ginó
[G]Unos dieron cosas [Em]raras
Otros solo a[A]mor {(x2)}

{bold}[D]Chocolate con [A]pan bueno le [Bm]vengo a [F#m]traer
Al [G]portal [Em]donde ha na[A]cido
[D]Vengo de un [A]pueblo lejano y le [Bm]quiero o[F#m]frecer
Mi ca[G]riño y mi [A]canción [D]

[D]Ciricote para [A]dulces y arepas [Bm]con [F#m]miel
Arepas a mi [G]niño que ha ve[Em]nido [A]
[D]Él es muy chiquito [A]tal vez no [Bm]pueda co[F#m]mer,
A su [G]madre le i[A]rá [D]bien{/bold}

Mi chi[D]qui[Bm]llo,
[G]Oro, incienso y mirra te [A]han
ofre[D]ci---[Bm]do,
Y [G]tu cora[A]zón 
lleno [F#m]de amor es[Bm]tá,
[G]Pero tu linda ba[Em]rriga 
como chilla[A]rá {(x2)}`
  },
  {
    id: 323,
    titulo: "EL BURRITO SABANERO",
    autor: "Hugo Blanco",
    categoria: "navidad",
    tonoOriginal: "E",
    letra: `
[E]Con mi burrito saba[A]nero voy ca[B7]mino de Be[E]lén,
[E]Con mi burrito saba[A]nero voy ca[B7]mino de Be[E]lén,
Si me [A]ven, si me [E]ven, voy ca[B7]mino de Be[E]lén,
Si me [A]ven, si me [E]ven, voy ca[B7]mino de Be[E]lén,

[E]El lucerito maña[A]nero ilu[B7]mina mi sen[E]dero,
[E]El lucerito maña[A]nero ilu[B7]mina mi sen[E]dero,
Si me [A]ven, si me [E]ven, voy ca[B7]mino de Be[E]lén,
Si me [A]ven, si me [E]ven, voy ca[B7]mino de Be[E]lén.

[G#]Tuqui tuqui tuqui [C#]tuqui,
[G#]Tuqui tuqui tuqui [C#]ta,
Apú[F#]rate mi burrito que ya [F#]vamos a [B7]llegar.
[G#]Tuqui tuqui tuqui [C#]tuqui,
[G#]Tuqui tuqui tuqui [C#]ta,
Apú[A]rate mi bu[E]rrito vamos a [B7]ver a Je[E]sús.

[E]Con mi burrito voy can[A]tando,
[B7]Mi cuatrico va so[E]nando,
[E]Con mi burrito voy can[A]tando,
[B7]Mi cuatrico va so[E]nando,
Si me [A]ven, si me [E]ven, voy ca[B7]mino de Be[E]lén,
Si me [A]ven, si me [E]ven, voy ca[B7]mino de Be[E]lén.
`
  },
  {
    id: 324,
    titulo: "EL ESPÍRITU Y LA NOVIA",
    autor: "Jésed",
    categoria: "navidad",
    tonoOriginal: "Gm",
    letra: `
[Gm]Mira el río de [Cm]agua de vida
[F]brillante como el [Bb]cristal [D7]
[Gm]mira que brota [Cm]del trono de Dios
[F]y del [Bb]cordero
y a [Cm]cada lado del [Gm]río
crecen [Eb]árboles llenos de [D7]vida

{bold}[Gm]//Ven Señor, [Bb]ven Señor
[Cm]ven [D7]Señor [Gm]Jesús.//
[Gm]//Ven pronto, ven Señor
[Eb]ven Señor, ven Se[F]ñor [Bb]Jesús//
[D]//Ven [Bb]pronto//
//Ven [D]pronto[Gm]//

El [Bb]Espíritu y la [F]Novia dicen [Bb]ven
[Eb]Y que [F]todo el que escuche [Gm]diga ven
y si [Cm]alguno tiene sed que [Gm]beba
[F]del agua de [Eb]la vida
Que el Se[Cm]ñor [Dm]gratuita[Gm]mente le dará{/bold}

[Gm]Yo soy el alfa y [Cm]soy la omega
yo [F]soy el principio y [Bb]fin [D7]
[Gm]mira que vengo muy [Cm]pronto ya
di[F]ce el Se[Bb]ñor
Di[Cm]chosos todos aque[Gm]llos
que gu[Eb]ardan mis pala[D7]bras

{bold}[Gm]//Ven Señor, [Bb]ven Señor
[Cm]ven [D7]Señor [Gm]Jesús.//
[Gm]//Ven pronto, ven Señor
[Eb]ven Señor, ven Se[F]ñor [Bb]Jesús//
[D]//Ven [Bb]pronto//
//Ven [D]pronto[Gm]//

El [Bb]Espíritu y la [F]Novia dicen [Bb]ven
[Eb]Y que [F]todo el que escuche [Gm]diga ven
y si [Cm]alguno tiene sed que [Gm]beba
[F]del agua de [Eb]la vida
Que el Se[Cm]ñor [Dm]gratuita[Gm]mente le dará{/bold} (x2)
`
  },
  {
    id: 325,
    titulo: "EL REY VENDRÁ",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "D",
    letra: `
[D]El Rey [A]vendrá al ama[G]ne[A]cer
y [Bm]luz tri[F#m]unfante bri[G]lla[A]rá,
Su [Bm]glo[F#m]ria cubrirá [G]el [A]país [D]
y el [G]gozo abun[A]dará [D].

{bold}[D]Ven, oh [A]ven, oh [G]Rey Je[A]sús.
[Bm]Ven Em[F#m]manu[G]el [A].
La [Bm]Iglesia te es[F#m]pera, [G]pronto [A]ven [D].
Oh [Bm]ven Emma[A]nuel, {("ven" ad fine)}
[G]ven Emma[A]nu[D]el.{/bold}

[D]No como un [A]niño como a[G]yer, [A]
ya [Bm]no ven[F#m]drá a lu[G]char; [A]
[Bm]Vendrá coro[F#m]nado de [G]esplen[A]dor: [D]
Su [G]luz re[A]fulgi[D]rá.

[D]El Rey [A]vendrá al ama[G]ne[A]cer,
[Bm]Y su be[F#m]lleza trae[G]rá [A]
[Bm]¡Aclama a [F#m]Cristo el [G]Señor! [A] [D]
[G]Oh Rey de [A]reyes [D]ven!

[D]Ven, oh [A]ven, oh [G]Rey Je[A]sús.
[Bm]Ven Em[F#m]manu[G]el [A].
La [Bm]Iglesia te es[F#m]pera, [G]pronto [A]ven [D].
Oh [Bm]ven Emma[A]nuel, [G]ven Emma[A]nu[D]el.
Oh [Bm]ven Emma[A]nuel, [G]ven Emma[A]nu[D]el.
`
  },
  {
    id: 326,
    titulo: "EN EL SILENCIO DE LA MEDIANOCHE",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "F",
    letra: `
[F]En el silencio de la oscuridad
El nacimiento del Rey proclamad.
Id pastores, que [C]ha nacido,
[F]Salvación nos [C]ha traído,
[Dm]Cristo [C]nuestro [F]Rey.
[A#]Cristo [C]nuestro [F]Rey. (x2)

[G]En el silencio de la oscuridad
El nacimiento del Rey proclamad.
Id pastores, que [D]ha nacido,
[G]Salvación nos [D]ha traído,
[Em]Cristo [D]nuestro [G]Rey.
[C]Cristo [D]nuestro [G]Rey.

[A]Regocijados fueron a Belén
Donde encontraron al niñito Rey.
Los pastores [E]le adoraron [A]con a[E]mor, [D] [E]
[F#m]Con amor, [A]con fer[E]viente a[F#m]mor,
A [D]Cristo el [E]salva[F#m]dor, [D]Cristo [E]salva[A]dor.
`
  },
  {
    id: 327,
    titulo: "ENTRE SANTOS PEREGRINOS",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "D",
    letra: `
{Los de afuera}
[D]En nombre del [A7]cielo, os pido [D]posada,
[D7]Pues no puede [G]andar, [D]mi es[A7]posa a-ma[D]-da.
{Los de adentro}
Aquí no es mesón, sigan adelante,
Yo no puedo abrir, no sea algún tunante.

{Los de afuera}
[D]No seas inhu[A7]mano, tennos cari[D]dad,
[D7]Que el Dios de los [G]cielos, [D]te [A7]lo premia[D]rá.
{Los de adentro}
Ya se pueden ir, y no molestar,
Porque si me enfado, los voy a apalear.

{Los de afuera}
[D]Venimos ren[A7]didos, desde Naza[D]ret,
[D7]Yo soy carpin[G]tero, [D]de [A7]nombre Jo[D]sé.
{Los de adentro}
No me importa el nombre, déjenme dormir,
Pues que ya les digo, que no hemos de abrir.

{Los de afuera}
[D]Posada te [A7]pide, amado ca[D]sero,
[D7]Por sólo una [G]noche, [D]la [A7]reina del [D]cielo.
{Los de adentro}
Pues si es una reina, quien lo solicita,
¿Cómo es que de noche, anda tan solita?

{Los de afuera}
[D]Mi esposa es Ma[A7]ría, es reina del [D]cielo,
[D7]Y madre va a [G]ser, [D]del [A7]divino [D]verbo.
{Los de adentro}
¿Eres tú José?, ¿Tu esposa es María?,
Entren peregrinos, no los conocía.

{Los de afuera}
[D]Dios pague se[A7]ñores, vuestra cari[D]dad,
[D7]Y así os [G]colme, [D]el [A7]cielo de felici[D]dad.
{Los de adentro}
Dichosa la casa, que abriga este día,
A la Virgen pura, la hermosa María.

{TODOS:}
Entren [D]Santos Peregrinos, peregrinos,
[A7]Reciban este [D]rincón,
Que aunque es pobre [D]la morada, la morada,
Se las [A7]doy de [D]corazón.
`
  },
  {
    id: 328,
    titulo: "GLORIA CANTA LOS QUERUBES",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "E",
    letra: `
[E]Gloria canta [A]los queru[E]bes,
En los campos [A]en [E]Belén.
Vieron querubes [A]que ento[E]naban,
Cantares a [A]nuestro [E]rey.

[E] [C#m]Glo-[F#m]oo-[B7]oo-[E] [C#m]oo-[F#m]oo-[B7]ria,
[E]In [F#m]e-[G#m]xelce- [A]sis [G#m]De-[F#m]o,
[E] [C#m]Glo-[F#m]oo-[B7]oo-[E] [C#m]oo-[F#m]oo-[B7]ria,
[E]In [F#m]e-[G#m]xelce- [A]sis [G#m]De- [F#m]e [E]o,

[E]Unos pastores [A]que ve[E]laban,
En los campos [A]de [E]Belén.
Y el eco de [A]valle en [E]valle,
Repite una y [A]otra [E]vez.
`
  },
  {
    id: 329,
    titulo: "HA TRAÍDO LA ESPERANZA",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "Dm",
    letra: `
[Dm]Desde el cielo [C]ha bajado
la promesa [Gm]celestial
es el hijo de [Bb]María
que [C]la ben[Dm]dición traerá.

[Dm]A un rey han [C]esperado
coronado [Gm]de esplendor
pero Dios [Bb]se ha presentado
pobre [C]humilde y [Dm]redentor [C]

[F]Hoy la humani[C]dad celebra
y los [Gm]ángeles aclaman
que el [Bb]Señor se hizo presente
ha [C]traído la [F]esperanza.
Este niño [C]indefenso
acostado [Gm]en el pesebre
es el [Bb]salvador del mundo
y nos [C]da vida [Dm]perenne.

[Dm]Él nos da la [C]eucaristía
alimento [Gm]celestial
se ha quedado [Bb]con nosotros
en [C]un pe[Dm]dazo de pan.

[Dm]No olvidemos que [C]ese niño
siendo Dios e [Gm]inmortal
nos enseña a [Bb]ser humildes
y [C]proclamar la [Dm]verdad.

[F]Hoy la humani[C]dad celebra
y los [Gm]ángeles aclaman
que el [Bb]Señor se hizo presente
ha [C]traído la [F]esperanza.
Este niño [C]indefenso
acostado [Gm]en el pesebre
es el [Bb]salvador del mundo
y nos [C]da vida [Dm]perenne.
`
  },
  {
    id: 330,
    titulo: "LA MARIMORENA",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "A",
    letra: `
Ande, ande, [A]ande, la [E7]Marimorena
Ande, ande, [D]ande que es la [E7]Noche[A]buena. (x2)

[A]En el Portal de [D]Belén,
Hay estrellas, Sol y [A]Luna,
La Virgen y San [E7]José,
Y el Niño que está en la [A]cuna.

[A]En el Portal de [D]Belén,
Hacen fuego los [A]pastores,
Para calentar al [E7]niño,
Que ha nacido entre las [A]flores.

[A]Una estrella se ha [D]perdido,
Y en el cielo no [A]aparece,
Se ha metido en el [E7]Portal,
Y en Su rostro [A]resplandece.

[A]En el Portal de [D]Belén,
Hay un hombre haciendo [A]guacha,
Con la cuchara en la [E7]mano,
Convidando a las [A]muchachas.
`
  },
  {
    id: 331,
    titulo: "LOS PECES EN EL RÍO",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "Am",
    letra: `
[Am]La Virgen se está [E7]peinando,
Entre cortina y [Am]cortina.
Los cabellos son de [E7]oro,
Y el peine de plata [Am]fina.

Pero mira como beben los [E7]peces en el río,
Pero mira como beben por ver al Dios [Am]nacido.
Beben y beben y vuelven a [E7]beber,
Los peces en el río por ver a Dios [Am]nacer.

[Am]La Virgen está [E7]lavando,
Y tendiendo en el [Am]romero,
Los pajarillos [E7]cantando,
Y el romero [Am]ofreciendo.

[Am]La Virgen está [E7]lavando,
Con un poco de [Am]jabón,
Se le han secado las [E7]manos,
Manos de mi [Am]corazón.
`
  },
  {
    id: 332,
    titulo: "NO ME DIRÉIS MARÍA",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "Dm",
    letra: `
Intro: [Dm] [Gm] [A7] [Dm]

[Dm]¿No me diréis Ma[Gm]ría
[A#]Quién fue el primer mor[A7]tal
[Dm]Quién alabó a tu hi[Gm]jito
[A7]En el pobre por[Dm]tal?

[D7]Un pobre pastor[A#]cito
[C]Que acaso ya lle[F]gó
[Dm]Con cuánto amor mi [Gm]niño
[A7]Le dio su bendi[Dm]ción.

[Dm]No me diréis Ma[Gm]ría
Si a[A#]caso ya lle[A7]gó
[Dm]También llevo al [Gm]establo
[A7]Sus dones ofre[Dm]cer.

[Dm]Tres reyes del [Gm]desierto
[A#]Llegaron a Be[A7]lén
[Dm]Ellos trajeron [Gm]dones
[A7]Jesús les dio su [Dm]fe.
`
  },
  {
    id: 333,
    titulo: "NOCHE DE PAZ",
    autor: "Joseph Mohr",
    categoria: "navidad",
    tonoOriginal: "A",
    letra: `
[A]Noche de paz, noche de amor,
[E7]Todo duerme en [A]derredor,
[D]Entre los astros que [A]esparcen su luz,
[D]Bella anunciando al [A]niñito Jesús,
[E7]Brilla la estrella de [A]pa-az,
[A]Brilla la [E7]estrella de [A]paz.

[A]Noche de paz, noche de amor,
[E7]Todo duerme en [A]derredor,
[D]Sólo velan mirando la [A]faz,
[D]De su niño angélica [A]paz,
[E7]José y María en [A]Belén,
[A]José y [E7]María en [A]Belén.

[A]Noche de paz, noche de amor,
[E7]Todo es gloria y [A]resplandor:
[D]Hoy ha nacido el [A]niñito Jesús,
[D]En el pesebre del [A]mundo la luz;
[E7]Cristo nuestro [A]Redentor,
[A]Cristo [E7]nuestro [A]Redentor.

[A]Noche de paz, noche de amor,
[E7]En los campos al [A]pastor,
[D]Coros celestes proclaman [A]salud,
[D]Gracias y dones en su [A]plenitud,
[E7]Por nuestro buen [A]Redentor,
[A]Por [E7]nuestro buen [A]Redentor.

[A]Noche de paz, noche de amor,
[E7]Ven, Jesús, ven [A]Señor.
[D]Danos a todos tu [A]divinidad,
[D]En esta noche de [A]felicidad.
[E7]Danos a todos tu [A]amor,
[A]Danos a [E7]todos tu [A]amor.
`
  },
  {
    id: 334,
    titulo: "TU PUEBLO TE ESPERA",
    autor: "Rafael Moreno",
    categoria: "navidad",
    tonoOriginal: "F",
    letra: `
{bold}[F]Ven Se[C]ñor, tu [Bb]pueblo te es[F]pera!
[F]Ven Se[C]ñor, de [Bb]vida y ver[C]dad!
[Dm]Llegará tu [Am]paz [Bb]a la [F]tie[A]rra
por [G#m]siempre tú [C]reinarás! [F] {(x2)} {/bold}
{I estrofa}
[Dm]Una voz clama en el de[G]sierto: ¡pre[G#m]paren la [A]senda al Se[Dm]ñor!
[Dm]Tracen caminos claros y [G]rectos que [C#m]va a pa[A]sar nuestro [Dm]Dios!
[Bb]Que se allanen colinas y [F]montes, [Bb]se rellenen valles y ba[C]rrancas
[Bb]que se anuncie al [F]Señor y su [Gm]nombre que los [G#m]hombres su [Bb]gloria ve[C]rán!

{bold}[F]Ven Se[C]ñor, tu [Bb]pueblo te es[F]pera!
[F]Ven Se[C]ñor, de [Bb]vida y ver[C]dad!
[Dm]Llegará tu [Am]paz [Bb]a la [F]tie[A]rra
por [G#m]siempre tú [C]reinarás! [F] {(x2)} {/bold}
{II estrofa}
[Dm]Con brazo firme y [G]poderoso, a su [Bb]pueblo a[A]compaña el Se[Dm]ñor.
[Dm]Den la noticia con [G]fuerza y [Bb]gozo, a las [A]tribus del monte de [Dm]Sión.
[Bb]El Señor su rebaño a[F]pacienta, en su [Bb]mano lo cuida y pro[C]tege
[Bb]de su pueblo, pastor se re[F]vela, que se [Bb]anuncie que pronto ven[C]drá!

{bold}[F]Ven Se[C]ñor, tu [Bb]pueblo te es[F]pera!
[F]Ven Se[C]ñor, de [Bb]vida y ver[C]dad!
[Dm]Llegará tu [Am]paz [Bb]a la [F]tie[A]rra
por [G#m]siempre tú [C]reinarás! [F] {(x2)} {/bold}
{III estrofa}
[Dm]Se había anunciado por los [G]profetas: "[Bb]Vendrá de [A]Belén de Ju[Dm]dá,
[Dm]y de la casa de [G]David [Bb]reina, el [A]Niño que pronto ven[Dm]drá"
[Bb]Arrepiéntanse y cambien su [F]vida, porque el [Bb]tiempo de Dios está [C]cerca
[Bb]el Señor reinará con [F]justicia, y con [Bb]fuego los bauti[C]zará.

{bold}[F]Ven Se[C]ñor, tu [Bb]pueblo te es[F]pera!
[F]Ven Se[C]ñor, de [Bb]vida y ver[C]dad!
[Dm]Llegará tu [Am]paz [Bb]a la [F]tie[A]rra
por [G#m]siempre tú [C]reinarás! [F] {(x2)} {/bold}
`
  },
  {
    id: 335,
    titulo: "VEN A CANTAR",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "E",
    letra: `
[E]Otro año que [A]queda atrás, [E]
Mil momentos que [B7]recordar. [E]
Otro año mil [A]sueños más,
[E]Hechos [B7]reali[E]dad.

[E]Los problemas vienen y [A]van, [E]
Y al final todo sigue [B7]igual. [E]
No hay montaña que [A]pueda más,
[E]Que la [B7]volun[E]tad.

[E]Navidad feliz navi[A]dad,
[E]Vuelva a casa vuelve al ho[B7]gar.
Navidad dulce navi[E]dad,
[A]El ca[E]lor de ho[B7]gar.

[E]Ven a cantar, ven a [A]cantar,
Que ya [B]llegó la [E]navidad.
Ven a cantar, ven a [A]cantar,
Que ya está [B]aquí la [E]navidad.

[E]Gira el mundo gira el re[A]loj, [E]
Gira el viento la mar y el [B7]sol. [E]
Dale vuelta a tu cora[A]zón,
[E]Y llé[B7]nalo de a[E]mor.

[E]Ven a cantar, ven a [A]cantar,
Que ya [B]llegó la [E]navidad. [C]
Ven a cantar, ven a [A]cantar,
Que ya está [B]aquí la [F]navidad.
Ven a cantar, ven a [A#]cantar,
Que ya [C]llegó la [F]navidad.
Ven a cantar, ven a [A#]cantar,
Que ya está [C]aquí la [F]navidad.
`
  },
  {
    id: 336,
    titulo: "VEN Y ADOREMOS",
    autor: "Anónimo",
    categoria: "navidad",
    tonoOriginal: "A (capo1)",
    letra: `
Intro: [A] [D] [A] [D]

[A]Si esta noche te encontraras
[D]Con la estrella de paz
[F#m]Dejarías que su luz
[E]Guíe tu caminar
[A]Sin saber a dónde lleva
[D]Su perfecto resplandor
[F#m]El camino que regala
[E]A Jesús, el salvador.

[A]Si supieras que los pasos
[D]De este gran peregrinar
[F#m]Dan respuesta a lo que buscas
[E]Y es un Niño que adorar
[A]Dejarías que se encienda
[D]En lo más hondo de tu ser
[F#m]El anhelo fervoroso
[E]De encontrarte con el Rey.

{bold}[D]Ven y adoremos, él nos trae [A]la paz
[D]Dios con nosotros, para siem[A]pre estará
[F#m]Que resuene la tierra, este canto de [E]amor
[D]Ha nacido el mesías, [E]la promesa cumplió.
[A](La prome[D]sa cumplió){/bold}

[A]Si esta noche preguntaras
[D]¿Qué regalo puedes dar?
[F#m]Una ofrenda que sea digna
[E]De aquel que es la verdad
[A]No hace falta grandes cosas
[D]Solo entrega el corazón
[F#m]Él prefiere lo pequeño
[E]Para derramar su amor.

{bold}[D]Ven y adoremos, él nos trae [A]la paz
[D]Dios con nosotros, para siem[A]pre estará
[F#m]Que resuene la tierra, este canto de [E]amor
[D]Ha nacido el mesías, [E]la promesa cumplió.
[A](La prome[D]sa cumplió){/bold}

[F#m](Glo[E]ria) Los ángeles cantan
[D](Glo[E]ria) Y la tierra proclama
[F#m](Glo[E]ria) Ha nacido el rey
[D](Glo[E]ria) Dios con nosotros Emmanuel (x2)

{bold}[D]Ven y adoremos, él nos trae [A]la paz
[D]Dios con nosotros, para siem[A]pre estará
[F#m]Que resuene la tierra, este canto de [E]amor
[D]Ha nacido el mesías, [E]la promesa cumplió. (x2){/bold}

[A]La prome[D]sa cumplió (la promesa cumplió)
Ha nacido el salvador (Ha nacido el mesías)
La promesa cumplió
`
  },
{
  id: 394,
  titulo: "Emmanuel",
  autor: "Verónica Sanfilippo",
  tonoOriginal: "G (capo 6)",
  categoria: "Reflexión",
  letra: `{Se puede usar C (capo1)}
[G]Cuando miro al [D]cielo [Em]
[C]Siento que [G]puedo imagi[D]nar
[G]Esos ojitos [D]tier[Em]nos
[C]Y tu son[G]risa al desper[D]tar

[G]Traerás la [D]luz, la espe[Em]ranza
[C]Y la ale[G]gría a mi ho[D]gar
[G]Aquí te [D]espero, aquí te [Em]sueño
[C]Mientras pre[G]paro tu lu[D]gar

{/bold}[Em]Mi Niño Jesús
[G]Pequeño Emmanuel
[C]Eres la promesa [G]de un Dios que es [D]fiel

[Em]Mi Niño Jesús
[G]Que pronto vendrá
[C]A sanar corazones y al [D]mundo traer la [G]paz{/bold}

[G]Quiero contarte [D]mil his[Em]torias
[C]De tu [G]mano cami[D]nar
[G]Aunque no es [D]mucho lo que [Em]tengo
[C]Todo te [G]quiero entre[D]gar

[G]Tu amor suavi[D]zará he[Em]ridas
[C]Tu luz disi[G]pará el [D]mal
[G]Tu voz procla[D]mará gran[Em]dezas
[C]Tu nombre a [G]Dios nos lleva[D]rá

{bold}[Em]Mi Niño Jesús
[G]Pequeño Emmanuel
[C]Eres la promesa [G]de un Dios que es [D]fiel

[Em]Mi Niño Jesús
[G]Que pronto vendrá
[C]A sanar corazones y al [D]mundo traer la [G]paz{/bold}
Traerás la paz

[G]EMMANU[D]EL, Dios con no[Em]sotros
[C]EMMANU[G]EL, no te tardes [D]quiero ver tu rostro
[G]EMMANU[D]EL, la promesa [Em]que se vuelve vida
[C]EMMANU[G]EL, reinarás, sana[D]rás toda herida
[G]EMMANU[D]EL, para siempre [Em]Dios con nosotros
[C]EMMANU[G]EL, no te tardes [D]quiero ver tu rostro
[G]EMMANU[D]EL, la promesa [Em]que se vuelve vida
[C]EMMANU[G]EL, reinarás, sana[D]rás toda herida

{bold}[Em]Mi Niño Jesús
[G]Pequeño Emmanuel
[C]Eres la promesa [G]de un Dios que es [D]fiel

[Em]Mi Niño Jesús
[G]Que pronto vendrá
[C]A sanar corazones y al [D]mundo traer la [G]paz{/bold}

Traerás la paz
Vendrás y reinarás
EMMANUEL`
},
{
  id: 395,
  titulo: "Nace en tu corazón",
  autor: "Arturo Estrella (Coro Juntos por María)",
  tonoOriginal: "G",
  categoria: "reflexion, navidad",
  letra: `
Que suene el pandero que suene el tambor
Por qué hoy ha nacido nuestro salvador
Vámonos Pastores demos gloria a Dios
Que el pesebre sea tu corazón

José y María no encuentran lugar
El día se acaba dónde quedarán. 
Solo encuentran un triste portal 
Y el rey al mundo llegará 

Coro

En aquel sendero vienen los pastores 
Todos retumbando sus finos tambores
Con regocijo cantan gloria a Dios 
Hoy ha nacido el señor

Coro

❤️Entre animalitos Pastores y angelitos 
Se encuentra entre pañales envuelto el pequeñito
María lo abraza y le da calor 
San José los cuida con mucho amor. 

Coro

❤️Llegan los reyes y traen regalos
Oro a la realeza, Incienso a nuestro Dios, y la mirra que preparara al hombre que sufrirá

Que suene el pandero que suene el tambor
Por qué hoy ha nacido nuestro salvador
Vamonos pastores demos gloria a Dios
Que el pesebre sea tu corazón (2)

Porque hoy nace en tu corazón`
},
  {
    id: 435,
    titulo: "LLEGA EL GOZO DE ADVIENTO",
    autor: "Verónica Sanfilippo",
    categoria: "navidad",
    tonoOriginal: "A",
    letra: `
    {I vela}
[A]Llega el gozo de Adviento
[D]la primera llama está ar[E]diendo
[D]Jesús esta cerca, [E/G#]abre el [F#m]corazón
[D]Espera confiado [E]en su a[A]mor.[A7]
{bold}
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nacerá el re[E]dentor
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nace[E]rá el re[A]dentor{/bold}

{II vela}
[A]Llega el gozo de Adviento
[D]la segunda llama está ar[E]diendo
[D]Jesús esta cerca, nos [E/G#]trae su [F#m]paz
[D]Al mundo per[E]dón le da[A]rá.[A7]
{bold}
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nacerá el re[E]dentor
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nace[E]rá el re[A]dentor{/bold}

{III vela}
[A]En este gozo de Adviento
[D]La tercera llama está ardi[E]endo
A[D]légrense todos [E/G#]en el Se[F#m]ñor
Ya [D]llega el Me[E]sías que [D]nos prometi[A]ó. [A7]
{bold}
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nacerá el re[E]dentor
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nace[E]rá el re[A]dentor{/bold}

{IV vela}
[A]En este gozo de Adviento
[D]cuatro llamas ya se ven [E]ardiendo
[D]Anuncian que [E]nuestro [F#m]Señor cerca está
[D]Dios hecho [E]hombre [D]nos trae su [A]paz
{bold}
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nacerá el re[E]dentor
Cantemos con [D]júbi[E]lo y [F#m]honor
en un pobre [D]pesebre nace[E]rá el re[A]dentor{/bold}

`
  },
  {
    id: 436,
    titulo: "CANTEN CON GOZO, CON ILUSIÓN",
    autor: "Betsaida",
    categoria: "navidad",
    tonoOriginal: "C",
    letra: `[C]Os anunciamos el [G]gozo de Ad[Am]viento,
[C]con la primera [G]llama ar[C]diendo.
[G]Se acerca ya el tiempo de sal[Am]vación,
[C]abre las puertas [G]de tu cora[C]zón.

{coro}{bold}
[C]CANTEN CON [G]GOZO, CON I[Am]LUSIÓN
[F]YA SE A[G]CERCA EL SE[C]ÑOR.{/bold}

[C]Os anunciamos el [G]gozo de Ad[Am]viento,
[C]con la segunda [G]llama ar[C]diendo.
[G]Dios Padre en su gloria nos [Am]muestra su amor,
[C]abre tu alma a [G]Jesús, Salva[C]dor.

{coro}{bold}
[C]CANTEN CON [G]GOZO, CON I[Am]LUSIÓN
[F]YA SE A[G]CERCA EL SE[C]ÑOR.{/bold}

[C]Os anunciamos el [G]gozo de Ad[Am]viento,
[C]con la tercera [G]llama ar[C]diendo.
[G]El tiempo se acorta, ya [Am]viene el Señor,
[C]el mundo se alegra en [G]tan buen Reden[C]tor.

{coro}{bold}
[C]CANTEN CON [G]GOZO, CON I[Am]LUSIÓN
[F]YA SE A[G]CERCA EL SE[C]ÑOR.{/bold}

[C]Os anunciamos el [G]gozo de Ad[Am]viento,
[C]miren la cuarta [G]llama ar[C]diendo.
[G]La luz de la estrella nos [Am]lleva a Belén,
[C]acoge a Dios Niño [G]que ahí va a na[C]cer.

{coro}{bold}
[C]CANTEN CON [G]GOZO, CON I[Am]LUSIÓN
[F]YA SE A[G]CERCA EL SE[C]ÑOR.
[C]CANTEN CON [G]GOZO, CON I[Am]LUSIÓN
[F]YA SE A[G]CERCA EL SE[C]ÑOR,
[F]YA SE A[G]CERCA EL SE[C]ÑOR,
[F]YA SE A[G]CERCA EL SE[C]ÑOR.{/bold}`
  },
    // --- SECCIÓN: CANTOS DE Alabanza status:terminado. Revisado por Muse en 21/12/2026 ---
  {
    id: 246,
    titulo: "ALABARÉ",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "E",
    letra: `
Alaba[E]ré, alabaré, alaba[C#m]ré, alabaré,
A[F#m]laba[B7]ré a mi Se[E]ñor. (x2)

[E]Juan vio el número de los redimidos,
Y todos alababan al Se[B7]ñor,
[F#m]Unos canta[B7]ban [F#m]otros ora[B7]ban,
Y [F#m]todos alaba[B7]ban al Se[E]ñor_ [B] [E].

[E]Todos unidos, alegres cantamos.
Glorias y alabanzas al Se[B7]ñor,
[F#m]Gloria al Pa[B7]dre, [F#m]Gloria al hi[B7]jo,
Y [F#m]Gloria al Es[B7]píritu de a[E]mor_ [B] [E]

[E]Somos Tus hijos Dios Padre eterno,
Tú nos has creado con a[B7]mor.
[F#m]Te bendeci[B7]mos, [F#m]te adora[B7]mos,
Y [F#m]todos te alaba[B7]mos con a[E]mor.
`
  },
  {
    id: 247,
    titulo: "BAJA EL RÍO",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "G",
    letra: `
[G]Baja al río, oooh,
[C]Baja al río, oooh,
[G]Baja al río, oooh,
[D7]Baja al Jor[G]dán_ [D7] [G] (x2)

Te [G]voy a decir lo que va a pasar,
Si tú y tu hermano bajan al Jordán,
Está Jesús y también está [C]Juan,
[G]Y uno de ellos te va a salvar,
[D7]Y uno de ellos te va a sal[G]var.

[G]Si estás abajo y estás ahí,
Y uno de ellos te va a redimir,
Está Jesús y también está [C]Juan,
[G]Y uno de ellos te va a salvar,
[D7]Y uno de ellos te va a sal[G]var.
`
  },
  {
    id: 248,
    titulo: "CUANDO UN CRISTIANO BAILA",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "E",
    letra: `
Cuan[E]do un cristiano baila, baila, baila, baila. (x2)
[A]Así bai[B7]la el cris[E]tiano, [A]así bai[B7]la el cris[E]tiano.

[E]Dedo, dedo, dedo, dedo, dedo, dedo... (x2)
[A]Así bai[B7]la el cris[E]tiano, [A]así bai[B7]la el cris[E]tiano.

[E]Mano... [A]Codo... [B7]Hombro... [E]Cabeza...
`
  },
  {
    id: 249,
    titulo: "DAVID, DAVID",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "Am",
    letra: `
Da[Am]vid, David, David, David, David, o[E7]raba,
David, David, David, David, David, o[Am]raba. (x2)

[A7]_Y su es[Dm]posa se eno[Am]jaba... ¿Por qué?
Por[E7]que, porque, porque, porque, porque, o[Am]raba,
Por[E7]que, porque, porque, porque, porque, o[Am]raba.

[Am]David, David, David, David, David, BAILABA.
[Am]David, David, David, David, David, APLAUDÍA.
`
  },
  {
    id: 250,
    titulo: "DEMOS GRACIAS AL SEÑOR",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "A",
    letra: `
Demos [A]gracias al Señor, [D]demos [A]gracias;
Demos [D]gracias [E]al Se[A]ñor. (x2)

Por las ma[D]ñanas las aves can[A]tan,
Las ala[E]banzas a Cristo Salva[A]dor;
Y tú, her[D]mano, ¿por qué no [A]cantas
Las ala[E]banzas a Cristo Salva[A]dor?

Y por las [D]tardes las flores can[A]tan,
Las ala[E]banzas a Cristo Salva[A]dor:
Y tú, her[D]mano, ¿por qué no [A]cantas
Las ala[E]banzas a Cristo Salva[A]dor?

Y por las [D]noches los cielos can[A]tan,
Las ala[E]banzas a Cristo Salva[A]dor;
Y tú, her[D]mano, ¿por qué no [A]cantas
Las ala[E]banzas a Cristo Salva[A]dor?
`
  },
  {
    id: 251,
    titulo: "DIOS ESTÁ AQUÍ (Qué hermoso es)",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "G",
    letra: `
[G]Dios está aquí, [C]qué hermoso es,
[D7]Él lo prometió, donde hay dos o [G]tres.
[G]Quédate Señor, [C]quédate Señor,
[D7]Quédate Señor, en [G]cada corazón.
[G]Quédate Señor, [C]quédate Señor,
[D7]Quédate Señor en [G]mí.

¡Oh! Cristo [D7]mío haz de mi alma un al[G]tar,
Para ado[D7]rarte con devo[G]ción,
Para be[D7]ber el agua de la [G]vida,
Y así cal[C]mar mi [D7]pobre Cora[G]zón.

[G]El Espíritu de [D7]Dios se mueve,
Se mueve, se [G]mueve,
[G]El Espíritu de [D7]Dios se mueve,
Dentro de mi Cora[G]zón.

[G]¡Oh! hermano deja [D7]que se mueva,
Se mueva, se [G]mueve,
[G]¡Oh! hermano deja [D7]que se mueva,
Dentro de tu cora[G]zón.
`
  },
  {
    id: 252,
    titulo: "EL AMOR DE DIOS",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "E",
    letra: `
El a[E]mor de Dios es maravi[B7]lloso.
El amor de Dios es maravi[E]lloso.
El amor de Dios es ma[E7]ravi[A]lloso.
¡[B7]Grande es el amor de [E]Dios!

Tan [E]alto que no puedo estar más [B7]alto que Él.
Tan bajo que no puedo estar más [E]bajo que Él.
Tan ancho que no [E7]puedo estar a[A]fuera de Él.
¡[B7]Grande es el amor de [E]Dios!
`
  },
  {
    id: 253,
    titulo: "EL DIABLO ESTÁ ENOJADO",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "D",
    letra: `
El diablo está [D]enojado, hay una razón,
El diablo está [A7]enojado, hay una ra[D]zón. (x2)

[D7]_El diablo está [G]enojado, hay una ra[Gm]zón,
Cristo [D]vive en mi cora[Bm]zón
Y mis pe[A]cados,_ [G]
Son [A]per[D]donados.

[D]Yo amo a mi hermano...
[A7]Yo amo a María...
[D]Yo amo a la iglesia...
`
  },
  {
    id: 254,
    titulo: "EL PADRE ABRAHAM",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "E",
    letra: `
Padre A[E]braham tenía muchos hijos,
Muchos hijos tenía Padre Abra[B7]ham,
Yo soy uno, tú también
Por eso vamos a alabar a nuestro [E]Dios.

[E]Mano derecha... [B7]Mano izquierda...
Pie derecho... Pie izquierdo...
La cabeza... La cadera...
Dando vueltas... [E]SE ACABÓ.
`
  },
  {
    id: 256,
    titulo: "ESTAMOS DE FIESTA CON JESÚS",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "C",
    letra: `
Es[C]tamos de [G7]fiesta con [C]Jesús.
Al cielo que[F]remos [G]ir.
Es[G]tamos reunidos en la mesa
Y es [G7]Cristo quien va a ser[C]vir.

Po[G]deroso es nuestro [C]Dios,
Po[G]deroso es nuestro [C]Dios. (x2)

Él [C]sana, Él [F]salva: po[G]deroso es nuestro [C]Dios.
Bau[C]tiza y lim[F]pia: po[G]deroso es nuestro [C]Dios.

Poderoso es nuestro [G]Dios,
Poderoso es nuestro [C]Dios. (x2)

[C]El padre, el hijo, po[G]deroso es nuestro [C]Dios,
[C]Espíritu Santo, po[G]deroso es nuestro [C]Dios.
`
  },
  {
    id: 257,
    titulo: "GRANITO DE MOSTAZA",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "Am",
    letra: `
Si tuvieras [Am]Fe como un granito de mos[E7]taza,
¿Quién Dice?
Esto dice el Se[Am]ñor, (x2)

[A7]_ Tú le di[Dm]rías a las mon[Am]tañas,
Mué[E7]vanse, Muévanse, Mué[Am]vanse. (x2)

Y las montañas se move[E7]rán, (uh uh)
Se Moverán (Uh Uh)
Se Move[Am]rán, (x2)

[Am]Y los enfermos sanarán...
[Am]Y los hermanos se amarán...
`
  },
  {
    id: 258,
    titulo: "HABÍA UN SAPO",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "E",
    letra: `
Había un [E]sapo, sapo, sapo,
Que nadaba en el [F#m]río, río, río,
Con su traje [B7]verde, verde, verde,
Que se moría de [E]frío, frío, frío.

La señora [E]sapa, sapa, sapa,
Me contó, con[F#m]tó, Contó, contó,
Que tenía un a[B7]migo, amigo, amigo.
Que se llama [E]Jesús, [B7] [E]Jesús.
`
  },
  {
    id: 259,
    titulo: "HAY UNA PROMESA EN LA BIBLIA",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "A",
    letra: `
[A]Hay una promesa en la [E7]biblia,
Que es para ti y para [A]mí, (x2)

Cielo nuevo y tierra [E7]nueva,
Donde vamos a vi[A]vir. (x2)

Saltando hermano [E7]saltando,
Saltando hermano [A]saltando,
Saltando hermano [E7]saltando,
Como cordero en la [A]manada.

Así, así, [E7]así, así se alaba a [A]Dios,
Pero qué lindo se [E7]ve el pueblo de [A]Dios,
Maravilloso se [E7]ve, el pueblo de [A]Dios,
Pero qué chévere se [E7]ve, el pueblo de [A]Dios.
Y dando media vueltita... la vuelta de la victoria.
Y dando una vuelta entera... la vuelta de la victoria.
`
  },
  {
    id: 260,
    titulo: "LA ALABANZA AL PATO",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "G",
    letra: `
Hoy soy fe[G]liz (hoy soy feliz)
Porque [C]sé (porque sé)
Que alguien me [D]ama (que alguien me ama)
Y ese es Je[G]sús (x2)

Como alaba el pato...

[G]Cua, cua, cua ushucu, ushucu, ushucu shu
[C]Cua, cua, cua ushucu, ushucu, ushucu shu
[G]Cua, cua, cua ushucu, ushucu, ushucu shu
[D]Cua, [C]cua, cua, [D]cua, cua, cua. (x2)

Puedo can[G]tar (puedo cantar)
Puedo [C]reír (puedo reír)
Pues por sus [D]llagas (pues por sus llagas)
Soy libre al [G]fin (x2)

Como alaba el pato...
`
  },
  {
    id: 261,
    titulo: "MI MANO ESTÁ LLENA",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "D",
    letra: `
Mi mano está [D]llena
De su ben[A7]dición.
Mi mano está [A7]llena
De su ben[D]dición. _ [D7]

Al hermano que [G]toque bendito será,
Al hermano que [D]toque bendito será,
Mi mano está [A7]llena
De su ben[D]dición.

[D]Mi brazo está lleno… [D]Mi pie está lleno…

Porque [D]Cristo ha tomado mi vida,
Y no la quiere sol[A7]tar,
Porque [A7]Cristo ha tomado mi vida,
Y no la quiere sol[D]tar,
Estaba yo muy [D7]triste, mas [G]ahora soy fe[Gm]liz,
Porque [D]Cristo ha tomado mi [A7]vida,
Y no la quiere sol[D]tar.

Yo me [D]sigo enamorando, me sigo enamorando,
Me sigo enamorando de [A7]Dios.
Yo me [A7]sigo enamorando, me sigo enamorando,
Me sigo enamorando de [D]Dios.
Estaba yo muy [D7]triste, mas [G]ahora soy fe[Gm]liz,
Porque [D]Cristo ha tomado mi [A7]vida,
Y no la quiere sol[D]tar.

Que viva [A7]Cristo, que viva que viva [D]Cristo,
Que viva, que viva [A7]Cristo, que viva el [D]Rey.

Viva Ma[A7]ría… madre de [D]Dios.
Viva la i[A7]glesia… pueblo de [D]Dios.
`
  },
  {
    id: 262,
    titulo: "NO HAY DIOS TAN GRANDE COMO TÚ",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "G",
    letra: `
No hay [G]Dios tan grande como tú,
No lo [D7]hay, no lo [G]hay. (x2)

[G7]_ No hay [C]Dios que haga maravi[G]llas,
Como [D7]las que haces [G]tú. (x2)

No con es[G]padas, ni con ejércitos,
Más con tu [Am]santo [D7]Espíri[G]tu. (x2)
[G7]_ Y esos [C]montes se move[G]rán,
Y esos [D7]montes se move[G]rán,
[G7]_ Y esos [C]montes se move[G]rán,
Más con tu [Am]santo [D7]Espíri[G]tu.
`
  },
  {
    id: 264,
    titulo: "SI EN VERDAD ERES SALVO",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "G",
    letra: `
Si En Ver[G]dad Eres Salvo di [D]Amén, -Amén-
Si En Ver[D]dad Eres Salvo di [G]Amén, -Amén-
Si En Ver[C]dad Eres Salvo,
Testi[G]fica Con Tu Vida,
Si En Ver[D7]dad Eres Salvo di [G]Amén,
[G]Gloria a Dios… [G]Aplaudir… [G]Con los pies…
[G]Con los cuatro… [G]Al revés…
`
  },
  {
    id: 265,
    titulo: "UN JOVEN DE GALILEA",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "E",
    letra: `
Por [E]aquí va pasando un joven de gali[B7]lea,
Por aquí va pasando un joven de gali[E]lea,
Por aquí va pasando un joven de gali[B7]lea,
Por aquí va pasando un joven de gali[E]lea,
[A]Y me [E]dijo [B7]como alabar a [E]Dios,
[A]Y me [E]dijo [B7]como alabar a [E]Dios.

Las manos a[B7]rriba, las manos a[E]bajo,
Las manos a[B7]rriba, las manos abajo,
Y alabando a [E]Dios.

[E]Por aquí…
[E]La cabeza a un lado…
[E]La cadera a un lado…
`
  },
  {
    id: 267,
    titulo: "YO LE QUIERO CANTAR",
    autor: "Anónimo",
    categoria: "alabanza, marianos",
    tonoOriginal: "A",
    letra: `
[A]Yo le quiero can[D]tar,
A la Virgen Ma[A]ría, una can[E]ción. (x2)

[D]Canta, canta, [A]canta, canta,
[E]Cántale una can[A]ción, a Ma[A7]ría. (x2)

[A]Tú le quieres cantar… [A]Todos le quieren cantar…
`
  },
  {
    id: 268,
    titulo: "YO TENGO UN AMIGO QUE ME AMA",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "D",
    letra: `
Yo [D]tengo un amigo que me ama,
Me [A]ama, me [D]ama,
Yo [D]tengo un amigo que me ama,
Su [G]nombre [A]es [D]Jesús. _ [D7]

Que me [G]ama, que me [D]ama,
Que me [A]ama, con su tierno a[D]mor. _ [D7]
Que me [G]ama, que me [D]ama,
Que me [A]ama, con su tierno a[D]mor.

[D]Tú tienes un amigo… [D]Tenemos un amigo…
`
  },
  {
    id: 269,
    titulo: "YO TENGO UN GOZO EN EL ALMA",
    autor: "Anónimo",
    categoria: "alabanza",
    tonoOriginal: "G",
    letra: `
Yo tengo un [G]gozo en el alma,
Gozo en el alma,
Gozo en el alma y en mi [D]ser.
¡Aleluya! ¡Gloria a Dios!

Es como [G]ríos de agua viva, Ríos de agua viva.
[Am]Ríos de agua [D7]viva en mí [G]ser.

No te aver[G]güences y alaba a tu Se[D]ñor,
No te avergüences y alaba a tu Se[G]ñor,
[G7]Da gloria a [C]Dios, gloria [Cm]Dios, gloria a [D]Él,
No te aver[G]güences y a[D]laba a tu Se[G]ñor.

[G]Alza tus brazos y alaba a tu Señor…
[G]Cierra los ojos y alaba a tu Señor…
[G]Abre la boca y alaba a tu Señor…
`
  },
  {
    id: 353,
    titulo: "FORÓFOS",
    autor: "Hakuna",
    categoria: "alabanza",
    tonoOriginal: "D",
    letra: `
Que seamos todos uno como el Padre y tú sois uno
Todos [D]forofos de todos,
Que nos [G]queramos siempre más.
[Em]Por los que viven para [A]mirarte y nada [D]más,
[A]Fuerza [Bm]de [Em]todos,
Adelantando [A]el cielo.

Hermanas de [D]Belén, Benedictinos, Cister,
Iesu [G]Communio, Clarisas,
[Bm]Concepcionistas, Carmelitas y [A]tantos más.
Y tantos más

[D]Que seamos todos uno como el [G]Padre y tú sois uno
Todos [D]forofos de todos,
Que nos [G]queramos siempre más.
[Em]Por los que son [A]tu primavera [D]pentecostal,
[A]Llenos [Bm]de [Em]vida,
Movidos por [A]el espíritu.

Cursillos, [D]Comunión y Liberación, [G]Renovación
Carismática, Schöenstatt,
[Bm]Opus Dei, Focolares, Hakuna, [A]Camino, Effetá
Y tantos más

[D]Que seamos todos uno como el [G]Padre y tú sois uno
Todos [D]forofos de todos,
Que nos [G]queramos siempre más.
[Em]Por los que son [A]consuelo tuyo [D]en el dolor,
[A]Besando [Bm]heri[Em]das,
En tu pobreza [A]y marginación.

Hijas y [D]Misioneras de la Caridad, [G]Mercedarios,
Trinitarios,
[Bm]Hospitalarios, Hermanitas y [A]tantos más.
Y tantos más

[D]Que seamos todos uno como el [G]Padre y tú sois uno
Todos [D]forofos de todos,
Que nos [G]queramos siempre más.
[Em]Por los que te estudian y [A]predican,
Incon[D]formistas [A]sin [Bm]límites,
[Em]Siempre mar [A]adentro.

Maristas, [D]Salesianos, Escolapios, [G]Agustinos,
Franciscanos,
[Bm]Mercenarios, Jesuitas, Dominicos y [A]tantos más.
Y tantos más

[D]Que seamos todos uno como el [G]Padre y tú sois uno
Todos [D]forofos de todos,
Que nos [D]queramos siempre más.
[Em]Por los que sostienen [A]tu familia [D]día a día,
[A]Siervos de [Bm]todos.

[Em]Sacerdotes dioce[A]sanos, parro[D]quias,
[A]semina[Bm]ristas, misioneros
[Em]Obispos junto a [A]Pedro, [E]el Papa.

Que seamos todos uno como el [A]Padre y tú sois uno
Somos [E]forofos de todos,
Que nos [A]queramos siempre más.
[E]Que seamos todos uno como el [A]Padre y tú sois uno
Somos [E]forofos de todos,
Que nos [A]queramos siem[F#m]pre [E]más.
`
  },
  {
  id: 385,
  titulo: "CON UN PASO DE FE",
  autor: "Jeséd",
  categoria: "alabanzas",
  tonoOriginal: "G",
  letra: `
Intro: [G] [D] [Em] [C] [D] (x2)

[C]MOVERÁS LAS [D]MONTAÑAS
[C]CAMINAR SOBRE [D]AGUA (x2)
[C]CAMINAR SOBRE [D]FUEGO
[C]PROCLAMAR SU [D]PALABRA (x2)

[G]CON UN [C]PASO DE [D]FE A [C]CRISTO [G]VERÁS (x4)

[C]MOVERÁS LAS [D]MONTAÑAS
[C]CAMINAR SOBRE [D]AGUA (x2)

[G]CON UN [C]PASO DE [D]FE A [C]CRISTO [G]VERÁS (x4)

[C]CAMINAR SOBRE [D]FUEGO
[C]PROCLAMAR SU [D]PALABRA (x2)

[G]Baja el [C]rio, [D]baja el [C]rio
[G]baja el [C]rio [D]hacia el Jordan

[G]CON UN [C]PASO DE [D]FE A [C]CRISTO [G]VERÁS (x4)

[C]MOVERÁS LAS [D]MONTAÑAS
[C]CAMINAR SOBRE [D]AGUA (x2)
[C]CAMINAR SOBRE [D]FUEGO
[C]PROCLAMAR SU [D]PALABRA (x2)

[G]Baja el [C]rio, [D]baja el [C]rio
[G]baja el [C]rio [D]hacia el Jordan

[G]CON UN [C]PASO DE [D]FE A [C]CRISTO [G]VERÁS (x4)
`
},
{
    id: 386,
    titulo: "Nadie como Dios",
    autor: "Comunidad Católica Shalom",
    tonoOriginal: "G",
    categoria: "alabanzas",
    letra: 
`[Intro] [Em] [C] [Am] [G/B] [C] [Em]

[Em]Somos tu pueblo, [G]pueblo consagrado
[Am]Susten[G/B]tados [C]por Tu amor.
[Em]Somos tu pueblo, [G]pueblo escogido
[Am]Traemos en el corazón la brasa del lo[B7]vor.

[C]Palmas en las [D]manos, [Em]y gritos de vic[G]toria
[C]Cielos y tierra se [Am]unen para procla[B7]mar:

¡¿[Em]Quién como Dios?! ¡[G]Nadie como Dios!
[Am]Solo Él es santo y [B7]digno de honor.
¡¿[Em]Quién como Dios?! ¡[G]Nadie como Dios!
[Am]Solo Él es santo y [B7]digno de honor.

Es [Em]poderoso el Señor,
Mara[G]villoso el Señor,
Victo[Am]rioso [G/B]el Se[C]ñor.`
},
{
    id: 410,
    titulo: "ALEGRÍA DE SER TODO TUYO",
    autor: "Comunidade Católica Shalom",
    categoria: "salida, alabanza",
    tonoOriginal: "E",
    //linkYoutube: "https://www.youtube.com/watch?v=ejemplo", // Opcional
    //linkPartitura: "https://drive.google.com/file/d/ejemplo", // Opcional
    letra: `
Intro: [E] [E/D] [C#m] [E/D] (x4)

[E]Todo es muy poco para expresar
la ale[C#m]gría que Tú me das.
Tu a[A]mor vino y conquistó
toda mi [E]vida y ya no puedo pa[C#m]rar,
toda mi [A]vida y ya no puedo pa[B]rar.

[E]Por eso canto, canto la ale[C#m]gría de perte[A]necer Te, Se[B]ñor.
[E]Por eso canto, canto la ale[C#m]gría de [A]ser todo [C#m]tuyo, [B]
[E]Por eso danzo, danzo la ale[C#m]gría de perte[A]necer Te, Se[B]ñor.
[E]Por eso danzo, danzo la ale[C#m]gría de [A]ser todo [C#m]tuyo. [B]

[E]Todo es muy poco para expresar
la ale[C#m]gría que Tú me das.
Tu a[A]mor vino y conquistó
toda mi [E]vida y ya no puedo pa[C#m]rar,
toda mi [A]vida y ya no puedo pa[B]rar [C#] [D]

[E]Por eso canto, canto la ale[C#m]gría de perte[A]necer Te, Se[B]ñor.
[E]Por eso canto, canto la ale[C#m]gría de [A]ser todo [C#m]tuyo, [B]
[E]Por eso danzo, danzo la ale[C#m]gría de perte[A]necer Te, Se[B]ñor.
[E]Por eso danzo, danzo la ale[C#m]gría de [A]ser todo [C#m]tuyo. [B]

[A]Tu amor, Se[E/G#]ñor, cam[F#m]bió toda mi [E/G#]vida.
[F#m]Quiero vivir ese a[E/G#]mor y por [A]Ti entre[B]garme. [E]

[A] [E/G#] [B] [A] [E/G#] [B] [E]
`
  },
{
  id: 411,
  titulo: "Baila y déjate de historias",
  autor: "Hakuna",
  categoria: "alabanza",
  tonoOriginal: "G",
  letra: `{Intro:}  [G] [Bm] [C] [D]
  
{melodía:armónica:2x}
[B] [A/] [E] [D] [E] [D] [E] [D/] [E] [E] [D] [C/] [B...]
Que ni una ni mil [G]piedras en el camino te hagan tropezar
No te [D]ates a nada, no hay tiempo para dejar la oportunidad pasar
Que [Em]no hay excusa alguna para no servir a los demás
Siempre [C]sonriente, sin dejar a la queja entrar

Que un [G]ángel nos ha enseñado cómo se debe volar
Que, si [D]llevas la cruz a cuestas, no se tiene por qué notar
Que, si [Em]esta no es nuestra liga, entonces ¿a qué te quieres
Afe[C]rrar?

{coro}{bold}
[D]Simplemente, b[G]aila y déjate de historias [Bm]
Aunque [C]no tengas el control [D]
Cualquiera [Em]que sea la canción
Déjate lle[Bm]var en el salón
Déjate [C]hacer, que trace tu camino
É[D]l también quiere bailar con[G]tigo{/bold}

{Solo:}  [G] [Bm] [C] [D]

Que, si el [G]sufrimiento es por amor
El do[D]lor es diferente
En[Em]trégate hasta el extremo
Em[C]pápate de esta fuente

Inago[G]table, infinita
De la que [D]siempre se sacan fuerzas
Es [Em]Dios Padre quien te grita
Que te acompa[C]ña en lo que elijas

Cada se[G]gundo puede ser el último, es la hora de levantarse [D]
Vive de[Em]rramando, derramando todo el vaso
Que no haya [C]gota que se salve

Busca creativi[G]dad
Lo terre[D]nal puede esperar
Recuerda [Em]que no poner firma
[C]Es la mejor forma de fir[D]mar

{coro - instrum. en compás2, tiempo2}{bold}
[D]Simplemente, b[G]aila y déjate de historias [Bm]
Aunque [C]no tengas el control [D]
Cualquiera [Em]que sea la canción
Déjate lle[Bm]var en el salón
Déjate [C]hacer, que trace tu camino
É[D]l también quiere bailar con[G]tigo{/bold}

{Solo:}  [G] [Bm] [C] [D]

Re[G]cuerda que somos eternos [D]
Re[C]cuerda que el tiempo no es nuestro [D]
Rec[G]uerda que el cielo está abierto [D]
De ti, de[C]pende que entren cientos

Simplemente, b[G]aila y déjate de historias [Bm]
Aunque [C]no tengas el control [D]
Simplemente, ba[G]ila pase lo que pase [Bm]
Pon en sus m[C]anos tu corazón [Cm]
Cualquiera [Em]que sea la canción
Déjate lle[Bm]var en el salón
Déjate [C]hacer, que trace su camino

{coro calmado}{bold}
[D]Simplemente, b[G]aila y déjate de historias [Bm]
Aunque [C]no tengas el control [D]
Cualquiera [Em]que sea la canción
Déjate lle[Bm]var en el salón
Déjate [C]hacer, que trace tu camino
É[D]l también quiere bailar con[G]tigo{/bold}
[G] [Bm] [C] [D] [G]`
},
{
  id: 414,
  titulo: "Seremos Santos",
  autor: "Son by four",
  categoria: "alabanza",
  tonoOriginal: "G",
  letra: `
  {intro:} [C#m] [A] [E] [B] (x2)
  {parte1}
No es una ruta dire[E]cta
Nuestro destino es el ci[B]elo[F#m]
Está lleno de c[C#m]urvas
Es una montaña [A]rusa
De alegrías y de d[B]uelos
La Eucaristía es mi auto[E]pista
Mi GPS en el vu[B]elo[F#m]
Si voy tras tus [C#m]huellas
Con mi CRUZ a c[A]uestas
Mi morada res[B]ervo
{pre-coro:} [C#m] [A] [E] [B] (x2)
Sed Santos porque YO SOY SANTO
Y YO SOY el SEÑOR vuestro DIOS
Sed valientes porque Yo he vencido
Al mundo y no tendremos miedo
{coro:} [C#m] [A] [E] [B] (x2)
{bold}Por eso grito SUBE, 
SUBE, SUBE
Sin distraerte sube 
y nunca te pares
Porque si amamos
Tú yo! seremos santos
SÍ! SÍ! Como San Pedro
SÍ! SÍ! Como San Pablo
Como San Carlo!
OH OH OH Seremos Santos como San Carlo!{/bold}
{parte2}
Estar unido a ti Jes[E]ús
Ese mi programa de v[B]ida[F#m]
Permanecer en tu amo[C#m]r 
unidos a la VID[A]
Es nuestra garant[B]ía
{coro:} [C#m] [A] [E] [B] (x2)
{bold}Sed Santos porque YO SOY SANTO
Y YO SOY el SEÑOR vuestro DIOS
Sed valientes porque Yo he vencido
Al mundo y no tendremos miedo
Por eso grito SUBE, SUBE, SUBE
Sin distraerte sube y no te pares
Porque si amamos
Tu yo! seremos santos
SÍ! SÍ! Como San Pedro
SÍ! SÍ! Como San Pablo
Como San Carlo!
OH OH OH Seremos santos como San Carlo!{/bold}
{como el coro:} [C#m] [A] [E] [B] (x2)
Santa María, San José, San Juan Bautista
San Esteban, Agustín, Santa Teresa y Teresita
Santo Tomás de Aquino, San Jerónimo y Gregorio
San Ignacio De Loyola, San Benito y San Juan Bosco
Santa Clara, Santa Faustina, San Juan Pablo II y Teresa De Calcuta
San Francisco De Asís, San Francisco De Sales, San Juan De La
Cruz, San Miguel Arcángel, RUEGUEN Por Nosotros
{bold}Por eso grito SUBE, SUBE, SUBE
Sin distraerte sube y no te pares
Porque si amamos
Tu yo! seremos santos
SÍ! SÍ! Como San Pedro
SÍ! SÍ! Como San Pablo
Como San Carlo!
OH OH OH Seremos Santos como San Carlo!{/bold}`
},
{
  id: 415,
  titulo: "En Santidad",
  autor: "Celines",
  categoria: "alabanza",
  tonoOriginal: "B",
  linkPartitura: "https://www.dropbox.com/scl/fi/nojg11d1slfxfm244l0ll/01-En-Santidad.pdf?rlkey=kdx8fi6p4t2d7fpp4g368d0vh&e=1",
  letra: `
{Intro:} [G#m] [E] [B] [F#] {2x}
{verso1}
[G#m]Quiero ser un [E]espejo en el que tu
[B]reflejo puedas [F#]mirar
[G#m]Una antorcha [E]encendida que a su paso
[B]ilumina con tu luz [F#]la oscuridad

[E]Que toda [B]mi vida hable [F#]de ti
[E]Que hasta mi último [B]aliento sea [F#]para ti[pausa]

{coro}{bold}
Yo quiero [B]ser reflejo de tu [E]gloria y [G#m]caminar en [F#]santidad
Quiero llevar tu [B]ley grabada en mi [E]memoria y am[G#m]arte con [F#]fidelidad
en santi[B]dad[E] [B] [F#]{/bold}

{verso2}
Qué [G#m]cada [E]batido de mi [B]corazón me acerque [F#]a ti
[G#m]Que hasta mi [E]pensamiento en todo [B]momento te agrade [F#]a ti

[E]Que toda mi vida sea una [B]adoración[F#]
[E]Que pueda [B]contemplarte en cada[F#]detalle
de la creación[F#]

{coro}{bold}
Yo quiero [B]ser reflejo de tu [E]gloria y [G#m]caminar en [F#]santidad
Quiero llevar tu [B]ley grabada en mi [E]memoria y am[G#m]arte con [F#]fidelidad
Yo quiero [B]ser reflejo de tu [E]gloria y [G#m]caminar en [F#]santidad
Quiero llevar tu [B]ley grabada en mi [E]memoria y am[G#m]arte con [F#]fidelidad
en santi[B]dad[E] [B] [F#]{/bold}

{intermedio y puente}
[G#m] [E] [B] [F#/A#] {2x}
Quiero ser [G#m]sal de la tierra, [E]luz en la oscuridad
Quiero [B]ser el [F#/A#] instrumento de tu paz,
quiero [G#m]amar con tu amor, [E]proclamar tu verdad
Yo [B]quiero vivir [F#/A#]en santidad[F#]

{coro}{bold}
Yo quiero [B]ser reflejo de tu [E]gloria y [G#m]caminar en [F#]santidad
Quiero llevar tu [B]ley grabada en mi [E]memoria y am[G#m]arte con [F#]fidelidad
Yo quiero [B]ser reflejo de tu [E]gloria y [G#m]caminar en [F#]santidad
Quiero llevar tu [B]ley grabada en mi [E]memoria y am[G#m]arte con [F#]fidelidad
Yo quiero [B]ser reflejo de tu [E]gloria y [G#m]caminar en [F#]santidad
Quiero llevar tu [B]ley grabada en mi [E]memoria y am[G#m]arte con [F#]fidelidad
en santi[B]dad[E] [B] [F#]{/bold}
{final}
[B/D#] [E] [G#m]Oh, oh, oh, oh[F#]
[G#m] [E] [B] [F#]`
},
{
      id: 413,
    titulo: "La misericordia ha entrado en esta casa", 
    autor: "Hakuna Group Music",
    categoria: "alabanza",
    tonoOriginal: "Am",
    letra: `
    Intro: [Am] [G] [F] [Em] [E]
[Am]El día al[G] día le[F] pasa su men[Em]sa[E]je
[Am]La noche a la[G] noche se[F] lo su[Em]su[E]rra
[Am]Tu miseri[G]cordia, Se[F]ñor, llena la [Em]tie[E]rra
[Am]Úsame para lle[G]varla a[F] cada rin[Em]cón.[E]

[Am]Llevaré tu miseri[G]cordia a la universi[F]dad
Entrar[Em]é en el [E]cora[Am]zón de cada[G] ami[F]go
Y con la [Em]fuerza de tu Espíritu [E]diré:

La miseri[C]cordia ha entr[G]ado en esta [F]casa (x2)
Le[G]vántate y [C]anda. [Am] [F] [G]
[C] [Am] [F] [G]

[Am]Llevaré tu miseri[G]cordia a la universi[F]dad
Entrar[Em]é en el [E]cora[Am]zón de cada[G] ami[F]go
Y con la [Em]fuerza de tu Espíritu [E]diré:

La miseri[C]cordia ha entr[G]ado en esta [F]casa (x2)
Le[G]vántate y [C]anda. [Am] [F] [G]
[C] [Am] [F] [G]

[C]Hazme bendi[F]ción para cual[G]quiera
[C]no me impor[F]ta sangrar, so[G]lo quiero que
[C]que tu amor [F]sin limites,que [G] tu sed nos sane
[C]Úsame para tr[F]er hoy tu ter[G]nura

Qu[C]e mi[F]s ojos vean[G] todo belleza [E] 
Descubr[Am]iendo, [F]el rostro de cada[G] uno
Que mis [C]oídos [F]escuchen los grit[G]os
mudos del prójimo [E] 
Que mi [Am]boca, manos y [F]pies trans[G]mitan tu ternura

Y que mi[C] cora[G]zón sineta en carne[Am] viva
[F](canon)[C][E][Am]

La miseri[C]cordia ha entr[G]ado en esta [F]casa (x2)
Le[G]vántate y [C]anda. [Am] [F] [G]
[C] [Am] [F] [G]
`},
  {
  id: 416,
  titulo: "Uno (versión en vivo)",
  autor: "Kayrós",
  categoria: "salida, alabanza",
  tonoOriginal: "G (capo 1)",
  letra: `INTRO: [G] [C] [Em] [D] [C]

[G]En un mundo que no gira a mi alrededor
[C]Sobre caminos que no ofrecen una solución
[Em]No voy pues se que hay algo mejor[D]
[C]Y en mi interior escucho tu voz

[G] [C] [Em] [D] [C]

[G]Y al estar yo caminando en contra del reloj
[C]Fui un iluso al pensar que estaba solo yo
[Em]Tu fuego en mí, lo está pidiendo[D]
[C]Unirme en ti, ser uno solo

[Am]Ven a nuestra pres[Em]encia
[C]Danos esa fuerza, de gritar a una voz (x2)

[G]Danos un solo corazón
[C]Y una sola alma señor
[Em]Que tu amor sea de nosotros[D]
[C]Uno solo y el mismo Dios

[G] [C] [Em] [D] [C]

[G]Y ahora unidos con el fuego de tu espíritu
[C]Ya no hay miedo ni tormentas pues aquí estas tu
[Em]¿Quién contra mi si estás conmigo?[D]
[C]Tu hablar en mí, es mi destino

[Am]Ven a nuestra pres[Em]encia
[C]Danos esa fuerza, de gritar a una voz (x2)

[G]Danos un solo corazón
[C]Y una sola alma señor
[Em]Que tu amor sea de nosotros[D]
[C]Uno solo y el mismo Dios (x2)

[G] [C] [Em] [D] [G]

Somos un corazón 
Y una misma alma (x8)

Somos un corazón
Y una misma alma señor
Que tu amor sea de nosotros
Uno solo y el mismo Dios

[G]Danos un solo corazón
[C]Y una sola alma señor
[Em]Que tu amor sea de nosotros[D]
[C]Uno solo y el mismo Dios`
},
    // --- SECCIÓN: CANTOS Himnos JMJ status: no terminado ---
{
    id: 409,
    titulo: "QUÉDATE HOY AQUÍ (Himno JMJ 1986 - Roma)",
    autor: "Gen Rosso",
    categoria: "jmj, salida",
    tonoOriginal: "D",
    linkYoutube: "https://www.youtube.com/watch?v=8NwIUkykVNg",
    //linkPartitura: "",
    letra: `
Intro: [D] [G] [D]

[D]Las horas van ca[G]yen[D]do,
ago[G]niza el día,
de[D]saparecen ya tras los [Em]montes
los reflejos de un [Bm]día que no aca[F#m]bará,
como un [Em]sol brilla[G]rá para siem[A]pre,
porque sa[D]bemos que [D7]una [G]nueva vida
aquí ha [D]nacido y ja[G]más se deten[A]drá.

Quédate a[D]quí, el [F#m]sol desciende [G]ya. [D]
Quédate a[Em]quí, Se[A]ñor, es [G]tarde [A]ya. [D]
Quédate a[D]quí, el [F#m]sol desciende [G]ya. [D]
Si Tú estás a[Em]quí la [A]noche no [G]ven[A]drá. [D]

[D]Se extiende y va en bus[G]ca del [D]mar,
[G]es como una ola,
que el [D]viento empuja[Em]rá
hasta cuándo llegará
hasta el con[Bm]fín de cada cora[F#m]zón,
a las pu[Em]ertas del a[G]mor verda[A]dero.
Como una [D]llama que [D7]donde pasa [G]quema
Así tu a[D]mor todo el [G]mundo invadi[A]rá.

Quédate a[D]quí, el [F#m]sol desciende [G]ya. [D]
Quédate a[Em]quí, Se[A]ñor, es [G]tarde [A]ya. [D]
Quédate a[D]quí, el [F#m]sol desciende [G]ya. [D]
Si Tú estás a[Em]quí la [A]noche no [G]ven[A]drá. [D]

[D]Delante esta la hu[G]mani[D]dad,
[G]lucha, sufre, espera.
Como una [D]tierra que
ago[Em]tada pide agua.
a un cielo a[Bm]zul sin nubes
que es ca[F#m]paz de darle siempre vida.
Por [Em]Ti se[G]remos fuentes de agua [A]pura
y con tú a[D]mor el [D7]de[G]sierto florecerá.
vida
aquí ha [D]nacido y ja[G]más se deten[A]drá.

Quédate a[D]quí, el [F#m]sol desciende [G]ya. [D]
Quédate a[Em]quí, Se[A]ñor, es [G]tarde [A]ya. [D]
Quédate a[D]quí, el [F#m]sol desciende [G]ya. [D]
Si Tú estás a[Em]quí la [A]noche no [G]ven[A]drá. [D]
`
  },
  {
  id: 407,
  titulo: "Firmes en la Fe (Himno JMJ 2011 - Madrid)",
  autor: "Letra: Mons. César Franco, Música: Enrique Vázquez",
  categoria: "jmj, salida",
  tonoOriginal: "G",
  letra: `

Intro:

Acordes: [G]           [C]     [Am7]   [Bm]       [E7]    [Am7]  [D]
         -  -  -  -  -  -  -  -  -  -  -  -  -  -  - -  -
Tiempo:  4/4         4/4         3/4      4/4       2/4

Coro:
[G]Firmes [D]en la fe, [C]firmes en la [Bm]fe
cami[Em]namos en [D]Cristo, nuestro A[G]migo, n[Am7]uestro 
[Dsus4]Señor.[D]
¡[G]Gloria [G7]siempre a[C] Él! ¡[Bsus4]Gloria [B]siempre a[Em] Él!
Cami[D]namos en [Em]Cristo [Am7]firmes [A7]en la [Dsus4]fe.   [D]

¡[G]Gloria [G7]siempre a [C]Él! ¡[Bsus4]Gloria [B]siempre a[Em] Él!
    D        B   E7   Am7    Dsus4 D   G     / 
Caminamos en Cristo   firmes en     la fe.
[C] [D]

1.
Tu a[G]mor nos edifica y nos ar[G7]raiga,[Am]
tu c[D]ruz nos consolida y fortalece.
Tu c[E7]arne nos redime y nos ab[Am]raza, [Am7]
tu s[Cm]angre nos ren[G]ueva y nos embr[Dsus4]iaga.  [Bm]
-   F#m7    -           - Em
Oh, Cristo, nuestro Hermano,
-    E7               - F#  D
oh, Cristo, nuestro Amigo,
nuestro Se[Em]ñor.
¡Haznos [D]firmes en [G]Ti !
¡[G7]Haznos [C]fir[Cm7]mes en [Dsus4]Ti !      [D]

CORO

3.

Tu aliento es el Soplo de lo Alto,
tu risa es el signo de la gracia.
Tus llagas son amores encendidos,
tus penas son el precio de mi alma.
Oh, Cristo, nuestro Hermano,
oh, Cristo, nuestro Amigo,
nuestro Señor.
¡Haznos firmes en Ti !
¡Haznos firmes en Ti !

(Sube un tono)
Coro:
[A]Firmes [E]en la fe, [D]firmes en la [C#m]fe
cami[F#m]namos en C[E]risto, nuestro Am[A]igo, nu[Bm7]estro 
[Esus4]Señor.[E]
¡G[A]loria s[A7]iempre a [D]Él! ¡[C#sus4]Gloria [C#]siempre a[F#m] Él!
Cami[E]namos en [F#m]Cristo [Bm7]firmes [B7]en la [Esus4]fe.   [E]

¡[A]Gloria [A7]siempre a [D]Él! ¡[C#sus4]Gloria [C#]siempre a [F#m]Él!
    E        C#  F#7  Bm7    Esus4 E   A    / D    E
Caminamos en Cristo   firmes en     la fe.

6.
Tus [A]jóvenes caminan con Mar[A7]ía,  [Bm]
que [E]canta como novia engalanada.
Con [F#7]ella cantaremos tu vict[Bm]oria, [Bm7]
la m[Dm]uerte ha sido [A]ya aniqui[Esus4]lada.  [C#m]
-    G#m7               - F#m
Oh, Cristo, nuestro Hermano,
-    F#7              - G#   E
oh, Cristo, nuestro Amigo,
nuestro Se[F#m]ñor.
¡Haznos [E]firmes en [A]Ti !
¡[A7]Haznos [D]fir[Dm7]mes en [Esus4]Ti![E]

CORO
Fin

Estrofas adicionales (no grabadas):

2.
Tus manos acarician nuestras llagas,
tus ojos purifican la mirada.
Tus labios comunican mil perdones,
tus pies nos encaminan a la vida.
Oh, Cristo, nuestro Hermano,
oh, Cristo, nuestro Amigo,
nuestro Señor.
¡Haznos firmes en Ti !
¡Haznos firmes en Ti !

4. Tu rostro es el icono de la Vida,
tu frente es nuestra luz resucitada.
Tu muerte es la causa de mi vida,
bautissmo de mi carne en ti salvada.
Oh, Cristo, nuestro Hermano,
oh, Cristo, nuestro Amigo,
nuestro Señor.
¡Haznos firmes en Ti !
¡Haznos firmes en Ti !

5. Tu gloria es el futuro de los hombres,
que marchan con impulsos de tu gracia.
Tu Iglesia es la casa de mil puertas
encima de tu piedra edifi cada.
Oh, Cristo, nuestro Hermano,
oh, Cristo, nuestro Amigo,
nuestro Señor.
¡Haznos firmes en Ti !
¡Haznos firmes en Ti !`
},
{
    id: 408,
    titulo: "ESPERANZA DEL AMANECER (Himno JMJ 2013 - Rio de Janeiro)",
    autor: "Padre José Cândido",
    categoria: "salida, jmj",
    tonoOriginal: "A",
    linkYoutube: "https://www.youtube.com/watch?v=dxcl_skiFgA",
//    linkPartitura: "",
    letra: `
[A]Estoy mar[Bm7]cado des[C#m7]de siem[Bm7]pre
con el [A]signo [Bm7]del Re[E4]dent[E]or,
[A]que so[E]bre el [F#m]monte [D]del Corco[Dm]vado,
a[A]braza el mundo [F#m]con su [Bm]a[E]mor.[A4] [G] [A]

(Coro)
[D]Cris[Dm]to nos in[A]vi[F#m]ta:
“[Bm]Ven[E7]gan, mis a[Em]mi[A]gos”
[D]Cris[Dm]to nos en[A]ví[F#m]a:
“[D]¡Sean [E7]misiona[A]rios![C]”

[A]Juventud [Bm]prima[C#m]ve[Bm]ra:
[F]Espe[Gm]ranza de [Dm]amane[C4]cer;[C]
[F]¡quien [C]escucha [Dm]este cha[Bb]ma[Bbm]do
[F]a[C]co[Dm]ge el don [Gm]de cre[C]er![Bb]

[F]Dios an[Gm]hela pa[Am]ra esta [Gm]tierra,
[F]para este [Gm]mundo la [Dm]carid[C]ad!
[F]¡No [C]a la [Dm]guerra, [Bb]fuera el [Bbm]odio,
[F]Sólo [Dm]bien y paz hasta [Gm]el [C]fi[F]nal!

(Coro)
[Bb]Cris[Bbm]to nos in[F]vi[Dm]ta:
“[Gm]Ven[C]gan, mis a[Cm]mi[F]gos”
[Bb]Cris[Bbm]to nos en[F]ví[Dm]a:
“[Bb]¡Sean [C7]misiona[F]rios![E4]” [E]

[A]Desde el [Bm]oriente [C#m]hasta el po[Bm]niente,
[A]Nuestra casa [Bm]no tiene [E4]puer[E]ta,
[A]nuestra [E]tierra [F#m]no tiene [D]cer[Dm]cas,
[A]ni tiene [F#m]límites [Bm]nues[E]tro a[A]mor![G] [A]

[A]espar[Bm]cidos [C#m]por el [Bm]mundo,
[A]conserva[Bm]mos un [E4]mismo ar[E]dor.
[A]¡Es [E]tu gra[F#m]cia que [D]nos sos[Dm]tiene
[A]y nos man[F#m]tiene fie[Bm]les a [E]Ti, Se[A]ñor![G] [A]

(Coro)
[D]Cris[Dm]to nos in[A]vi[F#m]ta:
“[Bm]Ven[E7]gan, mis a[Em]mi[A]gos”
[D]Cris[Dm]to nos en[A]ví[F#m]a:
“[D]¡Sean [E7]misiona[A]rios![C7]”

[F]Aten[Gm]diendo a [Am]Tú lla[Gm]mado:
[F]“¡Vayan y [Gm]hagan, del [Dm]mundo [C]hoy,
[F]un [C]pueblo [Dm]nuevo, [Bb]todos u[Bbm]nidos,
[F]y [C]para [Dm]mi su [Gm]cora[C]zón! [Bb]”

[F]Anun[Gm]ciar el [Am]Evan[Gm]gelio
[F]a todo [Gm]es trans[Dm]for[C]mar
[F]al [C]hombre [Dm]viejo en [Bb]hombre [Bbm]nuevo
[F]el mundo [Dm]nuevo que [Gm]va a [C]lle[F]gar.

(Coro)
[Bb]Cris[Bbm]to nos in[F]vi[Dm]ta:
“[Gm]Ven[C]gan, mis a[Cm]mi[F]gos”
[Bb]Cris[Bbm]to nos en[F]ví[Dm]a:
“[Bb]¡Sean [C7]misiona[F]rios![E4]” [E]

[Bb]Cris[Bbm6]to nos in[F/A]vita:
“[Gm]Ven[C7]gan, mis a[Cm7]mi[F]gos[F/A]”
[Bb]Cristo nos en[F/C]ví[C/D]a:[Dm7]
“[Bb/C]¡Sean [C7]misiona[F4]rios![F]”
`
  },
  {
    id: 341,
    titulo: "BIENAVENTURADOS (Himno JMJ 2016 - Cracovia)",
    autor: "Anónimo",
    categoria: "adoracion, salida, jmj",
    tonoOriginal: "E",
    letra: `
[C#m7] [A2] [E] [B]

[C#m7]Levanto mis [A2]ojos a [E]los montes,
[D]¿Quién [A2]me ayu[E]dará?
La ayu[Bsus]da me [B]viene [F#sus]del Se[F#]ñor,
[A]por [B]Su gran com[C#sus]pa[C#]sión.

[C#m7]Aun cuando [A2]estamos [E]en el error,
nos [D]abra[A2]za con [E]Su amor,
con [Bsus]Su san[B]gre nues[F#sus]tro do[F#]lor
al [A]fin [B]se sa[C#sus]na[C#]rá.

Biena[E]ven[B]turados los [C#m7]misericordio[A]sos,
por[E]que ellos [Bsus]alcanza[B]rán [F#sus]misericor[F#]dia. (x2)

[C#m7]Si no [A2]perdonamos, ¿Quién ga[E]nará?
[D]¿Quién [A2]puede soste[E]nerse en pie?
¡Si Él nos [Bsus]perdona, [B]nosotros tam[F#sus]bién [F#]
haga[A]mos [B]como nues[C#sus]tro [C#]Dios!

Biena[E]ven[B]turados los [C#m7]misericordio[A]sos,
por[E]que ellos [Bsus]alcanza[B]rán [F#sus]misericor[F#]dia. (x2)

[C#m7] [A2] [E] [B] [C#m7]

[C#m7]En la [A2]cruz Él nos re[E]dimió,
[D]de la [A2]tumba resu[E]citó.
¡Jesu[Bsus]cristo [B]es el Se[F#sus]ñor! [F#]
¡Al [A]mundo [B]hay que anun[C#sus]ciar! [C#]

Biena[E]ven[B]turados los [C#m7]misericordio[A]sos,
por[E]que ellos [Bsus]alcanza[B]rán [F#sus]misericor[F#]dia. (x2)

[A]Hay que [B]soltar el mie[C#m]do y ser fiel,
con [A]la mi[E]rada en [B]Su [A]amor,
Confiar [B]porque [C#m]Él resucitó.
[A]¡Vive [B]el [C#sus]Señor! [C#]

Biena[A]na[E]venturados los miseri[F#m]cordio[D]sos,
porque [A]ellos alcan[Esus]za[E]rán miseri[Bsus]cor[B]dia. (x4)

[C#m7] [A2] [E] [Bsus] [B] [E]
`
  },
{
    id: 428,
    titulo: "HE AQUÍ LA SIERVA DEL SEÑOR (Himno JMJ 2019 - Panamá)",
    autor: "Abdiel Jiménez",
    categoria: "jmj",
    tonoOriginal: "D",
    linkYoutube: "https://www.youtube.com/watch?v=lN6nErqWPuk",
    linkPartitura: "https://www.pastojeunes64.com/images/2017-2018/jmj-2019/Hymne-JMJ-2019-Panama-partition-Espagnol.pdf",
    letra: `
Intro: [G] [D] [Bm] [A] [G] [D]

[D]Somos peregrinos que [Bm]venimos hoy aquí,
[G]desde continentes y [A]ciudades.
[G]Queremos ser [A]misioneros [Bm]del Señor,
[G]llevar tu palabra y tu [A]mensaje.

[D]Ser como María, [A/C#]la que un [Bm]día dijo Sí,
[D]ante la [G]llamada de tu [A]proyecto.
[G]El cielo se [F#7]goza y [A#dim7]canta [Bm7]de alegría,
[E7]toda la tierra [G]alaba tus [A]portentos.

[D]He a[A]quí la [Bm]Sierva del [D]Señor,
[G]hágase en mí [Bm]según tu [Asus4]pala[A]bra.

[D]Tu Sierva yo soy, [D7]Tu Hija yo soy,
[G]Tu hijo yo [A]soy.

[D]Ser como Ma[A]ría, [Bm]disponibles a sa[D]lir,
[G]iglesia peregrina con [A]amor.
[G]Jóvenes [F#7]testigos [A#dim7]y [Bm]discí[E7]pulos,
[G]con alegría, fe y [Asus4]voca[A]ción.

[D]He a[A]quí la [Bm]Sierva del [D]Señor,
[G]hágase en mí [Bm]según tu [Asus4]pala[A]bra.

[F#7]No tengan miedo, no, [G]no tengan miedo,
[Em7]de llevar el [Bm]amor de [A]Dios.
[F#7]Comprometidos, sí, [G]como María
[Em7]que supo ser [G]la Sierva del [Bm]Señor [A]

[D]He a[A]quí la [Bm]Sierva del [D]Señor,
[G]hágase en mí [Bm]según tu [Asus4]pala[A]bra.

Final:
[Bm]He a[F#m]quí la [G]Sierva [E7/G#]del Señor,
[D]hágase en mí [G]según tu [Bm]pa[Asus4]la[A]-[D]bra.

Cierre: [G] [D/F#] [Em] [Cdim7] [D] [D]
`
},
  {
    id: 233,
    titulo: "HAY PRISA EN EL AIRE (Himno JMJ 2023 - Lisboa)",
    autor: "Anónimo",
    categoria: "salida, jmj",
    tonoOriginal: "E",
    letra: `
Intro: [E] [Eadd9/G#] [C#m7] [Bsus4] [Asus2]

[F#m11]De todo el mundo hacia [Eadd9/G#]este lugar
[Asus2]partimos, vo[Bsus4]lamos, lle[C#m7]gamos a[Bsus4/D#]quí.
[F#m11]Con María aprende[Emaj9]mos un sí.
[F#m11]Queremos ser[Esus9/G#]vir a la volun[Asus2]tad del Se[Bsus4]ñor, [C#m7]Padre [G#/C#]Dios.
[F#m11]Llamados a [Eadd9/G#]ser con [Asus2]Cristo Je[Bsus4]sús.
[C#m7]Para [G#/C#]dar, para es[F#m11]tar dispos[Eadd9/G#]tos al [Asus2]sí, como hizo Ma[Bsus4]ría.

[E]TODOS VAN A ESCUCHAR NUESTRA [Bsus4]VOZ
[Asus2]LEVANTEMOS LOS [Bsus4]BRAZOS, HAY [C#m7]PRISA EN EL [Bsus4/D#]AIRE
[E]JESÚS VIVE, NO TE ABANDO[Eadd9/G#]NARÁ
[C#m7]NUNCA DEJA[Bsus4]REMOS DE A[Asus2]MAR.

[E]Tú que siempre [Bsus4]estás buscándote,
[Asus2]ven a descu[Bsus4]brir, [C#m7]ver lo que yo [Bsus4/D#]vi.
[E]Con nosotros ven a [Eadd9/G#]ver más allá
[C#m7]de aquello que [Bsus4]haces, y no te deja son[Asus2]reír y amar.
[F#m11]No mires a[Eadd9/G#]trás, no [Asus2]digas que [Bsus4]no.
[C#m7]Oye tu cora[G#/C#]zón y sal sin [F#m11]miedo a [Eadd9/G#]esta mi[Asus2]sión. [Bsus4]

[E]TODOS VAN A ESCUCHAR NUESTRA [Bsus4]VOZ
[Asus2]LEVANTEMOS LOS [Bsus4]BRAZOS, HAY [C#m7]PRISA EN EL [Bsus4/D#]AIRE
[E]JESÚS VIVE, NO TE ABANDO[Eadd9/G#]NARÁ
[C#m7]NUNCA DEJA[Bsus4]REMOS DE A[Asus2]MAR.

[F#m11]Fue María quien primero [Eadd9/G#]acogió
[Asus2]esta gran sor[Bsus4]presa de [C#m7]vida sin [Bsus4/D#]fin.
[F#m11]Confiada quiso reci[Emaj9]bir
[F#m11]este gran mis[Esus9/G#]terio de un [Asus2]Dios que es por [Bsus4]siempre, [C#m7]por [G#/C#]ti
[F#m11](Siempre por [Eadd9/G#]ti) y por [Asus2]mí…
[C#m7]No puedo ca[G#/C#]llar, no puedo [F#m11]dejar de de[Eadd9/G#]cir: (de de[Asus2]cir) “Mi Se[Bsus4]ñor,
cuenta conmigo, nunca callaré.”

[E]TODOS VAN A ESCUCHAR NUESTRA [Bsus4]VOZ
[Asus2]LEVANTEMOS LOS [Bsus4]BRAZOS, HAY [C#m7]PRISA EN EL [Bsus4/D#]AIRE
[E]JESÚS VIVE, NO TE ABANDO[Eadd9/G#]NARÁ
[C#m7]NUNCA DEJA[Bsus4]REMOS DE A[Asus2]MAR. (x4)

{Português-Jessica/Walace}
Todos vão ouvir a nossa voz,
Levantemos os braços, há pressa no ar.
Jesus vive e não nos deixa sós:
Não mais deixaremos de amar.

{English-Andrea/Lissie}
Every nation will hear our voice
(As we) shout out His praise
There's a thrill in the air
(With the) Risen Christ now always by our side
His merciful love we now share

{Français-Walace}
Nous acclamons le Seigneur Vivant!
Nous portons au monde le Fils du Très Haut,
Oui, son Règne est au milieu de nous
Et nous annonçons son amour.

{Italiano-Oliver}
E la nostra voce correrà!
Alziamo le braccia, in fretta si va.
Con Gesù non siamo soli mai.
Mai più smetteremo di amar.
`
  },
{
    id: 406,
    titulo: "Confidite, Ego vici mundum (Himno JMJ 2027 - Seúl)",
    autor: "JMJ",
    categoria: "jmj, final",
    tonoOriginal: "C",
    letra:  `
  {KR}
동쪽에 떠오른
빛을 따라온 너와 나

잠들던 마음을 깨워
걸어가기 시작하네

{EN}
‘Till the world’s farthest end
The Lord remains by our side

Whenever our weary footsteps fall
The Word of Love brings grace to all

{KR}
'너희는 세상의 빛이다'
서로의 길을 비추어라

{EN}
Through the fear, darkness, our trembling way
We shall carry hope

And now, {KR} '용기를 내어라
내가 세상을 이겼다'

{LAT} Confidite ego vici mundum.

{IT} Si compia in me
{FR} Ainsi soit-il
{ES} Que así sea
{PT} Assim seja

{IT}
Lungo un nuovo cammin
La mia preghiera sale a te

Dalla mia delusione
mi chiami a te, risponderò

{ES}
Aun si la noche acecha
En nosotros presente estás

Cuando la tristeza queda
Tu palabra siembra esperanza

{KR}
'너희는 세상의 빛이다'
서로의 길을 비추어라

{EN}
Through the fear, darkness, our trembling way
We shall carry hope

And now, {KR} '용기를 내어라
내가 세상을 이겼다'

{LAT} Confidite ego vici mundum.

{KR}
이뤄지소서.

'너희는 세상의 빛이다'
서로의 길을 비추어라

{EN}
Through the fear, darkness, our trembling way
We shall carry hope

And now, {KR} '용기를 내어라
내가 세상을 이겼다'

{LAT} Confidite ego vici mundum.

{IT} Si compia in me
{FR} Ainsi soit-il
{ES} Que así sea
{PT} Assim seja
{KR}이뤄지소서.`
},

    // --- SECCIÓN: CANTOS para boda ---
{
  id: 420,
  titulo: "Andando de tu mano",
  autor: "Anónimo",
  categoria: "entrada, salida, boda",
  tonoOriginal: "G",
  letra: `
[G]Desde que voy j[Bm]unto a ti 
La t[C]ierra que yo piso es como esp[D]uma
[G]Desde que voy j[Bm]unto a ti 
La [C]noche mas obscura tiene l[D]uz
Yo p[G]ienso que la vida no es tan [Bm]dura 
Si t[C]odo en realidad me lo das t[D]u

[G]Andando de tu mano que f[Bm]ácil es la vida 
And[C]ando de tu mano el m[D]undo es ideal Señor

[G]Desde que voy j[Bm]unto a ti 
Mis [C]ojos se han secado por compl[D]eto 
[G]Desde que voy j[Bm]unto a ti 
[C]No se porque la gente llora[D]ra
[G]Yo solo en este mundo tengo m[Bm]iedo
Al d[C]ía en que yo pierda tu ami[D]stad.

[G]Andando de tu mano que f[Bm]ácil es la vida 
And[C]ando de tu mano el m[D]undo es ideal Señor`
},
  {
  id: 421,
  titulo: "Oración por la familia",
  autor: "Padre Zezinho",
  categoria: "entrada, salida, boda, reflexion",
  tonoOriginal: "C",
  letra: `
[C]Que ninguna familia comience en cualquier de repen[G]te,
Que ninguna familia se acabe por falta de am[C]or.
La pareja sea el uno del otro de cuerpo y de me[G]nte
y que n[F]ada en el mundo separe un hogar soñ[C]ador.

[C]Que ninguna familia se albergue debajo de un puen[G]te
y que nadie interfiera en la vida, en la paz de los [C]dos.
Y que nadie los haga vivir sin ningún hori[G]zonte
y que p[F]uedan vivir sin temer lo que venga des[C]pués.

[C]LA FAMILIA COMIENCE SABI[Am]ENDO POR QUÉ Y DONDE [Dm]VA
Y QUE EL HO[G]MBRE RETRATE LA GRA[G7]CIA DE SER UN PA[C]PÁ.
LA MUJER SEA CIELO Y TE[Am]RNURA Y AFECTO Y CA[Dm]LOR
Y LOS HI[C]JOS CONOZCAN LA FUE[F]RZA QUE TIE[G]NE EL AMO[C]R.
/B[C]ENDECID OH SEÑOR LAS FAMILIAS, AMÉN.
BENDEC[F]ID OH S[G]EÑOR LA MÍA TAM[C]BIÉN./ X2

[C]Que marido y mujer tengan fuerza de amar sin me[G]dida
y que nadie se vaya a dormir sin buscar el per[C]dón.
Que en la cuna los niños aprendan el don de la [G]vida,
la fa[F]milia celebre el milagro del beso y el [C]pan.

[C]Que marido y mujer de rodillas contemplen sus [G]hijos,
que por ellos encuentren la fuerza para conti[C]nuar.
Y que en su firmamento la estrella que tenga más [G]brillo
pueda [F]ser la esperanza de paz y certeza de a[C]mar.`
},
{
  id: 422,
  titulo: "Mi mejor decisión",
  autor: "Fruto del Madero",
  categoria: "entrada, reflexion, salida, boda",
  tonoOriginal: "C",
  letra: `[C]Entre tantas preguntas
No le podía [F]mentir al corazón
U[C]n vacío en mi alma
Que tú llen[F]aste de ilusión

E[D]ntre los juegos de a[G]mor
Faltaba esa pi[C]eza
Para ser gan[A]ador

Y l[F]legaste tú

Con toda tu luz
A en[C]señarme cuál es la so[G]lución

Yo no le temo a n[F]ada si estás junto a [C]mí
Si s[A]omos los dos

Soñando

Cons[G]truyendo una vi[F]da
Con quien comp[C]artir

Ya so[A]mos los dos
Sabiendo que [D]Dios nos va a enseñar el [G]camino
Para t[C]ratar de hacer lo me[A]jor
Y ha[F]berte prometido toda [G]mi vida
Es mi mejor de[C]cisión

Au[C]nque pasen los años
Cada [F]mañana quiero

Despertarme junto a ti

Para poder decirte

Q[C]ue ya no es tan extraño
Q[F]uererte a mi lado

Por el resto de mis días

Y[D] te amaré
Hasta que seamos vi[G]ejitos
Y la v[C]ida se nos pase de a poq[A]uitos
Siempre [D]seré el primero en darte la mano

Yo[G] no le temo a [F]nada si estás junto a [C]mí
Si [A]somos los dos

Soñando
Co[G]nstruyendo una v[F]ida con quien
Co[C]mpartir

Ya s[A]omos los dos
Sabiendo que D[D]ios nos va a enseñar el c[G]amino
Para t[C]ratar de hacer lo m[A]ejor
Y haberte [F]prometido toda mi v[C]ida
`
},
    // --- SECCIÓN: CANTOS Angeli status: terminado ---
{
    id: 102,
    titulo: "Oración de Santo Agustín",
    autor: "Walace Aguiar",
    categoria: "angelichristi, reflexion",
    tonoOriginal: "C",
    letra:  `
Intro: [C7M] [F7M] [Bm7(5b)] [Em7] [Am7] [Dm7] [G7] [Dm7] [Em7]\n 
[C7M]¡Mi Cristo Jesús!,\n
[F7M]amable Señor,\n
[Bm7(5b)]¿por qué amé\n
[Em7]Otra cosa que no Tú?\n
[Am7]¿Dónde estaba yo\n
[Dm7]cuando no pensaba en ti?\n
[G7]!Qué ahora seas Tú\n
[Bm7(5b)]Quién vivas en [Em7]mí!\n

[C7M]Qué arda en mi alma\n
[F7M]Llama viva de tu amor\n
[Bm7(5b)]Y qué se vuelva fuego,\n
[Em7]Incendio divinal.\n
[Am7]A quemar en el altar\n
[Dm7]De mi corazón\n
[G7]Qué inflame mi ser\n
[Bm7(5b)]Eternamente[Em7].\n 
[C7M]Que abrase mi alma\n
[F7M]Y todo lo que soy.\n
[Bm7(5b)]Qué en Ti mi corazón\n
[Em7]Desfalezca.\n
[Am7]Y en el día de mi muerte\n
[Dm7]Delante de Ti esté\n
[G7]Totalmente consumido\n
[Bm7(5b)]en tu a[Em7]mor.\n
Amén.
    `
},
{
    id: 103,
    titulo: "Magnificat",
    autor: "Walace Aguiar",
    categoria: "angelichristi, reflexion",
    tonoOriginal: "G",
    letra: `
[G]Ave, llena de gracias, el Señor con[Em]tigo es[G]tá\n

[G]Proclama mi alma la gran[Em]deza del Señor,
se alegra mi es[C]píritu en Dios, mi sal[Am]vador;
[G]porque ha mirado la humilla[Em]ción de la esclava Suya
Y ben[Am]dita [Bm]me procla[C]ma[D]rán.\n
[coro]
[G]El Poderoso hizo [Em]cosas maravillosas por mí:
[C]Santo es su [Am]nombre.
[G]y llega a sus [Em]fieles su misericordia
[Am]de gene[Bm]ración en [C]gene[D]ración.\n
[coro]
[Bm7]Él hace pro[Am7]ezas con su brazo:
[Bm7]Soberbios de cora[Am7]zón dispersa
[Em7]derriba a pode[Am7]rosos de sus tronos
[Em7]y enaltece [Am7]a los humildes,
[Bm7]a los ham[Em7]brientos los colma de bienes
[Am7]y a los ricos los des[D7]pide de manos vacíos.\n
[coro]
[G]El Poderoso hizo [Em]cosas maravillosas por mí:
[C]Santo es su [Am]nombre.
[G]y llega a sus [Em]fieles su misericordia
[Am]de gene[Bm]ración en [C]gene[D]ración.\n
[coro]
[G]Socorrió a Isra[Em]el, su siervo,
[C]Se a[Am]cordó de la misericordia
[G]—como lo ha[Em]bía prometido a nuestros padres—
[Am]en fa[Bm]vor de Abra[C]hán y su descen[D]dencia 
por [E7]siempre.\n
[Sube a tono de A]
[A]Ave, llena de gracias, el Señor con[F#m]tigo es[A]tá\n `
},
{
    id: 104,
    titulo: "Esta es mi fe",
    autor: "Jessica Loredo",
    categoria: "angelichristi, reflexion",
    tonoOriginal: "B",
    letra: `
[B]Me acerco entre la multi[D#m]tud,
[C#m]Mi alma rota busca tu [E]luz.[F#]
[B]Me siento indigna al pe[D#m]dir,
[C#m]pero mi corazón me pide se[E]guir.[F#]

[C#m7]Mi fe es frágil y vuelvo a fa[C#m7/B]llar,
llena de [D#m/B]dudas, ¿podré avan[F#]zar?
Pero tu [C#m7]alivias mi que[C#m7/B]branto
[E]con solo tocar tu [F#]manto.\n
{coro}{bold}
Y aunque me [G#m7]siento invi[B/F#]sible,
como una [C#m9]sombra al pa[B]sar,
tu mi[G#m7]rada, llena de a[B]mor,
me en[C#m9]seña la reali[B]dad.
Me co[G#m7]noces por mi [B/F#]nombre,
mi do[C#m9]lor puedes sa[B]nar,
al to[G#m7]carte hallé mi [B/F#]vida,
soy tu [C#m9]hija, y nada [B]más.{/bold}\n

[B]El rostro oculto al cargar mi [D#m]cruz,
[C#m]tan lejos me fui, perdí mi vir[E]tud.[F#]
[B]Pero una chispa me impulsa a se[D#m]guir,
[C#m]tu gracia es la fuerza que me hace vi[E]vir.[F#]

[C#m7]Quiero decirte: esta es mi [C#m7/B]fe,
aunque pe[D#m/B]queña, aunque inma[F#]dura.
Se a[C#m7]ferra al hilo de tu po[C#m7/B]der,
[E]porque tu amor todo lo [F#]cura.\n
{coro}{bold}
Y aunque me [G#m7]siento invi[B/F#]sible,
como una [C#m9]sombra al pa[B]sar,
tu mi[G#m7]rada, llena de a[B]mor,
me en[C#m9]seña la reali[B]dad.
Me co[G#m7]noces por mi [B/F#]nombre,
mi do[C#m9]lor puedes sa[B]nar,
al to[G#m7]carte hallé mi [B/F#]vida,
soy tu [C#m9]hija, y nada [B]más.{/bold}\n

[E]"Tu fe te ha sal[D#m]va[C#m]do", [D#m]escucho tu [C#m]voz,
y [E]caigo ren[C#m]dida a tus pies, mi [D#m]Dios.
Mi [E/C#]alma [E/B]cansa-da en[F#/D#]cuentra con[E]suelo,
en este [G#m7]momen[B/F#]to me [E]llenas de [F#]cielo.\n
{coro}{bold}
Y aunque me [G#m7]siento invi[B/F#]sible,
como una [C#m9]sombra al pa[B]sar,
tu mi[G#m7]rada, llena de a[B]mor,
me en[C#m9]seña la reali[B]dad.
Me co[G#m7]noces por mi [B/F#]nombre,
mi do[C#m9]lor puedes sa[B]nar,
al to[G#m7]carte hallé mi [B/F#]vida,
soy tu [C#m9]hija, y nada [B]más.{/bold}\n
{solo voz}
Quiero decirte: esta es mi fe.
Soy tu hija, en tu am[E]or hal[F#]lé mi [G#m7]vida.[B/F#] [C#m9] [B]
[G#m7] [B/F#] [C#m9] [B] 
    `
},
{
    id: 105,
    titulo: "Agnus Dei (Miserere)",
    autor: "Walace Aguiar",
    categoria: "cordero, angelichristi",
    tonoOriginal: "G",
    letra: `
[C7M] [Bm] [Am7] [D#dim] [F#dim]\n
[C7M]A[Bm]gnus [Am7]De[D#dim]i,[F#dim]
[G/B]Qui tollis pec[Am]cata mundi, ([A4] [B4/A])
[Am]Mise[D]rere [G]no[Am]bis. ([Em7])\n
[C7M]A[Bm]gnus [Am7]De[D#dim]i,[F#dim]
[G/B]Qui tollis pec[Am]cata mundi, ([A4] [B4/A])
[Am]Mise[D]rere [G]no[Am]bis. ([Em7])\n
[C7M]A[Bm]gnus [Am7]De[D#dim]i,[F#dim]
[G/B]Qui tollis pec[Am]cata mundi, ([A4] [B4/A])
[Am]Dona [D]nobis [G]pa[Am]cem.
    `
},
{
    id: 106,
    titulo: "Dó sostenido menor / El Señor es mi pastor (Salmo 22)",
    autor: "Walace Aguiar",
    categoria: "angelichristi",
    tonoOriginal: "C#m",
    letra: `
{Intro(bajo) - 2x
G---------------------
D----------------------
A-----7-11-11-9-9-7-9--
E-9-7------------------
entran demás instrumentos
G-------------------
D--------------------
A-----7-7-6-6-7-7/9--
E-9-9---------------- 2x}

[A] [D#m7(5b)] [G#m7-]\n
[C#m] [B] [E] [A] [D#m7(5b)] [G#m7]

{bold}[C#m]El Señor es [B]mi[E] pas[A]tor [D#m7(5b)] [G#m7] 
[C#m]Y nada me [B]fal[E]ta[A]rá  [D#m7(5b)] [G#m7] 
A las [C#m]aguas tranquilas [B]me[E] con[A]duce  [D#m7(5b)] [G#m7] 
[C#m]Y en verdes pastos me [B]hace re[E]pos[A]ar. [D#m7(5b)] [G#m7]{/bold} \n 

[C#m]Pero soy débil,
[B]Incrédulo.
[F#m7]Confío en mí 
[G#m7]Y dudo de Ti Señor.
[C#m]Fortalece
[B]Mi esperanza
[F#m7]E inflama
[A]Mi a[Am]mor\n

[C#m] [B] [E] [A] [D#m7(5b)] [G#m7]\n 
{bold}[C#m]El Señor es [B]mi[E] pas[A]tor [D#m7(5b)] [G#m7] 
[C#m]Y nada me [B]fal[E]ta[A]rá  [D#m7(5b)] [G#m7] 
A las [C#m]aguas tranquilas [B]me[E] con[A]duce  [D#m7(5b)] [G#m7] 
[C#m]Y en verdes pastos me hace re[G#m7]posar. [D#m7(5b)] [G#m7] {/bold}\n 

[C#m]Haz más grande
[B]Mi fe en ti 
[F#m7]Mi orgullo
[G#m7]Solo escucha mi razón 
[C#m]Soy pequeño
[B]Mi gran Rey
[F#m7]solo Tú eres
[A]Mi Se[Am]ñor.

{bold}[C#m] [B] [E] [A] [D#m7(5b)] [G#m7][(2x)]\n 
[C#m]El Señor es [B]mi[E] pas[A]tor [D#m7(5b)] [G#m7] 
[C#m]Y nada me [B]fal[E]ta[A]rá  [D#m7(5b)] [G#m7] 
A las [C#m]aguas tranquilas [B]me[E] con[A]duce  [D#m7(5b)] [G#m7] 
[C#m]Y en verdes pastos me hace re[G#m7]posar. [D#m7(5b)] [G#m7] {/bold}\n 

[C#m] [B] [E] [A] [D#m7(5b)] [G#m7][(2x)]
{riff bajo}
[C#m] 
{final en bajo
G----------
D----------
A-----7-11-
E-9-7------}
    `
},
{
    id: 109,
    titulo: "Funk del Señor",
    autor: "Walace Aguiar",
    categoria: "alabanza, angelichristi",
    tonoOriginal: "Dm",
    letra: `
[Dm] [D7(4/9)]\n
1. [Dm]Mamá me ense[D7(4/9)]ñó 
A por[Dm]tarme [D7(4/9)]bien 
A re[Dm]zar a [D7(4/9)]Dios
Y a la [Dm]Virgen tam[D7(4/9)]bién.\n

{bold}[Dm]Laiá laiá laiá [A]uh
[Dm]Laiá [D7(4/9)] [A]\n
{/bold}

2. [Dm]Cantaré a [D7(4/9)]Cristo
A [Dm]Él mi ala[D7(4/9)]banza
[Dm]Él es mi Se[D7(4/9)]ñor
Y [Dm]mi espe[D7(4/9)]ranza\n

3. [Dm]Para el in[D7(4/9)]fierno 
Yo [Dm]no quiero [D7(4/9)]ir
El [Dm]Diablo es [D7(4/9)]feo 
[Dm]Huele a pi[D7(4/9)]pí \n

4. [Dm]Hoy yo estoy [D7(4/9)]vivo
Ma[Dm]ñana no [D7(4/9)]sé 
Pero [Dm]estoy con [D7(4/9)]Cristo
En el [Dm]cielo esta[D7(4/9)]ré\n

5. [Dm]Dios está en el [D7(4/9)]cielo 
Y [Dm]en mi cora[D7(4/9)]zón 
En el [Dm]infierno el [D7(4/9)]Diablo
Con [Dm]su mosta[D7(4/9)]chón\n

6. [Dm]Levanto mis [D7(4/9)]ojos
Con [Dm]senti[D7(4/9)]miento
[Dm]Usame mi [D7(4/9)]Dios
Como [Dm]tu instru[D7(4/9)]mento\n

7. La [Dm]palabra de [D7(4/9)]Dios
[Dm]Sabe a [D7(4/9)]miel
Mi [Dm]sol es [D7(4/9)]Cristo
Y [Dm]no Luis Mi[D7(4/9)]guel.\n

8. Es[Dm]tar en el [D7(4/9)]cielo
Se[Dm]rá una mara[D7(4/9)]villa
A[Dm]llá está la [D7(4/9)]Virgen
Y [Dm]Santa Ce[D7(4/9)]cilia.\n

9. Es[Dm]tar en el [D7(4/9)]cielo
Se[Dm]rá muy bo[D7(4/9)]nito
A[Dm]llá está la [D7(4/9)]Virgen
Y [Dm]mi San Be[D7(4/9)]nito \n

10. De [Dm]mañana [D7(4/9)]rezo
De [Dm]tarde tam[D7(4/9)]bién 
Por la [Dm]noche i[D7(4/9)]gual.
[Dm]Glória a [D7(4/9)]Dios. A[Dm]mén.
    `
},
{
    id: 110,
    titulo: "Estoy Cansado de Gritar (Salmo 69)",
    autor: "Alan Acosta",
    categoria: "reflexion, angelichristi",
    tonoOriginal: "C (Capo 4)",
    letra: ` 
[C] [G] [Em] [D] 
{Walace}
Estoy con el agua al cuello,
me hundo en un mar sin fin.
No hay suelo bajo mis pies cansados,
y la corriente va tras de mí.
{Andrea} 
Estoy cansado de gritar,
mi garganta se partió,
mis ojos se apagan lentamente,
esperando un sí de Dios.\n
{Verso 2-lissie}
Son más que mis cabellos
los que me quieren ver caer.
Me odian sin razón,
y yo no sé porqué 
{gerry-oliver} 
¿Devolver lo que no robé?
¿Callaré lo que no hice?
Tú conoces mi necedad,
tú has visto lo que escondí.\n
{Pre-Coro, Jessica} [Am] [C] [G] 
Y si caigo, no dejes que tro[C]piecen por mi error,
no dejes que se aver[G]güencen los que esperan tu amor.\n
{Coro, apoyo todos} [Em] [C] [G] [D] 
{bold}Estoy cansado de gritar,
y mi alma se desgasta en soledad.
Pero sigo aquí, hablando con el cielo gris,
esperando que me vengas a salvar.
Por tu amor inmenso, por tu fidelidad…
¡Respóndeme ya!\n
{Coro Final Todos}
Estoy cansado de gritar,
pero no me vas a abandonar.
Sé que tú me ves, aunque nadie más lo haga,
tú sabes cuánto duele esperar.
{Kike}
Por tu amor inmenso, por tu fidelidad…
Oh Dios… sálvame ya.{/bold}
    `
},
{
    id: 111,
    titulo: "Todo es tuyo Señor",
    autor: "Jessica Loredo",
    categoria: "angelichristi",
    tonoOriginal: "D",
    letra: `
{intro:} [D] [Bm] [G] [A] \n

[D]Te miro aqui frente a [Bm]mi
Te intento escu[G]char 
Que quieres de [C/E]mi?
Señor ¿como [A]he de am[G]ar?[D]\n

[D]Quiero estar cerca de [Bm]ti
Quiero demostr[G]ar 
Que seguirte a [C/E]ti 
Todo mal [Em7]ha de arreg[A]lar\n

{coro}
{bold}Mis [G]manos, mi [A]voz, mi [D]ser
Quieren obrar con [Bm]amor 
Haz conmigo tu [G]reino crecer
Todo es [C/E]tuyo Señor[A]
Todo es tuyo Señor[D]{/bold}\n
  
[D]Tómalo todo [Bm]Señor 
Yo solo quiero [G]servir
Ser instrumento de [C/E]amor
Para [Em7]ti yo quiero [A]vivir\n

{coro}
{bold}Mis [G]manos, mi [A]voz, mi [D]ser
Quieren obrar con [Bm]amor 
Haz conmigo tu [G]reino crecer
Todo es [C/E]tuyo Señor[A]
Todo es tuyo Señor[D]{/bold}\n
  
[D]Tómalo todo [Bm]Señor 
Yo solo quiero [G]servir
Ser instrumento de [C/E]amor
Para [Em7]ti yo quiero [A]vivir\n

{puente}
[Bm]Hazme llegar a quien ne[G]cesite tu [A]amor
[Bm]Qué la esperanza siempre es[G]té en ti [A]Señor\n

{cor}
{bold}Mis [G]manos, mi [A]voz, mi [D]ser
Quieren obrar con [Bm]amor 
Haz conmigo tu [G]reino crecer
Todo es [C/E]tuyo Señor[A]
[G]Todo es tuyo Señor[A]{/bold}\n
[G]Todo es tuyo Señor[A] [D]
{final:}[G][A][D]`
},
//realocar a partir de aquí
{
  id: 464,
  titulo: "PAZ EN LA TIERRA (GLORIA - Paz na Terra)",
  autor: "Comunidade Católica Shalom - Um só Corpo",
  categoria: "gloria",
  tonoOriginal: "D",
  linkYoutube: "https://www.youtube.com/watch?v=N176tCXDs2o",
  letra: `
{Intro:} [C] [G/B] [D] [C] [G/B] [A]

{bold}
[D]Gloria a Dios en el [A/C#]cie[A]lo
[F#m]y paz en la [Bm7]tierra a los [G]hombres que ama el Se[A4]ñor
[D]Gloria a Dios en el [A/C#]cie[A]lo
[F#m]y paz en la [Bm7]tierra a los [G]hombres que ama el Se[A4]ñor
{/bold}

[G]Señor Dios, Rey ce[Em]lestial, [F#m]Dios Padre todopo[Bm]deroso
[G]te alabamos, [Em]te bendecimos, te ado[B4]ramos[B]
[Em]te glorificamos y te damos [D/F#]gracias
por tu [C]inmensa [G/B]gloria. Por tu [Em]inmensa [A4]gloria

{bold}
[D]Gloria a Dios en el [A/C#]cie[A]lo
[F#m]y paz en la [Bm7]tierra a los [G]hombres que ama el Se[A4]ñor
[D]Gloria a Dios en el [A/C#]cie[A]lo
[F#m]y paz en la [Bm7]tierra a los [G]hombres que ama el Se[A4]ñor
{/bold}

[G]Señor Jesu[Em]cristo, [F#m]Hijo [Bm]unigénito
Señor [G]Dios, Cordero de [Em]Dios, [B4]Hijo del [B]Padre
tú que qui[Em]tas el pecado del [D/F#]mundo, [G]ten piedad de no[Bm]sotros
tú que qui[Em]tas el pecado del [D/F#]mundo, [G]atiende nuestra [Bm]sú[A]pli[Bm]ca
tú que es[C]tás a la derecha del [G/B]Padre, ten pie[A4]dad de nosotros

{bold}
[D]Gloria a Dios en el [A/C#]cie[A]lo
[F#m]y paz en la [Bm7]tierra a los [G]hombres que ama el Se[A4]ñor
[D]Gloria a Dios en el [A/C#]cie[A]lo
[F#m]y paz en la [Bm7]tierra a los [G]hombres que ama el Se[A4]ñor
{/bold}
{cambio de ritmo }
[G/D]Sólo [D]tú [G/D]eres [D]el [F/C]San[C]to
[F/C]Sólo [C]tú el Altísimo, Jesu[F/C]cris[C]to
con el Espíritu Santo en la [G/B]gloria [C]de Dios [D]Pa---[B4]dre

[E]Amén! [B/D#]A---m[B]én! [A]Aaa---[E]aaa---a[D]aa---[A/C#]aaa---[B4]mén!
[E]Amém! [B/D#]A---m[B]én! [A]Aaa---[E]aaa---a[D]aa---[A/C#]aaa---[E]mén!
`
},
{
  id: 465,
  titulo: "QUE AMA EL SEÑOR (GLORIA - Por Ele Amados)",
  autor: "Comunidade Católica Shalom - Kyrios",
  categoria: "gloria",
  tonoOriginal: "E",
  linkYoutube: "https://www.youtube.com/watch?v=qSL3dbremxM",
  letra: `
{bold}
[E]Gloria a Dios en el [F#/E]cielo [A/E]y paz en la [E]tierra
[F#]a los [A9]hombres que ama el Se[B]ñor
[E]Gloria a Dios en el [F#/E]cielo [A/E]y paz en la [E]tierra
[F#]a los [A9]hombres [B/A]que ama el Se[E]ñor
{/bold}

[G#m]Señor Dios, Rey ce[A]lestial
[E]Dios Padre todo[B]poderoso
[F#m]te alabamos, [E/G#]te bendecimos
[F#/A#]te adoramos, [B4]te glorifi[A9]camos [C#7(4/9)] [C#m]
[D]te damos gracias [A/C#]por tu inmensa [B]gloria

[G#m]Señor Jesu[A9]cristo, [E]Hijo [B]unigénito
[F#m]Señor Dios, Cor[E/G#]dero de Dios
[F#/A#]Hijo del [B7(4/9)]Padre
[C]tú que quitas el pe[D]cado del mundo
[E]ten piedad de no[B]sotros
[C]tú que quitas el pe[D]cado del mundo
[E]atiende nuestra [B]súplica
[C]tú que estás [G/B]a la [Am]derecha [Am/G]del [D/F#]Padre
[C/E]ten piedad de no[C]sotros [B4] [B]

[Em]Sólo tú eres Santo, [D/F#]sólo tú el Se[C/G]ñor [G/B]
[Am]Sólo tú el Altísimo
[G/B]Jesucristo, con el Es[C]píritu Santo
[F/A]en la gloria de [F/C]Dios Padre [B4] [B]

{bold}
[E]Gloria a Dios en el [F#/E]cielo [A/E]y paz en la [E]tierra
[F#]a los [A9]hombres que ama el Se[B]ñor
[E]Gloria a Dios en el [F#/E]cielo [A/E]y paz en la [E]tierra
[F#]a los [A9]hombres que ama el Se[B]ñor
{/bold}

[E]A---[F#/E]mén  [Am]A---[E]mén [F#]A---[A9]a---[E]mén.
`
},
{
  id: 466,
  titulo: "DEL CIELO",
  autor: "Hakuna Group Music",
  categoria: "salida, navidad",
  tonoOriginal: "C (capo 3)",
  letra: `
{Intro:} [C] [G7] (x8)

{Estrofa I}
[C]Se viste de música y [G]luces 
[F]la [C]ciudad.
[F]Ya vuelven los [G]hijos al 
[C]calor [C/B]del ho[Am]gar.
[Dm]¿Qué se celebra en Navi[G]dad?
Que una [C]noche de entre [G]tantas
una es[F]trella brilló [C]más;
Que de una [F]virgen nació un [G]niño
que al [C]mundo [C/B]viene sal[Am]var.
[Dm]Es [G]esto y nada [C]más.

[Am]Muchos hablaban de su [Em]llegada, [F]
[Dm]esperando con ansia [Em]verLe apare[F]cer.
[G]No pensaban que fuera un [F]bebé
el [G]Mesías de Is[F]rael.
[Dm]Tanto tiempo aguardando
[F]y no le vieron en [G]Él.[G7]

{coro}
{bold}
[C]¡Creo que [G]este [C]niño
[G]viene del [C]Cielo! [G] [C] [G]
[C]Vemos en el [G]pese[C]bre
de quién es su [G]Rei[C]no: [G] [C] [G]
de los pe[F]queños
que quieran en[C]trar.
Allí los [F]pobres encuentran
su ho[C]gar,
en la [F]cuna hay un Dios que,
a la es[G]pera, les quiere mi[C]rar.
{/bold}

{Interludio:} [C] [G7] (x4)

{Estrofa II}
[C]Pastores y reyes [G]magos,
[F]caen a sus [C]pies.
Dios [F]reina desde un es[G]tablo
en una [C]cuna [C/B]de Be[Am]lén.
[Dm]Viva su senci[G]llez.
Cabal[C]gando a carca[G]jadas,
en las ro[F]dillas de Jo[C]sé.
De[F]vuelve la ino[G]cencia
al cora[C]zón [C/B]que se [Am]fue.
Bus[Dm]cando una [G]triste madu[C]rez.

[Am]Muchos hablaban de su [Em]llegada, [F]
[Dm]esperando con ansia [Em]verLe apare[F]cer.
[G]No pensaban que fuera un [F]bebé
el [G]Mesías de Is[F]rael.
[Dm]Tanto tiempo aguardando
[F]y no le vieron en [G]Él.[G7]

Y [Am]tantos que abandonamos
nuestras ilusi[Em]ones[F].
Por pro[Dm]yectos y planes[Em]
de futuro ma[F]yores.
Hoy viendo el [G]rostro del Niño Je[F]sús,
recono[G]cemos nuestra esclavi[F]tud,
y le pe[Dm]dimos que nos li[F]bere con Su [G]luz[G7]

{coro}
{bold}
[C]¡Creo que [G]este [C]Niño
[G]viene del [C]Cielo! [G] [C] [G]
[C]Vemos en el [G]pese[C]bre
de quién es su [G]Rei[C]no: [G] [C] [G]
de los pe[F]queños
que quieran en[C]trar.
Allí los [F]pobres encuentran
su ho[C]gar,
en la [F]cuna hay un Dios que,
a la es[G]pera, les quiere mi[C]rar.
{/bold}

{final:} [C] [G7] (x8)
¡Creo que este Niño
viene del Cielo!
`
},
]; 
// último id:466
