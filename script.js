// ==========================================
// 1. BASE DE DATOS DE PRODUCTOS
// ==========================================
const products = [
    // --- REFACCIONES AUTOMOTRICES ---
    {
        id: 1, isNew: true, title: "Amortiguadores Traseros Premium", category: "Refacciones", price: 1735.00,
        images: ["https://m.media-amazon.com/images/I/719V8uJDZRL._AC_SX522_.jpg", "https://m.media-amazon.com/images/I/71WowKq+Q4L._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/81yhninBk3L._AC_SX522_.jpg"],
        description: "Set de amortiguadores de gas de alta durabilidad para una conducción suave y segura."
    },
    {
        id: 2, isNew: false, title: "Filtro de Aceite Sintético", category: "Refacciones", price: 1358.00,
        images: ["https://m.media-amazon.com/images/I/61zZpX0P+kL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/719JoYRO8LL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71co+iJL4VL._AC_SX522_.jpg" ],
        description: "Filtro de alto rendimiento que atrapa hasta el 99% de las impurezas del motor."
    },
    {
        id: 3, isNew: true, title: "Balatas de Cerámica", category: "Refacciones", price: 6476.00,
        images: ["https://m.media-amazon.com/images/I/71ot4I1QXsL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71HMano9JwL._AC_SX522_.jpg"],
        description: "Frenado silencioso y con menor emisión de polvo. Ideal para manejo en ciudad."
    },
    {
        id: 4, isNew: false, title: "Batería de Gel 12V", category: "Refacciones", price: 6348.00,
        images: ["https://m.media-amazon.com/images/I/613o7DeQ-6L._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/61Cd+ieJ7UL._AC_SX522_.jpg" ,"https://m.media-amazon.com/images/I/712Rz8WdjUL._AC_SX522_.jpg"],
        description: "Batería libre de mantenimiento con tecnología de gel para mayor vida útil y rendimiento en climas extremos."
    },
    {
        id: 5, isNew: false, title: "Kit de Faros LED Luz Blanca", category: "Refacciones", price: 6987.00,
        images: ["https://m.media-amazon.com/images/I/71FwMAKGw4L._AC_SY300_SX300_QL70_ML2_.jpg" , "https://m.media-amazon.com/images/I/818uYsa2olL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71B3jVB0y3L._AC_SX522_.jpg"],
        description: "Iluminación de 8000 lúmenes con diseño de disipación de calor ultradelgado."
    },
    {
        id: 6, isNew: false, title: "Convertidor catalítico trasero", category: "Refacciones", price: 1442.00,
        images: ["https://m.media-amazon.com/images/I/71r2v4B9ZmL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71BnoTnBQ9L._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71NvU+36u1L._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71V-0iaGqzL._AC_SX522_.jpg"],
        description: "PHILTOP - Convertidor catalítico trasero compatible con Honda Acura, 2005-2008 Odyssey/Pilot 3.5L, 2003-2007 Accord 3.0L, 2004-2008 TL 3.2L, 2006-2011 Ridgeline 3.5L, 2003-20006 MDX 3.5 L"
    },
    {
        id: 7, isNew: false, title: "Antimpacto Delantera Aveo", category: "Refacciones", price: 783.00,
        images: ["https://www.mazautopartes.net/fotos/productos/164985-ANDCAE12.jpg"],
        description: "Antimpacto Delantera Aveo 2012 2013 2014 2015 2016 2017 Dmv 677"
    },
    {
        id: 8, isNew: false, title: "Espejo Corolla Croos", category: "Refacciones", price: 3581.00,
        images: ["https://www.mazautopartes.net/fotos/productos/eltcc22er.jpg"],
        description: "Espejo Corolla Croos 2022-2023 Elect P/Pint C/Direcc C/Sensor Punto Ciego C/Desemp 8 Pines 230908 Der"
    },
    {
        id: 9, isNew: false, title: "Garselay Kit de Gato Hidráulico para Auto", category: "Refacciones", price: 1442.00,
        images: ["https://m.media-amazon.com/images/I/61J+18FEX-L._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71a41rkYFvL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71CCKlORbiL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71ZKAJY9ShL._AC_SX522_.jpg"],
        description: "Garselay Kit de Gato Hidráulico para Auto - 3 Toneladas Gato Portátil para Auto - Kit de Gato Compacto para Automóvil para SUV, RV y MPV con Diseño de Trinquete Inteligente"
    },
    {
        id: 10, isNew: false, title: "Radiador Agua S/Aire", category: "Refacciones", price: 5687.00,
        images: ["https://www.mazautopartes.net/fotos/productos/CRNK0100.png"],
        description: "Radiador Agua S/Aire Std 380*370*22Mm T/Mecanico Chrysler / Dodge Atos 1.0L 2000 2004"
    },
    {
        id: 11, isNew: false, title: "Puerta Trasera Der (Color/Negro) Chevrolet Cruze 2010 2015", category: "Refacciones", price: 1751.00,
        images: ["https://www.mazautopartes.net/fotos/productos/CZNC1003.jpg"],
        description: "Puerta Trasera Der (Color/Negro) Chevrolet Cruze 2010 2015"
    },
    {
        id: 12, isNew: false, title: "Contra Chapa Cofre Wrangler 87-96 Revi", category: "Refacciones", price: 125.00,
        images: ["https://www.mazautopartes.net/fotos/productos/165951-55009343.jpg"],
        description: "Contra Chapa Cofre Wrangler 87-96 Revi"
    },
     {
        id: 13, isNew: false, title: "Defensa Delantera Taos 2021-2022-2023 Inf", category: "Refacciones", price: 125.00,
        images: ["https://www.mazautopartes.net/fotos/productos/ddvta21i.jpg"],
        description: "Defensa Delantera Taos 2021-2022-2023 Inf"
    }, {
        id: 14, isNew: false, title: "Cofre S/Hoyo (Color/Gris)", category: "Refacciones", price: 1300.00,
        images: ["https://www.mazautopartes.net/fotos/productos/CCJP0510.jpg"],
        description: "Cofre S/Hoyo (Color/Gris) 3-4-5Ptas Peugeot Pg-207 Compact 2008 2012"
    }, {
        id: 15, isNew: false, title: "Bomba De Frenos S/Deposito", category: "Refacciones", price: 125.00,
        images: ["https://www.mazautopartes.net/fotos/productos/bfnc0110.jpg"],
        description: "Bomba De Frenos S/Deposito 20.64Mm (C-3 09-12/Pick-Up 99-04) Chevrolet Chevy 1.6L 2001 2003"
    },

    // --- ELECTRÃ“NICA ---
    {
        id: 16, isNew: true, title: "Audífonos Inalámbricos Minimal", category: "Electrónica", price: 999.00,
        images: ["https://m.media-amazon.com/images/I/61XQQPIo2cL._AC_SY679_.jpg" , "https://m.media-amazon.com/images/I/71+8Sf57C3L._AC_SY679_.jpg" , "https://m.media-amazon.com/images/I/61v+nEtx31L._AC_SY679_.jpg"],
        description: "Cancelación de ruido activa, batería de 30 horas y diseño en aluminio pulido."
    },
    {
        id: 17, isNew: false, title: "Smartwatch Deportivo V2", category: "Electrónica", price: 1500.00,
        images: ["https://m.media-amazon.com/images/I/61BG7aYMZEL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/614pAKkequL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/61qRWT+M+VL._AC_SX522_.jpg" ,"https://m.media-amazon.com/images/I/61dhz9ZKpKL._AC_SX522_.jpg"],
        description: "Caja de acero inoxidable, GPS integrado y resistencia al agua hasta 50 metros."
    },
    {
        id: 18, isNew: true, title: "Teclado Mecánico Elegante", category: "Electrónica", price: 2199.00,
        images: ["https://m.media-amazon.com/images/I/61mB8mL33pL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71eMryluCJL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/61GleNTVFOL._AC_SX522_.jpg"],
        description: "Switches silenciosos, retroiluminación blanca sutil y chasis de aleación de magnesio."
    },
    {
        id: 19, isNew: false, title: "Monitor 4K Profesional", category: "Electrónica", price: 8534.00,
        images: ["https://m.media-amazon.com/images/I/91dkLCfM8dL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/712-CXJj6oL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71PpaJoDtQL._AC_SX522_.jpg"],
        description: "Pantalla sin bordes de 27 pulgadas, calibración de color de fábrica y soporte ergonómico ajustable."
    },
    {
        id: 20, isNew: false, title: "Altavoz Bluetooth Portátil", category: "Electrónica", price: 800.00,
        images: ["https://m.media-amazon.com/images/I/71wOrl8wEwL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/71DD1+YAhVL._AC_SX522_.jpg" , "https://m.media-amazon.com/images/I/61HT5x6yFxL._AC_SX522_.jpg"],
        description: "Sonido envolvente de 360 grados recubierto en tela premium acústicamente transparente."
    },
    {
        id: 21, isNew: true, title: "Laptop UltraBook 14\"", category: "Electrónica", price: 18500.00,
        images: [
            "https://m.media-amazon.com/images/I/61FeIMM0IzL._AC_SX522_.jpg", 
            "https://m.media-amazon.com/images/I/419JUSLGdEL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51exQzEQL-L._AC_SX522_.jpg"
        ],
        description: "Procesador de última generación, 16GB de RAM y chasis de aluminio ultraligero. Ideal para productividad en movimiento."
    },
    {
        id: 22, isNew: false, title: "Tablet Pro 11 Pulgadas", category: "Electrónica", price: 12999.00,
        images: [
            "https://m.media-amazon.com/images/I/51QVZuG0pPL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61IETNNVrTL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61QG1RQWeSL._AC_SX522_.jpg"
        ],
        description: "Pantalla Liquid Retina, soporte para lápiz óptico y potencia suficiente para reemplazar tu computadora portátil."
    },
    {
        id: 23, isNew: true, title: "Cámara Mirrorless 4K", category: "Electrónica", price: 24500.00,
        images: [
            "https://m.media-amazon.com/images/I/71BaBwNek-L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51RGb1UxjxL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61nII2mmN3L._AC_SX522_.jpg"
        ],
        description: "Sensor Full-Frame de 24MP, autoenfoque ocular híbrido y grabación de video 4K sin recortes."
    },
    {
        id: 24, isNew: false, title: "Consola de Videojuegos Next-Gen", category: "Electrónica", price: 11499.00,
        images: [
            "https://m.media-amazon.com/images/I/61T96vhkSaL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/512ns-m46zL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61KjRXKitML._AC_SX522_.jpg"
        ],
        description: "Experimenta tiempos de carga ultrarrápidos con SSD de alta velocidad y gráficos inmersivos con Ray Tracing."
    },
    {
        id: 25, isNew: true, title: "Drone con Cámara 8K", category: "Electrónica", price: 28900.00,
        images: [
            "https://m.media-amazon.com/images/I/61e6Yj4KUFL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81QOy7EfClL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71tG02IXj4L._AC_SX522_.jpg"
        ],
        description: "Detección de obstáculos omnidireccional, 45 minutos de vuelo y captura de video de grado cinematográfico."
    },
    {
        id: 26, isNew: false, title: "Barra de Sonido Dolby Atmos", category: "Electrónica", price: 6500.00,
        images: [
            "https://m.media-amazon.com/images/I/717SxgtZp7L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71UNa3Z5XfL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61rUNMDZAfL._AC_SX522_.jpg"
        ],
        description: "Sistema 5.1.2 canales con subwoofer inalámbrico. Transforma tu sala en una sala de cine."
    },
    {
        id: 27, isNew: true, title: "Visor de Realidad Virtual", category: "Electrónica", price: 8999.00,
        images: [
            "https://m.media-amazon.com/images/I/61WXF7wg36L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71ecc8dzEKL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/716GCfOUnWL._AC_SX522_.jpg"
        ],
        description: "Completamente inalámbrico, resolución 4K por ojo y seguimiento de manos preciso sin necesidad de PC."
    },
    {
        id: 28, isNew: false, title: "Disco Duro Externo 2TB SSD", category: "Electrónica", price: 3200.00,
        images: [
            "https://m.media-amazon.com/images/I/71DI8ShgwTL._AC_SY300_SX300_QL70_ML2_.jpg",
            "https://m.media-amazon.com/images/I/81oBNpgdIiL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/715sRloO7tL._AC_SX522_.jpg"
        ],
        description: "Velocidades de lectura de hasta 1050 MB/s, carcasa resistente a caídas y encriptación por hardware."
    },
    {
        id: 29, isNew: false, title: "Micrófono de Condensador USB", category: "Electrónica", price: 2100.00,
        images: [
            "https://m.media-amazon.com/images/I/71wJBecMrBL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61e7CRpiLYL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/812Zp8Gk-fL._AC_SX522_.jpg"
        ],
        description: "Patrón polar cardioide, salida de auriculares sin latencia y soporte de escritorio ajustable. Perfecto para podcasts y streaming."
    },
    {
        id: 30, isNew: true, title: "Router Wi-Fi 6 Mesh (Pack de 2)", category: "Electrónica", price: 4800.00,
        images: [
            "https://m.media-amazon.com/images/I/51l-NoasOSL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/616Mx0zXpQL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61F066UqaOL._AC_SX522_.jpg"
        ],
        description: "Elimina zonas muertas. Cobertura de hasta 400 metros cuadrados y soporte para más de 100 dispositivos conectados."
    },

    // --- HOGAR ---
    {
        id: 31, isNew: false, title: "Lámpara de Escritorio LED", category: "Hogar", price: 1200.00,
        images: ["https://m.media-amazon.com/images/I/61ForvYNpnL._AC_SX679_.jpg" , "https://m.media-amazon.com/images/I/71arG4FzoQL._AC_SX679_.jpg" , "https://m.media-amazon.com/images/I/718S49LzIEL._AC_SX679_.jpg" , "https://m.media-amazon.com/images/I/71oQ8vknmBL._AC_SX679_.jpg"],
        description: "Iluminación cálida regulable con control táctil. Líneas sobrias y limpias."
    },
    {
        id: 32, isNew: true, title: "Purificador de Aire Silencioso", category: "Hogar", price: 1999.00,
        images: ["https://m.media-amazon.com/images/I/71t-9BTIg9L._AC_SY879_.jpg" , "https://m.media-amazon.com/images/I/7176A9IqNZL._AC_SX679_.jpg" , "https://m.media-amazon.com/images/I/714IzGtWarL._AC_SX679_.jpg"],
        description: "Filtro HEPA H13, neutraliza el 99.9% de partículas con un diseño cilíndrico discreto."
    },
    {
        id: 33, isNew: true, title: "Cafetera Espresso Manual", category: "Hogar", price: 3599.00,
        images: ["https://m.media-amazon.com/images/I/61USO6Qu13L._AC_SX679_.jpg" , "https://m.media-amazon.com/images/I/61odsiu5TML._AC_SX679_.jpg" , "https://m.media-amazon.com/images/I/712kgdHs7AL._AC_SX679_.jpg"],
        description: "Extracción a 15 bares, acabados en acero mate y portafiltros profesional."
    },
    {
        id: 34, isNew: false, title: "Set de Cuchillos de Chef", category: "Hogar", price: 1735.00,
        images: [
            "https://m.media-amazon.com/images/I/61KvOlGJtpL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61d9943pyBL._AC_SX522_.jpg"
        ],
        description: "Acero al carbono japonés forjado en una sola pieza, equilibrio perfecto y corte de precisión."
    },
    {
        id: 35, isNew: false, title: "Silla de Oficina Ergonómica", category: "Hogar", price: 2399.00,
        images: [
            "https://m.media-amazon.com/images/I/618VKnbRzNL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71VbneMxi4L._AC_SX522_.jpg"
        ],
        description: "Soporte lumbar dinámico, malla transpirable negra y estructura de aluminio."
    },
    // --- MÁS PRODUCTOS DE HOGAR ---
    {
        id: 36, isNew: true, title: "Aspiradora Robot Inteligente", category: "Hogar", price: 4500.00,
        images: [
            "https://m.media-amazon.com/images/I/61LywBn8yEL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61ZoQLgTwML._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/81b31A6n7uL._AC_SX679_.jpg"
        ],
        description: "Navegación LiDAR, mapeo inteligente y base de auto-vaciado. Ideal para mantener tus pisos impecables sin el más mínimo esfuerzo."
    },
    {
        id: 37, isNew: false, title: "Juego de Sábanas de Bambú Premium", category: "Hogar", price: 1250.00,
        images: [
            "https://m.media-amazon.com/images/I/61X6rZ0jESL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61MhLA9luIL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61Vj5Pn0hpL._AC_SX679_.jpg",
        ],
        description: "Hilos ultrasuaves, tejido termorregulador y propiedades antibacterianas. Disfruta de un descanso profundo con la máxima frescura."
    },
    {
        id: 38, isNew: false, title: "Sartén de Hierro Fundido", category: "Hogar", price: 850.00,
        images: [
            "https://m.media-amazon.com/images/I/81BtWwI+YcL._AC_SY300_SX300_QL70_ML2_.jpg",
            "https://m.media-amazon.com/images/I/81wjlfUv0gL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/8139eXRd1hL._AC_SX679_.jpg",
        ],
        description: "Retención de calor excepcional y distribución uniforme. Perfecto para sellar cortes de carne o preparar guisos a fuego lento."
    },
    {
        id: 39, isNew: true, title: "Espejo Circular con Luz LED", category: "Hogar", price: 1800.00,
        images: [
            "https://m.media-amazon.com/images/I/71ry0NYuj4L._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/617EnuWyTDL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71AThRUvGDL._AC_SX679_.jpg",

        ],
        description: "Diseño minimalista sin marco con intensidad de luz cálida/fría ajustable y sistema antiniebla. El toque moderno que tu baño necesita."
    },
    {
        id: 40, isNew: false, title: "Maceta de Cerámica Nórdica", category: "Hogar", price: 450.00,
        images: [
            "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&q=80&w=800",
            
        ],
        description: "Acabado mate artesanal con un elegante soporte de madera natural. Aporta calidez y vida a cualquier rincón de tu hogar."
    },
    {
        id: 41, isNew: true, title: "Difusor de Aceites Esenciales", category: "Hogar", price: 650.00,
        images: [
            "https://m.media-amazon.com/images/I/61-XbYObVuL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61pculXHmcL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71-KgoURw9L._AC_SX679_.jpg",

        ],
        description: "Humidificador ultrasónico silencioso con anillo de iluminación ambiental y temporizador. Crea una atmósfera relajante en segundos."
    },
    {
        id: 42, isNew: false, title: "Set de Toallas de Algodón Egipcio", category: "Hogar", price: 1100.00,
        images: [
            "https://m.media-amazon.com/images/I/81lt+zMiNLL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71oUwvZ0vQL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/81hQngCzCJL._AC_SX679_.jpg"
        ],
        description: "Alta capacidad de absorción, tejido de 600 gramos y suavidad inigualable. Transforma tu baño en una experiencia de spa."
    },
    {
        id: 43, isNew: true, title: "Escritorio Ajustable Automático", category: "Hogar", price: 6500.00,
        images: [
            "https://m.media-amazon.com/images/I/61truWgjEXL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71vOffS9tAL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61W0-KyEhUL._AC_SX679_.jpg"

        ],
        description: "Superficie de bambú sólido y sistema de elevación motorizado con memoria de altura. Mejora tu postura y productividad en el trabajo."
    },
    {
        id: 44, isNew: false, title: "Licuadora de Grado Profesional", category: "Hogar", price: 3200.00,
        images: [
            "https://m.media-amazon.com/images/I/71gw04cbBXL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/81Sw3xQwiyL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71rJPLl+Q3L._AC_SX679_.jpg"
        ],
        description: "Motor de 1500W y cuchillas de acero inoxidable endurecido. Tritura hielo y prepara batidos sedosos al instante con control táctil."
    },
    {
        id: 45, isNew: false, title: "Reloj de Pared Minimalista", category: "Hogar", price: 550.00,
        images: [
            "https://m.media-amazon.com/images/I/61ahC8Zc3SL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61Te6olGXBL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71TuKtdmw3L._AC_SX679_.jpg"
        ],
        description: "Movimiento continuo y silencioso (sin el molesto tic-tac), marco de metal cepillado y diseño limpio para espacios contemporáneos."
    },
    {
        id: 46, isNew: true, title: "UGREEN Compresor de Aire Portátil 150PSI", category: "Refacciones", price: 736.94,
        images: [
            "https://m.media-amazon.com/images/I/51ieuGvHX2L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51ieuGvHX2L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51ieuGvHX2L._AC_SX522_.jpg"
        ],
        description: "Compresor de aire portátil inalámbrico con batería recargable, pantalla LED digital y apagado automático. Alcanza 150PSI para inflar neumáticos de auto, bicicleta y balones."
    },
    {
        id: 47, isNew: false, title: "PUBAMALL Cubierta Impermeable para Motocicleta", category: "Refacciones", price: 399.00,
        images: [
            "https://m.media-amazon.com/images/I/51691XoA48L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51691XoA48L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51691XoA48L._AC_SX522_.jpg"
        ],
        description: "Cubierta impermeable para motocicleta con costuras reforzadas. Protege contra polvo, lluvia, sol y escombros. Ajuste universal para la mayoría de las motos."
    },
    {
        id: 48, isNew: true, title: "NEWKIBOU Parasol para Parabrisas Plegable UPF 50+", category: "Refacciones", price: 289.00,
        images: [
            "https://m.media-amazon.com/images/I/7139pT4lqTS._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/7139pT4lqTS._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/7139pT4lqTS._AC_SX522_.jpg"
        ],
        description: "Parasol plegable UPF 50+ para parabrisas de auto. Con bolsa de almacenamiento, apto para SUV, sedanes y camionetas. Reduce el calor interior drásticamente."
    },
    {
        id: 49, isNew: false, title: "Glade Gel Car Aromatizante para Auto", category: "Refacciones", price: 89.00,
        images: [
            "https://m.media-amazon.com/images/I/61rzq6ah2ZL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61rzq6ah2ZL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61rzq6ah2ZL._AC_SX522_.jpg"
        ],
        description: "Aromatizante en gel para auto con tecnología TrueScent. Elimina malos olores y refresca tu espacio hasta por 30 días. Aroma Campo de Lavanda."
    },
    {
        id: 50, isNew: true, title: "VEKENSEE Cubierta para Auto Impermeable Lona", category: "Refacciones", price: 549.00,
        images: [
            "https://m.media-amazon.com/images/I/61dNMmlu6OL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61dNMmlu6OL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61dNMmlu6OL._AC_SX522_.jpg"
        ],
        description: "Cubierta para auto impermeable de lona Oxford 210D. Protege contra lluvia, polvo y rayos UV. Universal para sedanes y hatchbacks."
    },
    {
        id: 51, isNew: false, title: "EIGYO Parasol para Auto 140x78cm Universal", category: "Refacciones", price: 199.00,
        images: [
            "https://m.media-amazon.com/images/I/71C4VBAymHL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71C4VBAymHL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71C4VBAymHL._AC_SX522_.jpg"
        ],
        description: "Parasol universal 140x78cm con aislamiento térmico. Fabricado con burbuja de aluminio para reflejar el calor y proteger el interior del vehículo."
    },
    {
        id: 52, isNew: true, title: "AKASENKO Parasol Parabrisas Coche UV", category: "Refacciones", price: 249.00,
        images: [
            "https://m.media-amazon.com/images/I/71i9RqXsVqL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71i9RqXsVqL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71i9RqXsVqL._AC_SX522_.jpg"
        ],
        description: "Parasol plegable con protección UV para parabrisas de coche. Diseño tipo acordeón con almacenamiento fácil. Reduce la temperatura y protege el tablero."
    },
    {
        id: 53, isNew: false, title: "VEKENSEE Funda para Moto Impermeable 210D", category: "Refacciones", price: 349.00,
        images: [
            "https://m.media-amazon.com/images/I/61UHiUBZ5xL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61UHiUBZ5xL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61UHiUBZ5xL._AC_SX522_.jpg"
        ],
        description: "Funda para motocicleta de tela Oxford 210D resistente al viento. Impermeable y con costuras termoselladas. Protege tu moto del clima y el polvo."
    },
    {
        id: 54, isNew: true, title: "AstroAI Bomba de Aire Inalámbrica Bicicleta", category: "Refacciones", price: 449.00,
        images: [
            "https://m.media-amazon.com/images/I/71i5rHR6yEL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71i5rHR6yEL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71i5rHR6yEL._AC_SX522_.jpg"
        ],
        description: "Bomba de aire inalámbrica portátil con batería integrada. Pantalla digital LED, múltiples boquillas para auto, bicicleta y balones. Apagado automático."
    },
    {
        id: 55, isNew: false, title: "ANNA TOSANI Funda de Coche Impermeable Exterior", category: "Refacciones", price: 429.00,
        images: [
            "https://m.media-amazon.com/images/I/61cpYtIwnLL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61cpYtIwnLL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61cpYtIwnLL._AC_SX522_.jpg"
        ],
        description: "Funda para coche impermeable 530x200x150cm de lona Oxford. Protección total contra lluvia, polvo, sol y nieve. Ideal para exteriores."
    },
    {
        id: 56, isNew: true, title: "Juego Destornilladores Precisión 115 en 1", category: "Refacciones", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/71HcKSnNGYL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71HcKSnNGYL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71HcKSnNGYL._AC_SX522_.jpg"
        ],
        description: "Kit de 115 destornilladores de precisión con maletín organizador. Ideal para reparación de electrónica, celulares, laptops, gafas y relojes."
    },
    {
        id: 57, isNew: false, title: "YOKNETIG Funda de Cuero para Volante Coche", category: "Refacciones", price: 259.00,
        images: [
            "https://m.media-amazon.com/images/I/51t07cm80AL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51t07cm80AL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51t07cm80AL._AC_SX522_.jpg"
        ],
        description: "Funda de cuero microfibra para volante, transpirable y antideslizante. Mejora el agarre y la comodidad al conducir. Universal para la mayoría de autos."
    },
    {
        id: 58, isNew: true, title: "AstroAI B8 Arrancador de Batería Coche", category: "Refacciones", price: 1899.00,
        images: [
            "https://m.media-amazon.com/images/I/81fR5kxBqTL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81fR5kxBqTL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81fR5kxBqTL._AC_SX522_.jpg"
        ],
        description: "Arrancador de batería 12V con compresor de aire y luz LED. 5 en 1: carga dispositivos USB, infla neumáticos y arranca el motor en segundos."
    },
    {
        id: 59, isNew: false, title: "KOZFULE Arrancador Batería 12V + Compresor", category: "Refacciones", price: 1599.00,
        images: [
            "https://m.media-amazon.com/images/I/71wRG1gXy3L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71wRG1gXy3L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71wRG1gXy3L._AC_SX522_.jpg"
        ],
        description: "Arrancador portátil 12V con compresor de aire integrado. Iluminación LED, 5 en 1: arranque, inflado, carga USB, linterna y emergencia."
    },
    {
        id: 60, isNew: true, title: "Meguiar&#x27;s Gold Class Champú para Auto 1.8L", category: "Refacciones", price: 249.00,
        images: [
            "https://m.media-amazon.com/images/I/81HCN2EyH2L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81HCN2EyH2L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81HCN2EyH2L._AC_SX522_.jpg"
        ],
        description: "Champú y acondicionador para lavado de auto Gold Class. Fórmula suave que limpia profundamente sin eliminar la cera. Espuma abundante para un brillo espectacular."
    },
    {
        id: 61, isNew: false, title: "Chemical Guys Jabón Espumoso Lavado Coches", category: "Refacciones", price: 329.00,
        images: [
            "https://m.media-amazon.com/images/I/611ZmeSQ3zL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/611ZmeSQ3zL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/611ZmeSQ3zL._AC_SX522_.jpg"
        ],
        description: "Jabón espumoso para lavado de coches con aroma a caramelo. Produce espuma espesa para un lavado de alto brillo. Seguro para pintura y capas cerámicas."
    },
    {
        id: 62, isNew: true, title: "Armor All Protector Vinil Plástico Caucho", category: "Refacciones", price: 169.00,
        images: [
            "https://m.media-amazon.com/images/I/71jAuFxf5JL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71jAuFxf5JL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71jAuFxf5JL._AC_SX522_.jpg"
        ],
        description: "Protector en spray para vinil, plástico y caucho. Protección UV que ayuda a conservar el color y previene grietas. Ideal para tableros y molduras."
    },
    {
        id: 63, isNew: false, title: "Rain-X Tratamiento Antilluvia 103ml", category: "Refacciones", price: 129.00,
        images: [
            "https://m.media-amazon.com/images/I/41paCa6EhfS._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41paCa6EhfS._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41paCa6EhfS._AC_SX522_.jpg"
        ],
        description: "Tratamiento antilluvia original que hace que el agua se deslice sobre el parabrisas. Mejora la visibilidad en lluvia. Fácil aplicación de solo 1 minuto."
    },
    {
        id: 64, isNew: true, title: "Castrol Edge 5W-30 Aceite Motor 5QT", category: "Refacciones", price: 899.00,
        images: [
            "https://m.media-amazon.com/images/I/618lHxFf46L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/618lHxFf46L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/618lHxFf46L._AC_SX522_.jpg"
        ],
        description: "Aceite de motor sintético completo 5W-30. Tecnología de moléculas de titanio para máxima resistencia y protección del motor contra el desgaste."
    },
    {
        id: 65, isNew: false, title: "Mobil 1 5W-30 Aceite Motor Sintético 5QT", category: "Refacciones", price: 849.00,
        images: [
            "https://m.media-amazon.com/images/I/61XkrUHeBJL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61XkrUHeBJL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61XkrUHeBJL._AC_SX522_.jpg"
        ],
        description: "Aceite de motor sintético de alto rendimiento 5W-30. Excelente protección contra depósitos y desgaste para máxima potencia del motor."
    },
    {
        id: 66, isNew: true, title: "Amazon Fire TV Stick HD Control Remoto Alexa", category: "Electrónica", price: 299.00,
        images: [
            "https://m.media-amazon.com/images/I/71XBDktYJZL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71XBDktYJZL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71XBDktYJZL._AC_SX522_.jpg"
        ],
        description: "Fire TV Stick HD con control remoto por voz Alexa que recibe alimentación a través de la televisión. Acceso a Netflix, Prime Video, Disney+ y más."
    },
    {
        id: 67, isNew: false, title: "Amazon Fire TV Stick 4K Wi-Fi 6 Dolby Vision", category: "Electrónica", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/71CUFwO0FuL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71CUFwO0FuL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71CUFwO0FuL._AC_SX522_.jpg"
        ],
        description: "Fire TV Stick 4K compatible con Wi-Fi 6, Dolby Vision y Dolby Atmos. Transmite en 4K ultra HD con calidad de sonido envolvente."
    },
    {
        id: 68, isNew: true, title: "Amazon Echo Pop Bocina Alexa Pequeña", category: "Electrónica", price: 599.00,
        images: [
            "https://m.media-amazon.com/images/I/61V5FRUgX8L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61V5FRUgX8L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61V5FRUgX8L._AC_SX522_.jpg"
        ],
        description: "Bocina Alexa Echo Pop modelo más reciente. Sonido vibrante, diseño compacto y elegante. Ideal para recámaras, comedores y oficinas."
    },
    {
        id: 69, isNew: false, title: "Xiaomi Redmi Buds 6 Play Audífonos Bluetooth", category: "Electrónica", price: 199.00,
        images: [
            "https://m.media-amazon.com/images/I/613gJ8g29aL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/613gJ8g29aL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/613gJ8g29aL._AC_SX522_.jpg"
        ],
        description: "Audífonos inalámbricos con batería de hasta 36 horas, driver de 10mm y 5 ecualizadores. Reducción de ruido AI para llamadas claras."
    },
    {
        id: 70, isNew: true, title: "UGREEN Power Bank 10000mAh Inalámbrico PD 20W", category: "Electrónica", price: 664.05,
        images: [
            "https://m.media-amazon.com/images/I/51vN5HSukQL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51vN5HSukQL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51vN5HSukQL._AC_SX522_.jpg"
        ],
        description: "Batería externa magnética con carga inalámbrica y USB-C PD 20W. Power Bank portátil ultra delgado compatible con iPhone y Android."
    },
    {
        id: 71, isNew: false, title: "UGREEN 30W GAN Cargador Tipo C 3 Puertos", category: "Electrónica", price: 234.99,
        images: [
            "https://m.media-amazon.com/images/I/61M5mkvTeTL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61M5mkvTeTL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61M5mkvTeTL._AC_SX522_.jpg"
        ],
        description: "Cargador USB-C GAN 30W con 3 puertos (2C+1A). Carga rápida compacta compatible con Galaxy S26/S25, iPhone 17, iPad y más."
    },
    {
        id: 72, isNew: true, title: "INIU Power Bank 20000mAh 22.5W Carga Rápida", category: "Electrónica", price: 569.99,
        images: [
            "https://m.media-amazon.com/images/I/71KAJRSe5kL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71KAJRSe5kL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71KAJRSe5kL._AC_SX522_.jpg"
        ],
        description: "Power Bank ultra delgado 20000mAh con cable USB-C integrado. Carga rápida 22.5W, apto para vuelos y viajes. Pantalla LED de batería."
    },
    {
        id: 73, isNew: false, title: "INIU Power Bank 10000mAh Pequeño 22.5W", category: "Electrónica", price: 314.99,
        images: [
            "https://m.media-amazon.com/images/I/61iN3zfSzhL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61iN3zfSzhL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61iN3zfSzhL._AC_SX522_.jpg"
        ],
        description: "Batería externa compacta 10000mAh con carga rápida 22.5W. Soporte integrado, pantalla LED y entrada USB-C. Ideal para uso diario."
    },
    {
        id: 74, isNew: true, title: "Amazon Kindle 16GB Ligero y Compacto", category: "Electrónica", price: 1749.00,
        images: [
            "https://m.media-amazon.com/images/I/61BG7aYMZEL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61BG7aYMZEL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61BG7aYMZEL._AC_SX522_.jpg"
        ],
        description: "Kindle 16GB modelo más reciente con pantalla sin reflejos. El Kindle más ligero y compacto con cambios de página más rápidos."
    },
    {
        id: 75, isNew: false, title: "UGREEN Cable USB C a Lightning MFi Trenzado", category: "Electrónica", price: 277.96,
        images: [
            "https://m.media-amazon.com/images/I/71P3BNLSSxL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71P3BNLSSxL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71P3BNLSSxL._AC_SX522_.jpg"
        ],
        description: "Cable USB-C a Lightning de nylon trenzado con certificación MFi. Carga rápida y sincronización para iPhone 14, 13, 12 y más."
    },
    {
        id: 76, isNew: true, title: "Apple AirPods 4 Audio Espacial Bluetooth", category: "Electrónica", price: 2199.00,
        images: [
            "https://m.media-amazon.com/images/I/41IcucOVbcL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41IcucOVbcL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41IcucOVbcL._AC_SX522_.jpg"
        ],
        description: "AirPods 4 con audio espacial personalizado, Bluetooth y resistencia al polvo, agua y sudor. Sonido inmersivo y ajuste cómodo."
    },
    {
        id: 77, isNew: false, title: "Amazon Echo Dot Bocina Alexa Sonido Vibrante", category: "Electrónica", price: 849.00,
        images: [
            "https://m.media-amazon.com/images/I/61l6NdcbuqL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61l6NdcbuqL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61l6NdcbuqL._AC_SX522_.jpg"
        ],
        description: "Echo Dot modelo más reciente: bocina Alexa con sonido vibrante. Ideal para recámaras, comedores y oficinas. Controla dispositivos inteligentes."
    },
    {
        id: 78, isNew: true, title: "Sony WH-CH520 Audífonos Inalámbricos 50hrs", category: "Electrónica", price: 664.00,
        images: [
            "https://m.media-amazon.com/images/I/41ETuD2aZRL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41ETuD2aZRL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41ETuD2aZRL._AC_SX522_.jpg"
        ],
        description: "Audífonos on-ear inalámbricos con hasta 50 horas de batería. Sonido de alta calidad, plegables y ligeros. Versión nacional con micrófono."
    },
    {
        id: 79, isNew: false, title: "UGREEN Mouse Inalámbrico 2.4GHz Ergonómico", category: "Electrónica", price: 178.00,
        images: [
            "https://m.media-amazon.com/images/I/61CxRkYlEOL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61CxRkYlEOL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61CxRkYlEOL._AC_SX522_.jpg"
        ],
        description: "Mouse inalámbrico 2.4GHz con receptor USB, 6 botones y hasta 4K dpi. Ergonómico, silencioso y compatible con PC, Mac, Linux."
    },
    {
        id: 80, isNew: true, title: "UGREEN Nexode 100W Cargador GAN 4 Puertos", category: "Electrónica", price: 553.84,
        images: [
            "https://m.media-amazon.com/images/I/518UDlJ7vYL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/518UDlJ7vYL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/518UDlJ7vYL._AC_SX522_.jpg"
        ],
        description: "Cargador USB-C GAN 100W con 4 puertos PD3.1. Carga rápida para iPhone 17, Galaxy S26, MacBook, iPad y más. Tecnología GaN compacta."
    },
    {
        id: 81, isNew: false, title: "TP-Link Deco WiFi Mesh AC1900 2-Pack", category: "Electrónica", price: 1489.00,
        images: [
            "https://m.media-amazon.com/images/I/81wH2vHCx4L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81wH2vHCx4L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81wH2vHCx4L._AC_SX522_.jpg"
        ],
        description: "Sistema WiFi mesh para todo el hogar AC1900 con 3 puertos gigabit. Cobertura completa sin zonas muertas. Compatible con todos los Deco."
    },
    {
        id: 82, isNew: true, title: "Amazon Fire TV Stick 4K Max Wi-Fi 6E", category: "Electrónica", price: 999.00,
        images: [
            "https://m.media-amazon.com/images/I/71B0drJ9K2L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71B0drJ9K2L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71B0drJ9K2L._AC_SX522_.jpg"
        ],
        description: "Fire TV Stick 4K Max compatible con Wi-Fi 6E, fondo ambiental y control remoto por voz Alexa. Streaming 4K ultra rápido."
    },
    {
        id: 83, isNew: false, title: "UGREEN Cargador 45W Tipo C GAN Portátil", category: "Electrónica", price: 244.00,
        images: [
            "https://m.media-amazon.com/images/I/41xlfXqdqRL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41xlfXqdqRL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/41xlfXqdqRL._AC_SX522_.jpg"
        ],
        description: "Cargador GAN 45W PD USB-C rápido para Galaxy S25, iPhone 17, Pixel 9, iPad Air. Compacto y portátil para viajes."
    },
    {
        id: 84, isNew: true, title: "Fujifilm INSTAX Mini Película Cámaras 20pz", category: "Electrónica", price: 430.00,
        images: [
            "https://m.media-amazon.com/images/I/61dgEk4GNlL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61dgEk4GNlL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61dgEk4GNlL._AC_SX522_.jpg"
        ],
        description: "Película INSTAX Mini instant para todas las cámaras Mini Instax. Formato de tarjeta clásico con calidad Fujifilm. Pack de 20 fotos."
    },
    {
        id: 85, isNew: false, title: "Blink Outdoor 4 Cámara Seguridad Inalámbrica", category: "Electrónica", price: 649.00,
        images: [
            "https://m.media-amazon.com/images/I/416zLue0pwL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/416zLue0pwL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/416zLue0pwL._AC_SX522_.jpg"
        ],
        description: "Cámara de seguridad inalámbrica con batería de 2 años. Video HD, visión nocturna y detección de movimiento. Incluye Sync Module Core."
    },
    {
        id: 86, isNew: true, title: "Pinol Original Limpiador Multiusos Pino 5.1L", category: "Hogar", price: 89.00,
        images: [
            "https://m.media-amazon.com/images/I/51cqPQUFOHL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51cqPQUFOHL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/51cqPQUFOHL._AC_SX522_.jpg"
        ],
        description: "Limpiador multiusos desinfectante original con aroma a pino. Fórmula concentrada que limpia, desinfecta y deja frescura por todo el hogar."
    },
    {
        id: 87, isNew: false, title: "Fabuloso Limpiador Lavanda Antiviral 4L", category: "Hogar", price: 69.00,
        images: [
            "https://m.media-amazon.com/images/I/71h1c2O8WFL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71h1c2O8WFL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71h1c2O8WFL._AC_SX522_.jpg"
        ],
        description: "Limpiador multiusos líquido Frescura Activa Lavanda. Antiviral y antibacterial que brinda protección completa para tu hogar."
    },
    {
        id: 88, isNew: true, title: "Fabuloso Limpiador Limón Refrescante 5L", category: "Hogar", price: 79.00,
        images: [
            "https://m.media-amazon.com/images/I/71R5aTIKjxL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71R5aTIKjxL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71R5aTIKjxL._AC_SX522_.jpg"
        ],
        description: "Limpiador multiusos con fragancia de limón refrescante. Protección antiviral y antibacterial con fragancia concentrada intensa."
    },
    {
        id: 89, isNew: false, title: "Ziploc Bolsas Herméticas para Sandwich 100pz", category: "Hogar", price: 129.00,
        images: [
            "https://m.media-amazon.com/images/I/61vJA6fFqvL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61vJA6fFqvL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61vJA6fFqvL._AC_SX522_.jpg"
        ],
        description: "Bolsas herméticas Ziploc para sandwich con cierre fácil. Mantienen los alimentos frescos por más tiempo. 100 bolsas de tamaño mediano."
    },
    {
        id: 90, isNew: true, title: "Owala FreeSip Botella Acero Inoxidable 40oz", category: "Hogar", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/311JdFvhtVL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/311JdFvhtVL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/311JdFvhtVL._AC_SX522_.jpg"
        ],
        description: "Botella de acero inoxidable aislada con popote y tapa FreeSip. Libre de BPA, ideal para viajes y deportes. Mantiene la temperatura por horas."
    },
    {
        id: 91, isNew: false, title: "Dreamlab Sábanas Microfibra 1800 Matrimonial", category: "Hogar", price: 379.00,
        images: [
            "https://m.media-amazon.com/images/I/61MRK6drnbL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61MRK6drnbL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61MRK6drnbL._AC_SX522_.jpg"
        ],
        description: "Juego de sábanas de microfibra de lujo Premier 1800. Doble cepillado para suavidad extrema. Incluye sábana ajustable, plana y 2 fundas."
    },
    {
        id: 92, isNew: true, title: "ESQUIMAL Protector de Colchón Impermeable", category: "Hogar", price: 349.00,
        images: [
            "https://m.media-amazon.com/images/I/61XBcPFPciL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61XBcPFPciL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61XBcPFPciL._AC_SX522_.jpg"
        ],
        description: "Protector de colchón 100% impermeable, hipoalergénico y transpirable. Suave y silencioso, protege contra ácaros y derrames."
    },
    {
        id: 93, isNew: false, title: "Cloralex Blanqueador Rendidor 3.7L", category: "Hogar", price: 49.00,
        images: [
            "https://m.media-amazon.com/images/I/711QaZxFLkL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/711QaZxFLkL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/711QaZxFLkL._AC_SX522_.jpg"
        ],
        description: "Blanqueador concentrado Cloralex Rendidor. Desinfecta, blanquea y elimina manchas en ropa y superficies. Fórmula de alto rendimiento."
    },
    {
        id: 94, isNew: true, title: "Harpic Pastillas Acuáticas Azules 5pz", category: "Hogar", price: 79.00,
        images: [
            "https://m.media-amazon.com/images/I/71ec1ZdgPHL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71ec1ZdgPHL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71ec1ZdgPHL._AC_SX522_.jpg"
        ],
        description: "Pastillas acuáticas Harpic para tanque de baño. Limpieza y frescura automática con cada descarga. Fórmula anti-calcárea."
    },
    {
        id: 95, isNew: false, title: "Glade Aromatizante Automático 70 Días", category: "Hogar", price: 149.00,
        images: [
            "https://m.media-amazon.com/images/I/61wF8nqfBPL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61wF8nqfBPL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61wF8nqfBPL._AC_SX522_.jpg"
        ],
        description: "Aromatizante automático en aerosol con fragancia Elegancia de Ámbar y Madera. Frescura programable para tu hogar durante 70 días."
    },
    {
        id: 96, isNew: true, title: "Fabuloso Limpiador Lavanda 6.2L Antiviral", category: "Hogar", price: 99.00,
        images: [
            "https://m.media-amazon.com/images/I/71dm0jAaO6L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71dm0jAaO6L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71dm0jAaO6L._AC_SX522_.jpg"
        ],
        description: "Limpiador multiusos Frescura Activa Lavanda 6.2 litros. Antiviral y antibacterial con fragancia duradera para toda la casa."
    },
    {
        id: 97, isNew: false, title: "SELECTSHOP Báscula Cocina Digital LCD", category: "Hogar", price: 199.00,
        images: [
            "https://m.media-amazon.com/images/I/71hQlRg1QLL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71hQlRg1QLL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71hQlRg1QLL._AC_SX522_.jpg"
        ],
        description: "Báscula de cocina digital con pantalla LCD precisa. Base plástica portátil con medición en gramos, kilogramos, libras y onzas."
    },
    {
        id: 98, isNew: true, title: "MXCOCO Espumador de Leche Eléctrico 6 en 1", category: "Hogar", price: 299.00,
        images: [
            "https://m.media-amazon.com/images/I/61iFirxZ4BL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61iFirxZ4BL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61iFirxZ4BL._AC_SX522_.jpg"
        ],
        description: "Agitador de leche 6 en 1 con base de soporte y 3 cabezales de acero inoxidable. 3 velocidades para espumar, mezclar y batir."
    },
    {
        id: 99, isNew: false, title: "TAURUS Hervidor Eléctrico Cristal 1.8L LED", category: "Hogar", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/81iXkCcjFWL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81iXkCcjFWL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/81iXkCcjFWL._AC_SX522_.jpg"
        ],
        description: "Hervidor eléctrico de cristal 1.8L con luz LED y apagado automático. Tetera rápida de 1000W con jarra inalámbrica."
    },
    {
        id: 100, isNew: true, title: "Eureka Blaze NES210 Aspiradora Stick 3 en 1", category: "Hogar", price: 1199.00,
        images: [
            "https://m.media-amazon.com/images/I/31BeWkxxRJL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/31BeWkxxRJL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/31BeWkxxRJL._AC_SX522_.jpg"
        ],
        description: "Aspiradora stick 3 en 1 liviana y potente. Ideal para pisos duros y alfombras. Convierte en aspiradora de mano para mayor versatilidad."
    },
    {
        id: 101, isNew: false, title: "SELECTSHOP Set 50 Ganchos Metálicos Terciopelo", category: "Hogar", price: 179.00,
        images: [
            "https://m.media-amazon.com/images/I/71GZqyiLsuL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71GZqyiLsuL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71GZqyiLsuL._AC_SX522_.jpg"
        ],
        description: "Set de 50 ganchos metálicos cubiertos con terciopelo negro. Perchas de alta calidad resistentes y delgadas para ahorrar espacio en el clóset."
    },
    {
        id: 102, isNew: true, title: "T-FAL Juego Sartenes Easy Cook Efecto Piedra", category: "Hogar", price: 1299.00,
        images: [
            "https://m.media-amazon.com/images/I/71J0cdekJQL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71J0cdekJQL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71J0cdekJQL._AC_SX522_.jpg"
        ],
        description: "Juego de sartenes con cubierta antiadherente efecto piedra, indicador de calor thermo-señal y base de difusión para cocción uniforme."
    },
    {
        id: 103, isNew: false, title: "EasyWare Contenedores VIDRIO Herméticos Jumbo", category: "Hogar", price: 399.00,
        images: [
            "https://m.media-amazon.com/images/I/71VUHBDUhWL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71VUHBDUhWL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71VUHBDUhWL._AC_SX522_.jpg"
        ],
        description: "Contenedores de vidrio para alimentos con tapas herméticas a prueba de fugas. Aptos para horno, microondas y refrigerador. Diseño apilable."
    },
    {
        id: 104, isNew: true, title: "RagaBasics Set 50 Ganchos Terciopelo 360Â°", category: "Hogar", price: 189.00,
        images: [
            "https://m.media-amazon.com/images/I/61Ml0FDoVML._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61Ml0FDoVML._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61Ml0FDoVML._AC_SX522_.jpg"
        ],
        description: "Set de 50 ganchos metálicos cubiertos con terciopelo y rotación 360Â°. Perchas de alta calidad para trajes, vestidos y abrigos."
    },
    {
        id: 105, isNew: false, title: "SELECTSHOP Guantes Nitrilo Negro 200pz", category: "Hogar", price: 249.00,
        images: [
            "https://m.media-amazon.com/images/I/61IYuNHbXgL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61IYuNHbXgL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61IYuNHbXgL._AC_SX522_.jpg"
        ],
        description: "200 guantes de nitrilo/vinil de alta calidad color negro. Sin látex, sin polvo, ambidiestros y desechables. Ajuste perfecto para limpieza y cocina."
    },
    // ==========================================
    // NUEVOS PRODUCTOS REALES DE AMAZON MX
    // ==========================================
    // --- REFACCIONES AUTOMOTRICES (20 nuevos) ---
    {
        id: 106, isNew: true, title: "NOCO Boost GB40 Arrancador Batería 1000A", category: "Refacciones", price: 2239.00,
        images: [
            "https://m.media-amazon.com/images/I/71aF7GY0cEL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71aF7GY0cEL._AC_SL1500_.jpg",
                "https://m.media-amazon.com/images/I/71hJgp07X1L._AC_SL1500_.jpg"
        ],
        description: "Arrancador portátil de litio 1000A con tecnología UltraSafe. Arranca baterías descargadas en segundos. Power Bank USB-C y linterna LED integrada."
    },
    {
        id: 107, isNew: true, title: "Bosch ICON Limpiaparabrisas 26A+16A Juego 2", category: "Refacciones", price: 821.00,
        images: [
            "https://m.media-amazon.com/images/I/71Wm2aTYp5L._AC_SY879_.jpg",
            "https://m.media-amazon.com/images/I/71Wm2aTYp5L._AC_SY879_.jpg",
                "https://m.media-amazon.com/images/I/71HR+6MMShL._AC_SX522_.jpg"
        ],
        description: "Limpiaparabrisas Bosch ICON 26A+16A (juego 2). Goma dual FX, duran hasta 40% más. Diseño de haz con conector blindado."
    },
    {
        id: 108, isNew: true, title: "AstroAI L7 Compresor Aire Portátil 150PSI", category: "Refacciones", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/714fKYTM8TL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71dkGXG7nzL._AC_SL1500_.jpg",
                "https://m.media-amazon.com/images/I/714fKYTM8TL._AC_SL1500_.jpg"
        ],
        description: "Inflador inalámbrico 150PSI con batería 4000mAh, pantalla digital y apagado automático. Infla hasta 8 neumáticos por carga."
    },
    {
        id: 109, isNew: false, title: "Meguiar's Air Re-Fresher Olor Auto Nuevo", category: "Refacciones", price: 139.00,
        images: [
            "https://m.media-amazon.com/images/I/71+zPCQiUUL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61e8KZmFcdL._AC_SL1500_.jpg",
                "https://m.media-amazon.com/images/I/71+zPCQiUUL._AC_SL1500_.jpg"
        ],
        description: "Eliminador de olores y ambientador para auto. Fragancia Black Chrome. Elimina malos olores de forma permanente a nivel molecular."
    },
    {
        id: 110, isNew: false, title: "VEKENSEE Cubierta Coche Impermeable", category: "Refacciones", price: 599.00,
        images: [
            "https://m.media-amazon.com/images/I/51h8ZEUevWL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/51h8ZEUevWL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/51h8ZEUevWL._AC_SL1500_.jpg"
        ],
        description: "Funda para auto impermeable 210D con tiras reflectantes y cremallera. Protege contra polvo, lluvia y rayos UV."
    },
    {
        id: 111, isNew: true, title: "Bosch Set Puntas y Brocas 103 Piezas", category: "Refacciones", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/71ht0tz6LlL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71ht0tz6LlL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71ht0tz6LlL._AC_SL1500_.jpg"
        ],
        description: "Set 103 piezas con puntas de precisión, brocas y adaptadores. Ideal para taladros eléctricos y trabajos de bricolaje."
    },
    {
        id: 112, isNew: false, title: "Castrol Edge 5W-30 Aceite Sintético 5L", category: "Refacciones", price: 649.00,
        images: [
            "https://m.media-amazon.com/images/I/618lHxFf46L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/618lHxFf46L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/618lHxFf46L._AC_SL1500_.jpg"
        ],
        description: "Aceite motor sintético 5W-30 con tecnología Fluid Titanium. Reduce fricción y protege el motor en condiciones extremas."
    },
    {
        id: 113, isNew: true, title: "NGK Bujías Iridium IX DPR8EIX-9 Pack 4", category: "Refacciones", price: 399.00,
        images: [
            "https://m.media-amazon.com/images/I/813JDxf+NJL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/813JDxf+NJL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/813JDxf+NJL._AC_SL1500_.jpg"
        ],
        description: "Bujías de iridio NGK Iridium IX DPR8EIX-9. Mayor durabilidad y rendimiento de encendido para motores de combustión."
    },
    {
        id: 114, isNew: false, title: "A-Premium Bobina Encendido Aveo Chevy 1.6L", category: "Refacciones", price: 459.00,
        images: [
            "https://m.media-amazon.com/images/I/71lrUGqAD1L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71lrUGqAD1L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71lrUGqAD1L._AC_SL1500_.jpg"
        ],
        description: "Bobina de encendido compatible con Chevrolet Aveo/Forenza 2004-2008 y Chevy 2003-2012. 1.6L y 2.0L."
    },
    {
        id: 115, isNew: false, title: "JDMSPEED Cables Bujía Silicona 8.5mm", category: "Refacciones", price: 289.00,
        images: [
            "https://m.media-amazon.com/images/I/71ietv35rTL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71ietv35rTL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71ietv35rTL._AC_SL1500_.jpg"
        ],
        description: "Set cables bujía 8.5mm silicona compatible con Jetta A4 Derby Golf y bobina en línea. Alto rendimiento."
    },
    {
        id: 116, isNew: true, title: "Gates Kit Distribución Bomba Agua Aveo", category: "Refacciones", price: 2199.00,
        images: [
            "https://m.media-amazon.com/images/I/719EwHW48+S._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/719EwHW48+S._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/719EwHW48+S._AC_SL1500_.jpg"
        ],
        description: "Kit de distribución con bomba de agua compatible con Chevrolet Aveo 2004-2011 y Pontiac Wave. Incluye correa, bomba y tensores."
    },
    {
        id: 117, isNew: false, title: "Liqui Moly Limpiador Catalizador 300ml", category: "Refacciones", price: 279.00,
        images: [
            "https://m.media-amazon.com/images/I/813tmDoTJvS._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/813tmDoTJvS._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/813tmDoTJvS._AC_SL1500_.jpg"
        ],
        description: "Limpiador de catalizador y sistema de escape. Elimina depósitos y mejora el flujo de gases. 300ml."
    },
    {
        id: 118, isNew: false, title: "WD-40 Aceite Multiusos 170g", category: "Refacciones", price: 99.00,
        images: [
            "https://m.media-amazon.com/images/I/518jThm5ABL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/518jThm5ABL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/518jThm5ABL._AC_SL1500_.jpg"
        ],
        description: "WD-40 Multiusos con flexi tapa. Lubrica, penetra, desplaza humedad y protege contra la corrosión. 170g."
    },
    {
        id: 119, isNew: false, title: "ROSHFRANS Anticongelante Refrigerante 3.785L", category: "Refacciones", price: 199.00,
        images: [
            "https://m.media-amazon.com/images/I/71lyOzBumiL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71lyOzBumiL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71N8p0HxR5L._AC_SL1500_.jpg"
        ],
        description: "Anticongelante refrigerante 3.785L listo para usar. Protege el motor contra congelamiento y sobrecalentamiento."
    },
    {
        id: 120, isNew: true, title: "Meguiar's Gold Class Champú Auto 1.8L", category: "Refacciones", price: 299.00,
        images: [
            "https://m.media-amazon.com/images/I/81HCN2EyH2L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81HCN2EyH2L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81HCN2EyH2L._AC_SL1500_.jpg"
        ],
        description: "Champú y acondicionador para lavar auto. Espuma rica y lubricante que elimina suciedad sin dañar la cera."
    },
    {
        id: 121, isNew: false, title: "A-Premium Bujías Iridium Platinum Pack 4", category: "Refacciones", price: 449.00,
        images: [
            "https://m.media-amazon.com/images/I/71WXqxT5j-L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61I5p0HxR5L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61I5p0HxR5L._AC_SL1500_.jpg"
        ],
        description: "Bujías Iridium Platinum compatible con Equinox, Malibu, Cruze 1.4L 1.5L 1.6L. Paquete de 4."
    },
    {
        id: 122, isNew: false, title: "Kit Manguera Limpiaparabrisas 4m+12 Conectores", category: "Refacciones", price: 179.00,
        images: [
            "https://m.media-amazon.com/images/I/41gQmLOMeeL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/41gQmLOMeeL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/41gQmLOMeeL._AC_SL1500_.jpg"
        ],
        description: "Kit de manguera de 4 metros para limpiaparabrisas con 12 conectores tipo T, I, Y. Universal para la mayoría de coches."
    },
    {
        id: 123, isNew: true, title: "Juego Destornilladores Precisión 115 en 1", category: "Refacciones", price: 329.00,
        images: [
            "https://m.media-amazon.com/images/I/71WA87oMjbL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71WA87oMjbL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71WA87oMjbL._AC_SL1500_.jpg"
        ],
        description: "Kit 115 en 1 con puntas de precisión para electrónica, teléfonos, relojes y mantenimiento automotriz. Incluye mango antideslizante."
    },
    {
        id: 124, isNew: false, title: "A-Premium Kit Cadena Distribución Colorado", category: "Refacciones", price: 1599.00,
        images: [
            "https://m.media-amazon.com/images/I/71hlNKKoYTL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71y5iAxs83L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61NjdISWyeL._AC_SX522_.jpg"
        ],
        description: "Kit de cadena distribución compatible con Chevrolet Colorado GMC Canyon 2007-2012 Hummer H3T. 10 piezas."
    },
    {
        id: 125, isNew: false, title: "ROSHFRANS Líquido Frenos DOT4 950ml", category: "Refacciones", price: 139.00,
        images: [
            "https://m.media-amazon.com/images/I/61eZboruRwL._AC_SY300_SX300_QL70_ML2_.jpg",
            "https://m.media-amazon.com/images/I/61E-UGZBl2L._AC_SX522_.jpg",
            ""
        ],
        description: "Líquido de frenos DOT4 950ml. Alto punto de ebullición para frenado seguro. Compatible con sistemas de frenos hidráulicos."
    },
    // --- ELECTRÓNICA (20 nuevos) ---
    {
        id: 126, isNew: true, title: "Amazon Echo Show 5 Pantalla Inteligente 3ra Gen", category: "Electrónica", price: 1299.00,
        images: [
            "https://m.media-amazon.com/images/I/81pKuygsQaL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81pKuygsQaL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81pKuygsQaL._AC_SL1500_.jpg"
        ],
        description: "Pantalla inteligente de 5.5\" con Alexa, cámara 2MP, sonido mejorado y graves profundos. Ideal para videollamadas y control del hogar."
    },
    {
        id: 127, isNew: true, title: "Roku Streaming Stick HD 2025 Control Voz", category: "Electrónica", price: 499.00,
        images: [
            
                "https://m.media-amazon.com/images/I/71GUOcJCzSL._AC_SL1500_.jpg"
        ],
        description: "Dispositivo streaming HD con control remoto por voz. Más de 500 canales gratuitos. Se alimenta directamente del TV."
    },
    {
        id: 128, isNew: false, title: "Xiaomi Redmi Watch 5 Active Smartwatch", category: "Electrónica", price: 799.00,
        images: [
            "https://m.media-amazon.com/images/I/61BG7aYMZEL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61BG7aYMZEL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61BG7aYMZEL._AC_SL1500_.jpg"
        ],
        description: "Smartwatch con pantalla LCD 2\", llamadas Bluetooth, batería 18 días, resistencia 5ATM, +140 modos deportivos."
    },
    {
        id: 129, isNew: true, title: "JBL Charge 6 Bocina Portátil Bluetooth", category: "Electrónica", price: 1999.00,
        images: [
            "https://m.media-amazon.com/images/I/61+0MqOZVcL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61+0MqOZVcL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61+0MqOZVcL._AC_SL1500_.jpg"
        ],
        description: "Bocina portátil con batería integrada, IP67 resistente al agua, función de carga USB, sonido potente y graves profundos."
    },
    {
        id: 130, isNew: true, title: "Transmisor dji Mic 3, micrófono inalámbrico Mini para iPhone/cámara/Android, Ligero e intuitivo, micrófono lavalier", category: "Electrónica", price: 2499.00,
        images: [
            "https://m.media-amazon.com/images/I/71jq1XNldNL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71c4zRU3kGL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71oCKR-SysL._AC_SX522_.jpg"
        ],
        description: "Micrófono inalámbrico superligero 2TX+1RX+estuche. 48h de uso, cancelación ruido, para cámaras/iPhone/Android/vlogs."
    },
    {
        id: 131, isNew: false, title: "Soundcore Anker Q20i Audífonos ANC 60h", category: "Electrónica", price: 899.00,
        images: [
            "https://m.media-amazon.com/images/I/6196rZ67rvL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/6196rZ67rvL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/6196rZ67rvL._AC_SL1500_.jpg"
        ],
        description: "Audífonos diadema con cancelación activa de ruido, 60h reproducción, carga rápida, Hi-Res Audio y bajos potentes."
    },
    {
        id: 132, isNew: true, title: "QCY H3 Audífonos Bluetooth ANC 60h", category: "Electrónica", price: 599.00,
        images: [
            "https://m.media-amazon.com/images/I/61bL80IrVOL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61bL80IrVOL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61bL80IrVOL._AC_SL1500_.jpg"
        ],
        description: "Audífonos inalámbricos Bluetooth 5.4 con ANC, Hi-Res Audio, plegables, 60 horas reproducción y carga rápida."
    },
    {
        id: 133, isNew: false, title: "UGREEN 100W Cable USB C a C 2M 2 Unid", category: "Electrónica", price: 249.00,
        images: [
            "https://m.media-amazon.com/images/I/712fYunbHdL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/712fYunbHdL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/712fYunbHdL._AC_SL1500_.jpg"
        ],
        description: "Cable USB C a C 100W 20V 5A, 2 metros, 2 unidades. Carga rápida para MacBook, iPad, Galaxy, iPhone y más."
    },
    {
        id: 134, isNew: true, title: "metapen A8 Lápiz para iPad 2018-2024", category: "Electrónica", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/61osNSBy2sL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61osNSBy2sL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61osNSBy2sL._AC_SL1500_.jpg"
        ],
        description: "Lápiz táctil con carga rápida 2X, precisión de píxeles, compatible con iPad 2018-2024, iPad Pro/Air/Mini."
    },
    {
        id: 135, isNew: false, title: "UGREEN USB C Hub 5 en 1 4K HDMI", category: "Electrónica", price: 399.00,
        images: [
            "https://m.media-amazon.com/images/I/61ZrDcJ4nYL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61ZrDcJ4nYL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61ZrDcJ4nYL._AC_SL1500_.jpg"
        ],
        description: "Adaptador USB C multipuerto aluminio con HDMI 4K 30Hz, USB 3.0, USB 2.0 y PD carga. Compatible con MacBook y Galaxy."
    },
    {
        id: 136, isNew: true, title: "Anker Cargador 30W GaN Compacto USB C", category: "Electrónica", price: 299.00,
        images: [
            "https://m.media-amazon.com/images/I/71yOQ5I5i8L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71yOQ5I5i8L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71yOQ5I5i8L._AC_SL1500_.jpg"
        ],
        description: "Cargador GaN 30W compacto con puerto USB C PD. Carga rápida para iPhone 17/16/15, Galaxy S24/S25 y más."
    },
    {
        id: 137, isNew: true, title: "Amazon Echo Show 8 Pantalla Inteligente 3ra Gen", category: "Electrónica", price: 1699.00,
        images: [
            "https://m.media-amazon.com/images/I/61omaDbDJoL._AC_SY741_.jpg",
            "https://m.media-amazon.com/images/I/71ywh4Gny0L._AC_SY741_.jpg",
            "https://m.media-amazon.com/images/I/71Tz+wqFXVL._AC_SY741_.jpg"
        ],
        description: "Pantalla inteligente 8\" con Alexa, cámara 13MP, sonido envolvente y centro de entretenimiento para el hogar."
    },
    {
        id: 138, isNew: false, title: "Soundcore Space Q45 Audífonos ANC Adaptativa", category: "Electrónica", price: 1499.00,
        images: [
            "https://m.media-amazon.com/images/I/61KzbT1MxlL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61KzbT1MxlL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61KzbT1MxlL._AC_SL1500_.jpg"
        ],
        description: "Audífonos ANC adaptativa hasta 98%, 50h reproducción, LDAC Hi-Res Audio, carga rápida y ajuste cómodo."
    },
    {
        id: 139, isNew: true, title: "UGREEN Audífonos Diadema ANC 120h Bluetooth", category: "Electrónica", price: 699.00,
        images: [
            "https://m.media-amazon.com/images/I/51ySCQPiuVL._AC_SY300_SX300_QL70_ML2_.jpg"
            
        ],
        description: "Audífonos over-ear con ANC, Bluetooth 6.0, 120 horas duración, doble controladores y cancelación de ruido en llamadas."
    },
    {
        id: 140, isNew: false, title: "INIU Power Bank 20000mAh 22.5W USB C", category: "Electrónica", price: 569.00,
        images: [
            "https://m.media-amazon.com/images/I/71KAJRSe5kL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61FMnL7YMLL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/61Kyk20V+BL._AC_SX522_.jpg"
        ],
        description: "Power Bank 20000mAh con cable USB C integrado, 22.5W carga rápida. Ultra delgado, apto para vuelos y viajes."
    },
    {
        id: 141, isNew: true, title: "Anker Zolo Power Bank 20000mAh 30W", category: "Electrónica", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/61SJIt+AAdL._AC_SY300_SX300_QL70_ML2_.jpg",
            "https://m.media-amazon.com/images/I/813VhqaTwHL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71Kwea5uwhL._AC_SX522_.jpg"
        ],
        description: "Batería externa 20000mAh con cable Tipo C integrado, 30W carga rápida. Compacto para Samsung Galaxy y iPhone."
    },
    {
        id: 142, isNew: false, title: "Soundcore P31i Audífonos ANC 52dB", category: "Electrónica", price: 1199.00,
        images: [
            "https://m.media-amazon.com/images/I/61K6GXHM7UL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71gHIhS+tEL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71NTB4YKY3L._AC_SX522_.jpg"
        ],
        description: "Audífonos con ANC 52dB, LDAC Hi-Res, traducción en vivo, 6 micrófonos con IA y 50h reproducción."
    },
    {
        id: 143, isNew: true, title: "Hisense TV 50\" A65N QLED 4K Smart Fire TV", category: "Electrónica", price: 4999.00,
        images: [
            "https://m.media-amazon.com/images/I/71ZhDcYLEbL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71mKjuz3z0L._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/918CcwOrYkL._AC_SX522_.jpg"
        ],
        description: "Smart TV QLED 4K 50\" con Fire TV integrado, Dolby Vision/Atmos, AI Upscaler y modo juego PLUS."
    },
    {
        id: 144, isNew: true, title: "UGREEN Nexode 100W Cargador GAN 4 Puertos", category: "Electrónica", price: 849.00,
        images: [
            "https://m.media-amazon.com/images/I/518UDlJ7vYL._AC_SX522_.jpg",
            "https://m.media-amazon.com/images/I/71Ou5Q+fdrL._AC_SY679_.jpg",
            "https://m.media-amazon.com/images/I/61dC6UJyyfL._AC_SY679_.jpg"
        ],
        description: "Cargador GaN 100W con 4 puertos (3C+1A). PD3.1 compatible con iPhone 17 Pro Max, Galaxy S26, MacBook y iPad."
    },
    {
        id: 145, isNew: false, title: "Sony WH-CH720N Audífonos ANC Lite", category: "Electrónica", price: 1799.00,
        images: [
            "https://m.media-amazon.com/images/I/41JQdORKkyL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/41JQdORKkyL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/41JQdORKkyL._AC_SL1500_.jpg"
        ],
        description: "Audífonos inalámbricos con cancelación de ruido activa, 50h batería, ligeros y plegables. Sonido de alta calidad."
    },
    // --- HOGAR (20 nuevos) ---
    {
        id: 146, isNew: true, title: "Oster Juego Cuchillos Baldwyn 14 Piezas", category: "Hogar", price: 999.00,
        images: [
            "https://m.media-amazon.com/images/I/61dNuaxs21L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61dNuaxs21L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61dNuaxs21L._AC_SL1500_.jpg"
        ],
        description: "Juego 14 cuchillos acero inoxidable con bloque de madera. Incluye cuchillo chef, pan, trinchar, pelar y tijeras."
    },
    {
        id: 147, isNew: false, title: "CLARA CLARK Sábanas Queen Microfibra 4pz", category: "Hogar", price: 562.00,
        images: [
            "https://m.media-amazon.com/images/I/71Nm3K-jhAL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71Nm3K-jhAL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71Nm3K-jhAL._AC_SL1500_.jpg"
        ],
        description: "Sábanas Queen microfibra hipoalergénicas 4 piezas. Suaves, antiarrugas, incluye sábana ajustable y 2 fundas."
    },
    {
        id: 148, isNew: true, title: "Linenspa Edredón Acolchado Queen Reversible", category: "Hogar", price: 819.00,
        images: [
            "https://m.media-amazon.com/images/I/81IkRlcxCyL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81IkRlcxCyL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81IkRlcxCyL._AC_SL1500_.jpg"
        ],
        description: "Edredón microfibra plumón alternativo Queen reversible. Hipoalergénico, toda temporada, beige con café."
    },
    {
        id: 149, isNew: false, title: "TAURUS RUSH Ventilador Piso 20\" Control Remoto", category: "Hogar", price: 792.00,
        images: [
            "https://m.media-amazon.com/images/I/819ml2dB9FL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/819ml2dB9FL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/819ml2dB9FL._AC_SL1500_.jpg"
        ],
        description: "Ventilador piso 20\" con control remoto, 3 velocidades, oscilación y altura ajustable. Motor potente y silencioso."
    },
    {
        id: 150, isNew: true, title: "HOMELYA Buró con Estación Carga USB 2+2", category: "Hogar", price: 998.00,
        images: [
            "https://m.media-amazon.com/images/I/71yW3vWMNIL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71yW3vWMNIL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71yW3vWMNIL._AC_SL1500_.jpg"
        ],
        description: "Buró minimalista blanco con 3 cajones tela, estantes y estación de carga 2USB+2enchufes. Ideal recámara."
    },
    {
        id: 151, isNew: false, title: "LUMOKU Lámpara Pie 152cm LED 3 Colores", category: "Hogar", price: 449.00,
        images: [
            "https://m.media-amazon.com/images/I/617CkfuEEsL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/617CkfuEEsL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/617CkfuEEsL._AC_SL1500_.jpg"
        ],
        description: "Lámpara de pie LED 152cm con 3 temperaturas de color. Incluye control remoto y táctil. Ideal sala y dormitorio."
    },
    {
        id: 152, isNew: true, title: "Greenote Aspiradora Inalámbrica GSC80 45kPa", category: "Hogar", price: 2439.00,
        images: [
            "https://m.media-amazon.com/images/I/61LHpCupkZL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61LHpCupkZL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61LHpCupkZL._AC_SL1500_.jpg"
        ],
        description: "Aspiradora inalámbrica 600W con succión 45kPa, tubo plegable, base carga, pantalla táctil, 60min autonomía."
    },
    {
        id: 153, isNew: false, title: "BISSELL PET PRO OXY Limpiador Manchas 946ml", category: "Hogar", price: 498.00,
        images: [
            "https://m.media-amazon.com/images/I/71KjoP5cjIL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71KjoP5cjIL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71KjoP5cjIL._AC_SL1500_.jpg"
        ],
        description: "Limpiador enzimático profesional para manchas y olores de mascotas en alfombras, tapetes y telas."
    },
    {
        id: 154, isNew: true, title: "Redlemon Set 6 Vasos Whisky 410ml", category: "Hogar", price: 447.00,
        images: [
            "https://m.media-amazon.com/images/I/71OqkEKDAHL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/81OqkEKDAHL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61OqkEKDAHL._AC_SL1500_.jpg"
        ],
        description: "Set 6 vasos vidrio 410ml para whisky, aptos lavavajillas. Diseño clásico y robusto, cristal transparente calidad."
    },
    {
        id: 155, isNew: false, title: "REAL TEXTIL Edredón Ligero Reversible D Vista", category: "Hogar", price: 599.00,
        images: [
            "https://m.media-amazon.com/images/I/61PMXO10J0L._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/61jS66w7V2L._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/713o8NoEf1L._AC_SX679_.jpg"
        ],
        description: "Colcha ligera reversible doble vista, decorativa para toda temporada. Ideal cama individual, full o queen."
    },
    {
        id: 156, isNew: true, title: "Hukën x MasterChef Horno Freidora Aire 12L", category: "Hogar", price: 1633.00,
        images: [
            "https://m.media-amazon.com/images/I/71nKK6hGs4L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71nKK6hGs4L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71nKK6hGs4L._AC_SL1500_.jpg"
        ],
        description: "Horno freidora aire 12L con 10 funciones, panel touch, apagado automático, luz interna y accesorios incluidos."
    },
    {
        id: 157, isNew: false, title: "COSORI Olla Presión Eléctrica 9 en 1 6qt", category: "Hogar", price: 1774.00,
        images: [
            "https://m.media-amazon.com/images/I/71GhFSfsQrL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71GhFSfsQrL._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/71GhFSfsQrL._AC_SL1500_.jpg"
        ],
        description: "Olla presión 9 funciones: arroz, cocción lenta, vapor. 6qt, acero inoxidable, ventilación segura y libro recetas."
    },
    {
        id: 158, isNew: true, title: "Stanley Quencher ProTour Vaso Térmico 40oz", category: "Hogar", price: 1299.00,
        images: [
            "https://m.media-amazon.com/images/I/61lGCc74f+L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61lGCc74f+L._AC_SL1500_.jpg",
            "https://m.media-amazon.com/images/I/61lGCc74f+L._AC_SL1500_.jpg"
        ],
        description: "Vaso térmico 40oz acero inoxidable con pajita abatible, tapa antiderrames y mango. Mantiene bebidas frías horas."
    },
    {
        id: 159, isNew: true, title: "Ninja Licuadora Profesional Plus 1400W", category: "Hogar", price: 2999.00,
        images: [
            "https://m.media-amazon.com/images/I/71rgzb22FlL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/81TevEFySDL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/81QHRku45PL._AC_SX679_.jpg"
        ],
        description: "Licuadora profesional 1400W con 3 funciones, capacidad 2.1L. Auto iQ para smoothies, bebidas congeladas y helado."
    },
    {
        id: 160, isNew: false, title: "EasyWare Set 10 Recipientes Vidrio Herméticos", category: "Hogar", price: 399.00,
        images: [
            "https://m.media-amazon.com/images/I/71h1c2O8WFL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/613SbWpCOWL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/712veIoR2nL._AC_SX679_.jpg"
        ],
        description: "Juego 10 recipientes vidrio con tapas herméticas cierre fácil. Aptos horno, microondas, refrigerador y lavavajillas."
    },
    {
        id: 161, isNew: true, title: "Bluelander Sábanas 1800 Hilos Queen 4pz", category: "Hogar", price: 499.00,
        images: [
            "https://m.media-amazon.com/images/I/618zWcZQojL._AC_SY300_SX300_QL70_ML2_.jpg",
            "https://m.media-amazon.com/images/I/71aoUoo72UL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71irr8TzS8L._AC_SX679_.jpg"
        ],
        description: "Sábanas Queen 1800 hilos microfibra lujo, 4 piezas. Hipoalergénicas, frescas y lavables a máquina."
    },
    {
        id: 162, isNew: false, title: "Oster Freidora Aire Digital DiamondForce 6L", category: "Hogar", price: 1189.00,
        images: [
            "https://m.media-amazon.com/images/I/71bHiUVLHTL._AC_SY300_SX300_QL70_ML2_.jpg",
            "https://m.media-amazon.com/images/I/711RXjtIXwL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71btb8uzDWL._AC_SX679_.jpg"
        ],
        description: "Freidora aire digital con recubrimiento DiamondForce antiadherente. 6L capacidad, ventana y luz interna."
    },
    {
        id: 163, isNew: true, title: "BNFU Juego 16 Cuchillos Cocina Acero Inoxidable", category: "Hogar", price: 759.00,
        images: [
            "https://m.media-amazon.com/images/I/81NuDZfC+-L._AC_SY879_.jpg",
            "https://m.media-amazon.com/images/I/71ImzsL575L._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71FIjTLyNPL._AC_SX679_.jpg"
        ],
        description: "Set 16 cuchillos acero inoxidable alto carbono con bloque, afilador y tijeras. Diseño negro antibacteriano."
    },
    {
        id: 164, isNew: false, title: "Bissell Little Green Limpiador Alfombras Portátil", category: "Hogar", price: 1999.00,
        images: [
            "https://m.media-amazon.com/images/I/61VWuktQRQL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/811TPtKRIyL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71n4nTq7L0L._AC_SX679_.jpg"
        ],
        description: "Limpiador portátil multiusos para alfombras y tapicería. Ideal para manchas difíciles, mascotas y autos."
    },
    {
        id: 165, isNew: true, title: "Vileda Sistema Limpieza Wring & Clean", category: "Hogar", price: 925.00,
        images: [
            "https://m.media-amazon.com/images/I/71ecvfBuvUL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/614MmOLG7dL._AC_SX679_.jpg",
            "https://m.media-amazon.com/images/I/71JdJyksGPL._AC_SX679_.jpg"
        ],
        description: "Sistema de limpieza Wring & Clean con cubo y exprimidor integrado. Trapeador de microfibra reutilizable."
    },
    // --- REFACCIONES AUTOMOTRICES (extraídos de Maz Autopartes) ---
    {
        id: 166, isNew: true, title: "Faro Izq VW Jetta Clásico F/Cromo P/Halógeno 2014-2015 Depo", category: "Refacciones", price: 1388.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=019-3112-29.jpg"],
        description: "Faro delantero izquierdo para VW Jetta Clásico 2014-2015, fondo cromado, para foco halógeno, marca Depo, calidad original."
    },
    {
        id: 167, isNew: true, title: "Defensa Delantera Hilux 2019-2020 Rocco/Revo C/Parr Cent C/Mold Inf T20", category: "Refacciones", price: 2026.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=ddtpu19rm.jpg"],
        description: "Defensa delantera para Toyota Hilux 2019-2020 Rocco/Revo con parrilla central y moldura inferior. Pieza de carrocería de alta resistencia."
    },
    {
        id: 168, isNew: false, title: "Defensa Trasera Cherokee 2019-2020 C/Hoyo P/Sens (6) China 230811", category: "Refacciones", price: 4160.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=dtjch19cs.jpg"],
        description: "Defensa trasera para Jeep Cherokee 2019-2020 con hoyo para sensores (6 piezas). Incluye guías y soportes de montaje."
    },
    {
        id: 169, isNew: true, title: "Defensa Trasera Xtrail 2023 Rogue 2021-2023 Solo USA C/Hoyo P/Sens 230922", category: "Refacciones", price: 5076.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=dtnxr23.jpg"],
        description: "Defensa trasera para Nissan Xtrail 2023 / Rogue 2021-2023 versión USA con hoyo para sensores. Fabricada en material ABS de alta calidad."
    },
    {
        id: 170, isNew: false, title: "Defensa Delantera Corolla 2020-2023 LE S/Hoyo P/Tirón 231110", category: "Refacciones", price: 1832.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=ddtco20s.jpg"],
        description: "Defensa delantera para Toyota Corolla LE 2020-2023 sin hoyo para sensores, con tirón. Diseño original Flek 5650."
    },
    {
        id: 171, isNew: true, title: "Defensa Trasera Frison 2022-2023 T8 P/Pint 230707", category: "Refacciones", price: 2608.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=dtjafr22p.jpg"],
        description: "Defensa trasera para Chirey Frison 2022-2023 T8 para pintar. Fabricada en material polipropileno de alta resistencia."
    },
    {
        id: 172, isNew: false, title: "Espejo Golf 2019-2021 Eléctrico P/Pint C/Luz Inf C/Desemp C/Mem Autoabatible C/Direcc C/Sens Carril Izq", category: "Refacciones", price: 7150.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=elvgo19el1.jpg"],
        description: "Espejo lateral izquierdo para VW Golf 2019-2021, eléctrico, pintado, con luz de cortesía, desempañante, memoria, autoabatible, direccional y sensor de carril. 14 pines."
    },
    {
        id: 173, isNew: true, title: "Espejo Sportage 2023-2024 Eléctrico P/Pint Base Porosa C/Desemp C/Direcc C/Sensor Punto Ciego 8 Pines Izq", category: "Refacciones", price: 4700.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=elksp23el1.jpg"],
        description: "Espejo lateral izquierdo para KIA Sportage 2023-2024, eléctrico, pintado, base porosa, con desempañante, direccional y sensor de punto ciego. 8 pines."
    },
    {
        id: 174, isNew: false, title: "Espejo Corolla Cross 2022-2023 Eléctrico P/Pint C/Direcc C/Sensor Punto Ciego C/Desemp 8 Pines Der", category: "Refacciones", price: 3850.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=eltcc22er.jpg"],
        description: "Espejo lateral derecho para Toyota Corolla Cross 2022-2023, eléctrico, pintado, con direccional, sensor de punto ciego y desempañante. 8 pines."
    },
    {
        id: 175, isNew: true, title: "Espejo Xtrail 2023 Rogue 2021-2023 Eléctrico P/Pint C/Direcc C/Desemp 7 Pines Izq", category: "Refacciones", price: 4400.00,
        images: ["https://www.mazautopartes.com.mx/producto/espejo-xtrail-2023-rogue-2021-2022-2023-solo-usa-elect-p-pint-c-823264"],
        description: "Espejo lateral izquierdo para Nissan Xtrail 2023 / Rogue 2021-2023 versión USA, eléctrico, pintado, con direccional y desempañante. 7 pines."
    },
    {
        id: 176, isNew: false, title: "Cofre Spark 2011-2017 TYG 284 725I", category: "Refacciones", price: 2317.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=173682-CCSP11.jpg"],
        description: "Cofre/capó para Chevrolet Spark 2011-2017, marca TYG, acero de alta resistencia, color negro imprimado listo para pintar."
    },
    {
        id: 177, isNew: true, title: "Espejo Xtrail 2023 Rogue 2021-2023 Eléctrico P/Pint C/Direcc C/Desemp 7 Pines Der", category: "Refacciones", price: 4400.00,
        images: ["https://imagizer.imageshack.com/img923/5320/kwUJUW.png"],
        description: "Espejo lateral derecho para Nissan Xtrail 2023 / Rogue 2021-2023 versión USA, eléctrico, pintado, con direccional y desempañante. 7 pines."
    },
    {
        id: 178, isNew: false, title: "Espejo Corolla Cross 2022-2023 Eléctrico P/Pint C/Direcc C/Sensor Punto Ciego C/Desemp 8 Pines Izq", category: "Refacciones", price: 3850.00,
        images: ["https://http2.mlstatic.com/D_899052-MLM78827036661_082024-O.jpg"],
        description: "Espejo lateral izquierdo para Toyota Corolla Cross 2022-2023, eléctrico, pintado, con direccional, sensor de punto ciego y desempañante. 8 pines."
    },
    {
        id: 179, isNew: true, title: "Defensa Trasera Cherokee 2019-2020 S/Hoyo P/Sens China 230811", category: "Refacciones", price: 4160.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=dtjch19c.jpg"],
        description: "Defensa trasera para Jeep Cherokee 2019-2020 sin hoyo para sensores. Fabricada en China, lista para instalar."
    },
    {
        id: 180, isNew: false, title: "Defensa Delantera Amarok 2011-2017 P/Pint C/Parrilla S/Mold Crom 678", category: "Refacciones", price: 2232.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=ddvam11p.jpg"],
        description: "Defensa delantera para VW Amarok 2011-2017 para pintar con parrilla sin moldura cromada. Incluye soportes y guías de instalación."
    },
    {
        id: 181, isNew: true, title: "Amortiguador Delantero Der MG5 2021-2024 CTK", category: "Refacciones", price: 2011.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=c3001-00091.jpg"],
        description: "Amortiguador delantero derecho para MG5 2021-2024, marca CTK, calidad original, garantía de rendimiento."
    },
    {
        id: 182, isNew: false, title: "Amortiguador Delantero Izq MG5 2021-2024 CTK", category: "Refacciones", price: 2011.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=c3001-00092.jpg"],
        description: "Amortiguador delantero izquierdo para MG5 2021-2024, marca CTK, fabricado con estándares de calidad OEM."
    },
    {
        id: 183, isNew: true, title: "Amortiguador Trasero MG5 2021-2024 CTK", category: "Refacciones", price: 2011.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=c3001-00093.jpg"],
        description: "Amortiguador trasero para MG5 2021-2024, marca CTK, diseñado para proporcionar una conducción suave y estable."
    },
    {
        id: 184, isNew: false, title: "Amortiguador KYB Nissan Sentra Todos 15-18 Delantero Derecho", category: "Refacciones", price: 1858.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=339327.jpg"],
        description: "Amortiguador delantero derecho KYB para Nissan Sentra 2015-2018. KYB es líder mundial en fabricación de amortiguadores, calidad y durabilidad garantizada."
    },
    {
        id: 185, isNew: true, title: "Amortiguador KYB Nissan Sentra Todos 15-18 Delantero Izquierdo", category: "Refacciones", price: 1858.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=339328.jpg"],
        description: "Amortiguador delantero izquierdo KYB para Nissan Sentra 2015-2018. Tecnología de gas que asegura un manejo preciso y confortable."
    },
    {
        id: 186, isNew: true, title: "Salpicadera Neon 94-99 Derecha", category: "Refacciones", price: 662.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=SDNE94R.jpg"],
        description: "Salpicadera delantera derecha para Dodge Neon modelo 1994 a 1999, fabricada en acero de alta resistencia."
    },
    {
        id: 187, isNew: false, title: "Salpicadera Dakota 08-11 Izquierda", category: "Refacciones", price: 2851.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=164012-SDDK08L.jpg"],
        description: "Salpicadera delantera izquierda para Dodge Dakota 2008-2011, acero de alta calidad, lista para pintar."
    },
    {
        id: 188, isNew: true, title: "Salpicadera Chrysler 300/300C 05-10 Derecha", category: "Refacciones", price: 1337.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=SD30005R.jpg"],
        description: "Salpicadera delantera derecha para Chrysler 300 y 300C 2005-2010, diseño original, fácil instalación."
    },
    {
        id: 189, isNew: false, title: "Parrilla Grand Cherokee 04 Cromada/Negro", category: "Refacciones", price: 2215.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=PJGC04C.jpg"],
        description: "Parrilla frontal cromada/negra para Jeep Grand Cherokee 2004, diseño OEM, fácil instalación directa."
    },
    {
        id: 190, isNew: true, title: "Parrilla Commander 06-07 Cromada Completa", category: "Refacciones", price: 2147.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=PJCM06C.jpg"],
        description: "Parrilla frontal cromada completa para Jeep Commander 2006-2007, incluye emblema y molduras."
    },
    {
        id: 191, isNew: false, title: "Parrilla CRV 05-06 Pintada", category: "Refacciones", price: 652.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=163188-PHCR05.jpg"],
        description: "Parrilla frontal pintada para Honda CR-V 2005-2006, fabricada en plástico ABS de alta durabilidad."
    },
    {
        id: 192, isNew: true, title: "Bisagra Cofre Suburban/Tahoe/Escalade 2015-2020 Izquierda", category: "Refacciones", price: 800.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=23467745.jpg"],
        description: "Bisagra de cofre izquierda para Chevrolet Suburban, Tahoe, Avalanche y Cadillac Escalade 2015-2020."
    },
    {
        id: 193, isNew: false, title: "Bisagra Cofre Suburban/Tahoe/Escalade 2015-2020 Derecha", category: "Refacciones", price: 800.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=23467746.jpg"],
        description: "Bisagra de cofre derecha para Chevrolet Suburban, Tahoe, Avalanche y Cadillac Escalade 2015-2020."
    },
    {
        id: 194, isNew: true, title: "Bisagra Cofre Audi Q5 2018-2020 Izquierda", category: "Refacciones", price: 1584.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=80A823301C.jpg"],
        description: "Bisagra de cofre izquierda para Audi Q5 2018-2020, pieza original de alta resistencia."
    },
    {
        id: 195, isNew: false, title: "Cofre Cadillac Deville 2000-2005", category: "Refacciones", price: 4859.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=166049-CCDDE00.jpg"],
        description: "Cofre completo sin emblema para Cadillac Deville 2000-2005, fabricado en acero con imprimación."
    },
    {
        id: 196, isNew: true, title: "Guía Defensa Delantera Dodge Pu 2002-2008 Derecha", category: "Refacciones", price: 840.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=gddpu02r.jpg"],
        description: "Guía de defensa delantera derecha para Dodge Pick-Up 2002-2008, reemplazo directo OEM."
    },
    {
        id: 197, isNew: false, title: "Defensa Delantera Figo 2016-2018", category: "Refacciones", price: 1978.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=DDFFG16.jpg"],
        description: "Defensa delantera completa con parrilla para Ford Figo 2016-2018, fabricada en material ABS de alta resistencia."
    },
    {
        id: 198, isNew: true, title: "Defensa Trasera Soul 2017-2019", category: "Refacciones", price: 4477.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=DTKSL17B.jpg"],
        description: "Defensa trasera completa con guía para Kia Soul 2017-2019, diseño original, lista para instalar."
    },
    {
        id: 199, isNew: false, title: "Defensa Delantera Avanza 2016-2019", category: "Refacciones", price: 1590.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=TY313-24A.jpg"],
        description: "Defensa delantera para Toyota Avanza 2016-2019, incluye soportes para faros y faros de niebla."
    },
    {
        id: 200, isNew: true, title: "Parrilla Figo 2019-2020 Filo Negro Izquierda", category: "Refacciones", price: 485.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=PFFG19L.jpg"],
        description: "Parrilla frontal izquierda con filo negro para Ford Figo 2019-2020, fabricada en plástico ABS de alta calidad."
    },
    {
        id: 201, isNew: false, title: "Amortiguador KYB Toyota Camry SE 18-20", category: "Refacciones", price: 2275.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=3340248.jpg"],
        description: "Amortiguador KYB para Toyota Camry SE 2018-2020 L4 2.5L, calidad y durabilidad garantizada."
    },
    {
        id: 202, isNew: true, title: "Amortiguador KYB Dodge Journey 14-18", category: "Refacciones", price: 2242.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=3340250.jpg"],
        description: "Amortiguador KYB para Dodge Journey 2014-2018 V6 3.6L, tecnología de gas para manejo preciso."
    },
    {
        id: 203, isNew: false, title: "Amortiguador KYB Audi Q5 10-12 Trasero", category: "Refacciones", price: 1990.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=345086.jpg"],
        description: "Amortiguador trasero KYB para Audi Q5 2010-2012, calidad OEM, fabricado con estándares premium."
    },
    {
        id: 204, isNew: true, title: "Balatas Jeep Grand Cherokee 1999-2004 TRW", category: "Refacciones", price: 1009.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=GDB4133DTM.jpg"],
        description: "Balatas delanteras TRW para Jeep Grand Cherokee 1999-2004, alto rendimiento y durabilidad."
    },
    {
        id: 205, isNew: false, title: "Marco Radiador Civic 99-00", category: "Refacciones", price: 1429.00,
        images: ["https://mazautopartes.com.mx/api/legacy-image?f=162789-MRHCI99.jpg"],
        description: "Marco de radiador para Honda Civic 1999-2000, marca Tong Yang, fabricado en plástico ABS de alta resistencia."
    },
    {
        id: 206, isNew: true, title: "Defensa Delantera Grand I10 2018-2019 5P", category: "Refacciones", price: 1916.00,
        images: ["https://www.mazautopartes.net/fotos/productos/DDHDGI18.jpg"],
        description: "Defensa delantera para Hyundai Grand i10 2018-2019 5 puertas, fabricada en material ABS de alta resistencia."
    },
    {
        id: 207, isNew: false, title: "Defensa Delantera Mbenz Sprinter 2019-2020-2021 P/Faro Niebla", category: "Refacciones", price: 4505.00,
        images: ["https://www.mazautopartes.net/fotos/productos/DDMBSP19F.jpg"],
        description: "Defensa delantera para Mercedes Benz Sprinter 2019-2021 con espacio para faro de niebla, diseño original."
    },
    {
        id: 208, isNew: true, title: "Defensa Delantera Tacoma 2016-2021 C/Hoyo P/Mold Lat", category: "Refacciones", price: 2273.00,
        images: ["https://www.mazautopartes.net/fotos/productos/DDTTA16.jpg"],
        description: "Defensa delantera para Toyota Tacoma 2016-2021 con hoyo para moldura lateral, alta resistencia."
    },
    {
        id: 209, isNew: false, title: "Defensa Delantera Mustang 2015-2016 Pat USA", category: "Refacciones", price: 2130.00,
        images: ["https://www.mazautopartes.net/fotos/productos/DDFMU15.jpg"],
        description: "Defensa delantera para Ford Mustang 2015-2016 versión USA, fabricada en material ABS de alta calidad."
    },
    {
        id: 210, isNew: true, title: "Par De Faros Astra 2004-2005-2006 Fondo Cromado Ty", category: "Refacciones", price: 3339.00,
        images: ["https://www.mazautopartes.net/fotos/productos/159822-20-B444-05-6B.jpg"],
        description: "Par de faros delanteros para Chevrolet Astra 2004-2006, fondo cromado, marca TYC, calidad original."
    },
    {
        id: 211, isNew: false, title: "Faro Niebla Mazda 3 2013-2016 C/Parrilla Filo Cromado", category: "Refacciones", price: 1601.00,
        images: ["https://www.mazautopartes.net/fotos/productos/MZ733E.jpg"],
        description: "Faro de niebla para Mazda 3 2013-2016 con parrilla y filo cromado, incluye juego completo."
    },
    {
        id: 212, isNew: true, title: "Par Calaveras Sentra 2007-2008-2009 Clara Adl", category: "Refacciones", price: 3800.00,
        images: ["https://www.mazautopartes.net/fotos/productos/11-6220-00-1N.jpg"],
        description: "Par de calaveras traseras para Nissan Sentra 2007-2009, color claro, diseño original."
    },
    {
        id: 213, isNew: false, title: "Antimpacto Delantera Optima 2016-2018", category: "Refacciones", price: 936.00,
        images: ["https://www.mazautopartes.net/fotos/productos/ANDKOP16.jpg"],
        description: "Antimpacto delantero para Kia Optima 2016-2018, pieza de seguridad de alta resistencia."
    },
    {
        id: 214, isNew: true, title: "Amortiguador Trasero Gas Suzuki SX-4 2015-2020", category: "Refacciones", price: 490.00,
        images: ["https://www.mazautopartes.net/fotos/productos/sany0560.jpg"],
        description: "Amortiguador trasero gas para Suzuki SX-4 2015-2020, compatible con Vitara y S-Cross."
    },
    {
        id: 215, isNew: false, title: "Luna Espejo Trax 2013-2020 C/Desemp Der", category: "Refacciones", price: 633.00,
        images: ["https://www.mazautopartes.net/fotos/productos/530969100.jpg"],
        description: "Luna de espejo lateral derecha para Chevrolet Trax 2013-2020 con desempañante integrado."
    },
    {
        id: 216, isNew: true, title: "Disco Freno Tras Ventilado Toyota Hiace 3.5L 2020-2024", category: "Refacciones", price: 803.00,
        images: ["https://www.mazautopartes.net/fotos/productos/BDNT0470.jpg"],
        description: "Disco de freno trasero ventilado para Toyota Hiace 3.5L 2020-2024, alto rendimiento."
    },
    {
        id: 217, isNew: false, title: "Tapa Defensa Delantera Audi A4 2017-2019", category: "Refacciones", price: 230.00,
        images: ["https://www.mazautopartes.net/fotos/productos/8W0807241GRU.jpg"],
        description: "Tapa de defensa delantera para Audi A4 2017-2019, pieza original de alta calidad."
    },
    {
        id: 218, isNew: true, title: "Par Horquillas Inferiores Logan 2015-2019 1.6 Opt", category: "Refacciones", price: 728.00,
        images: ["https://www.mazautopartes.net/fotos/productos/shnr0802.jpg"],
        description: "Par de horquillas inferiores para Renault Logan 2015-2019 1.6L, suspensión delantera."
    },
    {
        id: 219, isNew: false, title: "Base Batería Jetta 2011-2018 / Bora 2005-2010", category: "Refacciones", price: 403.00,
        images: ["https://www.mazautopartes.net/fotos/productos/BBVJE11.jpg"],
        description: "Base de batería compatible con VW Jetta 2011-2018, Bora 2005-2010, Beetle, Passat y Audi A3."
    },
    {
        id: 220, isNew: true, title: "Rejilla Mazda 3 2012-2013 Para Faro Niebla Derecha", category: "Refacciones", price: 336.00,
        images: ["https://ik.imagekit.io/autopartes/aldo/PM312DRF.jpg"],
        description: "Rejilla interior de fascia central derecha para Mazda 3 2014-2016, diseño original."
    },
    {
        id: 221, isNew: false, title: "Manija Tapa Caja Chev Pick-Up 92-98 Negra Plástico", category: "Refacciones", price: 575.00,
        images: ["https://ik.imagekit.io/autopartes/aldo/MTCPU07NP.jpg"],
        description: "Manija de tapa de caja para Chevrolet Pick-Up 1992-1998, color negro, plástico con control de liberación."
    },
    {
        id: 222, isNew: true, title: "Guia Salpicadera Sportage 23-25 251107 Izq", category: "Refacciones", price: 1179.00,
        images: ["https://ik.imagekit.io/autopartes/aldo/GDKSP23SL.jpg"],
        description: "Guía de salpicadera izquierda para Kia Sportage 2023-2025, pieza de carrocería de alta calidad."
    },
    {
        id: 223, isNew: false, title: "Portaplaca Maverick 2022-2024", category: "Refacciones", price: 480.00,
        images: ["https://ik.imagekit.io/autopartes/aldo/PPFMA22.jpg"],
        description: "Portaplaca para Ford Maverick 2022-2024, diseño discreto y fácil instalación."
    },
    {
        id: 224, isNew: true, title: "Tapa Gas Journey 2024-2026", category: "Refacciones", price: 935.00,
        images: ["https://ik.imagekit.io/autopartes/aldo/TGDJO24.jpg"],
        description: "Tapa de gasolina para Dodge Journey 2024-2026, diseño original, fácil instalación."
    },
    {
        id: 225, isNew: false, title: "Chapa Cofre Aveo 2024-2026 4P", category: "Refacciones", price: 880.00,
        images: ["https://ik.imagekit.io/autopartes/aldo/23760805.jpg"],
        description: "Chapa de cofre para Chevrolet Aveo 2024-2026 4 puertas, incluye sistema de cierre de seguridad."
    },
    {
        id: 226, isNew: true, title: "Apple AirTag (2nd Gen) 4 Pack - Localizador para Llaves, Cartera y Más", category: "Electrónica", price: 1560.00,
        images: ["https://m.media-amazon.com/images/I/611DjYhflAL.jpg"],
        description: "AirTag de segunda generación, 4 unidades. Localizador preciso con chip de banda ultraancha, fácil configuración con iPhone y iPad."
    },
    {
        id: 227, isNew: true, title: "Apple AirPods Pro 3 - Auriculares Inalámbricos con Cancelación de Ruido", category: "Electrónica", price: 3999.00,
        images: ["https://m.media-amazon.com/images/I/61solmQSSlL.jpg"],
        description: "AirPods Pro 3 con cancelación activa de ruido, audio adaptativo, sonido de alta fidelidad y traducción en vivo."
    },
    {
        id: 228, isNew: true, title: "Amazon Echo Dot (5ª Gen) - Parlante Inteligente con Alexa+", category: "Electrónica", price: 508.00,
        images: ["https://m.media-amazon.com/images/I/71hNp8d9WvL.jpg"],
        description: "Echo Dot de última generación con sonido vibrante, diseñado para Alexa+. Ideal para dormitorios, comedores y oficinas."
    },
    {
        id: 229, isNew: true, title: "Blink Outdoor 4 - Cámara de Seguridad Inalámbrica Exterior", category: "Electrónica", price: 403.00,
        images: ["https://m.media-amazon.com/images/I/41HqQuiOi2L.jpg"],
        description: "Cámara de seguridad inteligente con batería de 2 años, visión nocturna, audio bidireccional y resistencia al clima."
    },
    {
        id: 230, isNew: true, title: "Apple Watch Series 11 [GPS 42mm] - Reloj Inteligente Deportivo", category: "Electrónica", price: 4890.00,
        images: ["https://m.media-amazon.com/images/I/6110Jv9wqeL.jpg"],
        description: "Apple Watch Series 11 con pantalla siempre activa, monitor de salud, rastreador de sueño y resistencia al agua."
    },
    {
        id: 231, isNew: true, title: "Amazon Fire TV Stick 4K Select - Streaming en 4K con Alexa+", category: "Electrónica", price: 315.00,
        images: ["https://m.media-amazon.com/images/I/61r3G3vAhBL.jpg"],
        description: "Fire TV Stick 4K Select con búsqueda AI, TV en vivo gratis, y control por voz con Alexa+. Streaming rápido y fluido."
    },
    {
        id: 232, isNew: true, title: "Amazon Fire TV Stick HD - Streaming Portátil con Control por Voz", category: "Electrónica", price: 300.00,
        images: ["https://m.media-amazon.com/images/I/610j-wmxRcL.jpg"],
        description: "Fire TV Stick HD delgado y portátil, TV en vivo gratis, control remoto por voz Alexa, configuración sencilla."
    },
    {
        id: 233, isNew: true, title: "Beats Solo 4 - Auriculares Inalámbricos On-Ear con 50h de Batería", category: "Electrónica", price: 1752.00,
        images: ["https://m.media-amazon.com/images/I/51JNqP2C4rL.jpg"],
        description: "Auriculares Bluetooth on-ear con sonido potente y balanceado, 50 horas de batería, carga rápida USB-C, compatibles Apple y Android."
    },
    {
        id: 234, isNew: true, title: "Amazon Echo Spot (2024) - Reloj Despertador Inteligente con Alexa+", category: "Electrónica", price: 701.00,
        images: ["https://m.media-amazon.com/images/I/61bA0fjrSXL.jpg"],
        description: "Echo Spot con pantalla, ideal para burós, oficinas y cocinas. Reloj despertador inteligente diseñado para Alexa+."
    },
    {
        id: 235, isNew: true, title: "Amazon Fire TV Stick 4K Plus - Streaming con Wi-Fi 6 y Alexa+", category: "Electrónica", price: 438.00,
        images: ["https://m.media-amazon.com/images/I/51WtNy0OxLL.jpg"],
        description: "Fire TV Stick 4K Plus con Wi-Fi 6, búsqueda AI, cientos de miles de películas y TV en vivo gratis con Alexa+."
    },
    {
        id: 236, isNew: true, title: "Apple EarPods USB-C - Audífonos con Control de Música y Llamadas", category: "Electrónica", price: 333.00,
        images: ["https://m.media-amazon.com/images/I/513OSdW4elL.jpg"],
        description: "EarPods con conector USB-C, control remoto integrado para música, llamadas y volumen. Sonido nítido y diseño ergonómico."
    },
    {
        id: 237, isNew: true, title: "Amazon Kindle Paperwhite 16GB - Lector Digital con Pantalla de 7\"", category: "Electrónica", price: 2191.99,
        images: ["https://m.media-amazon.com/images/I/61KMlIaN9pL.jpg"],
        description: "Kindle Paperwhite 16GB con pantalla antirreflejo de 7\", 20% más rápido, semanas de batería y resistente al agua."
    },
    {
        id: 238, isNew: true, title: "INSIGNIA TV 55\" F50 Series LED 4K UHD Smart Fire TV", category: "Electrónica", price: 3155.13,
        images: ["https://m.media-amazon.com/images/I/81jLRWNrTXL.jpg"],
        description: "Televisor INSIGNIA 55 pulgadas 4K UHD con Fire TV integrado, control por voz Alexa, color y contraste impresionantes."
    },
    {
        id: 239, isNew: true, title: "Amazon Fire TV Stick 4K Max - Streaming con Wi-Fi 6E y Alexa+", category: "Electrónica", price: 613.00,
        images: ["https://m.media-amazon.com/images/I/61WSW6X9+uL.jpg"],
        description: "Fire TV Stick 4K Max con Wi-Fi 6E, búsqueda AI, TV en vivo gratis sin cable. Encuentra shows más rápido con Alexa+."
    },
    {
        id: 240, isNew: true, title: "Apple iPad 11\" (2025) - Chip A16, Pantalla Liquid Retina, 128GB", category: "Electrónica", price: 7887.00,
        images: ["https://m.media-amazon.com/images/I/61aPY8odPSL.jpg"],
        description: "iPad 11 pulgadas con chip A16, pantalla Liquid Retina, 128GB, Wi-Fi 6, cámaras 12MP, Touch ID y batería todo el día."
    },
    {
        id: 241, isNew: true, title: "Amazon Kindle 16GB - Lector Digital más Ligero y Compacto", category: "Electrónica", price: 1489.92,
        images: ["https://m.media-amazon.com/images/I/51seYeLPo9L.jpg"],
        description: "Kindle 16GB con pantalla de alto contraste, giros de página más rápidos, diseño ligero y batería de larga duración."
    },
    {
        id: 242, isNew: true, title: "Blink Video Doorbell - Timbre Inteligente con Video HD", category: "Electrónica", price: 420.68,
        images: ["https://m.media-amazon.com/images/I/51b-GzWqPTL.jpg"],
        description: "Blink Video Doorbell con video de cuerpo entero HD, batería de 2 años, detección de movimiento y módulo Sync incluido."
    },
    {
        id: 243, isNew: true, title: "Amazon Echo Show 11 (2025) - Pantalla HD 11\" con Audio Espacial", category: "Electrónica", price: 2629.27,
        images: ["https://m.media-amazon.com/images/I/51Aqp1X3LzL.jpg"],
        description: "Echo Show 11 con pantalla Full HD, audio espacial, más área de visualización. Diseñado para Alexa+, color grafito."
    },
    {
        id: 244, isNew: true, title: "Amazon Smart Plug (2-Pack) - Enchufe Inteligente Compatible con Alexa", category: "Electrónica", price: 420.00,
        images: ["https://m.media-amazon.com/images/I/51+vTjzrntL.jpg"],
        description: "Pack de 2 enchufes inteligentes Amazon, configuración sencilla, control por voz con Alexa, crea rutinas y ahorra energía."
    },
    {
        id: 245, isNew: true, title: "Bose QuietComfort - Auriculares Inalámbricos con Cancelación de Ruido", category: "Electrónica", price: 3137.00,
        images: ["https://m.media-amazon.com/images/I/51f7KKP25PL.jpg"],
        description: "Auriculares Bose QuietComfort con cancelación de ruido activa, graves profundos, 24 horas de reproducción y carga USB-C."
    },
    {
        id: 246, isNew: true, title: "Sony WH-1000XM5 - Auriculares Inalámbricos con Cancelación de Ruido", category: "Electrónica", price: 4347.00,
        images: ["https://m.media-amazon.com/images/I/61O3iMlnJIL.jpg"],
        description: "Sony WH-1000XM5 con cancelación de ruido activa líder, audio de alta resolución, 30 horas de batería y llamadas manos libres."
    },
    {
        id: 247, isNew: true, title: "JLab Go Air Pop+ - Auriculares Inalámbricos True Wireless", category: "Electrónica", price: 438.99,
        images: ["https://m.media-amazon.com/images/I/71QuwOIaNAL.jpg"],
        description: "JLab Go Air Pop+ con estuche de carga inalámbrica, ajuste seguro, ecualizador integrado y 32+ horas de reproducción total."
    },
    {
        id: 248, isNew: true, title: "InnoView Monitor Portátil 15.6\" 1080P IPS USB-C HDMI", category: "Electrónica", price: 2804.00,
        images: ["https://m.media-amazon.com/images/I/81zFeH-C0gL.jpg"],
        description: "Monitor portátil InnoView 15.6 pulgadas con resolución 1080P, panel IPS, altavoces estéreo y compatible con USB-C y HDMI."
    },
    {
        id: 249, isNew: true, title: "JBL Tune 510BT - Auriculares Inalámbricos Over-Ear con graves profundos", category: "Electrónica", price: 876.42,
        images: ["https://m.media-amazon.com/images/I/61kFL7ywsZS.jpg"],
        description: "JBL Tune 510BT con sonido JBL Pure Bass, 40 horas de batería, carga rápida USB-C y plegables para mayor portabilidad."
    },
    {
        id: 250, isNew: true, title: "Twelve South AirFly SE - Transmisor Inalámbrico Bluetooth", category: "Electrónica", price: 612.62,
        images: ["https://m.media-amazon.com/images/I/51J34N1VLbL.jpg"],
        description: "Twelve South AirFly SE te permite conectar audífonos Bluetooth a sistemas de entretenimiento en aviones, gimnasios y TV."
    },
    {
        id: 251, isNew: true, title: "Anker Nano Power Bank 10K - Batería Portátil 30W con Cable USB-C", category: "Electrónica", price: 455.74,
        images: ["https://m.media-amazon.com/images/I/818UQMCc3fL.jpg"],
        description: "Anker Nano Power Bank de 10,000mAh con cable USB-C integrado, carga bidireccional de 30W y diseño compacto ideal para viajes."
    },
    {
        id: 252, isNew: true, title: "Apple 20W USB-C Power Adapter - Cargador de Pared Rápido", category: "Electrónica", price: 280.46,
        images: ["https://m.media-amazon.com/images/I/51rpbVmi9XL.jpg"],
        description: "Cargador Apple 20W USB-C con carga rápida para iPhone 8 y posteriores, compatible con iPad Pro y AirPods."
    },
    {
        id: 253, isNew: true, title: "Apple 240W USB-C Charge Cable (2m) - Cable de Carga USB-C", category: "Electrónica", price: 350.57,
        images: ["https://m.media-amazon.com/images/I/61IpkAmVjwL.jpg"],
        description: "Cable Apple USB-C de 2 metros con soporte de hasta 240W de carga, trenzado y compatible con MacBook Pro, iPad y iPhone."
    },
    {
        id: 254, isNew: true, title: "Satechi USB-C Hub Multiport Adapter V2 - Adaptador Compacto", category: "Electrónica", price: 613.50,
        images: ["https://m.media-amazon.com/images/I/71yOMwSc3aL.jpg"],
        description: "Satechi hub USB-C con HDMI 4K, 60W carga PD, 2 puertos USB-A y lector SD/MicroSD para MacBook y iPad."
    },
    {
        id: 255, isNew: true, title: "Anker 333 USB-C a USB-C Cable (6ft) - Cable de Carga Rápida", category: "Electrónica", price: 227.87,
        images: ["https://m.media-amazon.com/images/I/71U5p3Pxk+L.jpg"],
        description: "Cable Anker USB-C a USB-C de 1.8m con Power Delivery 60W, carga rápida para iPhone, Galaxy, iPad y MacBook."
    },
    {
        id: 256, isNew: true, title: "JBL Tune Buds - Auriculares True Wireless con Cancelación de Ruido", category: "Electrónica", price: 876.00,
        images: ["https://m.media-amazon.com/images/I/31RkSDeCwCL.jpg"],
        description: "JBL Tune Buds con cancelación de ruido activa, sonido JBL Pure Bass, Bluetooth 5.3 y 48 horas de batería total."
    },
    {
        id: 257, isNew: true, title: "ROKU 65W USB-C Charger - Cargador GaN Rápido Compacto", category: "Electrónica", price: 280.00,
        images: ["https://m.media-amazon.com/images/I/71Wv66Eb6cL.jpg"],
        description: "Cargador UGREEN 65W con tecnología GaN, 2 puertos USB-C, carga rápida para MacBook Air, iPad Pro, Samsung Galaxy y más."
    },
    {
        id: 258, isNew: true, title: "ONOLLY 7-en-1 USB C Hub - Multipuerto HDMI 4K USB-C", category: "Electrónica", price: 455.74,
        images: ["https://m.media-amazon.com/images/I/81DyhIcnwKL.jpg"],
        description: "Hub USB-C ONOLLY 7 en 1 con HDMI 4K@60Hz, 3 puertos USB-A 3.0, lector SD/TF y 100W carga PD para laptops USB-C."
    },
    {
        id: 259, isNew: true, title: "Cable Matters 2-Pack USB-C a USB-C - Cable de Carga 60W", category: "Electrónica", price: 175.28,
        images: ["https://m.media-amazon.com/images/I/51k2gRPBrAL.jpg"],
        description: "Pack de 2 cables USB-C a USB-C de Cable Matters con Power Delivery 60W, compatibles con iPhone, iPad, Galaxy y MacBook."
    },
    {
        id: 260, isNew: true, title: "Cable Matters 2-Pack HDMI a HDMI - Cable HDMI 4K 60Hz", category: "Electrónica", price: 175.28,
        images: ["https://m.media-amazon.com/images/I/61uEvVoizoL.jpg"],
        description: "Pack de 2 cables HDMI de Cable Matters con soporte 4K@60Hz, HDR, Ethernet, compatibles con Roku, Apple TV y monitores."
    },
    {
        id: 261, isNew: true, title: "Anker USB-C a HDMI Adaptador (4K@60Hz) - Cable Video", category: "Electrónica", price: 280.46,
        images: ["https://m.media-amazon.com/images/I/51Yya2WtvkL.jpg"],
        description: "Adaptador Anker USB-C a HDMI con soporte 4K@60Hz, HDR10, compatible con MacBook Pro, iPad Pro, Galaxy y más."
    },
    {
        id: 262, isNew: true, title: "Amazon Ember 4-Series de 50 (modelo más reciente): televisión 4K Ultra HD inteligente con Control remoto Alexa, HDR10+, procesador rápido, Dolby Audio, fondo ambiental y TV en vivo gratuita", category: "Electrónica", price: 525.85,
        images: ["https://m.media-amazon.com/images/I/71M7mdD+x+L.jpg"],
        description: "Anker 555 hub USB-C 8 en 1 con HDMI 4K@30Hz, 2 puertos USB-A, lector SD, ethernet y 100W carga PD para laptops."
    },
    {
        id: 263, isNew: true, title: "JBL T7 Shield 1TB - SSD Portátil Resistente USB 3.2", category: "Electrónica", price: 2804.56,
        images: ["https://m.media-amazon.com/images/I/61yHM6yIpoL.jpg"],
        description: "Samsung T7 Shield 1TB con velocidades de 1050MB/s, resistente al agua y polvo IP65, compatible con PC, Mac y consolas."
    },
    {
        id: 264, isNew: true, title: "Anker 343 USB-C a USB-C Cable (2-Pack) - Carga Rápida", category: "Electrónica", price: 175.28,
        images: ["https://m.media-amazon.com/images/I/61V-iUfb-2L.jpg"],
        description: "Pack de 2 cables Anker USB-C a USB-C con Power Delivery 60W, trenzado resistente y compatible con dispositivos USB-C."
    },
    {
        id: 265, isNew: true, title: "Anker USB-C a HDMI Adaptador - Cable de Video 4K", category: "Electrónica", price: 403.16,
        images: ["https://m.media-amazon.com/images/I/71FtSiqsK3L.jpg"],
        description: "Cable adaptador Anker USB-C a HDMI con soporte 4K@60Hz, compatible con MacBook, iPad, Galaxy y pantallas externas."
    },
    // --- HOGAR (Productos Amazon Best Sellers) ---
    {
        id: 266, isNew: true, title: "Juego de Sábanas Queen Size 4 Piezas - Sábanas Suaves y Transpirables", category: "Hogar", price: 599.00,
        images: ["https://m.media-amazon.com/images/I/61o6SkL3DOL.jpg"],
        description: "Juego de sábanas queen size de microfibra de primera calidad, suaves, transpirables y resistentes a las arrugas con bolsillos profundos."
    },
    {
        id: 267, isNew: true, title: "Beckham Hotel Collection Almohadas Estándar/Queen Set de 2", category: "Hogar", price: 799.00,
        images: ["https://m.media-amazon.com/images/I/71329CVoVDL.jpg"],
        description: "Almohadas de relleno de fibra suave con soporte para dormir de espalda, estómago o lado. Funda de microfibra hipoalergénica."
    },
    {
        id: 268, isNew: true, title: "Niagara Sleep Solution Cubrecolchón Queen Size - Bambú Suave", category: "Hogar", price: 1099.00,
        images: ["https://m.media-amazon.com/images/I/81YYCJW3PTL.jpg"],
        description: "Cubrecolchón acolchado de bambú que brinda frescura natural y alivio para el dolor de espalda. Ideal para personas calurosas."
    },
    {
        id: 269, isNew: true, title: "Keurig K-Express - Cafetera Monodosis K-Cup con 3 Tamaños", category: "Hogar", price: 1299.00,
        images: ["https://m.media-amazon.com/images/I/71xuVr0CPbL.jpg"],
        description: "Cafetera Keurig K-Express con depósito removible de 42oz, botón de carga fuerte y 3 tamaños de preparación. Cápsulas K-Cup."
    },
    {
        id: 270, isNew: true, title: "BEDLORE Protector de Colchón Queen - Impermeable y Transpirable", category: "Hogar", price: 399.00,
        images: ["https://m.media-amazon.com/images/I/71+omVwPiXL.jpg"],
        description: "Protector de colchón impermeable y silencioso con bolsillos profundos de 6 a 18 pulgadas. Suave, transpirable y lavable."
    },
    {
        id: 271, isNew: true, title: "Barossa Design Cortina de Baño Plástica Transparente con Imanes", category: "Hogar", price: 179.00,
        images: ["https://m.media-amazon.com/images/I/7136-eapqKL.jpg"],
        description: "Cortina de baño de PEVA transparente con ojillos antióxido y 3 imanes. Impermeable y fácil de limpiar. Tamaño estándar."
    },
    {
        id: 272, isNew: true, title: "OLANLY Alfombra de Baño 30x20cm - Chenilla Suave y Absorbente", category: "Hogar", price: 349.00,
        images: ["https://m.media-amazon.com/images/I/914ufIDbM1L.jpg"],
        description: "Alfombra de baño de chenilla extra suave con base antideslizante de goma. Lavable a máquina y de secado rápido."
    },
    {
        id: 273, isNew: true, title: "Zulay Kitchen Espumador de Leche Eléctrico - Batidor Manual Inalámbrico", category: "Hogar", price: 249.00,
        images: ["https://m.media-amazon.com/images/I/71hEfSvmWvL.jpg"],
        description: "Espumador de leche eléctrico inalámbrico Zulay, ideal para café, matcha, proteínas y más. Batería incluida y fácil de limpiar."
    },
    {
        id: 274, isNew: true, title: "Instant Pot Vortex Plus 6QT - Freidora de Aire 6 en 1", category: "Hogar", price: 1899.00,
        images: ["https://m.media-amazon.com/images/I/71GPWtT61gL.jpg"],
        description: "Freidora de aire Instant Pot Vortex Plus 6 cuartos con 6 funciones: freír, asar, deshidratar, hornear, recalentar y más."
    },
    {
        id: 275, isNew: true, title: "Amazon Basics Ganchos de Terciopelo Metálico 30 Piezas", category: "Hogar", price: 349.00,
        images: ["https://m.media-amazon.com/images/I/81yeSy2PbtL.jpg"],
        description: "Ganchos slim de terciopelo antideslizantes para ahorrar espacio en el clóset. Metal resistente con giro de 360 grados."
    },
    {
        id: 276, isNew: true, title: "RMOHRO Bolsas de Mudanza 6 Pack - Resistentes 210GSM 93L", category: "Hogar", price: 399.00,
        images: ["https://m.media-amazon.com/images/I/61iOoMW91ZL.jpg"],
        description: "Bolsas de mudanza extra resistentes con cremallera lateral completa, capacidad de 93L y soporte de hasta 220lbs. Plegables."
    },
    {
        id: 277, isNew: true, title: "Instant Pot Duo Plus 6QT - Olla Multifuncional 9 en 1", category: "Hogar", price: 1699.00,
        images: ["https://m.media-amazon.com/images/I/71nx65qZq6L.jpg"],
        description: "Olla de presión eléctrica 9 en 1: arrocera, olla lenta, vaporera, salteadora, yogurtera y más. Incluye app con 800 recetas."
    },
    {
        id: 278, isNew: true, title: "Mellanni Juego de Sábanas Queen - Hotel Luxury, Suaves y Frescas", category: "Hogar", price: 599.00,
        images: ["https://m.media-amazon.com/images/I/61AbPNNxrcL.jpg"],
        description: "Sábanas queen size de microfibra con resistencia a manchas, arrugas y decoloración. 4 piezas: ajustable, plana y 2 fundas."
    },
    {
        id: 279, isNew: true, title: "LEVOIT Purificador de Aire Core300 - Para Hogar, Alergias y Mascotas", category: "Hogar", price: 1099.00,
        images: ["https://m.media-amazon.com/images/I/71t-9BTIg9L.jpg"],
        description: "Purificador LEVOIT con filtro HEPA 3 en 1, cubre hasta 1073 ft², modo sueño silencioso y monitoreo de calidad del aire."
    },
    {
        id: 280, isNew: true, title: "Ninja Kitchen System - Procesador de Alimentos y Licuadora 1500W", category: "Hogar", price: 1699.00,
        images: ["https://m.media-amazon.com/images/I/81ME5sqz5TL.jpg"],
        description: "Sistema Ninja con jarra, bowl de 8 tazas y vasos para llevar. Ideal para smoothies, salsas, masas y bebidas congeladas."
    },
    {
        id: 281, isNew: true, title: "KitchenAid Tijeras de Cocina Universales con Funda Protectora", category: "Hogar", price: 249.00,
        images: ["https://m.media-amazon.com/images/I/51Byq+vTy1L.jpg"],
        description: "Tijeras KitchenAid de acero inoxidable con mango suave, aptas para lavavajillas y con funda protectora de silicona."
    },
    {
        id: 282, isNew: true, title: "Fullstar Cortador de Verduras Profesional - Picador 4 en 1", category: "Hogar", price: 349.00,
        images: ["https://m.media-amazon.com/images/I/81GZZyozv-L.jpg"],
        description: "Picador de verduras Fullstar 4 en 1 con contenedor. Corta en cubos, espiraliza y rebanada. Incluye 5 cuchillas de acero."
    },
    {
        id: 283, isNew: true, title: "Rubbermaid Brilliance Envases de Vidrio para Alimentos Set 9pz", category: "Hogar", price: 599.00,
        images: ["https://m.media-amazon.com/images/I/71H+hPWNagL.jpg"],
        description: "Set de 9 contenedores de vidrio Rubbermaid con tapas herméticas a prueba de fugas. Aptos para microondas, horno y congelador."
    },
    {
        id: 284, isNew: true, title: "Frost Buddy Enfriador Universal de Latas - Acero Inoxidable", category: "Hogar", price: 249.00,
        images: ["https://m.media-amazon.com/images/I/81kGfGTdlVL.jpg"],
        description: "Enfriador de latas de acero inoxidable de doble pared. Ajusta latas de 12 y 16 oz y botellas slim. Mantiene tu bebida fría."
    },
    {
        id: 285, isNew: true, title: "YETI Rambler Vaso Térmico 42oz con Tapa y Popote", category: "Hogar", price: 899.00,
        images: ["https://m.media-amazon.com/images/I/61mvMYrsVtL.jpg"],
        description: "Vaso YETI Rambler de 42oz con aislamiento al vacío, tapa con popote, apto para lavavajillas y compatible con portavasos."
    },
    {
        id: 286, isNew: true, title: "Owala SmoothSip Slider - Vaso Térmico de Café Acero Inoxidable 12oz", category: "Hogar", price: 349.00,
        images: ["https://m.media-amazon.com/images/I/311JdFvhtVL.jpg"],
        description: "Vaso térmico para café Owala SmoothSip con tapa deslizante, acero inoxidable, mantiene bebidas frías o calientes."
    },
    {
        id: 287, isNew: true, title: "Ninja Fit Licuadora Personal 700W - Batidos y Smoothies", category: "Hogar", price: 899.00,
        images: ["https://m.media-amazon.com/images/I/710oNE8RCjL.jpg"],
        description: "Licuadora personal Ninja Fit de 700W con 2 vasos para llevar de 16oz con tapas para smoothies y bebidas congeladas."
    },
    {
        id: 288, isNew: true, title: "Alpha Grillers Termómetro de Carne Digital Instantáneo", category: "Hogar", price: 249.00,
        images: ["https://m.media-amazon.com/images/I/71Ll1RRo0yL.jpg"],
        description: "Termómetro de cocina digital con lectura instantánea, pantalla LCD retroiluminada y sonda de acero inoxidable para asados y horno."
    },
    {
        id: 289, isNew: true, title: "ThermoPro TP19H Termómetro de Carne Digital 1 Segundo", category: "Hogar", price: 279.00,
        images: ["https://m.media-amazon.com/images/I/71GAhr0v1hL.jpg"],
        description: "Termómetro digital con sensor de movimiento, lectura en 1 segundo y pantalla giratoria. Ideal para parrilla, horno y aceite."
    },
    {
        id: 290, isNew: true, title: "YARRAMATE Rociador de Aceite de Oliva de Vidrio 470ml", category: "Hogar", price: 199.00,
        images: ["https://m.media-amazon.com/images/I/71ZjnwrH7iL.jpg"],
        description: "Rociador de aceite de vidrio con control de porciones, ideal para ensaladas, freidoras de aire y parrillas. Incluye calcomanías."
    },
    {
        id: 291, isNew: true, title: "STANLEY IceFlow Vaso Térmico con Popote 30oz - Acero Inoxidable", category: "Hogar", price: 549.00,
        images: ["https://m.media-amazon.com/images/I/41Ai-GLQzQL.jpg"],
        description: "Vaso STANLEY IceFlow con tapa giratoria y popote abatible, acero inoxidable aislado, resistente a fugas y apto para portavasos."
    },
    {
        id: 292, isNew: true, title: "STANLEY Quencher H2.0 Vaso 30oz con Tapa y Popote", category: "Hogar", price: 549.00,
        images: ["https://m.media-amazon.com/images/I/51zaCVh6SIL.jpg"],
        description: "STANLEY Quencher H2.0 con tapa Flowstate de 3 posiciones, acero inoxidable aislado al vacío y compatible con portavasos."
    },
    {
        id: 293, isNew: true, title: "upsimples Marco para Fotos 11x14 - Marco Negro de Pared", category: "Hogar", price: 199.00,
        images: ["https://m.media-amazon.com/images/I/71Si2QlAb3L.jpg"],
        description: "Marco para fotos de pared 11x14 pulgadas, muestra fotos 8x10 con tapete o 11x14 sin tapete. Diseño elegante en negro."
    },
    {
        id: 294, isNew: true, title: "LEVOIT Purificador de Aire Core Mini-P - Compacto para Escritorio", category: "Hogar", price: 699.00,
        images: ["https://m.media-amazon.com/images/I/71wGv7Fh2AL.jpg"],
        description: "Purificador compacto LEVOIT con filtro 3 en 1, difusor de aromas, modo silencioso y filtración de humo, polen y polvo."
    },
    {
        id: 295, isNew: true, title: "Bolsas de Mudanza Extra Resistentes 6 Pack - Organización y Almacenaje", category: "Hogar", price: 449.00,
        images: ["https://m.media-amazon.com/images/I/71izg8Ai-KL.jpg"],
        description: "Bolsas de mudanza de gran capacidad con cremallera resistente, asas cómodas y tela duradera. Alternativa a cajas de cartón."
    },
    {
        id: 296, isNew: true, title: "Owala FreeSip Botella de Agua Acero Inoxidable 24oz con Popote", category: "Hogar", price: 449.00,
        images: ["https://m.media-amazon.com/images/I/41FY3GlTX9L.jpg"],
        description: "Botella térmica Owala FreeSip con popote y boca ancha, acero inoxidable, libre de BPA y perfecta para viajes."
    },
    {
        id: 297, isNew: true, title: "HydroJug Traveler Botella de Agua 40oz con Asa y Popote", category: "Hogar", price: 499.00,
        images: ["https://m.media-amazon.com/images/I/41Yqf0iEo6L.jpg"],
        description: "Botella HydroJug Traveler de 40oz con aislamiento, acero inoxidable, popote abatible y base de goma antiderrapante."
    },
    {
        id: 298, isNew: true, title: "KitchenAid Set de Guantes de Horno de Silicona 2 Piezas", category: "Hogar", price: 249.00,
        images: ["https://m.media-amazon.com/images/I/617z6N3l59L.jpg"],
        description: "Guantes de horno KitchenAid de silicona acanalada, resistentes al calor, 7.5x13 pulgadas, suaves y flexibles. A prueba de calor."
    },
    {
        id: 299, isNew: true, title: "BISSELL Little Green Limpiador de Alfombras Portátil - Mascotas y Autos", category: "Hogar", price: 2299.00,
        images: ["https://m.media-amazon.com/images/I/71Zg+lIkXeL.jpg"],
        description: "Limpiador profundo portátil BISSELL con herramienta autolimpiante HydroRinse, ideal para alfombras, tapicería y autos."
    },
    {
        id: 300, isNew: true, title: "STANLEY Quencher ProTour Vaso 30oz con Tapa a Prueba de Fugas", category: "Hogar", price: 549.00,
        images: ["https://m.media-amazon.com/images/I/51fyKEXIv5L.jpg"],
        description: "STANLEY ProTour con popote integrado y tapa a prueba de fugas, acero inoxidable aislado, apto para portavasos."
    },
    {
        id: 301, isNew: true, title: "Zevo Recambios para Trampa de Insectos Voladores 4 Paq - Original", category: "Hogar", price: 249.00,
        images: ["https://m.media-amazon.com/images/I/81uXJAVhd1L.jpg"],
        description: "Cartuchos de recambio oficiales Zevo con tecnología Trap+Lock para atrapar moscas, jejenes y moscas de fruta."
    },
    {
        id: 302, isNew: true, title: "Zevo Trampa para Insectos Voladores Enchufable - Base + 3 Recambios", category: "Hogar", price: 399.00,
        images: ["https://m.media-amazon.com/images/I/81oM9Fx8QaL.jpg"],
        description: "Trampa Zevo enchufable con luz azul y UV, sin químicos ni desorden. Incluye base y 3 cartuchos para moscas y jejenes."
    },
    {
        id: 303, isNew: true, title: "Zevo Trampas para Insectos Voladores 2 Paq - Base + Recambios", category: "Hogar", price: 499.00,
        images: ["https://m.media-amazon.com/images/I/81uxQ4MUSlL.jpg"],
        description: "Pack de 2 trampas Zevo con bases y cartuchos, tecnología de luz azul y UV para atrapar moscas domésticas y de fruta."
    },
    {
        id: 304, isNew: true, title: "Air Fryer Forros de Papel 125 Piezas - Antiadherentes 8\"", category: "Hogar", price: 299.00,
        images: ["https://m.media-amazon.com/images/I/81Fr+9o0iWL.jpg"],
        description: "Forros de papel para freidora de aire, antiadherentes y resistentes al aceite. Tamaño 8 pulgadas para canastas de 5-8 cuartos."
    },
    {
        id: 305, isNew: true, title: "Rubbermaid Brilliance Envases Plásticos para Alimentos Set 5pz", category: "Hogar", price: 449.00,
        images: ["https://m.media-amazon.com/images/I/81Ap89R-ajL.jpg"],
        description: "Set de 5 contenedores Rubbermaid Brilliance Tritan con tapas herméticas, libres de BPA, ideales para preparación de comidas."
    },
];

