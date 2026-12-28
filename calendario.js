const datosLiturgicos = {
    "Ciclo A": [
        // ADVIENTO
        /*{ id: "a_adv_1", nombre: "1º Domingo de Adviento", cantos: [134,{ momento: "Salmo", id: "sadv1A" },{ momento: "Aclamación", id: "aadv1A" },2,3,4,5] },
        { id: "a_adv_2", nombre: "2º Domingo de Adviento", cantos: [1,{ momento: "Salmo", id: "sadv2A" },{ momento: "Aclamación", id: "aadv2A" },2,3,4,5] },
        { id: "a_adv_3", nombre: "3º Domingo de Adviento", cantos: [1,{ momento: "Salmo", id: "sadv3A" },{ momento: "Aclamación", id: "aadv3A" },2,3,4,5] },
        { id: "a_adv_4", nombre: "4º Domingo de Adviento", cantos: [1,{ momento: "Salmo", id: "sadv4A" },{ momento: "Aclamación", id: "aadv4A" },2,3,4,5] },

        // NAVIDAD
        { id: "a_sagrada_familia", nombre: "Sagrada Familia", cantos: [1,{ momento: "Salmo", id: "snav1A" },{ momento: "Aclamación", id: "anav1A" },2,3,4,5] },
        { id: "a_bautismo", nombre: "Bautismo del Señor", cantos: [1,{ momento: "Salmo", id: "snav4A" },{ momento: "Aclamación", id: "anav4A" },2,3,4,5] },

        // TIEMPO ORDINARIO (1–8 antes de cuaresma aprox.)
        { id: "a_to_1", nombre: "1º Domingo del Tiempo Ordinario", cantos: [0] },
        { id: "a_to_2", nombre: "2º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord2A" },
                    { momento: "Aclamación", id: "aord2A" }
            ] },
        { id: "a_to_3", nombre: "3º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord3A" },
                    { momento: "Aclamación", id: "aord3A" }
            ] },
        { id: "a_to_4", nombre: "4º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord4A" },
                    { momento: "Aclamación", id: "aord4A" }
            ] },
        { id: "a_to_5", nombre: "5º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord5A" },
                    { momento: "Aclamación", id: "aord5A" }
            ] },
        { id: "a_to_6", nombre: "6º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord6A" },
                    { momento: "Aclamación", id: "aord6A" }
            ] },
        { id: "a_to_7", nombre: "7º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord7A" },
                    { momento: "Aclamación", id: "aord7A" }
            ] },
        { id: "a_to_8", nombre: "8º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord8A" },
                    { momento: "Aclamación", id: "aord8A" }
            ] },

        // CUARESMA
        { id: "a_cenizas", nombre: "Miércoles de Cenizas", cantos: [0] },
        { id: "a_cua_1", nombre: "1º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua1A" },
                    { momento: "Aclamación", id: "acua1A" }
            ] },
        { id: "a_cua_2", nombre: "2º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua2A" },
                    { momento: "Aclamación", id: "acua2A" }
            ] },
        { id: "a_cua_3", nombre: "3º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua3A" },
                    { momento: "Aclamación", id: "acua3A" }
            ] },
        { id: "a_cua_4", nombre: "4º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua4A" },
                    { momento: "Aclamación", id: "acua4A" }
            ] },
        { id: "a_cua_5", nombre: "5º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua5A" },
                    { momento: "Aclamación", id: "acua5A" }
            ] },

        // SEMANA SANTA / PASCUA
        { id: "a_ramos", nombre: "Domingo de Ramos",
            cantos: [
                    { momento: "Salmo", id: "ssem_ramosA" },
                    { momento: "Aclamación", id: "asem_ramosA" }
            ] },
        { id: "a_jueves", nombre: "Jueves Santo",
            cantos: [
                    { momento: "Salmo", id: "ssem_jueves" },
                    { momento: "Aclamación", id: "asem_jueves" }
            ] },
        { id: "a_viernes", nombre: "Viernes Santo",
            cantos: [
                    { momento: "Salmo", id: "ssem_viernes" },
                    { momento: "Aclamación", id: "asem_viernes" }
            ] },
        { id: "a_sabado", nombre: "Sábado de Gloria",
            cantos: [
                    { momento: "Pregón Pascual", id: "sec_pregon_pascual" },
                    { momento: "Salmo", id: "ssem_vigilia" },
                    { momento: "Aclamación", id: "asem_vigilia" }
            ] },
        { id: "a_pascua", nombre: "Domingo de Pascua",
            cantos: [
                    { momento: "Entrada", id: 10 },
                    { momento: "Aspersión", id: 113 },
                    { momento: "Gloria", id: 112 },
                    { momento: "Salmo", id: "ssem_pascuaA" },
                    { momento: "Secuencia", id: "sec_pascua" },
                    { momento: "Aleluya", id: 64 },
                    { momento: "Aclamación", id: "asem_pascuaA" },
                    { momento: "Ofertorio", id: 79 },
                    { momento: "Santo", id: 90 },
                    { momento: "Padre Nuestro", id: 114 },
                    { momento: "Cordero", id: 128 },
                    { momento: "Comunión", id: 172 },
                    { momento: "Reflexión", id: 170 },
                    { momento: "Final", id: 155 }
            ] },

        // TIEMPO PASCUAL
        { id: "a_pascua_2", nombre: "2º Domingo de Pascua - Domingo de la Misericordia", cantos: [10,113,112,{ momento: "Salmo", id: "spas2A" },64,{ momento: "Aclamación", id: "apas2A" },79,90,114,128,172,170,155] },
        { id: "a_pascua_3", nombre: "3º Domingo de Pascua", cantos: [10,173,112,{ momento: "Salmo", id: "spas3A" },64,{ momento: "Aclamación", id: "apas3A" },79,90,114,128,172,170,155] },
        { id: "a_pascua_4", nombre: "4º Domingo de Pascua", cantos: [10,173,112,{ momento: "Salmo", id: "spas4A" },64,{ momento: "Aclamación", id: "apas4A" },79,90,114,128,191,172,170,155] },
        { id: "a_pascua_5", nombre: "5º Domingo de Pascua", cantos: [10,173,112,{ momento: "Salmo", id: "spas5A" },64,{ momento: "Aclamación", id: "apas5A" },79,90,114,128,383,172,170,155] },
        { id: "a_pascua_6", nombre: "6º Domingo de Pascua", cantos: [10,173,112,{ momento: "Salmo", id: "spas6A" },64,{ momento: "Aclamación", id: "apas6A" },79,90,114,128,172,170,155] },
        { id: "a_pascua_7", nombre: "7º Domingo de Pascua - Ascensión del Señor", cantos: [10,173,112,{ momento: "Salmo", id: "ssol_ascension" },64,{ momento: "Aclamación", id: "asol_ascension" },79,90,114,128,172,170,155] },
        { id: "a_pentecostes", nombre: "Pentecostés", cantos: [263,173,112,{ momento: "Salmo", id: "ssol_pentecostes" },{ momento: "Secuencia", id: "sec_pentecostes" },64,{ momento: "Aclamación", id: "asol_pentecostes" },79,90,114,128,276,270,277] },*/

        // TIEMPO ORDINARIO (9–34)
        /*
        { id: "a_to_9", nombre: "9º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord9A" },{ momento: "Aclamación", id: "aord9A" }] },
        { id: "a_to_10", nombre: "10º Domingo del Tiempo Ordinario", cantos: [4,25,243,{ momento: "Salmo", id: "sord10A" },60,{ momento: "Aclamación", id: "aord10A" },397,391,100,122,144,133,239] },
        { id: "a_to_11", nombre: "11º Domingo del Tiempo Ordinario", cantos: [4,25,243,{ momento: "Salmo", id: "sord11A" },60,{ momento: "Aclamación", id: "aord11A" },397,391,100,122,151,339,239] },    
        { id: "a_to_12", nombre: "12º Domingo del Tiempo Ordinario", cantos: [4,25,243,{ momento: "Salmo", id: "sord12A" },60,{ momento: "Aclamación", id: "aord12A" },397,391,100,122,191,370,398,239] },
        { id: "a_to_13", nombre: "13º Domingo del Tiempo Ordinario", cantos: [4,399,25,243,{ momento: "Salmo", id: "sord13A" },402,{ momento: "Aclamación", id: "aord13A" },397,391,100,122,151,401,338,239,339] },
        { id: "a_to_14", nombre: "14º Domingo del Tiempo Ordinario", cantos: [4,25,243,{ momento: "Salmo", id: "sord14A" },60,{ momento: "Aclamación", id: "aord14A" },397,391,100,122,144,133,239] },
        { id: "a_to_15", nombre: "15º Domingo del Tiempo Ordinario", cantos: [4,25,243,{ momento: "Salmo", id: "sord15A" },402,{ momento: "Aclamación", id: "aord15A" },397,391,100,122,357,403,239] },
        { id: "a_to_16", nombre: "16º Domingo del Tiempo Ordinario", cantos: [19,25,243,{ momento: "Salmo", id: "sord16A" },402,{ momento: "Aclamación", id: "aord16A" },397,77,405,122,351,133,399] },
        { id: "a_to_17", nombre: "17º Domingo del Tiempo Ordinario", 
            cantos: [
                    { momento: "Entrada", id: 19 },
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord17A" },
                    { momento: "Aleluya", id: 402 },
                    { momento: "Aclamación", id: "aord17A" },
                    { momento: "Credo", id: 397 },
                    { momento: "Ofertorio", id: 77 },
                    { momento: "Santo", id: 405 },
                    { momento: "Cordero", id: 122 },
                    { momento: "Comunión", id: 147 },
                    { momento: "Reflexión", id: 142 },
                    { momento: "Final", id: 399 }
            ] },
        { id: "a_to_18", nombre: "18º Domingo del Tiempo Ordinario", 
            cantos: [
                { momento: "Entrada", id: 16 },
                { momento: "Piedad", id: 25 },
                { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord18A" },
                { momento: "Aleluya", id: 244 },
                    { momento: "Aclamación", id: "aord18A" },
                { momento: "Credo", id: 397 },
                { momento: "Ofertorio", id: 75 },
                { momento: "Santo", id: 405 },
                { momento: "Padre Nuestro", id: 124 },
                { momento: "Cordero", id: 121 },
                { momento: "Comunión", id: 135 },
                { momento: "Reflexión", id: 383 },
                { momento: "Final", id: 399 }
            ] },
        { id: "a_to_19", nombre: "19º Domingo del Tiempo Ordinario", 
         cantos: [
            { momento: "Entrada", id: 16 },
                { momento: "Piedad", id: 25 },
                { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord19A" },
                { momento: "Aleluya", id: 402 },
                    { momento: "Aclamación", id: "aord19A" },
                { momento: "Credo", id: 397 },
                { momento: "Ofertorio", id: 75 },
                { momento: "Santo", id: 405 },
                { momento: "Cordero", id: 121 },
                { momento: "Comunión", id: 151 },
                { momento: "Reflexión", id: 110 },
                { momento: "Final", id: 399 }
         ] },
        { id: "a_to_20", nombre: "20º Domingo del Tiempo Ordinario", 
            cantos: [
                { momento: "Entrada", id: 16 },
                { momento: "Piedad", id: 25 },
                { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord20A" },
                { momento: "Aleluya", id: 402 },
                    { momento: "Aclamación", id: "aord20A" },
                { momento: "Credo", id: 397 },
                { momento: "Ofertorio", id: 75 },
                { momento: "Santo", id: 405 },
                { momento: "Cordero", id: 121 },
                { momento: "Comunión", id: 151 },
                { momento: "Reflexión", id: 133 },
                { momento: "Final", id: 399 }
            ] },
        { id: "a_to_21", nombre: "21º Domingo del Tiempo Ordinario", cantos: [4,25,243,{ momento: "Salmo", id: "sord21A" },402,{ momento: "Aclamación", id: "aord21A" },79,405,121,144,342,133,240] },
        { id: "a_to_22", nombre: "22º Domingo del Tiempo Ordinario", cantos: [4,25,243,{ momento: "Salmo", id: "sord22A" },402,{ momento: "Aclamación", id: "aord22A" },75,405,121,151,338,240] },
        { id: "a_to_23", nombre: "23º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord23A" },{ momento: "Aclamación", id: "aord23A" }] },
        { id: "a_to_24", nombre: "24º Domingo del Tiempo Ordinario",
         cantos: [
                    { momento: "Entrada", id: 4},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord24A" },
                    { momento: "Aleluya", id: 65 },
                    { momento: "Aclamación", id: "aord24A" },
                    { momento: "Ofertorio", id: 78 },
                    { momento: "Santo", id: 108},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 121 },
                    { momento: "Comunión", id: 144 },
                    { momento: "Reflexión", id: 133 },
                    { momento: "Final", id: 413 }
            ] },
        { id: "a_to_25", nombre: "25º Domingo del Tiempo Ordinario",
         cantos: [
                    { momento: "Entrada", id: 4},
                    {momento: "Entronización de la Biblia", id: 417},
                    { momento: "Piedad - se omite", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord25A" },
                    { momento: "Aleluya", id: 244 },
                    { momento: "Aclamación", id: "aord25A" },
                    { momento: "Ofertorio", id: 78 },
                    { momento: "Santo", id: 108},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 121 },
                    { momento: "Comunión", id: 191 },
                    { momento: "Reflexión", id: 370 },
                    { momento: "Final", id: 416 }
            ] },
        { id: "a_to_26", nombre: "26º Domingo del Tiempo Ordinario", 
            cantos: [
                    { momento: "Entrada", id: 4},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord26A" },
                    { momento: "Aleluya", id: 244 },
                    { momento: "Aclamación", id: "aord26A" },
                    { momento: "Ofertorio", id: 78 },
                    { momento: "Santo", id: 108},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 121 },
                    { momento: "Comunión", id: 152 },
                    { momento: "Reflexión", id: 370 },
                    { momento: "Final", id: 416 }
            ] },
        { id: "a_to_27", nombre: "27º Domingo del Tiempo Ordinario",
         cantos: [
                    { momento: "Entrada", id: 4},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord27A" },
                    { momento: "Aleluya", id: 244 },
                    { momento: "Aclamación", id: "aord27A" },
                    { momento: "Ofertorio", id: 78 },
                    { momento: "Santo", id: 108},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 121 },
                    { momento: "Comunión", id: 357 },
                    { momento: "Reflexión", id: 403 },
                    { momento: "Final", id: 416 }
            ] },
        { id: "a_to_28", nombre: "28º Domingo del Tiempo Ordinario",
         cantos: [
                    { momento: "Entrada", id: 19},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord28A" },
                    { momento: "Aleluya", id: 244 },
                    { momento: "Aclamación", id: "aord28A" },
                    { momento: "Ofertorio", id: 76 },
                    { momento: "Santo", id: 90},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 121 },
                    { momento: "Comunión", id: 139 },
                    { momento: "Reflexión", id: 172 },
                    { momento: "Final", id: 10 }
            ] },
        { id: "a_to_29", nombre: "29º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord29A" },{ momento: "Aclamación", id: "aord29A" }] },
        { id: "a_to_30", nombre: "30º Domingo del Tiempo Ordinario",
             cantos: [
                    { momento: "Entrada", id: 19},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord30A" },
                    { momento: "Aleluya", id: 244 },
                    { momento: "Aclamación", id: "aord30A" },
                    { momento: "Ofertorio", id: 76 },
                    { momento: "Santo", id: 90},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 121 },
                    { momento: "Comunión", id: 139 },
                    { momento: "Reflexión", id: 419 },
                    { momento: "Final", id: 239 }
            ] },
        { id: "a_to_31", nombre: "31º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord31A" },{ momento: "Aclamación", id: "aord31A" }] },*/
        { id: "a_to_32", nombre: "32º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Entrada", id: 22},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord32A" },
                    { momento: "Aleluya", id: 244 },
                    { momento: "Aclamación", id: "aord32A" },
                    { momento: "Ofertorio", id: 78 },
                    { momento: "Santo", id: 88},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 122 },
                    { momento: "Comunión", id: 144 },
                    { momento: "Reflexión", id: 133 },
                    { momento: "Final", id: 302 }
            ] },
        { id: "a_to_33", nombre: "33º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Entrada", id: 22},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "sord33A" },
                    { momento: "Aleluya", id: 65 },
                    { momento: "Aclamación", id: "aord33A" },
                    { momento: "Ofertorio", id: 78 },
                    { momento: "Santo", id: 88},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 122 },
                    { momento: "Comunión", id: 383 },
                    { momento: "Reflexión", id: 133 },
                    { momento: "Final", id: 290 }
            ] },
        { id: "a_to_34", nombre: "34º Domingo del Tiempo Ordinario - Cristo Rey", 
            cantos: [
                    { momento: "Entrada", id: 9},
                    { momento: "Piedad", id: 31 },
                    { momento: "Gloria", id: 112 },
                    { momento: "Salmo", id: "sord34A" },
                    { momento: "Aleluya", id: 65 },
                    { momento: "Aclamación", id: "aord34A" },
                    { momento: "Ofertorio", id: 391 },
                    { momento: "Santo", id: 88},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 122 },
                    { momento: "Comunión", id: 426 },
                    { momento: "Reflexión", id: 404 },
                    { momento: "Final", id: 427 }
            ] },
        ],

    "Ciclo B": [
        { id: "b_adv_1", nombre: "1º Domingo de Adviento", 
            cantos: [
                    { momento: "Entrada", id: 325 },
                    { momento: "Corona de Adviento", id: 435 },
                    { momento: "Piedad", id: 32 },
                    { momento: "Salmo", id: "sadv1B" },
                    { momento: "Aleluya", id: 433 },
                    { momento: "Aclamación", id: "aadv1B" },
                    { momento: "Ofertorio", id: 85 },
                    { momento: "Santo", id: 431 },
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 432 },
                    { momento: "Comunión", id: 324 },
                    { momento: "Final", id: 334 }
            ] },
        { id: "b_adv_2", nombre: "2º Domingo de Adviento", 
            cantos: [
                    { momento: "Entrada", id: 325 },
                    { momento: "Corona de Adviento", id: 435 },
                    { momento: "Piedad", id: 32 },
                    //{ momento: "Acordes-Salmo", id: 451 },
                    { momento: "Salmo", id: "sadv2B" },
                    { momento: "Aleluya", id: 433 },
                    { momento: "Aclamación", id: "aadv2B" },
                    { momento: "Ofertorio", id: 85 },
                    { momento: "Santo", id: 431 },
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 432 },
                    { momento: "Comunión", id: 324 },
                    { momento: "Final", id: 334 }
            ] },
        { id: "b_adv_3", nombre: "3º Domingo de Adviento", 
            cantos: [
                    { momento: "Entrada", id: 325 },
                    { momento: "Corona de Adviento", id: 435 },
                    { momento: "Piedad", id: 32 },
                    //{ momento: "Acordes-Salmo", id: 441 },
                    { momento: "Salmo", id: "sadv3B" },
                    { momento: "Aleluya", id: 433 },
                    { momento: "Aclamación", id: "aadv3B" },
                    { momento: "Ofertorio", id: 85 },
                    { momento: "Santo", id: 431 },
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 432 },
                    { momento: "Comunión", id: 324 },
                    { momento: "Final", id: 334 }
            ] },
        { id: "b_adv_4", nombre: "4º Domingo de Adviento", 
            cantos: [
                    { momento: "Entrada", id: 325 },
                    { momento: "Corona de Adviento", id: 435 },
                    { momento: "Piedad", id: 32 },
                    { momento: "Salmo", id: "sadv4B" },
                    { momento: "Aleluya", id: 433 },
                    { momento: "Aclamación", id: "aadv4B" },
                    { momento: "Ofertorio", id: 85 },
                    { momento: "Santo", id: 431 },
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 432 },
                    { momento: "Comunión", id: 324 },
                    { momento: "Final", id: 334 }
            ] },

        // NAVIDAD
        { id: "b_sagrada_familia", nombre: "Sagrada Familia",
          cantos: [
                    { momento: "Entrada", id: 393 },
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 242 },
                    { momento: "Salmo", id: "snav1B" },
                    { momento: "Aleluya", id: 65 },
                    { momento: "Aclamación", id: "anav1B" },
                    { momento: "Ofertorio", id: 322 },
                    { momento: "Santo", id: 97 },
                    { momento: "Doxología", id: 101 },
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 128 },
                    { momento: "Comunión", id: 380 },
                    { momento: "Reflexión", id: 394 },
                    { momento: "Adoración al Niño Dios", id: 336 },
                    { momento: "Final", id: 466 },
                ] },
        { id: "b_bautismo", nombre: "Bautismo del Señor",
            cantos: [
                    { momento: "Salmo", id: "snav4B" },
                    { momento: "Aclamación", id: "anav4B" }
            ] },

        // TIEMPO ORDINARIO (1–8 antes de cuaresma aprox.)
        { id: "b_to_1", nombre: "1º Domingo del Tiempo Ordinario", cantos: [0] },
        { id: "b_to_2", nombre: "2º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord2B" },
                    { momento: "Aclamación", id: "aord2B" }
            ] },
        { id: "b_to_3", nombre: "3º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord3B" },
                    { momento: "Aclamación", id: "aord3B" }
            ] },
        { id: "b_to_4", nombre: "4º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord4B" },
                    { momento: "Aclamación", id: "aord4B" }
            ] },
        { id: "b_to_5", nombre: "5º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord5B" },
                    { momento: "Aclamación", id: "aord5B" }
            ] },
        { id: "b_to_6", nombre: "6º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord6B" },
                    { momento: "Aclamación", id: "aord6B" }
            ] },
        { id: "b_to_7", nombre: "7º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord7B" },
                    { momento: "Aclamación", id: "aord7B" }
            ] },
        { id: "b_to_8", nombre: "8º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord8B" },
                    { momento: "Aclamación", id: "aord8B" }
            ] },

        // CUARESMA
        { id: "b_cua_1", nombre: "1º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua1B" },
                    { momento: "Aclamación", id: "acua1B" }
            ] },
        { id: "b_cua_2", nombre: "2º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua2B" },
                    { momento: "Aclamación", id: "acua2B" }
            ] },
        { id: "b_cua_3", nombre: "3º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua3B" },
                    { momento: "Aclamación", id: "acua3B" }
            ] },
        { id: "b_cua_4", nombre: "4º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua4B" },
                    { momento: "Aclamación", id: "acua4B" }
            ] },
        { id: "b_cua_5", nombre: "5º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua5B" },
                    { momento: "Aclamación", id: "acua5B" }
            ] },

        { id: "b_ramos", nombre: "Domingo de Ramos",
            cantos: [
                    { momento: "Salmo", id: "ssem_ramosB" },
                    { momento: "Aclamación", id: "asem_ramosB" }
            ] },
        { id: "b_pascua", nombre: "Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "ssem_pascuaB" },
                    { momento: "Secuencia", id: "sec_pascua" },
                    { momento: "Aclamación", id: "asem_pascuaB" }
            ] },

        // TIEMPO PASCUAL
        { id: "b_pascua_2", nombre: "2º Domingo de Pascua - Domingo de la Misericordia",
            cantos: [
                    { momento: "Salmo", id: "spas2B" },
                    { momento: "Aclamación", id: "apas2B" }
            ] },
        { id: "b_pascua_3", nombre: "3º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas3B" },
                    { momento: "Aclamación", id: "apas3B" }
            ] },
        { id: "b_pascua_4", nombre: "4º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas4B" },
                    { momento: "Aclamación", id: "apas4B" }
            ] },
        { id: "b_pascua_5", nombre: "5º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas5B" },
                    { momento: "Aclamación", id: "apas5B" }
            ] },
        { id: "b_pascua_6", nombre: "6º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas6B" },
                    { momento: "Aclamación", id: "apas6B" }
            ] },
        { id: "b_pascua_7", nombre: "7º Domingo de Pascua - Ascensión del Señor",
            cantos: [
                    { momento: "Salmo", id: "ssol_ascension" },
                    { momento: "Aclamación", id: "asol_ascension" }
            ] },
        { id: "b_pentecostes", nombre: "Pentecostés",
            cantos: [
                    { momento: "Salmo", id: "ssol_pentecostes" },
                    { momento: "Secuencia", id: "sec_pentecostes" },
                    { momento: "Aclamación", id: "asol_pentecostes" }
            ] }

        // TIEMPO ORDINARIO (9–34)
        /*
        { id: "b_to_9", nombre: "9º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord9B" },{ momento: "Aclamación", id: "aord9B" }] },
        { id: "b_to_10", nombre: "10º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord10B" },{ momento: "Aclamación", id: "aord10B" }] },
        { id: "b_to_11", nombre: "11º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord11B" },{ momento: "Aclamación", id: "aord11B" }] },
        { id: "b_to_12", nombre: "12º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord12B" },{ momento: "Aclamación", id: "aord12B" }] },
        { id: "b_to_13", nombre: "13º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord13B" },{ momento: "Aclamación", id: "aord13B" }] },
        { id: "b_to_14", nombre: "14º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord14B" },{ momento: "Aclamación", id: "aord14B" }] },
        { id: "b_to_15", nombre: "15º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord15B" },{ momento: "Aclamación", id: "aord15B" }] },
        { id: "b_to_16", nombre: "16º Domingo del Tiempo Ordinario", cantos: [{ momento: "Salmo", id: "sord16B" },{ momento: "Aclamación", id: "aord16B" }] },*/,
        { id: "b_to_17", nombre: "17º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord17B" },
                    { momento: "Aclamación", id: "aord17B" }
            ] },
        { id: "b_to_18", nombre: "18º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord18B" },
                    { momento: "Aclamación", id: "aord18B" }
            ] },
        { id: "b_to_19", nombre: "19º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord19B" },
                    { momento: "Aclamación", id: "aord19B" }
            ] },
        { id: "b_to_20", nombre: "20º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord20B" },
                    { momento: "Aclamación", id: "aord20B" }
            ] },
        { id: "b_to_21", nombre: "21º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord21B" },
                    { momento: "Aclamación", id: "aord21B" }
            ] },
        { id: "b_to_22", nombre: "22º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord22B" },
                    { momento: "Aclamación", id: "aord22B" }
            ] },
        { id: "b_to_23", nombre: "23º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord23B" },
                    { momento: "Aclamación", id: "aord23B" }
            ] },
        { id: "b_to_24", nombre: "24º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord24B" },
                    { momento: "Aclamación", id: "aord24B" }
            ] },
        { id: "b_to_25", nombre: "25º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord25B" },
                    { momento: "Aclamación", id: "aord25B" }
            ] },
        { id: "b_to_26", nombre: "26º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord26B" },
                    { momento: "Aclamación", id: "aord26B" }
            ] },
        { id: "b_to_27", nombre: "27º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord27B" },
                    { momento: "Aclamación", id: "aord27B" }
            ] },
        { id: "b_to_28", nombre: "28º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord28B" },
                    { momento: "Aclamación", id: "aord28B" }
            ] },
        { id: "b_to_29", nombre: "29º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord29B" },
                    { momento: "Aclamación", id: "aord29B" }
            ] },
        { id: "b_to_30", nombre: "30º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord30B" },
                    { momento: "Aclamación", id: "aord30B" }
            ] },
        { id: "b_to_31", nombre: "31º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord31B" },
                    { momento: "Aclamación", id: "aord31B" }
            ] },
        { id: "b_to_32", nombre: "32º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord32B" },
                    { momento: "Aclamación", id: "aord32B" }
            ] },
        { id: "b_to_33", nombre: "33º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord33B" },
                    { momento: "Aclamación", id: "aord33B" }
            ] },
        { id: "b_to_34", nombre: "34º Domingo del Tiempo Ordinario - Cristo Rey",
            cantos: [
                    { momento: "Salmo", id: "sord34B" },
                    { momento: "Aclamación", id: "aord34B" }
            ] },
    ],

    "Ciclo C": [
        { id: "c_adv_1", nombre: "1º Domingo de Adviento",
            cantos: [
                    { momento: "Salmo", id: "sadv1C" },
                    { momento: "Aclamación", id: "aadv1C" }
            ] },
        { id: "c_adv_2", nombre: "2º Domingo de Adviento",
            cantos: [
                    { momento: "Salmo", id: "sadv2C" },
                    { momento: "Aclamación", id: "aadv2C" }
            ] },
        { id: "c_adv_3", nombre: "3º Domingo de Adviento",
            cantos: [
                    { momento: "Salmo", id: "sadv3C" },
                    { momento: "Aclamación", id: "aadv3C" }
            ] },
        { id: "c_adv_4", nombre: "4º Domingo de Adviento",
            cantos: [
                    { momento: "Salmo", id: "sadv4C" },
                    { momento: "Aclamación", id: "aadv4C" }
            ] },

        { id: "c_sagrada_familia", nombre: "Sagrada Familia",
            cantos: [
                    { momento: "Salmo", id: "snav1C" },
                    { momento: "Aclamación", id: "anav1C" }
            ] },
        { id: "c_bautismo", nombre: "Bautismo del Señor",
            cantos: [
                    { momento: "Salmo", id: "snav4C" },
                    { momento: "Aclamación", id: "anav4C" }
            ] },
        { id: "c_to_1", nombre: "1º Domingo del Tiempo Ordinario", cantos: [0] },
        { id: "c_to_2", nombre: "2º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord2C" },
                    { momento: "Aclamación", id: "aord2C" }
            ] },
        { id: "c_to_3", nombre: "3º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord3C" },
                    { momento: "Aclamación", id: "aord3C" }
            ] },
        { id: "c_to_4", nombre: "4º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord4C" },
                    { momento: "Aclamación", id: "aord4C" }
            ] },
        { id: "c_to_5", nombre: "5º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord5C" },
                    { momento: "Aclamación", id: "aord5C" }
            ] },
        { id: "c_to_6", nombre: "6º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord6C" },
                    { momento: "Aclamación", id: "aord6C" }
            ] },
        { id: "c_to_7", nombre: "7º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord7C" },
                    { momento: "Aclamación", id: "aord7C" }
            ] },
        { id: "c_to_8", nombre: "8º Domingo del Tiempo Ordinario",
            cantos: [
                    { momento: "Salmo", id: "sord8C" },
                    { momento: "Aclamación", id: "aord8C" }
            ] },
        ...Array.from({length: 26}, (_,i) => ({
            id: `c_to_${i+9}`,
            nombre: `${i+9}º Domingo del Tiempo Ordinario`,
            cantos: [
                    { momento: "Salmo", id: `sord${i+9}C` },
                    { momento: "Aclamación", id: `aord${i+9}C` }
            ]
        })),

        { id: "c_cua_1", nombre: "1º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua1C" },
                    { momento: "Aclamación", id: "acua1C" }
            ] },
        { id: "c_cua_2", nombre: "2º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua2C" },
                    { momento: "Aclamación", id: "acua2C" }
            ] },
        { id: "c_cua_3", nombre: "3º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua3C" },
                    { momento: "Aclamación", id: "acua3C" }
            ] },
        { id: "c_cua_4", nombre: "4º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua4C" },
                    { momento: "Aclamación", id: "acua4C" }
            ] },
        { id: "c_cua_5", nombre: "5º Domingo de Cuaresma",
            cantos: [
                    { momento: "Salmo", id: "scua5C" },
                    { momento: "Aclamación", id: "acua5C" }
            ] },

        { id: "c_ramos", nombre: "Domingo de Ramos",
            cantos: [
                    { momento: "Salmo", id: "ssem_ramosC" },
                    { momento: "Aclamación", id: "asem_ramosC" }
            ] },
        { id: "c_pascua", nombre: "Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "ssem_pascuaC" },
                    { momento: "Secuencia", id: "sec_pascua" },
                    { momento: "Aclamación", id: "asem_pascuaC" }
            ] },

        // TIEMPO PASCUAL
        { id: "c_pascua_2", nombre: "2º Domingo de Pascua - Domingo de la Misericordia",
            cantos: [
                    { momento: "Salmo", id: "spas2C" },
                    { momento: "Aclamación", id: "apas2C" }
            ] },
        { id: "c_pascua_3", nombre: "3º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas3C" },
                    { momento: "Aclamación", id: "apas3C" }
            ] },
        { id: "c_pascua_4", nombre: "4º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas4C" },
                    { momento: "Aclamación", id: "apas4C" }
            ] },
        { id: "c_pascua_5", nombre: "5º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas5C" },
                    { momento: "Aclamación", id: "apas5C" }
            ] },
        { id: "c_pascua_6", nombre: "6º Domingo de Pascua",
            cantos: [
                    { momento: "Salmo", id: "spas6C" },
                    { momento: "Aclamación", id: "apas6C" }
            ] },
        { id: "c_pascua_7", nombre: "7º Domingo de Pascua - Ascensión del Señor",
            cantos: [
                    { momento: "Salmo", id: "ssol_ascension" },
                    { momento: "Aclamación", id: "asol_ascension" }
            ] },
        { id: "c_pentecostes", nombre: "Pentecostés",
            cantos: [
                    { momento: "Salmo", id: "ssol_pentecostes" },
                    { momento: "Secuencia", id: "sec_pentecostes" },
                    { momento: "Aclamación", id: "asol_pentecostes" }
            ] }
    ],

    "Solemnidades": [
        { id: "sol_inmaculada", nombre: "Inmaculada Concepción", cantos: [19,{ momento: "Salmo", id: "ssol_inmaculada" },{ momento: "Aclamación", id: "asol_inmaculada" },2,5,4,20] },
        { id: "sol_guadalupe", nombre: "Nuestra Señora de Guadalupe",
            cantos: [
                    { momento: "Entrada", id: 292 },
                    { momento: "Piedad", id: 32 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "ssol_guadalupe" },
                    { momento: "Aleluya", id: 433 },
                    { momento: "Aclamación", id: "asol_guadalupe" },
                    { momento: "Ofertorio", id: 82 },
                    { momento: "Santo", id: 431 },
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 432 },
                    { momento: "Comunión", id: 280 },
                    { momento: "Final", id: 292 }
            ] },
        //{ id: "sol_navid_noche", nombre: "Navidad del Señor - Noche", cantos: [393,25,112,65,322,97,128,318,394,336,395,107] },
        { id: "sol_navid_noche", nombre: "Navidad del Señor - Noche", 
                    cantos: [
                    { momento: "Entrada", id: 393 },
                    { momento: "Calendas", id: 467 },
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 242 },
                    { momento: "Salmo", id: "ssol_navid_noche" },
                    { momento: "Aleluya", id: 65 },
                    { momento: "Aclamación", id: "asol_navid_noche" },
                    { momento: "Ofertorio", id: 322 },
                    { momento: "Santo", id: 97 },
                    { momento: "Doxología", id: 101 },
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 128 },
                    { momento: "Comunión", id: 318 },
                    { momento: "Reflexión", id: 394 },
                    { momento: "Adoración al Niño Dios", id: 336 },
                    { momento: "Final", id: 466 },
                ] },
        { id: "sol_navid_dia", nombre: "Navidad del Señor - Día", cantos: [393,25,112,{ momento: "Salmo", id: "ssol_navid_dia" },65,{ momento: "Aclamación", id: "asol_navid_dia" },322,97,128,318,394,336,395,107] },
        { id: "sol_maria_madre", nombre: "Santa María Madre de Dios",
            cantos: [
                    { momento: "Salmo", id: "ssol_maria_madre" },
                    { momento: "Aclamación", id: "asol_maria_madre" }
            ] },
        { id: "sol_epifania", nombre: "Epifanía del Señor",
            cantos: [
                    { momento: "Salmo", id: "ssol_epifania" },
                    { momento: "Aclamación", id: "asol_epifania" }
            ] },
        /*
        { id: "sol_san_jose", nombre: "San José",
            cantos: [
                    { momento: "Salmo", id: "ssol_san_jose" },
                    { momento: "Aclamación", id: "asol_san_jose" }
            ] },
        { id: "sol_anunciacion", nombre: "Anunciación del Señor",
            cantos: [
                    { momento: "Salmo", id: "ssol_anunciacion" },
                    { momento: "Aclamación", id: "asol_anunciacion" }
            ] },
        { id: "sol_sstrinidad", nombre: "Santísima Trinidad",
            cantos: [2,
                    { momento: "Salmo (Ciclo A)", id: "ssol_sstrinidadA" },
                    { momento: "Salmo (Ciclo B)", id: "ssol_sstrinidadB" },
                    { momento: "Salmo (Ciclo C)", id: "ssol_sstrinidadC" },
                    { momento: "Aclamación (Ciclo A)", id: "asol_sstrinidadA" },
                    { momento: "Aclamación (Ciclo B)", id: "asol_sstrinidadB" },
                    { momento: "Aclamación (Ciclo C)", id: "asol_sstrinidadC" }
                    9] },
        { id: "sol_corpus", nombre: "Corpus Christi",
            cantos: [
                    { momento: "Salmo (Ciclo A)", id: "ssol_corpusA" },
                    { momento: "Salmo (Ciclo B)", id: "ssol_corpusB" },
                    { momento: "Salmo (Ciclo C)", id: "ssol_corpusC" },
                    { momento: "Secuencia", id: "sec_corpus" },
                    { momento: "Aclamación (Ciclo A)", id: "asol_corpusA" },
                    { momento: "Aclamación (Ciclo B)", id: "asol_corpusB" },
                    { momento: "Aclamación (Ciclo C)", id: "asol_corpusC" }
            ] },
        { id: "sol_sagrado_corazon", nombre: "Sagrado Corazón de Jesús",
            cantos: [
                    { momento: "Salmo (Ciclo A)", id: "ssol_sagrado_corazonA" },
                    { momento: "Salmo (Ciclo B)", id: "ssol_sagrado_corazonB" },
                    { momento: "Salmo (Ciclo C)", id: "ssol_sagrado_corazonC" },
                    { momento: "Aclamación (Ciclo A)", id: "asol_sagrado_corazonA" },
                    { momento: "Aclamación (Ciclo B)", id: "asol_sagrado_corazonB" },
                    { momento: "Aclamación (Ciclo C)", id: "asol_sagrado_corazonC" }
            ] },
        { id: "sol_nacim_juanbautista", nombre: "Nacimiento de San Juan Bautista",
            cantos: [
                    { momento: "Salmo", id: "ssol_nacim_juanbautista" },
                    { momento: "Aclamación", id: "asol_nacim_juanbautista" }
            ] },
        { id: "sol_pedro_pablo", nombre: "San Pedro y San Pablo",
            cantos: [
                    { momento: "Salmo", id: "ssol_pedro_pablo" },
                    { momento: "Aclamación", id: "asol_pedro_pablo" }
            ] },
        { id: "sol_asuncion", nombre: "Asunción de la Virgen María",
            cantos: [
                    { momento: "Salmo", id: "ssol_asuncion" },
                    { momento: "Aclamación", id: "asol_asuncion" }
            ] },
        { id: "sol_dolores", nombre: "Nuestra Señora de los Dolores",
            cantos: [
                    { momento: "Secuencia", id: "sec_dolores" },
                    { momento: "Aclamación", id: "asol_dolores" }
            ] },
        { id: "sol_todos_santos", nombre: "Todos los Santos",
            cantos: [
                    { momento: "Entrada", id: 22},
                    { momento: "Piedad", id: 25 },
                    { momento: "Gloria", id: 243 },
                    { momento: "Salmo", id: "ssol_todos_santos" },
                    { momento: "Aleluya", id: 65 },
                    { momento: "Aclamación", id: "asol_todos_santos" },
                    { momento: "Ofertorio", id: 78 },
                    { momento: "Santo", id: 88},
                    { momento: "Padre Nuestro", id: 114},
                    { momento: "Cordero", id: 122 },
                    { momento: "Comunión", id: 154 },
                    { momento: "Reflexión", id: 133 },
                    { momento: "Final", id: 414 }
            ] },
        { id: "commem_fieles_difuntos", nombre: "Conmemoración de todos los Fieles Difuntos",
            cantos: [
                    { momento: "Salmo", id: "ssol_fieles_difuntos" },
                    { momento: "Aclamación", id: "asol_fieles_difuntos" }
            ] },*/
    ],
     "Eventos": [
        // EVENTOS
        /*{ id: "vocafest_semi_concierto", nombre: "VocaFest - Seminario mayor (16/05/2026)", cantos: [270,275,106,110,385,277,109,155,386] },
        { id: "vocafest_semi_adoracion", nombre: "Adoración - Seminario mayor (16/05/2026)", cantos: [344,387,383,339,388,367,379,136,270] },
        { id: "vig_pentecostes_hsanta", nombre: "Vigilia de Pentecostés - Motul - H.Santa (23/05/2026)", cantos: [137,389,390,343,339,136] },
        { id: "vig_pentecostes_anima", nombre: "Vigilia de Pentecostés - Motul - Animación (23/05/2026)", cantos: [270,275,106,1000,385,277,109] },
        {id: "fies_patronal_nssc", nombre: "Fiesta patronal NSSC", cantos: [293,173,112,65,64,82,90,128,183,303,316,312] },
        {id: "seminario_entrega_ministerios", nombre: "Seminario - Entrega de Ministerios (20/06/2026)", cantos: [4,25,60,179,391,100,122,143,383,133,198] },
        { 
            id: "toma_pe_rolando", 
            nombre: "Toma de Padre Rolando (19/08/2026)", 
            cantos: [
                { momento: "Entrada", id: 14 },
                { momento: "Piedad", id: 25 },
                { momento: "Gloria", id: 243 },
                { momento: "Aleluya", id: 244 },
                { momento: "Ofertorio", id: 75 },
                { momento: "Santo", id: 405 },
                { momento: "Cordero", id: 121 },
                { momento: "Comunión", id: 144 },
                { momento: "Reflexión", id: 383 },
                { momento: "Reflexión 2", id: 133 },
                { momento: "Final", id: 135 },
                { momento: "Final 2", id: 290 }
            ] },
        { id: "adoracion_asem_dio", nombre: "Adoración - Asamblea dioscesana de adolescentes (23/08/2026)", 
            cantos: [404,339,133] },
        { id: "misa_asem_dio", 
        nombre: "Misa - Asamblea dioscesana de adolescentes (23/08/2026)", 
        cantos: [
                { momento: "Entrada", id: 4 },
                { momento: "Piedad", id: 25 },
                { momento: "Gloria", id: 243 },
                { momento: "Aleluya", id: 402 },
                { momento: "Ofertorio", id: 79 },
                { momento: "Santo", id: 405 },
                { momento: "Cordero", id: 121 },
                { momento: "Comunión", id: 144 },
                { momento: "Reflexión", id: 342 },
                { momento: "Reflexión 2", id: 133 },
                { momento: "Final", id: 240, },
        ] },
        { id: "chichimila_hr_santa", nombre: "Chichimila - Hora Santa (5/09/2026)", 
            cantos: [142,338,200,390,379,343,404] },
        { id: "Chichimila_concierto", nombre: "Pastoral Juvenil Chichimila - Concierto (5/09/2026)",
            cantos: [239,410,106,411,385,277,407,111,413,109,386] },
        { id: "Aniversario_concierto", nombre: "Aniversario - Concierto (26/09/2026)",
            cantos: [
                { momento: "1.", id: 416 },
                { momento: "2.", id: 413 },
                { momento: "3.", id: 415 },
                { momento: "4. Jessica", id: 414 },
                { momento: "5.", id: 411 },
                { momento: "6.Andrea y Oliver", id: 1000 },
                { momento: "7. Kike", id: 110 },
                { momento: "8.", id: 104 },
                { momento: "9.", id: 111 },
                { momento: "10", id:106},
                { momento: "11.", id: 109 },
                { momento: "Extra", id: 386 },
            ] },
        { id: "confirmaciones_aem_2026", nombre: "Confirmaciones (AEM) (11/10/2026)",
            cantos: [
                { momento: "Entrada", id: 276 },
                { momento: "Piedad", id: 25 },
                { momento: "Gloria", id: 243 },
                { momento: "Aleluya", id: 244 },
                { momento: "Aspersión", id: 113 },
                { momento: "Unción con el Santo Crisma", id: 274 },
                { momento: "Ofertorio", id: 76 },
                { momento: "Santo", id: 90 },
                { momento: "Cordero", id: 121 },
                { momento: "Comunión", id: 139 },
                { momento: "Reflexión", id:389},
                { momento: "Final1", id: 270 },
                { momento: "Final2", id: 275 },
            ] },
        { id: "panaba_concierto", nombre: "Panabá - Concierto (17/10/2026)",
            cantos: [
                { momento: "1.", id: 416 },
                { momento: "2.", id: 413 },
                { momento: "3.", id: 111 },
                { momento: "4.", id: 414 },
                { momento: "5.", id: 106 },
                { momento: "6.", id: 275 },
                { momento: "7.", id: 280 },
                { momento: "8.", id: 110 },
                { momento: "9.", id: 368 },
                { momento: "10.", id: 385 },
                { momento: "11.", id: 277 },
                { momento: "12.", id: 411 },
                { momento: "13.", id: 109 },
                { momento: "14.", id: 386 },
            ] },
        { id: "panaba_hsanta", nombre: "Panabá - Hora Santa (17/10/2026)",
            cantos: [
                { momento: "8.", id: 370 },
                { momento: "1.", id: 142 },
                { momento: "2.", id: 367 },
                { momento: "3.", id: 354 },
                { momento: "4.", id: 360 },
                { momento: "5.", id: 390 },
                { momento: "6.", id: 198 },
                { momento: "7.", id: 404 },
                { momento: "9.", id: 174 },
            ] },
        { id: "boda", nombre: "Esquema de boda",
            cantos: [
                { momento: "Entrada", id: 6 },
                { momento: "Piedad", id: 24 },
                { momento: "Gloria", id: 38 },
                { momento: "Aleluya", id: 65 },
                { momento: "Ofertorio", id: 78 },
                { momento: "Santo", id: 108 },
                { momento: "Padre Nuestro", id: 114},
                { momento: "Cordero", id: 122 },
                { momento: "Comunión", id: 369 },
                { momento: "Reflexión", id: 133 },
                { momento: "A María", id: 302 },
                { momento: "Final1", id: 422, },
                { momento: "Final2", id: 420, },
                { momento: "Final3", id: 421, },
            ] },
         { id: "hsanta_santos", nombre: "Hora Santa (05/11/2026)",
            cantos: [
                { momento: "1. Entrada", id: 142 },
                { momento: "2. Sta. Isabel", id: 200 },
                { momento: "3. San Carlo Acutis", id: 384 },
                { momento: "4. San José Sanchez del Rio", id: 338 },
                { momento: "5. San JPII", id: 339 },
                { momento: "6. Reserva", id: 136 },
            ] },
        {id: "aniv_pe_rolando", 
            nombre: "Aniv. y Cumpleaños de Padre Rolando (06/11/2026)", 
            cantos: [
                { momento: "Entrada", id: 4 },
                { momento: "Piedad", id: 25 },
                { momento: "Gloria", id: 243 },
                { momento: "Aleluya", id: 244 },
                { momento: "Ofertorio", id: 78 },
                { momento: "Santo", id: 405 },
                { momento: "Cordero", id: 121 },
                { momento: "Comunión", id: 144 },
                { momento: "Reflexión", id: 383 },
                { momento: "Reflexión 2", id: 133 },
                { momento: "Final", id: 209 },
                { momento: "Final 2", id: 135 }
            ] },
        { id: "vcr_fest_concierto", nombre: "VCR Fest - Concierto (21/11/2026)",
            cantos: [
                { momento: "1. Ger - puente: Jess", id: 416 },
                { momento: "2. Jess y Lissie", id: 413 },
                { momento: "3. Jess", id: 111 },
                { momento: "4. Oliver, Ger, Jess", id: 414 },
                { momento: "5. todos", id: 106 },
                { momento: "6. Jess y Lissie", id: 275 },
                { momento: "7. Jess", id: 280 },
                { momento: "8. todos", id: 348 },
                { momento: "9. todos", id: 368 },
                { momento: "10. Lissie", id: 385 },
                { momento: "11. todos", id: 277 },
                { momento: "12. Jess", id: 411 },
                { momento: "13. Walace", id: 109 },
                { momento: "14. Jess", id: 386 },
            ] },*/
        { id: "boda_28_11_2026", nombre: "Boda (28/11/2026)",
            cantos: [
                { momento: "Entrada", id: 430 },
                { momento: "Piedad", id: 24 },
                { momento: "Gloria", id: 38 },
                { momento: "Aleluya", id: 65 },
                { momento: "Ofertorio", id: 76 },
                { momento: "Santo", id: 88 },
                { momento: "Cordero", id: 122 },
                { momento: "Comunión", id: 369 },
                { momento: "A María", id: 302 },
                { momento: "Final", id: 429 },
            ] },
     ],
};
