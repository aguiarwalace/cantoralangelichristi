const aclamaciones = [
/* Aclamaciones al Evangelio del año litúrgico, según la traducción aprobada
   en México (Misal Diario Palabra Viva, Arquidiócesis de Yucatán; Leccionario).
   Espejo de salmo.js: misma estructura por ciclo y solemnidades, y los IDs
   cambian la s inicial del salmo por a (sadv1A -> aadv1A).
   Cada entrada trae solo el versículo, sin el marco de Aleluya ni la
   respuesta de Cuaresma "Honor y gloria a ti, Señor Jesús". Cuando el
   Leccionario da más de una opción, van todas: la principal primero y
   cada alternativa separada con {o bien}. Única excepción: la Vigilia
   Pascual, sin versículo propio, guarda la rúbrica y el Aleluya triple.
   En calendario.js se enlazan después del canto de Aleluya.
   tonoOriginal queda en blanco. */


  // CICLO A

  // ADVIENTO

  {
    id: "aadv1A",
    titulo: "Aclamación al Evangelio (Sal 84, 8)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Muéstranos, Señor, tu misericordia y danos tu salvación.
`
  },
  {
    id: "aadv2A",
    titulo: "Aclamación al Evangelio (Cfr. Lc 3, 4. 6)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Preparen el camino del Señor, hagan rectos sus senderos, y todos los hombres verán al Salvador.
`
  },
  {
    id: "aadv3A",
    titulo: "Aclamación al Evangelio (Is 61, 1)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Espíritu del Señor está sobre mí. Me ha enviado para anunciar la buena nueva a los pobres.
`
  },
  {
    id: "aadv4A",
    titulo: "Aclamación al Evangelio (Mt 1, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
He aquí que la virgen concebirá y dará a luz un hijo, y le pondrán el nombre de Emmanuel, que quiere decir Dios-con-nosotros.
`
  },

  // NAVIDAD

  {
    id: "anav1A",
    titulo: "Aclamación al Evangelio (Col 3, 15a. 16a)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Que en sus corazones reine la paz de Cristo; que la palabra de Cristo habite en ustedes con toda su riqueza.
`
  },
  {
    id: "anav4A",
    titulo: "Aclamación al Evangelio (Cfr. Jn 1, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Vio Juan el Bautista a Jesús, que venía hacia él, y exclamó: “Éste es el Cordero de Dios, el que quita el pecado del mundo”.
`
  },

  // TIEMPO ORDINARIO (1-8)

  {
    id: "aord2A",
    titulo: "Aclamación al Evangelio (Jn 1, 14. 12b)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Aquel que es la Palabra se hizo hombre y habitó entre nosotros. A todos los que lo recibieron les concedió poder llegar a ser hijos de Dios.
`
  },
  {
    id: "aord3A",
    titulo: "Aclamación al Evangelio (Cfr. Mt 4, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesús predicaba la buena nueva del Reino y curaba las enfermedades y dolencias del pueblo.
`
  },
  {
    id: "aord4A",
    titulo: "Aclamación al Evangelio (Mt 5, 12a)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Alégrense y salten de contento, porque su premio será grande en los cielos.
`
  },
  {
    id: "aord5A",
    titulo: "Aclamación al Evangelio (Jn 8, 12b)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy la luz del mundo, dice el Señor; el que me sigue tendrá la luz de la vida.
`
  },
  {
    id: "aord6A",
    titulo: "Aclamación al Evangelio (Cfr. Mt 11, 25)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Te doy gracias, Padre, Señor del cielo y de la tierra, porque has revelado los misterios del Reino a la gente sencilla.
`
  },
  {
    id: "aord7A",
    titulo: "Aclamación al Evangelio (1 Jn 2, 5)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
En aquel que cumple la palabra de Cristo, el amor de Dios ha llegado a su plenitud.
`
  },
  {
    id: "aord8A",
    titulo: "Aclamación al Evangelio (Heb 4, 12)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
La palabra de Dios es viva y eficaz y descubre los pensamientos e intenciones del corazón.
`
  },

  // CUARESMA

  {
    id: "acua1A",
    titulo: "Aclamación al Evangelio (Mt 4, 4)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
No sólo de pan vive el hombre, sino también de toda palabra que sale de la boca de Dios.
`
  },
  {
    id: "acua2A",
    titulo: "Aclamación al Evangelio (Cf. Mc 9, 7)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
En el esplendor de la nube se oyó la voz del Padre, que decía: “Éste es mi Hijo amado; escúchenlo”.
`
  },
  {
    id: "acua3A",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Señor, tú eres el Salvador del mundo. Dame de tu agua viva para que no vuelva a tener sed.
`
  },
  {
    id: "acua4A",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy la luz del mundo, dice el Señor; el que me sigue tendrá la luz de la vida.
`
  },
  {
    id: "acua5A",
    titulo: "Aclamación al Evangelio (Jn 11, 25. 26)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy la resurrección y la vida, dice el Señor; el que cree en mí no morirá para siempre.
`
  },

  // SEMANA SANTA / PASCUA

  {
    id: "asem_ramosA",
    titulo: "Aclamación al Evangelio (Cf. Flp 2, 8-9)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo se humilló por nosotros y por obediencia aceptó incluso la muerte y una muerte de cruz. Por eso Dios lo exaltó sobre todas las cosas y le otorgó el nombre que está sobre todo nombre.
`
  },

  // Jueves Santo, Viernes Santo y Vigilia Pascual: iguales en los tres ciclos.

  {
    id: "asem_jueves",
    titulo: "Aclamación al Evangelio (Jn 13, 34)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Les doy un mandamiento nuevo, dice el Señor, que se amen los unos a los otros, como yo los he amado.
`
  },
  {
    id: "asem_viernes",
    titulo: "Aclamación al Evangelio (Flp 2, 8-9)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo se humilló por nosotros y por obediencia aceptó incluso la muerte y una muerte de cruz. Por eso Dios lo exaltó sobre todas las cosas y le otorgó el nombre que está sobre todo nombre.
`
  },
  {
    id: "asem_vigilia",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{El sacerdote entona solemnemente tres veces el Aleluya, elevando gradualmente su voz; todos lo repiten. Sigue el Salmo 117, que está en la entrada de los salmos de la Vigilia (ssem_vigilia).}

Aleluya, aleluya, aleluya.
`
  },
  {
    id: "asem_pascuaA",
    titulo: "Aclamación al Evangelio (Cf. 1 Cor 5, 7b-8a)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo, nuestro cordero pascual, ha sido inmolado; celebremos, pues, la Pascua.
`
  },

  // TIEMPO PASCUAL

  {
    id: "apas2A",
    titulo: "Aclamación al Evangelio (Jn 20, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tomás, tú crees porque me has visto;
dichosos los que creen sin haberme visto, dice el Señor.
`
  },
  {
    id: "apas3A",
    titulo: "Aclamación al Evangelio (Cfr. Lc 24, 32)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Señor Jesús, haz que comprendamos las Escrituras.
Enciende nuestro corazón mientras nos hablas.
`
  },
  {
    id: "apas4A",
    titulo: "Aclamación al Evangelio (Jn 10, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el buen pastor, dice el Señor;
yo conozco a mis ovejas y ellas me conocen a mí.
`
  },
  {
    id: "apas5A",
    titulo: "Aclamación al Evangelio (Jn 14, 6)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el camino, la verdad y la vida;
nadie va al Padre si no es por mí, dice el Señor.
`
  },
  {
    id: "apas6A",
    titulo: "Aclamación al Evangelio (Jn 14, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El que me ama, cumplirá mi palabra, dice el Señor;
y mi Padre lo amará y vendremos a él.
`
  },

  // TIEMPO ORDINARIO (9-34)

{
    id: "aord9A",
    titulo: "Aclamación al Evangelio (Jn 15, 5)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy la vid y ustedes los sarmientos; el que permanece en mí y yo en él, ése da fruto abundante.
`
  },

  {
    id: "aord10A",
    titulo: "Aclamación al Evangelio (Lc 4, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Señor me ha enviado para anunciar a los pobres la buena nueva y proclamar la liberación a los cautivos.
`
  },

  {
    id: "aord11A",
    titulo: "Aclamación al Evangelio (Mc 1, 15)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Reino de Dios está cerca, dice el Señor. Conviértanse y crean en el Evangelio.
`
  },

  {
    id: "aord12A",
    titulo: "Aclamación al Evangelio (Jn 15, 26. 27)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Espíritu de verdad dará testimonio de mí, dice el Señor, y también ustedes serán mis testigos.
`
  },

  {
    id: "aord13A",
    titulo: "Aclamación al Evangelio (1 Pe 2, 9)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Ustedes son linaje escogido, sacerdocio real, nación consagrada a Dios, para que proclamen las obras maravillosas de aquel que los llamó de las tinieblas a su luz admirable.
`
  },

  {
    id: "aord14A",
    titulo: "Aclamación al Evangelio (Cfr. Mt 11, 25)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo te alabo, Padre, Señor del cielo y de la tierra, porque has revelado los misterios del Reino a la gente sencilla.
`
  },

  {
    id: "aord15A",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
La semilla es la palabra de Dios y el sembrador es Cristo; todo aquel que lo encuentra vivirá para siempre.
`
  },

  {
    id: "aord16A",
    titulo: "Aclamación al Evangelio (Cfr. Mt 11, 25)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo te alabo, Padre, Señor del cielo y de la tierra, porque has revelado los misterios del Reino a la gente sencilla.
`
  },

  {
    id: "aord17A",
    titulo: "Aclamación al Evangelio (Cfr. Mt 11, 25)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo te alabo, Padre, Señor del cielo y de la tierra, porque has revelado los misterios del Reino a la gente sencilla.
`
  },

  {
    id: "aord18A",
    titulo: "Aclamación al Evangelio (Mt 4, 4)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
No sólo de pan vive el hombre, sino también de toda palabra que sale de la boca de Dios.
`
  },

  {
    id: "aord19A",
    titulo: "Aclamación al Evangelio (Cfr. Sal 129, 5)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Confío en el Señor, mi alma espera y confía en su palabra.
`
  },

  {
    id: "aord20A",
    titulo: "Aclamación al Evangelio (Cfr. Mt 4, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesús predicaba la buena nueva del Reino y curaba a la gente de toda enfermedad.
`
  },

  {
    id: "aord21A",
    titulo: "Aclamación al Evangelio (Mt 16, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tú eres Pedro y sobre esta piedra edificaré mi Iglesia, y los poderes del infierno no prevalecerán sobre ella, dice el Señor.
`
  },

  {
    id: "aord22A",
    titulo: "Aclamación al Evangelio (Cfr. Ef 1, 17 – 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Que el Padre de nuestro Señor Jesucristo ilumine nuestras mentes, para que podamos comprender cuál es la esperanza que nos da su llamamiento.
`
  },

  {
    id: "aord23A",
    titulo: "Aclamación al Evangelio (2 Cor 5, 19)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dios reconcilió al mundo consigo por medio de Cristo, y a nosotros nos confió el mensaje de la reconciliación.
`
  },

  {
    id: "aord24A",
    titulo: "Aclamación al Evangelio (Jn 13, 34)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Les doy un mandamiento nuevo, dice el Señor, que se amen los unos a los otros, como yo los he amado.
`
  },

  {
    id: "aord25A",
    titulo: "Aclamación al Evangelio (Cfr. Hch 16, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Abre, Señor, nuestros corazones, para que comprendamos las palabras de tu Hijo.
`
  },

  {
    id: "aord26A",
    titulo: "Aclamación al Evangelio (Jn 10, 27)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Mis ovejas escuchan mi voz, dice el Señor; yo las conozco y ellas me siguen.
`
  },

  {
    id: "aord27A",
    titulo: "Aclamación al Evangelio (Cfr. Jn 15, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo los he elegido del mundo, dice el Señor, para que vayan y den fruto y su fruto permanezca.
`
  },

  {
    id: "aord28A",
    titulo: "Aclamación al Evangelio (Cfr. Ef 1, 17 – 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Que el Padre de nuestro Señor Jesucristo ilumine nuestras mentes, para que podamos comprender cuál es la esperanza que nos da su llamamiento.
`
  },

  {
    id: "aord29A",
    titulo: "Aclamación al Evangelio (Fil 2, 15. 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Iluminen al mundo con la luz del Evangelio reflejada en su vida.
`
  },

  {
    id: "aord30A",
    titulo: "Aclamación al Evangelio (Jn 14, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El que me ama, cumplirá mi palabra, dice el Señor; y mi Padre lo amará y vendremos a él.
`
  },

  {
    id: "aord31A",
    titulo: "Aclamación al Evangelio (Cfr. Mt 23, 9. 10)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Su Maestro es uno solo, Cristo, y su Padre es uno solo, el del cielo, dice el Señor.
`
  },

  {
    id: "aord32A",
    titulo: "Aclamación al Evangelio (Mt 24, 42. 44)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Estén preparados, porque no saben a qué hora va a venir el Hijo del hombre.
`
  },

  {
    id: "aord33A",
    titulo: "Aclamación al Evangelio (Jn 15, 4. 5)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Permanezcan en mí y yo en ustedes, dice el Señor; el que permanece en mí da fruto abundante.
`
  },

  {
    id: "aord34A",
    titulo: "Aclamación al Evangelio (Mc 11, 9. 10)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
¡Bendito el que viene en el nombre del Señor! ¡Bendito el reino que llega, el reino de nuestro padre David!
`
  },


  // CICLO B

  // ADVIENTO

  {
    id: "aadv1B",
    titulo: "Aclamación al Evangelio (Sal 84, 8)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Muéstranos, Señor, tu misericordia y danos tu salvación.
`
  },
  {
    id: "aadv2B",
    titulo: "Aclamación al Evangelio (Cfr. Lc 3, 4. 6)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Preparen el camino del Señor, hagan rectos sus senderos, y todos los hombres verán al Salvador.
`
  },
  {
    id: "aadv3B",
    titulo: "Aclamación al Evangelio (Is 61, 1)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Espíritu del Señor está sobre mí. Me ha enviado para anunciar la buena nueva a los pobres.
`
  },
  {
    id: "aadv4B",
    titulo: "Aclamación al Evangelio (Lc 1, 38)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy la esclava del Señor; cúmplase en mí lo que me has dicho.
`
  },

  // NAVIDAD

  {
    id: "anav1B",
    titulo: "Aclamación al Evangelio (Col 3, 15a. 16a)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{Col 3, 15a. 16a}

Que en sus corazones reine la paz de Cristo; que la palabra de Cristo habite en ustedes con toda su riqueza.

{o bien}

{Heb 1, 1-2}

En distintas ocasiones y de muchas maneras habló Dios en el pasado a nuestros padres, por boca de los profetas. Ahora, en estos tiempos, que son los últimos, nos ha hablado por medio de su Hijo.
`
  },
  {
    id: "anav4B",
    titulo: "Aclamación al Evangelio (Cfr. Jn 1, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{Cfr. Jn 1, 29}

Vio Juan el Bautista a Jesús, que venía hacia él, y exclamó: “Éste es el Cordero de Dios, el que quita el pecado del mundo”.

{o bien}

{Cfr. Mc 9, 7}

Se abrió el cielo y resonó la voz del Padre, que decía: “Éste es mi Hijo amado; escúchenlo”.
`
  },

  // TIEMPO ORDINARIO (1-8)

  {
    id: "aord2B",
    titulo: "Aclamación al Evangelio (Cfr. Jn 1, 41. 17)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Hemos encontrado a Cristo, el Mesías. La gracia y la verdad nos han llegado por él.
`
  },
  {
    id: "aord3B",
    titulo: "Aclamación al Evangelio (Mc 1, 15)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Reino de Dios ya está cerca, dice el Señor. Conviértanse y crean en el Evangelio.
`
  },
  {
    id: "aord4B",
    titulo: "Aclamación al Evangelio (Mt 4, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El pueblo que habitaba en tinieblas vio una gran luz. Sobre los que vivían en tierra de sombras una luz resplandeció.
`
  },
  {
    id: "aord5B",
    titulo: "Aclamación al Evangelio (Mt 8, 17)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo hizo suyas nuestras debilidades y cargó con nuestros dolores.
`
  },
  {
    id: "aord6B",
    titulo: "Aclamación al Evangelio (Lc 7, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Un gran profeta ha surgido entre nosotros. Dios ha visitado a su pueblo.
`
  },
  {
    id: "aord7B",
    titulo: "Aclamación al Evangelio (Lc 4, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Señor me ha enviado para anunciar a los pobres la buena nueva y proclamar la liberación a los cautivos.
`
  },
  {
    id: "aord8B",
    titulo: "Aclamación al Evangelio (Sant 1, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Por su propia voluntad, el Padre nos engendró por medio del Evangelio, para que fuéramos, en cierto modo, primicias de sus creaturas.
`
  },

  // CUARESMA

  {
    id: "acua1B",
    titulo: "Aclamación al Evangelio (Mt 4, 4)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
No sólo de pan vive el hombre, sino también de toda palabra que sale de la boca de Dios.
`
  },
  {
    id: "acua2B",
    titulo: "Aclamación al Evangelio (Cf. Mc 9, 7)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
En el esplendor de la nube se oyó la voz del Padre, que decía: “Éste es mi Hijo amado; escúchenlo”.
`
  },
  {
    id: "acua3B",
    titulo: "Aclamación al Evangelio (Jn 3, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tanto amó Dios al mundo, que le entregó a su Hijo único, para que todo el que crea en él tenga vida eterna.
`
  },
  {
    id: "acua4B",
    titulo: "Aclamación al Evangelio (Jn 3, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tanto amó Dios al mundo, que le entregó a su Hijo único, para que todo el que crea en él tenga vida eterna.
`
  },
  {
    id: "acua5B",
    titulo: "Aclamación al Evangelio (Jn 12, 26)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El que quiera servirme, que me siga, para que donde yo esté, también esté mi servidor.
`
  },

  // SEMANA SANTA / PASCUA

  {
    id: "asem_ramosB",
    titulo: "Aclamación al Evangelio (Cf. Flp 2, 8-9)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo se humilló por nosotros y por obediencia aceptó incluso la muerte y una muerte de cruz. Por eso Dios lo exaltó sobre todas las cosas y le otorgó el nombre que está sobre todo nombre.
`
  },
  {
    id: "asem_pascuaB",
    titulo: "Aclamación al Evangelio (Cf. 1 Cor 5, 7b-8a)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo, nuestro cordero pascual, ha sido inmolado; celebremos, pues, la Pascua.
`
  },

  // TIEMPO PASCUAL

  {
    id: "apas2B",
    titulo: "Aclamación al Evangelio (Jn 20, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tomás, tú crees porque me has visto;
dichosos los que creen sin haberme visto, dice el Señor.
`
  },
  {
    id: "apas3B",
    titulo: "Aclamación al Evangelio (Cfr. Lc 24, 32)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Señor Jesús, haz que comprendamos la Sagrada Escritura.
Enciende nuestro corazón mientras nos hablas.
`
  },
  {
    id: "apas4B",
    titulo: "Aclamación al Evangelio (Jn 10, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el buen pastor, dice el Señor;
yo conozco a mis ovejas y ellas me conocen a mí.
`
  },
  {
    id: "apas5B",
    titulo: "Aclamación al Evangelio (Jn 15, 4a. 5b)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Permanezcan en mí y yo en ustedes, dice el Señor;
el que permanece en mí da fruto abundante.
`
  },
  {
    id: "apas6B",
    titulo: "Aclamación al Evangelio (Jn 14, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El que me ama, cumplirá mi palabra, dice el Señor;
y mi Padre lo amará y vendremos a él.
`
  },

  // TIEMPO ORDINARIO (9-34)

{
    id: "aord9B",
    titulo: "Aclamación al Evangelio (Cfr. Jn 17, 17)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tu palabra, Señor, es la verdad; santifícanos en la verdad.
`
  },
  {
    id: "aord10B",
    titulo: "Aclamación al Evangelio (Jn 12, 31-32)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Ya va a ser arrojado el príncipe de este mundo. Cuando yo sea levantado de la tierra, atraeré a todos hacia mí, dice el Señor.
`
  },
  {
    id: "aord11B",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
La semilla es la palabra de Dios y el sembrador es Cristo; todo aquel que lo encuentra vivirá para siempre.
`
  },
  {
    id: "aord12B",
    titulo: "Aclamación al Evangelio (Lc 7, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Un gran profeta ha surgido entre nosotros. Dios ha visitado a su pueblo.
`
  },
  {
    id: "aord13B",
    titulo: "Aclamación al Evangelio (Cfr. 2 Tim 1, 10)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesucristo, nuestro salvador, ha vencido la muerte y ha hecho resplandecer la vida por medio del Evangelio.
`
  },
  {
    id: "aord14B",
    titulo: "Aclamación al Evangelio (Lc 4, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Espíritu del Señor está sobre mí; él me ha enviado para llevar a los pobres la buena nueva.
`
  },
  {
    id: "aord15B",
    titulo: "Aclamación al Evangelio (Cfr. Ef 1, 17-18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Que el Padre de nuestro Señor Jesucristo ilumine los ojos de nuestro corazón, para que comprendamos cuál es la esperanza a que nos llama.
`
  },
  {
    id: "aord16B",
    titulo: "Aclamación al Evangelio (Jn 10, 27)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Mis ovejas escuchan mi voz, dice el Señor; yo las conozco y ellas me siguen.
`
  },
  {
    id: "aord17B",
    titulo: "Aclamación al Evangelio (Lc 7, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Un gran profeta ha surgido entre nosotros. Dios ha visitado a su pueblo.
`
  },
  {
    id: "aord18B",
    titulo: "Aclamación al Evangelio (Mt 4, 4)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
No sólo de pan vive el hombre, sino también de toda palabra que sale de la boca de Dios.
`
  },
  {
    id: "aord19B",
    titulo: "Aclamación al Evangelio (Jn 6, 51)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el pan vivo que ha bajado del cielo, dice el Señor; el que coma de este pan vivirá para siempre.
`
  },
  {
    id: "aord20B",
    titulo: "Aclamación al Evangelio (Jn 6, 56)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El que come mi carne y bebe mi sangre, permanece en mí y yo en él, dice el Señor.
`
  },
  {
    id: "aord21B",
    titulo: "Aclamación al Evangelio (Jn 6, 63. 68)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tus palabras, Señor, son espíritu y vida. Tú tienes palabras de vida eterna.
`
  },
  {
    id: "aord22B",
    titulo: "Aclamación al Evangelio (Sant 1, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Por su propia voluntad, el Padre nos engendró por medio del Evangelio, para que fuéramos, en cierto modo, primicias de sus creaturas.
`
  },
  {
    id: "aord23B",
    titulo: "Aclamación al Evangelio (Cfr. Mt 4, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesús predicaba el Evangelio del Reino y curaba las enfermedades y dolencias del pueblo.
`
  },
  {
    id: "aord24B",
    titulo: "Aclamación al Evangelio (Gal 6, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
No permita Dios que yo me gloríe en algo que no sea la cruz de nuestro Señor Jesucristo, por el cual el mundo está crucificado para mí y yo para el mundo.
`
  },
  {
    id: "aord25B",
    titulo: "Aclamación al Evangelio (Cfr. 2 Tes 2, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dios nos ha llamado, por medio del Evangelio, a participar de la gloria de nuestro Señor Jesucristo.
`
  },
  {
    id: "aord26B",
    titulo: "Aclamación al Evangelio (Cfr. Jn 17, 17)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tu palabra, Señor, es la verdad; santifícanos en la verdad.
`
  },
  {
    id: "aord27B",
    titulo: "Aclamación al Evangelio (1 Jn 4, 12)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Si nos amamos los unos a los otros, Dios permanece en nosotros y su amor ha llegado en nosotros a su plenitud.
`
  },
  {
    id: "aord28B",
    titulo: "Aclamación al Evangelio (Mt 5, 3)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dichosos los pobres de espíritu, porque de ellos es el Reino de los cielos.
`
  },
  {
    id: "aord29B",
    titulo: "Aclamación al Evangelio (Mc 10, 45)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Hijo del hombre vino a servir y a dar su vida por la redención de todos.
`
  },
  {
    id: "aord30B",
    titulo: "Aclamación al Evangelio (Cfr. 2 Tim 1, 10)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesucristo, nuestro salvador, ha vencido la muerte y ha hecho resplandecer la vida por medio del Evangelio.
`
  },
  {
    id: "aord31B",
    titulo: "Aclamación al Evangelio (Jn 14, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El que me ama, cumplirá mi palabra, dice el Señor; y mi Padre lo amará y haremos en él nuestra morada, dice el Señor.
`
  },
  {
    id: "aord32B",
    titulo: "Aclamación al Evangelio (Mt 5, 3)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dichosos los pobres de espíritu, porque de ellos es el Reino de los cielos.
`
  },
  {
    id: "aord33B",
    titulo: "Aclamación al Evangelio (Lc 21, 36)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Velen y oren, para que puedan presentarse sin temor ante el Hijo del hombre.
`
  },
  {
    id: "aord34B",
    titulo: "Aclamación al Evangelio (Mc 11, 9. 10)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
¡Bendito el que viene en el nombre del Señor! ¡Bendito el reino que llega, el reino de nuestro padre David!
`
  },


  // CICLO C

  // ADVIENTO

  {
    id: "aadv1C",
    titulo: "Aclamación al Evangelio (Sal 84, 8)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Muéstranos, Señor, tu misericordia y danos tu salvación.
`
  },
  {
    id: "aadv2C",
    titulo: "Aclamación al Evangelio (Cfr. Lc 3, 4. 6)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Preparen el camino del Señor, hagan rectos sus senderos, y todos los hombres verán al Salvador.
`
  },
  {
    id: "aadv3C",
    titulo: "Aclamación al Evangelio (Is 61, 1)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Espíritu del Señor está sobre mí. Me ha enviado para anunciar la buena nueva a los pobres.
`
  },
  {
    id: "aadv4C",
    titulo: "Aclamación al Evangelio (Lc 1, 38)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy la esclava del Señor; cúmplase en mí lo que me has dicho.
`
  },

  // NAVIDAD

  {
    id: "anav1C",
    titulo: "Aclamación al Evangelio (Cfr. Hch 16, 14b)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{Cfr. Hch 16, 14b}

Abre, Señor, nuestros corazones, para que aceptemos las palabras de tu Hijo.

{o bien}

{Col 3, 15a. 16a}

Que en sus corazones reine la paz de Cristo; que la palabra de Cristo habite en ustedes con toda su riqueza.
`
  },
  {
    id: "anav4C",
    titulo: "Aclamación al Evangelio (Cfr. Mc 9, 7)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{Cfr. Mc 9, 7}

Se abrió el cielo y resonó la voz del Padre, que decía: “Éste es mi Hijo amado; escúchenlo”.

{o bien}

{Cfr. Jn 1, 29}

Ya viene otro más poderoso que yo, dijo Juan el Bautista; él los bautizará con el Espíritu Santo y con fuego.
`
  },

  // TIEMPO ORDINARIO (1-8)

  {
    id: "aord2C",
    titulo: "Aclamación al Evangelio (Cfr. 2 Tes 2, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dios nos ha llamado, por medio del Evangelio, a participar de la gloria de nuestro Señor Jesucristo.
`
  },
  {
    id: "aord3C",
    titulo: "Aclamación al Evangelio (Lc 4, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Señor me ha enviado para anunciar a los pobres la buena nueva y proclamar la liberación a los cautivos.
`
  },
  {
    id: "aord4C",
    titulo: "Aclamación al Evangelio (Lc 4, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El Señor me ha enviado para anunciar a los pobres la buena nueva y proclamar la liberación a los cautivos.
`
  },
  {
    id: "aord5C",
    titulo: "Aclamación al Evangelio (Mt 4, 19)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Síganme, dice el Señor, y yo los haré pescadores de hombres.
`
  },
  {
    id: "aord6C",
    titulo: "Aclamación al Evangelio (Lc 6, 23ab)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Alégrense ese día y salten de gozo, porque su recompensa será grande en el cielo, dice el Señor.
`
  },
  {
    id: "aord7C",
    titulo: "Aclamación al Evangelio (Jn 13, 34)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Les doy un mandamiento nuevo, dice el Señor, que se amen los unos a los otros, como yo los he amado.
`
  },
  {
    id: "aord8C",
    titulo: "Aclamación al Evangelio (Cfr. Flp 2, 15. 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Iluminen al mundo con la luz del Evangelio reflejada en su vida.
`
  },

  // CUARESMA

  {
    id: "acua1C",
    titulo: "Aclamación al Evangelio (Mt 4, 4)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
No sólo de pan vive el hombre, sino también de toda palabra que sale de la boca de Dios.
`
  },
  {
    id: "acua2C",
    titulo: "Aclamación al Evangelio (Cf. Mc 9, 7)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
En el esplendor de la nube se oyó la voz del Padre, que decía: “Éste es mi Hijo amado; escúchenlo”.
`
  },
  {
    id: "acua3C",
    titulo: "Aclamación al Evangelio (Mt 4, 17)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Conviértanse, dice el Señor, porque ya está cerca el Reino de los cielos.
`
  },
  {
    id: "acua4C",
    titulo: "Aclamación al Evangelio (Lc 15, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Me levantaré, volveré a mi padre y le diré: “Padre, he pecado contra el cielo y contra ti”.
`
  },
  {
    id: "acua5C",
    titulo: "Aclamación al Evangelio (Joel 2, 12 - 13)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Todavía es tiempo, dice el Señor. Arrepiéntanse de todo corazón y vuélvanse a mí, que soy compasivo y misericordioso.
`
  },

  // SEMANA SANTA / PASCUA

  {
    id: "asem_ramosC",
    titulo: "Aclamación al Evangelio (Cf. Flp 2, 8-9)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo se humilló por nosotros y por obediencia aceptó incluso la muerte y una muerte de cruz. Por eso Dios lo exaltó sobre todas las cosas y le otorgó el nombre que está sobre todo nombre.
`
  },
  {
    id: "asem_pascuaC",
    titulo: "Aclamación al Evangelio (Cf. 1 Cor 5, 7b-8a)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Cristo, nuestro cordero pascual, ha sido inmolado; celebremos, pues, la Pascua.
`
  },

  // TIEMPO PASCUAL

  {
    id: "apas2C",
    titulo: "Aclamación al Evangelio (Jn 20, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tomás, tú crees porque me has visto;
dichosos los que creen sin haberme visto,
dice el Señor.
`
  },
  {
    id: "apas3C",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Resucitó Cristo, que creó todas las cosas
y se compadeció de todos los hombres.
`
  },
  {
    id: "apas4C",
    titulo: "Aclamación al Evangelio (Jn 10, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el buen pastor, dice el Señor;
yo conozco a mis ovejas
y ellas me conocen a mí.
`
  },
  {
    id: "apas5C",
    titulo: "Aclamación al Evangelio (Jn 13, 34)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Les doy un mandamiento nuevo,
dice el Señor,
que se amen los unos a los otros,
como yo los he amado.
`
  },
  {
    id: "apas6C",
    titulo: "Aclamación al Evangelio (Jn 14, 23)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
El que me ama, cumplirá mi palabra, dice el Señor;
y mi Padre lo amará
y vendremos a él.
`
  },

  // TIEMPO ORDINARIO (9-34)

{
    id: "aord9C",
    titulo: "Aclamación al Evangelio (Jn 3, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tanto amó Dios al mundo, que le entregó a su Hijo único, para que todo el que crea en él tenga vida eterna.
`
  },
  {
    id: "aord10C",
    titulo: "Aclamación al Evangelio (Lc 7, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Un gran profeta ha surgido entre nosotros. Dios ha visitado a su pueblo.
`
  },
  {
    id: "aord11C",
    titulo: "Aclamación al Evangelio (Cfr. 1 Jn 4, 10)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dios nos amó y nos envió a su Hijo, como víctima de expiación por nuestros pecados.
`
  },
  {
    id: "aord12C",
    titulo: "Aclamación al Evangelio (Jn 10, 27)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Mis ovejas escuchan mi voz, dice el Señor; yo las conozco y ellas me siguen.
`
  },
  {
    id: "aord13C",
    titulo: "Aclamación al Evangelio (1 Sam 3, 9; Jn 6, 68)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Habla, Señor, que tu siervo te escucha. Tú tienes palabras de vida eterna.
`
  },
  {
    id: "aord14C",
    titulo: "Aclamación al Evangelio (Col 3, 15. 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Que en sus corazones reine la paz de Cristo; que la palabra de Cristo habite en ustedes con toda su riqueza.
`
  },
  {
    id: "aord15C",
    titulo: "Aclamación al Evangelio (Cfr. Jn 6, 63. 68)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tus palabras, Señor, son espíritu y vida. Tú tienes palabras de vida eterna.
`
  },
  {
    id: "aord16C",
    titulo: "Aclamación al Evangelio (Cfr. Lc 8, 15)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dichosos los que cumplen la palabra del Señor con un corazón bueno y sincero, y perseveran hasta dar fruto.
`
  },
  {
    id: "aord17C",
    titulo: "Aclamación al Evangelio (Rom 8, 15)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Hemos recibido un espíritu de hijos, que nos hace exclamar: “¡Abba! Padre”.
`
  },
  {
    id: "aord18C",
    titulo: "Aclamación al Evangelio (Mt 5, 3)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dichosos los pobres de espíritu, porque de ellos es el reino de los cielos.
`
  },
  {
    id: "aord19C",
    titulo: "Aclamación al Evangelio (Mt 24, 42. 44)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Estén preparados, porque no saben a qué hora va a venir el Hijo del hombre.
`
  },
  {
    id: "aord20C",
    titulo: "Aclamación al Evangelio (Jn 10, 27)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Mis ovejas escuchan mi voz, dice el Señor; yo las conozco y ellas me siguen.
`
  },
  {
    id: "aord21C",
    titulo: "Aclamación al Evangelio (Jn 14, 6)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el camino, la verdad y la vida; nadie va al Padre, si no es por mí, dice el Señor.
`
  },
  {
    id: "aord22C",
    titulo: "Aclamación al Evangelio (Mt 11, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tomen mi yugo sobre ustedes, dice el Señor, y aprendan de mí, que soy manso y humilde de corazón.
`
  },
  {
    id: "aord23C",
    titulo: "Aclamación al Evangelio (Sal 119, 135)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Señor, mira benignamente a tus siervos y enséñanos a cumplir tus mandamientos.
`
  },
  {
    id: "aord24C",
    titulo: "Aclamación al Evangelio (2 Cor 5, 19)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dios reconcilió al mundo consigo por medio de Cristo, y a nosotros nos confió el mensaje de la reconciliación.
`
  },
  {
    id: "aord25C",
    titulo: "Aclamación al Evangelio (Cfr. 2 Cor 8, 9)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesucristo, siendo rico, se hizo pobre, para enriquecernos con su pobreza.
`
  },
  {
    id: "aord26C",
    titulo: "Aclamación al Evangelio (Cfr. 2 Cor 8, 9)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesucristo, siendo rico, se hizo pobre, para enriquecernos con su pobreza.
`
  },
  {
    id: "aord27C",
    titulo: "Aclamación al Evangelio (1 Pe 1, 25)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
La palabra de Dios permanece para siempre. Y ésa es la palabra que se les ha anunciado.
`
  },
  {
    id: "aord28C",
    titulo: "Aclamación al Evangelio (1 Tes 5, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Den gracias siempre, unidos a Cristo Jesús, pues esto es lo que Dios quiere que ustedes hagan.
`
  },
  {
    id: "aord29C",
    titulo: "Aclamación al Evangelio (Heb 4, 12)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
La palabra de Dios es viva y eficaz y descubre los pensamientos e intenciones del corazón.
`
  },
  {
    id: "aord30C",
    titulo: "Aclamación al Evangelio (2 Cor 5, 19)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dios reconcilió al mundo, por medio de Cristo, y a nosotros nos confió el mensaje de la reconciliación.
`
  },
  {
    id: "aord31C",
    titulo: "Aclamación al Evangelio (Jn 3, 16)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tanto amó Dios al mundo, que le entregó a su Hijo único, para que todo el que crea en él, tenga vida eterna.
`
  },
  {
    id: "aord32C",
    titulo: "Aclamación al Evangelio (Ap 1, 5. 6)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Jesucristo es el primogénito de entre los muertos; a él sea dada la gloria y el poder por siempre.
`
  },
  {
    id: "aord33C",
    titulo: "Aclamación al Evangelio (Lc 21, 28)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Estén atentos y levanten la cabeza, porque se acerca la hora de su liberación, dice el Señor.
`
  },
  {
    id: "aord34C",
    titulo: "Aclamación al Evangelio (Mc 11, 9. 10)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
¡Bendito el que viene en el nombre del Señor! ¡Bendito el reino que llega, el reino de nuestro padre David!
`
  },


  // SOLEMNIDADES

  {
    id: "asol_inmaculada",
    titulo: "Aclamación al Evangelio (Cfr. Lc 1, 28)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dios te salve, María, llena de gracia, el Señor está contigo, bendita tú entre las mujeres.
`
  },
  {
    id: "asol_guadalupe",
    titulo: "Aclamación al Evangelio (Lc 1, 47)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Mi alma glorifica al Señor y mi espíritu se llena de júbilo en Dios, mi salvador.
`
  },
  {
    id: "asol_navid_noche",
    titulo: "Aclamación al Evangelio (Cfr. Lc 2, 10-11)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Les anuncio una gran alegría: Hoy nos ha nacido el Salvador, que es Cristo, el Señor.
`
  },
  {
    id: "asol_navid_dia",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Un día sagrado ha brillado para nosotros. Vengan naciones, y adoren al Señor, porque hoy ha descendido una gran luz sobre la tierra.
`
  },
  {
    id: "asol_maria_madre",
    titulo: "Aclamación al Evangelio (Heb 1, 1 - 2)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
En distintas ocasiones y de muchas maneras habló Dios en el pasado a nuestros padres, por boca de los profetas. Ahora, en estos tiempos, que son los últimos, nos ha hablado por medio de su Hijo.
`
  },
  {
    id: "asol_epifania",
    titulo: "Aclamación al Evangelio (Mt 2, 2)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Hemos visto su estrella en el oriente y hemos venido a adorar al Señor.
`
  },
  {
    id: "asol_san_jose",
    titulo: "Aclamación al Evangelio (Sal 83, 5)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dichosos los que viven en tu casa; siempre, Señor, te alabarán.
`
  },
  {
    id: "asol_anunciacion",
    titulo: "Aclamación al Evangelio (Jn 1, 14)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Aquel que es la Palabra se hizo hombre y habitó entre nosotros y hemos visto su gloria.
`
  },

  // Ascensión del Señor
  {
    id: "asol_ascension",
    titulo: "Aclamación al Evangelio (Mt 28, 19. 20)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Vayan y hagan discípulos a todos los pueblos, dice el Señor,
y sepan que yo estoy con ustedes todos los días,
hasta el fin del mundo.
`
  },

  // Pentecostés
  {
    id: "asol_pentecostes",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Ven, Espíritu Santo, llena los corazones de tus fieles
y enciende en ellos el fuego de tu amor.
`
  },

  {
    id: "asol_sstrinidadA",
    titulo: "Aclamación al Evangelio (Cfr. Ap 1, 8)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Gloria al Padre y al Hijo y al Espíritu Santo. Al Dios que es, que era y que vendrá.
`
  },
  {
    id: "asol_sstrinidadB",
    titulo: "Aclamación al Evangelio (Cfr. Ap 1, 8)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Gloria al Padre y al Hijo y al Espíritu Santo. Al Dios que es, que era y que vendrá.
`
  },
  {
    id: "asol_sstrinidadC",
    titulo: "Aclamación al Evangelio (Cfr. Ap 1, 8)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Gloria al Padre y al Hijo y al Espíritu Santo. Al Dios que es, que era y que vendrá.
`
  },
  {
    id: "asol_corpusA",
    titulo: "Aclamación al Evangelio (Jn 6, 51)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el pan vivo que ha bajado del cielo, dice el Señor; el que coma de este pan vivirá para siempre.
`
  },
  {
    id: "asol_corpusB",
    titulo: "Aclamación al Evangelio (Jn 6, 51)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el pan vivo que ha bajado del cielo, dice el Señor; el que coma de este pan vivirá para siempre.
`
  },
  {
    id: "asol_corpusC",
    titulo: "Aclamación al Evangelio (Jn 6, 51)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Yo soy el pan vivo que ha bajado del cielo, dice el Señor; el que coma de este pan vivirá para siempre.
`
  },
  {
    id: "asol_sagrado_corazonA",
    titulo: "Aclamación al Evangelio (Mt 11, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tomen mi yugo sobre ustedes, dice el Señor, y aprendan de mí, que soy manso y humilde de corazón.
`
  },
  {
    id: "asol_sagrado_corazonB",
    titulo: "Aclamación al Evangelio (Mt 11, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{Mt 11, 29}

Tomen mi yugo sobre ustedes, dice el Señor, y aprendan de mí, que soy manso y humilde de corazón.

{o bien}

{Cfr. 1 Jn 4, 10}

Dios nos amó y nos envió a su Hijo, como víctima de expiación por nuestros pecados.
`
  },
  {
    id: "asol_sagrado_corazonC",
    titulo: "Aclamación al Evangelio (Mt 11, 29)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{Mt 11, 29}

Tomen mi yugo sobre ustedes, dice el Señor, y aprendan de mí, que soy manso y humilde de corazón.

{o bien}

{Jn 10, 14}

Yo soy el buen pastor, dice el Señor, yo conozco a mis ovejas y ellas me conocen a mí.
`
  },
  {
    id: "asol_nacim_juanbautista",
    titulo: "Aclamación al Evangelio (Lc 1, 76)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Y a ti, niño, te llamarán profeta del Altísimo, porque irás delante del Señor a preparar sus caminos.
`
  },
  {
    id: "asol_pedro_pablo",
    titulo: "Aclamación al Evangelio (Mt 16, 18)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Tú eres Pedro y sobre esta piedra edificaré mi Iglesia, y los poderes del infierno no prevalecerán sobre ella, dice el Señor.
`
  },
  {
    id: "asol_asuncion",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
María fue llevada al cielo y todos los ángeles se alegran.
`
  },
  {
    id: "asol_dolores",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Dichosa la Virgen María, que sin morir, mereció la palma del martirio junto a la cruz del Señor.
`
  },
  {
    id: "asol_todos_santos",
    titulo: "Aclamación al Evangelio (Mt 11, 28)",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
Vengan a mí todos los que están fatigados y agobiados por la carga, y yo les daré alivio, dice el Señor.
`
  },
  {
    id: "asol_fieles_difuntos",
    titulo: "Aclamación al Evangelio",
    autor: "",
    categoria: "aclamaciones",
    tonoOriginal: "",
    letra: `
{Mt 25, 34}

Vengan, benditos de mi Padre, dice el Señor; tomen posesión del Reino preparado para ustedes desde la creación del mundo.

{o bien}

{Jn 3, 16}

Tanto amó Dios al mundo, que le entregó a su Hijo único, para que todo el que crea en él tenga vida eterna.

{o bien}

{Jn 11, 25. 26}

Yo soy la resurrección y la vida, dice el Señor; el que cree en mí, no morirá para siempre.

{o bien}

{Apoc 14, 13}

Dichosos los que mueren en el Señor; que descansen ya de sus fatigas, pues sus obras los acompañan.
`
  },
];

// último id: asol_fieles_difuntos