// Placeholder para imágenes rotas
const IMG_PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f5f5f5'/%3E%3Cpath d='M70 70h60l15 20h30v60H25V90h30l15-20z' fill='%23ddd' stroke='%23bbb' stroke-width='2'/%3E%3Ccircle cx='100' cy='110' r='18' fill='%23ddd' stroke='%23bbb' stroke-width='2'/%3E%3Ctext x='100' y='160' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%23aaa'%3EImagen no%3C/text%3E%3Ctext x='100' y='178' text-anchor='middle' font-family='sans-serif' font-size='14' fill='%23aaa'%3Edisponible%3C/text%3E%3C/svg%3E";
function handleImgError(img) {
    if (img.src === IMG_PLACEHOLDER) return;
    img.src = IMG_PLACEHOLDER;
    img.style.objectFit = "contain";
}

// ==========================================
// 2. ELEMENTOS DEL DOM
// ==========================================
const inicioView = document.getElementById('inicio-view');
const catalogView = document.getElementById('catalog-view');
const nosotrosView = document.getElementById('nosotros-view');
const btnInicio = document.getElementById('nav-inicio');
const btnNosotros = document.getElementById('nav-nosotros');
const btnContactoNav = document.getElementById('nav-contacto');
const dropBtn = document.querySelector('.dropbtn');
const dropdownContent = document.querySelector('.dropdown-content');
const grid = document.getElementById('product-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const sectionTitle = document.getElementById('section-title');
const btnExplorar = document.getElementById('btn-explorar');
const homeCatCards = document.querySelectorAll('.cat-card');
const logoLink = document.getElementById('logo-link');
const navbar = document.querySelector('.navbar');

// Modales
const modal = document.getElementById('product-modal');
const closeBtn = document.querySelector('.close-btn');
const modalAddBtn = document.getElementById('modal-add-btn');
const contactModal = document.getElementById('contact-modal');
const closeContactBtn = document.querySelector('.close-contact-btn');
const contactForm = document.getElementById('product-contact-form');
const formContainer = document.getElementById('form-container');
const successMessage = document.getElementById('success-message');
const closeSuccessBtn = document.querySelector('.close-success-btn');
const inputClientProduct = document.getElementById('client-product');
const pagination = document.getElementById('pagination');
const prevPageBtn = document.getElementById('prev-page');
const nextPageBtn = document.getElementById('next-page');
const pageNumbers = document.getElementById('page-numbers');
const perPageSelect = document.getElementById('per-page');
const sortSelect = document.getElementById('sort-by');
const categoryBanner = document.getElementById('category-banner');
const bannerTitle = document.getElementById('banner-title');
const bannerText = document.getElementById('banner-text');

// ==========================================
// 3. VARIABLES DE ESTADO GLOBALES
// ==========================================
let currentCategory = "Todos";
let currentSearchTerm = "";
let productoSeleccionado = "";
let currentPage = 1;
let productsPerPage = parseInt(perPageSelect.value) || 6;
let currentSort = 'default';

// ==========================================
// 4. NUEVO: MOTOR DE NAVEGACIÃ“N (CON HISTORIAL)
// ==========================================

// Función centralizada para controlar todas las vistas y el historial
function navigateTo(view, category = "Todos", addToHistory = true) {
    // 1. Ocultar todas las vistas
    inicioView.style.display = 'none';
    catalogView.style.display = 'none';
    nosotrosView.style.display = 'none';
    
    // 2. Resetear clases activas del menú
    filterBtns.forEach(b => b.classList.remove('active'));
    btnInicio.classList.remove('active');
    btnNosotros.classList.remove('active');
    
    // 3. Procesar la vista solicitada
    if (view === 'inicio') {
        inicioView.style.display = 'block';
        btnInicio.classList.add('active');
    } 
    else if (view === 'nosotros') {
        nosotrosView.style.display = 'block';
        btnNosotros.classList.add('active');
    } 
    else if (view === 'catalog') {
        catalogView.style.display = 'block';
        currentCategory = category;
        if (addToHistory) { currentPage = 1; currentSort = 'default'; sortSelect.value = 'default'; }
        
        // Iluminar la categoría en el menú si aplica
        if(category !== "Todos") {
            const dropLink = document.querySelector(`.dropdown-content .filter-btn[data-category="${category}"]`);
            if(dropLink) dropLink.classList.add('active');
        }
        
        // Si el usuario cambia de categoría manualmente, limpiamos la barra de búsqueda
        if (addToHistory && currentSearchTerm !== "") {
            searchInput.value = "";
            currentSearchTerm = "";
        }
        
        renderProducts();
    }

    // 4. Mágia del Historial: Registrar en el navegador (si no venimos del botón "Atrás")
    if (addToHistory) {
        const state = { view: view, category: category };
        // Le agregamos un # a la URL para que el usuario visualmente sepa en qué sección está
        const urlHash = view === 'catalog' && category !== 'Todos' ? `#${category.toLowerCase()}` : `#${view}`;
        history.pushState(state, '', urlHash);
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ------------------------------------------
// EVENTOS DE LOS BOTONES HACIA EL MOTOR DE NAVEGACIÃ“N
// ------------------------------------------

btnInicio.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('inicio');
});

logoLink.addEventListener('click', (e) => {
    e.preventDefault();

    const origHTML = logoLink.innerHTML;
    const text = logoLink.innerText;
    const chars = text.split('');

    logoLink.innerHTML = '';
    logoLink.style.position = 'relative';
    logoLink.style.display = 'inline-flex';
    logoLink.style.gap = '0';
    logoLink.style.justifyContent = 'center';

    const letters = chars.map((char, i) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.display = 'inline-block';
        span.style.transition = 'color 0.1s ease, text-shadow 0.1s ease';
        span.style.color = '#e2e8f0';
        logoLink.appendChild(span);
        return span;
    });

    let index = 0;

    function neonWave() {
        if (index > 0) {
            letters[index - 1].style.color = '#e2e8f0';
            letters[index - 1].style.textShadow = 'none';
        }

        if (index >= letters.length) {
            setTimeout(() => {
                logoLink.innerHTML = origHTML;
                logoLink.style.position = '';
                logoLink.style.display = '';
                logoLink.style.gap = '';
                logoLink.style.justifyContent = '';
                navigateTo('inicio');
            }, 300);
            return;
        }

        const el = letters[index];
        el.style.color = '#2563eb';
        el.style.textShadow = '0 0 20px #2563eb, 0 0 60px #2563eb, 0 0 100px #2563eb';

        index++;
        setTimeout(neonWave, 120);
    }

    neonWave();
});

btnNosotros.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('nosotros');
});

// Botones de Categorías (Menú Superior)
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('catalog', e.target.getAttribute('data-category'));
        dropdownContent.classList.remove('show-menu');
    });
});

// Botón de Hero (Explorar)
if (btnExplorar) {
    btnExplorar.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo('catalog', 'Todos');
    });
}

// Tarjetas Visuales de la Página de Inicio
homeCatCards.forEach(card => {
    card.addEventListener('click', () => {
        navigateTo('catalog', card.getAttribute('data-category'));
    });
});

// Lógica de Búsqueda
searchInput.addEventListener('input', (e) => {
    currentSearchTerm = e.target.value;
    currentPage = 1;
    currentSort = 'default';
    sortSelect.value = 'default';
    
    // Si escribe y está en inicio/nosotros, lo mandamos al catálogo automáticamente
    if (catalogView.style.display !== 'block') {
        navigateTo('catalog', 'Todos');
    } else {
        // Si ya está en el catálogo, solo renderizamos sin agregar al historial
        renderProducts();
    }
});

// Eventos del Menú Desplegable
dropBtn.addEventListener('click', (e) => {
    e.preventDefault();
    dropdownContent.classList.toggle('show-menu');
});

window.addEventListener('click', (e) => {
    if (!e.target.matches('.dropbtn')) {
        if (dropdownContent && dropdownContent.classList.contains('show-menu')) {
            dropdownContent.classList.remove('show-menu');
        }
    }
});

// ------------------------------------------
// ESCUCHAR LA FLECHA DE "ATRÁS" DEL NAVEGADOR
// ------------------------------------------
window.addEventListener('popstate', (e) => {
    // El navegador nos envía un objeto 'e.state' con los datos de la vista anterior
    if (e.state) {
        // false = no lo volvemos a meter al historial
        navigateTo(e.state.view, e.state.category, false); 
    } else {
        // Estado por defecto si retroceden hasta el principio de la carga
        navigateTo('inicio', 'Todos', false);
    }
});

// ------------------------------------------
// INICIALIZACIÃ“N DE LA PÁGINA
// ------------------------------------------
// Registra el punto de partida en el historial al cargar la web
history.replaceState({ view: 'inicio', category: 'Todos' }, '', '#inicio');


// ==========================================
// 4b. DATOS DE BANNER POR CATEGORÍA
// ==========================================
const categoryBanners = {
    'Refacciones': {
        title: 'Refacciones Automotrices',
        text: 'Encuentra las mejores piezas y accesorios para tu vehículo. Calidad y rendimiento garantizado.',
        image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&q=80&w=1920'
    },
    'Electrónica': {
        title: 'Tecnología de Vanguardia',
        text: 'Descubre lo último en electrónica e innovación. Productos premium para tu estilo de vida digital.',
        image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?auto=format&fit=crop&q=80&w=1920'
    },
    'Hogar': {
        title: 'Hogar y Estilo de Vida',
        text: 'Transforma tu espacio con productos diseñados para tu bienestar. Comodidad y diseño en cada detalle.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1920'
    }
};

// ==========================================
// 5a. FUNCIÃ“N DE ORDENAMIENTO
// ==========================================
function sortProducts(products, sortBy) {
    const sorted = [...products];
    switch (sortBy) {
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            sorted.sort((a, b) => a.title.localeCompare(b.title));
            break;
        case 'name-desc':
            sorted.sort((a, b) => b.title.localeCompare(a.title));
            break;
    }
    return sorted;
}

// ==========================================
// 5b. RENDERIZADO PRINCIPAL (SKELETONS Y TARJETAS)
// ==========================================
function renderProducts() {
    grid.innerHTML = "";

    for(let i = 0; i < productsPerPage; i++) { 
        grid.innerHTML += `
            <div class="skeleton-card">
                <div class="skeleton skeleton-img"></div>
                <div class="skeleton-content">
                    <div class="skeleton skeleton-text-short"></div>
                    <div class="skeleton skeleton-text-long"></div>
                    <div class="skeleton skeleton-btn"></div>
                </div>
            </div>
        `;
    }

    let filteredProducts = [];
    if (currentSearchTerm.trim() !== "") {
        sectionTitle.innerText = `Resultados para "${currentSearchTerm}"`;
        const searchTerm = currentSearchTerm.toLowerCase();
        filteredProducts = products.filter(p => 
            p.title.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm)
        );
    } else if (currentCategory === "Todos") {
        sectionTitle.innerText = "Novedades Destacadas";
        filteredProducts = products.filter(p => p.isNew === true);
    } else {
        sectionTitle.innerText = `Catálogo: ${currentCategory}`;
        filteredProducts = products.filter(p => p.category === currentCategory);
    }

    if (currentSearchTerm.trim() !== "" || currentCategory === "Todos") {
        categoryBanner.style.display = 'none';
    } else {
        const banner = categoryBanners[currentCategory];
        if (banner) {
            bannerTitle.textContent = banner.title;
            bannerText.textContent = banner.text;
            categoryBanner.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.65)), url('${banner.image}')`;
            categoryBanner.style.display = 'block';
        }
    }

    clearTimeout(window.loadingTimeout);
    window.loadingTimeout = setTimeout(() => {
        grid.innerHTML = ""; 

        if (filteredProducts.length === 0) {
            grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #64748b; font-size: 1.2rem; padding: 3rem 0;">No se encontraron productos que coincidan con tu búsqueda.</p>`;
            pagination.style.display = 'none';
            return;
        }

        if (currentSort !== 'default') {
            filteredProducts = sortProducts(filteredProducts, currentSort);
        }

        const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

        if (currentPage > totalPages) currentPage = totalPages;

        const start = (currentPage - 1) * productsPerPage;
        const pageProducts = filteredProducts.slice(start, start + productsPerPage);

        pageProducts.forEach((product, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            card.onclick = () => openModal(product);

            const newBadge = product.isNew && currentCategory !== "Todos" 
                ? `<span style="position:absolute; top:10px; right:10px; background:var(--accent-color); color:white; font-size:0.7rem; padding:4px 8px; border-radius:4px; font-weight:bold; z-index:10;">NUEVO</span>` 
                : '';

            card.innerHTML = `
                <div style="position: relative; overflow: hidden; border-radius: 12px 12px 0 0;">
                    ${newBadge}
                    <img src="${product.images[0]}" alt="${product.title}" onerror="handleImgError(this)">
                </div>
                <div class="card-content">
                    <span class="card-category">${product.category}</span>
                    <h3 class="card-title">${product.title}</h3>
                    <p class="card-price">$${product.price.toLocaleString('es-MX', {minimumFractionDigits: 2})} MXN</p>
                    <button class="btn-primary" onclick="event.stopPropagation(); addToCartById(${product.id})">Agregar al carrito</button>
                </div>
            `;
            
            card.style.animation = "slideUp 0.5s ease forwards";
            card.style.animationDelay = `${index * 0.05}s`;
            card.style.opacity = "0"; 
            
            grid.appendChild(card);
        });

        renderPagination(totalPages);
    }, 600); 
}

// ==========================================
// 5b. PAGINACIÃ“N
// ==========================================
function renderPagination(totalPages) {
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }

    pagination.style.display = 'flex';
    pageNumbers.innerHTML = '';

    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;

    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (endPage - startPage < 4) {
        if (startPage === 1) {
            endPage = Math.min(totalPages, startPage + 4);
        } else {
            startPage = Math.max(1, endPage - 4);
        }
    }

    if (startPage > 1) {
        pageNumbers.appendChild(createPageBtn(1));
        if (startPage > 2) {
            const dots = document.createElement('span');
            dots.className = 'page-btn';
            dots.style.border = 'none';
            dots.style.background = 'none';
            dots.style.cursor = 'default';
            dots.textContent = '...';
            pageNumbers.appendChild(dots);
        }
    }

    for (let i = startPage; i <= endPage; i++) {
        pageNumbers.appendChild(createPageBtn(i));
    }

    if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
            const dots = document.createElement('span');
            dots.className = 'page-btn';
            dots.style.border = 'none';
            dots.style.background = 'none';
            dots.style.cursor = 'default';
            dots.textContent = '...';
            pageNumbers.appendChild(dots);
        }
        pageNumbers.appendChild(createPageBtn(totalPages));
    }
}

function createPageBtn(page) {
    const btn = document.createElement('button');
    btn.className = 'page-btn';
    if (page === currentPage) btn.classList.add('active');
    btn.textContent = page;
    btn.addEventListener('click', () => {
        currentPage = page;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderProducts();
    });
    return btn;
}

// ==========================================
// 6. LÃ“GICA DEL MODAL DE PRODUCTO (GALERÍA)
// ==========================================
function openModal(itemInput) {
    const product = typeof itemInput === 'number' ? products.find(p => p.id === itemInput) : itemInput;
    const mainImg = document.getElementById('modal-main-img');
    const thumbnailsContainer = document.getElementById('modal-thumbnails');
    modalProduct = product;
    
    mainImg.src = product.images[0];
    mainImg.onerror = () => handleImgError(mainImg);
    thumbnailsContainer.innerHTML = '';
    
    product.images.forEach((imgSrc, index) => {
        const thumb = document.createElement('img');
        thumb.src = imgSrc;
        thumb.onerror = () => handleImgError(thumb);
        thumb.className = `thumbnail ${index === 0 ? 'active' : ''}`;
        
        thumb.addEventListener('click', () => {
            mainImg.style.opacity = 0;
            setTimeout(() => {
                mainImg.src = imgSrc;
                mainImg.style.opacity = 1;
            }, 200);
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
        
        thumbnailsContainer.appendChild(thumb);
    });

    document.getElementById('modal-category').innerText = product.category;
    document.getElementById('modal-category').className = 'card-category';
    document.getElementById('modal-title').innerText = product.title;
    document.getElementById('modal-price').innerText = `$${product.price.toLocaleString('es-MX', {minimumFractionDigits: 2})} MXN`;
    document.getElementById('modal-desc').innerText = product.description;
    
    productoSeleccionado = product.title;
    modal.classList.add('show');
}

// ==========================================
// 7. LÃ“GICA DEL MODAL DE CONTACTO
// ==========================================
btnContactoNav.addEventListener('click', (e) => {
    e.preventDefault();
    inputClientProduct.value = "Consulta General"; 
    
    formContainer.style.display = 'block';
    successMessage.style.display = 'none';
    
    document.getElementById('client-name').value = '';
    document.getElementById('client-phone').value = '';
    document.getElementById('client-email').value = '';
    
    contactModal.classList.add('show');
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); 
    formContainer.style.display = 'none';
    successMessage.style.display = 'block';
});

// ==========================================
// 8. EVENTOS DE CIERRE DE MODALES
// ==========================================
function closeContactModal() {
    contactModal.classList.remove('show');
}

closeBtn.addEventListener('click', () => modal.classList.remove('show'));
closeContactBtn.addEventListener('click', closeContactModal);
closeSuccessBtn.addEventListener('click', closeContactModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('show');
    if (e.target === contactModal) closeContactModal();
});

// ==========================================
// 9. EVENTOS DE PAGINACIÃ“N
// ==========================================
prevPageBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        window.scrollTo({ top: 0, behavior: 'smooth' });
        renderProducts();
    }
});

nextPageBtn.addEventListener('click', () => {
    currentPage++;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderProducts();
});

// ==========================================
// 10. SELECTOR DE PRODUCTOS POR PÁGINA
// ==========================================
perPageSelect.addEventListener('change', () => {
    productsPerPage = parseInt(perPageSelect.value);
    currentPage = 1;
    renderProducts();
});

// ==========================================
// 11. SELECTOR DE ORDENAMIENTO
// ==========================================
sortSelect.addEventListener('change', () => {
    currentSort = sortSelect.value;
    currentPage = 1;
    renderProducts();
});

// ==========================================
// 12. NAVBAR TRANSLÃšCIDO AL SCROLL
// ==========================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ==========================================
// 13. CARRITO DE COMPRAS
// ==========================================
const cartBtn = document.getElementById('cart-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartCloseBtn = document.getElementById('cart-close');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total');
const payBtn = document.getElementById('pay-btn');

let modalProduct = null;
let cart = [];

function loadCart() {
    try {
        cart = JSON.parse(localStorage.getItem('vermont_cart') || '[]');
    } catch (e) {
        cart = [];
    }
}

function saveCart() {
    localStorage.setItem('vermont_cart', JSON.stringify(cart));
}

function formatMoney(n) {
    return n.toLocaleString('es-MX', { minimumFractionDigits: 2 });
}

function cartTotal() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function addToCart(product) {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
        existing.qty++;
    } else {
        cart.push({ id: product.id, title: product.title, price: product.price, image: product.images[0], qty: 1 });
    }
    saveCart();
    updateCartUI();
    showAddedToCartPopup(product);
}

function addToCartById(id) {
    const p = products.find(pr => pr.id === id);
    if (p) addToCart(p);
}

// Popup de confirmación "Producto Agregado"
const addedPopup = document.getElementById('added-popup');
const addedImage = document.getElementById('added-image');
const addedTitle = document.getElementById('added-title');
const addedPrice = document.getElementById('added-price');
const addedContinue = document.getElementById('added-continue');
const addedViewCart = document.getElementById('added-view-cart');
let addedPopupTimer = null;

function showAddedToCartPopup(product) {
    if (!addedPopup) return;
    clearTimeout(addedPopupTimer);
    addedImage.src = product.images[0];
    addedTitle.textContent = product.title;
    addedPrice.textContent = `$${formatMoney(product.price)} MXN`;
    addedPopup.classList.add('show');
    addedPopupTimer = setTimeout(hideAddedToCartPopup, 7000);
}

function hideAddedToCartPopup() {
    if (addedPopup) addedPopup.classList.remove('show');
    clearTimeout(addedPopupTimer);
}

addedContinue.addEventListener('click', hideAddedToCartPopup);

addedViewCart.addEventListener('click', () => {
    hideAddedToCartPopup();
    openCart();
});

document.addEventListener('click', (e) => {
    if (addedPopup && addedPopup.classList.contains('show') && !addedPopup.contains(e.target)) {
        hideAddedToCartPopup();
    }
});

function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    updateCartUI();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = count;
    cartCountEl.style.display = count > 0 ? 'flex' : 'none';

    cartItemsEl.innerHTML = '';
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="cart-empty">Tu carrito está vacío.</p>';
    } else {
        cart.forEach(item => {
            const row = document.createElement('div');
            row.className = 'cart-item';
            row.innerHTML = `
                <img src="${item.image}" alt="${item.title}" onerror="handleImgError(this)">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <span class="cart-item-price">$${formatMoney(item.price)} MXN</span>
                    <div class="cart-item-actions">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Eliminar</button>
                    </div>
                </div>
            `;
            cartItemsEl.appendChild(row);
        });
    }
    cartTotalEl.textContent = `$${formatMoney(cartTotal())} MXN`;
}

function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('show');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartCloseBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

modalAddBtn.addEventListener('click', () => {
    if (!modalProduct) return;
    addToCart(modalProduct);
    modal.classList.remove('show');
});

payBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Tu carrito está vacío',
            text: 'Agrega productos antes de pagar.',
            confirmButtonColor: '#E3262A'
        });
        return;
    }
    Swal.fire({
        icon: 'info',
        title: 'Estamos en construcción',
        text: 'El sistema de pago está en construcción. ¡Pronto podrás completar tu compra!',
        confirmButtonColor: '#E3262A'
    });
});

loadCart();
updateCartUI();