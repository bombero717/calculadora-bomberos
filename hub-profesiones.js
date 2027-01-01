const HUB_PROFESIONES = [
  {
    "nombre": "Bomberos",
    "slug": "bomberos",
    "propia": true,
    "badge": "Coef. 0,20",
    "badgeColor": "emerald"
  },
  {
    "nombre": "Bomberos Forestales",
    "slug": "bomberos-forestales",
    "propia": true,
    "categoria": "Forestal y Medio Ambiente",
    "badge": "Coef. 0,20",
    "badgeColor": "emerald"
  },
  {
    "nombre": "Policía Local",
    "slug": "policia-local",
    "propia": true,
    "badge": "Coef. 0,20",
    "badgeColor": "emerald",
    "alias": "guardia urbano, policía municipal, municipal, guardia municipal"
  },
  {
    "nombre": "Policía Nacional",
    "slug": "policia-nacional",
    "propia": true,
    "badge": "Funcionario",
    "badgeColor": "indigo",
    "alias": "clases pasivas, agente de policía, inspector de policía"
  },
  {
    "nombre": "Guardia Civil",
    "slug": "guardia-civil",
    "propia": true,
    "badge": "Empleado público",
    "badgeColor": "lime",
    "alias": "clases pasivas"
  },
  {
    "nombre": "Ertzaintza",
    "slug": "ertzaintza",
    "propia": true,
    "badge": "Coef. 0,20",
    "badgeColor": "emerald",
    "alias": "ertzaina, ertzainas"
  },
  {
    "nombre": "Mossos d'Esquadra",
    "slug": "mossos-desquadra",
    "propia": true,
    "badge": "Coef. 0,20",
    "badgeColor": "emerald"
  },
  {
    "nombre": "Policía Foral de Navarra",
    "slug": "policia-foral-navarra",
    "propia": true,
    "badge": "Coef. 0,20",
    "badgeColor": "emerald"
  },
  {
    "nombre": "Varios cuerpos con coeficiente",
    "slug": "varios-cuerpos-coeficiente",
    "propia": true,
    "badge": "Coef. 0,20",
    "badgeColor": "emerald",
    "alias": "cambio de cuerpo, varios cuerpos, sumar coeficientes, policía local y bombero"
  },
  {
    "nombre": "Jubilación Ordinaria (Régimen General)",
    "slug": "jubilacion-ordinaria",
    "propia": true
  },
  {
    "nombre": "Funcionarios Docentes",
    "slug": "funcionarios-docentes",
    "propia": true,
    "badge": "Empleado público",
    "badgeColor": "lime",
    "alias": "clases pasivas, profesor, profesores, profesora, maestro, maestra, docente, docentes, maestro de educación primaria, maestro de educación infantil"
  },
  {
    "nombre": "Administración General del Estado",
    "slug": "administracion-general-estado",
    "propia": true,
    "badge": "Funcionario",
    "badgeColor": "indigo",
    "alias": "clases pasivas, técnico de prestaciones, funcionario, funcionaria, funcionarios, funcionario del Estado, funcionaria del Estado"
  },
  {
    "nombre": "Carrera Judicial y Fiscal",
    "slug": "carrera-judicial-fiscal",
    "propia": true,
    "badge": "Funcionario",
    "badgeColor": "indigo",
    "alias": "clases pasivas, carrera judicial, carrera fiscal"
  },
  {
    "nombre": "Fuerzas Armadas",
    "slug": "fuerzas-armadas",
    "propia": true,
    "badge": "Empleado público",
    "badgeColor": "lime",
    "alias": "clases pasivas, militar, militares, militar de carrera, oficial del ejército, suboficial"
  },
  {
    "nombre": "Minería",
    "slug": "mineria",
    "propia": true,
    "badge": "Coef. 0,05-0,50",
    "badgeColor": "emerald",
    "alias": "peón de minas, minero de interior, operador de perforadora de rocas, operador de trituradora, barrenero, dinamitero"
  },
  {
    "nombre": "Ferroviarios",
    "slug": "ferroviarios",
    "propia": true,
    "badge": "Coef. 0,10-0,15",
    "badgeColor": "emerald",
    "alias": "maquinista de tren, agente de tren, revisor de tren, revisora de tren, ferroviario, ferroviaria, Renfe, Adif"
  },
  {
    "nombre": "Artistas",
    "slug": "artistas",
    "propia": true,
    "badge": "Jubilación anticipada",
    "badgeColor": "emerald",
    "alias": "coreógrafos, figurantes y extras de cine y tv, artista callejero, artista de variedades, humorista, marionetista, artista circense, bailarín, cantante"
  },
  {
    "nombre": "Profesionales Taurinos",
    "slug": "toreros",
    "propia": true,
    "badge": "Edad reducida",
    "badgeColor": "emerald",
    "alias": "torero, matador, rejoneador, novillero, banderillero, picador, mozo de espadas"
  },
  {
    "nombre": "Marina Mercante",
    "slug": "marina-mercante",
    "propia": true,
    "badge": "Coef. 0,20-0,40",
    "badgeColor": "emerald",
    "alias": "capitán de la marina mercante, oficial de puente, piloto de la marina mercante, oficial de máquinas, jefe de máquinas, marinero de la marina mercante, contramaestre, cocinero de buque, marinero"
  },
  {
    "nombre": "Pesca",
    "slug": "pesca",
    "propia": true,
    "badge": "Coef. 0,15-0,40",
    "badgeColor": "emerald",
    "alias": "capitán de barco pesquero, patrón de pesca, marinero pescador de altura, pescador de bajura, marinero, pescador, pescadora, patrón de barco"
  },
  {
    "nombre": "Estiba Portuaria",
    "slug": "estiba-portuaria",
    "propia": true,
    "badge": "Coef. 0,30",
    "badgeColor": "emerald"
  },
  {
    "nombre": "Marisqueo",
    "slug": "marisqueo",
    "propia": true,
    "badge": "Coef. 0,15",
    "badgeColor": "emerald",
    "alias": "mariscador, mariscadora, mariscadores, percebeiro, percebeira"
  },
  {
    "nombre": "Buzos Profesionales",
    "slug": "buzos",
    "propia": true,
    "badge": "Coef. 0,15",
    "badgeColor": "emerald",
    "alias": "buzo comercial de construcción, buzo de rescate, buzo recolector"
  },
  {
    "nombre": "Jubilación por Discapacidad",
    "slug": "jubilacion-discapacidad",
    "propia": true,
    "alias": "discapacitado, discapacitada, minusválido, minusválida, minusvalía, ciego, ciega, invidente"
  },
  {
    "nombre": "Personal de Vuelo",
    "slug": "personal-de-vuelo",
    "propia": true,
    "badge": "Coef. 0,30-0,40",
    "badgeColor": "emerald",
    "alias": "piloto, pilotos, copiloto, aviador, tripulante técnico de vuelo, comandante, comandante de vuelo, instructor de vuelo"
  },
  {
    "nombre": "Intérpretes de Lengua de Signos",
    "slug": "interpretes-lengua-signos",
    "propia": false,
    "categoria": "Traducción e Interpretación",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "intérprete de lengua de signos, intérprete de signos, intérprete de LSE, ILSE, lengua de signos española, guía-intérprete, sordociegos, intérprete de sordos"
  },
  {
    "nombre": "Carteros y Correos",
    "slug": "carteros",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "cartero, cartera, repartidor de Correos, correos, personal de Correos, reparto postal, reparto de correspondencia, funcionario de Correos, factor rural, cartero rural, oficina de Correos, empleado de correos, clasificador de correos"
  },
  {
    "nombre": "Antropólogos",
    "slug": "antropologos",
    "propia": false,
    "categoria": "Cultura y Patrimonio",
    "color": "stone",
    "cotizacion": "Mixto",
    "alias": "antropólogo, antropóloga, antropología, antropología social, antropología forense, antropólogo forense, etnógrafo, etnografía, arqueología y antropología"
  },
  {
    "nombre": "Científicos e Investigadores",
    "slug": "cientificos-investigadores",
    "propia": false,
    "categoria": "Ciencia",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "científico, científica, investigador, investigadora, investigación científica, becario predoctoral, contratado predoctoral, posdoc, investigador posdoctoral, doctorando, personal investigador, CSIC, laboratorio de investigación, botánicos, físicos, zoólogos, astrónomo, experto en cosmología"
  },
  {
    "nombre": "Mozos de Cuadra",
    "slug": "mozos-cuadra",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Empleado",
    "alias": "mozo de cuadra, moza de cuadra, mozo de cuadras, mozo de caballos, cuidador de caballos, cuidadora de caballos, cuidador de équidos, mozo de hípica, moza de hípica, trabajador de hípica, mozo de yeguada, yegüero, caballerizo, palafrenero, mozo de establo, hipódromo, picadero"
  },
  {
    "nombre": "Pastores",
    "slug": "pastores",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Autónomo",
    "alias": "pastor, pastora, pastoreo, ganadero de ovino, cabrero, cabrera, pastor trashumante, ganadería extensiva"
  },
  {
    "nombre": "Trabajadores de Matadero",
    "slug": "trabajadores-matadero",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Empleado",
    "alias": "trabajador de matadero, operario de matadero, deshuesador, carnicería industrial, sacrificio de animales, matadero, operario cárnico, matarife halal, matarife kosher, matarife, operario de carne procesada"
  },
  {
    "nombre": "Empleadas de Hogar",
    "slug": "empleadas-hogar",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "empleada de hogar, empleado de hogar, empleada doméstica, empleado doméstico, trabajadora del hogar, servicio doméstico, externa, limpiadora de casas, asistenta, sistema especial empleados de hogar, trabajo doméstico, mayordomo"
  },
  {
    "nombre": "Camareras de Piso",
    "slug": "camareras-piso",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "camareras de piso, camarera de piso, kellys, las kellys, limpieza de habitaciones"
  },
  {
    "nombre": "Limpiadoras",
    "slug": "limpiadoras",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "limpiadora, limpiador, personal de limpieza, limpieza de edificios, limpieza de oficinas, limpieza de locales, limpiadora de comunidades, limpiadora de escaleras, limpiadora de contratas, limpieza industrial, señora de la limpieza"
  },
  {
    "nombre": "Comerciales",
    "slug": "comerciales",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto",
    "alias": "representante de comercio, agente comercial, vendedor, viajante, delegado comercial, gestor comercial, key account manager, ejecutivo de ventas, comercial puerta a puerta, comercial de energía solar, ingeniero comercial, técnico de posventa"
  },
  {
    "nombre": "Dependientes de Comercio",
    "slug": "dependientes",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Empleado",
    "alias": "dependiente, dependienta, dependiente de tienda, vendedor de tienda, personal de tienda, personal de retail, auxiliar de comercio, comercio minorista, dependiente de supermercado, dependiente de ropa, tienda de ropa, asistente de tienda, vendedor de electrodomésticos, vendedor de libros, vendedor de piezas de repuesto de automóviles"
  },
  {
    "nombre": "Camareros",
    "slug": "camareros",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "camareros, camareras, camarero, camarera, hostelería, bar, ayudante de camarero, hostelero, hostelera, dueño de bar, dueña de bar"
  },
  {
    "nombre": "Linieros Eléctricos",
    "slug": "linieros-electricos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "liniero, liniera, linieros, linero, lineros, liniero eléctrico, montador de líneas eléctricas, montadores de líneas, oficial de líneas eléctricas, liniero de alta tensión, operario de alta tensión, montador de redes eléctricas, trabajos en tensión, operario de líneas aéreas, electricista de líneas"
  },
  {
    "nombre": "Frigoristas y Técnicos de Refrigeración Industrial",
    "slug": "tecnicos-refrigeracion-industrial",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "frigorista, frigoristas, frigorista industrial, frigorista naval, técnico frigorista, instalador frigorista, técnico de frío, frío industrial, cámaras frigoríficas, refrigeración industrial, mantenedor de frío industrial, amoniaco, torres de refrigeración"
  },
  {
    "nombre": "Auditores de Calidad",
    "slug": "auditores-calidad",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "auditor de calidad, auditora de calidad, auditor ISO 9001, auditora ISO 9001, auditor de sistemas de gestión, auditora de sistemas de gestión, auditor interno, auditora interna, auditor jefe, auditora jefa, auditor de certificación, auditor alimentario, auditor de seguridad alimentaria, consultor de calidad, consultora de calidad, responsable de calidad, inspector del SOIVRE, inspectora del SOIVRE"
  },
  {
    "nombre": "Controladores de Calidad",
    "slug": "controladores-calidad",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "controlador de calidad, controladora de calidad, controlador de calidad industrial, controladores de calidad industrial, control de calidad, inspector de calidad, inspectora de calidad, verificador, verificadora, verificador de calidad, verificador de piezas, técnico de calidad, técnica de calidad, técnico de control de calidad, metrólogo, metróloga, técnico de metrología, metrología, técnico de laboratorio de calidad"
  },
  {
    "nombre": "Envasadores y Embotelladores",
    "slug": "envasadores-embotelladores",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "envasador, envasadora, embotellador, embotelladora, operario de envasado, operaria de envasado, línea de embotellado, llenadora, etiquetadora, planta embotelladora"
  },
  {
    "nombre": "Embaladores y Empaquetadores",
    "slug": "embaladores-empaquetadores",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "embalador, embaladora, empaquetador, empaquetadora, operario de embalaje, embalaje industrial, empaquetado, encajado, encajonado, paletizado, etiquetado, preparación de expediciones"
  },
  {
    "nombre": "Técnicos en Inyección de Plásticos",
    "slug": "tecnicos-inyeccion-plasticos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "inyección de plástico, inyectora de plástico, preparador de inyectoras, ajustador de inyectoras, operario de inyección, operario de inyectora, moldeo por inyección, extrusión de plástico, operador de extrusora, fábrica de plásticos, industria del plástico, plásticos"
  },
  {
    "nombre": "Operadores del Sistema Eléctrico",
    "slug": "operadores-sistema-electrico",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "operador del sistema eléctrico, operadora del sistema eléctrico, operadores del sistema eléctrico, operador de red eléctrica, operadora de red eléctrica, operadores de red eléctrica, operador de redes eléctricas, operador de centro de control eléctrico, operador de centro de control de red, operador de sala de control de red, operador de despacho eléctrico, operador de red de transporte eléctrico, operador de red de distribución eléctrica"
  },
  {
    "nombre": "Aparadoras y Trabajadoras del Calzado",
    "slug": "aparadoras",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "aparadora, aparadoras, aparador, aparadores, trabajadora del calzado, trabajadoras del calzado, trabajador del calzado, operaria del calzado, rebajadora de pieles, cortadora de calzado, tallerista de calzado"
  },
  {
    "nombre": "Costureras Industriales",
    "slug": "costureras-industriales",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "costurera industrial, costureras industriales, costurero industrial, maquinista de confección, maquinista textil, operaria de confección, operario de confección, operaria de costura, costura industrial, confección, confección industrial, remalladora, overlock, ensambladora textil, cosedora, taller de confección"
  },
  {
    "nombre": "Administradores de Lotería",
    "slug": "administradores-loteria",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto",
    "alias": "administrador de lotería, administradora de lotería, administradores de lotería, lotero, lotera, loteros, administración de lotería, administración de loterías, loterías y apuestas del estado, selae, punto de venta de lotería, vendedor de lotería, vendedora de lotería, empleado de administración de lotería, titular de administración de lotería, despacho de lotería"
  },
  {
    "nombre": "Empleados de Gasolinera",
    "slug": "empleados-gasolinera",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "empleado de gasolinera, empleada de gasolinera, empleados de gasolinera, gasolinero, gasolinera, gasolineros, expendedor de combustible, expendedora de combustible, expendedor de gasolina, vendedor expendedor, vendedora expendedora, empleado de estación de servicio, trabajador de estación de servicio, estación de servicio"
  },
  {
    "nombre": "Empleados de Rent a Car",
    "slug": "empleados-rent-a-car",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "rent a car, alquiler de coches, alquiler de vehículos, empleado de rent a car, empleada de rent a car, agente de rent a car, agente de mostrador de alquiler de coches, agente de alquiler de vehículos, recepción de vehículos, verificador de flota, preparador de flota, mozo de flota, jockey de flota, personal de alquiler de automóviles"
  },
  {
    "nombre": "Empleados de Comida Rápida",
    "slug": "empleados-comida-rapida",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "empleado de comida rápida, empleada de comida rápida, empleados de comida rápida, trabajador de comida rápida, empleado de hamburguesería, empleada de hamburguesería, empleado de pizzería, dependiente de comida rápida, cocinero de comida rápida, empleado de fast food, crew de restaurante"
  },
  {
    "nombre": "Food Truck y Venta Ambulante de Comida",
    "slug": "food-truck",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto",
    "alias": "food truck, food trucks, foodtruck, gastroneta, gastronetas, caravana de comida, furgoneta de comida, remolque de comida, cocina móvil, hostelería itinerante, venta ambulante de comida, vendedor ambulante de comida, puesto de comida ambulante, churrero, churrera, churrería ambulante, bocatería ambulante"
  },
  {
    "nombre": "Cocineros",
    "slug": "cocineros",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Empleado",
    "alias": "cocinero, cocinera, jefe de cocina, chef, cocina de restaurante, cocinero de restaurante, cocina colectiva, segundo de cocina"
  },
  {
    "nombre": "Camioneros",
    "slug": "transportistas",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "camionero, camionera, camioneros, conductor de camión, conductor profesional, conductores profesionales, chófer, transportista, tráiler, camión, conductor de mercancías, CAP, tacógrafo, conductor de vehículo de carga"
  },
  {
    "nombre": "Conductores VTC",
    "slug": "conductores-vtc",
    "propia": false,
    "alias": "uber, cabify, bolt, vtc",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Repartidores",
    "slug": "repartidores",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto",
    "alias": "riders, mensajeros, Glovo, Uber Eats, ley rider, reparto a domicilio, repartidores de comida, última milla, conductor de motocicleta de reparto, conductor de vehículo de reparto, mensajero en bicicleta, furgonetero, furgonetera"
  },
  {
    "nombre": "Administrativos",
    "slug": "administrativos",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "administrativo, auxiliar administrativo, oficial administrativo, personal de oficina, administrativa, auxiliar de oficina, funcionario administrativo, administrativo del Estado, auxiliar administrativo jurídico, administrativo comercial, empleado administrativo, oficinista"
  },
  {
    "nombre": "Empleados Públicos de Comunidades Autónomas y Ayuntamientos",
    "slug": "empleados-publicos-ccaa-ayuntamientos",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "empleado público de comunidad autónoma, empleada pública de comunidad autónoma, empleado público de ayuntamiento, empleada pública de ayuntamiento, empleados públicos, empleado público, empleada pública, funcionario de ayuntamiento, funcionaria de ayuntamiento, funcionario local, funcionario autonómico, funcionario de la junta, funcionario de la comunidad autónoma, funcionario de diputación, funcionario municipal, funcionario interino, interino de ayuntamiento, personal interino, personal laboral de ayuntamiento, personal laboral de comunidad autónoma, empleado municipal, trabajador municipal, personal de la administración local, administración local, administración autonómica, personal de diputación, funcionario, funcionaria, funcionarios, funcionario del ayuntamiento, funcionaria del ayuntamiento, personal laboral, interino, interina"
  },
  {
    "nombre": "Secretarias y Recepcionistas",
    "slug": "secretarias",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "secretaria, secretaria de dirección, asistente de dirección, executive assistant, asistente ejecutiva, asistente virtual, recepcionista, office manager, secretariado, recepcionista de clínica o centro de salud, secretario"
  },
  {
    "nombre": "Mecánicos",
    "slug": "mecanicos",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto",
    "alias": "mecánico, mecánica, mecánico del automóvil, mecánico de automoción, taller de coches, técnico de reparación de automóviles, jefe de taller mecánico"
  },
  {
    "nombre": "Electricistas",
    "slug": "electricistas",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "electricista, instalador eléctrico, instalador autorizado, electricista de obra, instalador de domótica"
  },
  {
    "nombre": "Fontaneros",
    "slug": "fontaneros",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "fontanero, fontanería, calefactor, instalador de agua, instalador térmico, RITE, caldera, instalador de riego"
  },
  {
    "nombre": "Albañiles",
    "slug": "albaniles",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "albañil, albañilería, oficial de albañil, construcción, obrero de obra, albañil autónomo, reformas, oficial de primera"
  },
  {
    "nombre": "Pintores",
    "slug": "pintores",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "pintor de obra, pintor decorador, pintor de brocha gorda, empapelador, estuquista, pintor de fachadas, pintor industrial"
  },
  {
    "nombre": "Peluqueros",
    "slug": "peluqueros",
    "propia": false,
    "categoria": "Belleza y Estética",
    "color": "pink",
    "cotizacion": "Mixto",
    "alias": "peluquero, barbero, estilista, colorista, peluquería, barbería, alquiler de sillón, ayudante de peluquería, estilista capilar"
  },
  {
    "nombre": "Programadores",
    "slug": "programadores",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "programador, programadora, desarrollador, desarrolladora, desarrollador de software, developer, desarrollo web, programación, informático, desarrollo de software, freelance informático, full stack, backend, frontend, auditor informático, desarrollador blockchain, analista de software, desarrollador de aplicaciones"
  },
  {
    "nombre": "Diseñadores Gráficos",
    "slug": "disenadores",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "diseñador, diseñadora, diseñador web, diseñadora web, diseño gráfico, diseñador digital, director de arte, directora de arte, freelance creativo"
  },
  {
    "nombre": "Operarios de Fábrica",
    "slug": "operarios-fabrica",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "operario de fábrica, peón de industria, peón industrial, línea de producción, operario de línea, ETT, industria manufacturera, envasado, embotellado, operario de fundición, técnico de producción de pulpa de papel"
  },
  {
    "nombre": "Vigilantes de Seguridad",
    "slug": "vigilantes-seguridad",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "vigilante de seguridad, vigilante, vigilante privado, guarda de seguridad, guardia de seguridad, guardias de seguridad, segurata, seguratas, vigilante de obra, vigilante de centro comercial, vigilante nocturno, consultor de seguridad privada, vigilante de transporte de fondos, vigilanta"
  },
  {
    "nombre": "Guardas Rurales",
    "slug": "guardas-rurales",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "guarda rural, guardas rurales, guarda de campo, guardas de campo, guarda de finca, guarda jurado de campo, guarda particular del campo"
  },
  {
    "nombre": "Guardas de Coto de Caza",
    "slug": "guardas-coto-caza",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "guarda de caza, guardas de caza, guarda de coto, guardas de coto, guarda de coto de caza, guardas de coto de caza, guarda cinegético, guarda de pesca fluvial, guarda de río, vigilante de coto, guarda de montería"
  },
  {
    "nombre": "Guardapescas Marítimos",
    "slug": "guardapescas-maritimos",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "guardapesca, guardapescas, guardapesca marítimo, guardapescas marítimos, guarda de pesca marítima, vigilante de marisqueo, vigilante de bateas, guarda de cofradía, vigilante pesquero, guarda marisquero"
  },
  {
    "nombre": "Cajeros",
    "slug": "cajeros",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Empleado",
    "alias": "cajeras, cajeros de supermercado, cajeros de comercio, caja, supermercado, autopago, cobro, taquilleros, empleado de servicio de venta de entradas"
  },
  {
    "nombre": "Empleados de Banca",
    "slug": "banca",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "bancario, bancaria, banco, empleado de banco, caja de ahorros, cajas, entidad financiera, director de sucursal, cooperativa de crédito, ERE banca, banquero, banquera, empleado de banca"
  },
  {
    "nombre": "Médicos",
    "slug": "medicos",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "médico, facultativo, médico de familia, médico especialista, FEA, médico de urgencias, médico de atención primaria, médico estatutario, médico residente, doctor"
  },
  {
    "nombre": "Médicos Internos Residentes (MIR)",
    "slug": "medicos-internos-residentes-mir",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "médicos residentes, médico interno residente, médicos internos residentes, interno residente, residente de medicina, residencia médica, residencia hospitalaria, formación sanitaria especializada, FSE, R1, R2, R3, R4, R5, especialista en formación, MIR de familia, MIR de pediatría, residente de primer año, examen MIR, plaza MIR, guardias de residente, contrato de residente, relación laboral de residencia, médico en formación, MIR"
  },
  {
    "nombre": "Enfermeros Internos Residentes (EIR)",
    "slug": "enfermeros-internos-residentes-eir",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "enfermero interno residente, enfermeros residentes, enfermero residente, enfermera residente, enfermera interna residente, enfermeras internas residentes, EIR, residente de enfermería, residencia de enfermería, examen EIR, plaza EIR, enfermero especialista en formación, enfermería en formación, EIR de familiar y comunitaria, EIR de salud mental, EIR de pediatría, EIR de geriatría, EIR del trabajo, guardias de enfermería residente"
  },
  {
    "nombre": "Médicos Forenses",
    "slug": "medicos-forenses",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "médico forense, médica forense, forense, forenses, Cuerpo de Médicos Forenses, perito médico judicial"
  },
  {
    "nombre": "Enfermeros",
    "slug": "enfermeros",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "enfermero, enfermera, enfermeros, enfermeras, enfermería, personal de enfermería, DUE, ATS, graduado en enfermería, diplomado en enfermería, enfermera especialista"
  },
  {
    "nombre": "Profesores de Academia",
    "slug": "profesores",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Mixto",
    "alias": "profesor de academia, profesora de academia, profesor particular, profesor de clases particulares, docente de academia, titular de academia"
  },
  {
    "nombre": "Abogados",
    "slug": "abogados",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto",
    "alias": "abogado, letrado, jurista, asesor jurídico, abogado de oficio, turno de oficio, abogado in-house"
  },
  {
    "nombre": "Pediatras",
    "slug": "pediatras",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "pediatra, neonatólogo, médico de niños, atención primaria, pediatría"
  },
  {
    "nombre": "Cirujanos",
    "slug": "cirujanos",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "cirujano, cirugía, neurocirujano, médico especialista quirúrgico, quirófano"
  },
  {
    "nombre": "Dentistas",
    "slug": "dentistas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "dentista, odontólogo, estomatólogo, clínica dental, odontología"
  },
  {
    "nombre": "Matronas",
    "slug": "matronas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "matrona, matrón, comadrona, enfermera obstétrico-ginecológica, enfermería obstétrica, EIR matrona, partos, paritorio, atención al parto, matrona de atención primaria"
  },
  {
    "nombre": "Personal Estatutario de la Sanidad Pública",
    "slug": "personal-estatutario-sanidad-publica",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "personal estatutario, estatutario, estatutaria, estatutarios, servicio de salud, servicios de salud, sistema nacional de salud, SNS, sanidad pública, sanitario público, hospital público, centro de salud, nombramiento estatutario, estatuto marco, estatutario eventual, estatutario interino, SERMAS, SAS, Osakidetza, SERGAS, Sacyl, SESCAM, CatSalut, personal emérito, atención continuada"
  },
  {
    "nombre": "Fisioterapeutas",
    "slug": "fisioterapeutas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "fisioterapeuta, fisio, fisioterapia, fisioterapeuta deportivo, fisioterapeuta a domicilio, physiotherapist, auxiliar de fisioterapia"
  },
  {
    "nombre": "Psicólogos",
    "slug": "psicologos",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "psicólogo, psicóloga, psicólogo clínico, psicólogo sanitario, PIR, psicólogo general sanitario, PGS, terapeuta, gabinete de psicología, consulta de psicología, salud mental"
  },
  {
    "nombre": "Farmacéuticos",
    "slug": "farmaceuticos",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "farmacéutico, farmacéutica, farmacia, oficina de farmacia, boticario, titular de farmacia, farmacéutico adjunto, farmacéutico sustituto, farmacéutico hospitalario, farmacia hospitalaria, regente de farmacia"
  },
  {
    "nombre": "Veterinarios",
    "slug": "veterinarios",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "veterinario, veterinaria, clínica veterinaria, veterinario de animales de compañía, veterinario clínico, veterinario de ganadería, veterinario oficial, veterinario de mataderos, hospital veterinario, científico veterinario"
  },
  {
    "nombre": "Meteorólogos",
    "slug": "meteorologos",
    "propia": false,
    "categoria": "Ciencia",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "meteorólogo, meteoróloga, meteorología, AEMET, predictor, previsión del tiempo, hombre del tiempo, presentador del tiempo, observador meteorológico, climatólogo"
  },
  {
    "nombre": "Enólogos",
    "slug": "enologos",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Empleado",
    "alias": "enólogo, enóloga, enología, bodega, director técnico de bodega, maestro bodeguero, técnico de bodega, elaboración de vino, bodeguero"
  },
  {
    "nombre": "Autónomos (RETA general)",
    "slug": "jubilacion-autonomos",
    "propia": true,
    "alias": "autónomo, autónoma, autónomos, empresario, empresaria"
  },
  {
    "nombre": "Actores de Doblaje (historia y normativa)",
    "slug": "actores-doblaje",
    "propia": false,
    "alias": "actor de doblaje, actriz de doblaje, actores de doblaje, doblaje, doblador, doblaje de voz, locutor, locutores, artista de voz, sonorización, estudio de doblaje, takes, convocatoria general, AISGE, ADOMA, estatuto del artista",
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Podólogos",
    "slug": "podologos",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "podólogo, podóloga, podología, quiropodista, quiropodia, clínica podológica, pies, cirugía podológica, ortopodología, podólogo autónomo, auxiliar de podología, pedicuro"
  },
  {
    "nombre": "Logopedas",
    "slug": "logopedas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "logopeda, logopedia, terapeuta del lenguaje, foniatra, voz, habla, disfagia"
  },
  {
    "nombre": "Economistas",
    "slug": "economistas",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Mixto",
    "alias": "economista, economista colegiado, auditora, consultor financiero, analista económico, asesor económico, licenciado en económicas, analista financiero"
  },
  {
    "nombre": "Contables",
    "slug": "contables",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Mixto",
    "alias": "contable, contabilidad, técnico de contabilidad, auxiliar contable, jefe de contabilidad, controller, asesor contable, llevar la contabilidad, experto contable, analista de costes, empleado de contabilidad"
  },
  {
    "nombre": "Auditores",
    "slug": "auditores",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "auditor de cuentas, auditoría, ROAC, censor jurado, auditor financiero, Big Four"
  },
  {
    "nombre": "Consultores",
    "slug": "consultores",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto",
    "alias": "consultor, consultora, consultor de empresa, consultor de negocio, consultor de estrategia, consultor TI, consultor freelance, asesor de empresas"
  },
  {
    "nombre": "Personal de Recursos Humanos",
    "slug": "recursos-humanos",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "recursos humanos, RRHH, RR.HH., responsable de recursos humanos, técnico de recursos humanos, técnico de selección, selección de personal, gestión de personas, HR, nóminas y personal, director de recursos humanos, headhunter, auxiliar de recursos humanos"
  },
  {
    "nombre": "Ingenieros Industriales",
    "slug": "ingenieros-industriales",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "ingeniero industrial, ingenieros industriales, ingeniería industrial, proyectista industrial, director de planta, project manager, consultor de ingeniería, visado, colegio de ingenieros industriales, mutualidad de la ingeniería, MUPITI, ingeniero biomédico, ingeniero de materiales, ingeniero de energías renovables, ingeniero de logística, ingeniero robótico, ingeniero de mantenimiento, ingeniero de soldadura, ingeniero mecatrónico, ingeniero de procesos industriales, ingeniero de producción, ingeniero eléctrico, ingeniero del petróleo, ingeniero mecánico"
  },
  {
    "nombre": "Ingenieros de Caminos",
    "slug": "ingenieros-caminos",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "ingeniero de caminos, ingeniera de caminos, ingeniero de caminos canales y puertos, ICCP, obra civil, ingeniería civil, ingeniero civil, ingeniero de obras públicas, ingeniero de carreteras"
  },
  {
    "nombre": "Ingenieros Informáticos",
    "slug": "ingenieros-informaticos",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "ingeniero informático, ingeniera informática, ingeniería informática, informática, ingeniero de software, arquitecto de software, consultor informático, ingeniero de inteligencia artificial"
  },
  {
    "nombre": "Ingenieros de Telecomunicaciones",
    "slug": "ingenieros-telecomunicaciones",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "ingeniero de telecomunicaciones, ingeniera de telecomunicaciones, ingeniería de telecomunicación, telecomunicaciones, ingeniero de redes, ingeniero de radiofrecuencia, ingeniero de telecos, operadora de telecomunicaciones, ingeniero de comunicaciones"
  },
  {
    "nombre": "Arquitectos",
    "slug": "arquitectos",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "arquitecto, arquitecta, arquitectura, estudio de arquitectura, arquitecto colegiado, arquitecto autónomo, director de obra, proyectista, hNA, mutualidad de arquitectos, arquitecto superior, técnico de ordenación del territorio, urbanista"
  },
  {
    "nombre": "Aparejadores",
    "slug": "aparejadores",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "aparejador, aparejadora, arquitecto técnico, arquitecta técnica, ingeniero de edificación, ingeniería de edificación, director de ejecución de obra, PREMAAT, coordinador de seguridad y salud, tasador, técnico de inspección técnica de edificios"
  },
  {
    "nombre": "Administradores de Sistemas",
    "slug": "administradores-sistemas",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Empleado",
    "alias": "administrador de sistemas, sysadmin, administrador de servidores, administrador de redes, DevOps, cloud, CPD, infraestructura IT, ingeniero devops, ingeniero cloud"
  },
  {
    "nombre": "Analistas de Sistemas",
    "slug": "analistas-sistemas",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Empleado",
    "alias": "analista de sistemas, analista funcional, analista programador, jefe de proyecto TI, ingeniero de sistemas, técnico de sistemas, arquitecto TI, analista informático, analista de negocio"
  },
  {
    "nombre": "Especialistas en Ciberseguridad",
    "slug": "especialistas-ciberseguridad",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "ciberseguridad, pentester, hacker ético, analista SOC, CISO, informática forense, seguridad informática, ciberseguridad cloud, gestor de riesgos de seguridad informática"
  },
  {
    "nombre": "Agricultores",
    "slug": "agricultores",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Autónomo",
    "alias": "agricultor, agricultora, agricultura, titular de explotación agraria, explotación agrícola, sistema especial agrario, labrador, labradora, cultivos, horticultor, gestor de explotación agrícola"
  },
  {
    "nombre": "Ganaderos",
    "slug": "ganaderos",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Autónomo",
    "alias": "ganadero, ganadera, ganadería, explotación ganadera, titular de explotación ganadera, vacuno, porcino, ovino, granja, ganadero autónomo, peón ganadero, ordeño, mayorales de ganadería, asesor ganadero, avicultor, criador de caballos, criador de cerdos, criador de ovinos"
  },
  {
    "nombre": "Tractoristas",
    "slug": "tractoristas",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Mixto",
    "alias": "tractorista, tractoristas, tractor, maquinista agrícola, operador de maquinaria agrícola, cosechadora, sulfatar, fitosanitarios, jornadas reales, campo, vuelco de tractor"
  },
  {
    "nombre": "Periodistas",
    "slug": "periodistas",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "periodista, redactor, redactora, reportero, reportera, corresponsal, colaborador a la pieza, freelance periodístico, medios de comunicación, prensa, comunicador, columnista, editor, crítico, editor gráfico, verificador de datos, directores de medios de comunicación, corresponsal en el extranjero, redactor de informativos de radio y televisión, redactor jefe"
  },
  {
    "nombre": "Fotógrafos",
    "slug": "fotografos",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "fotógrafo, fotógrafa, fotografía, reportero gráfico, fotoperiodista, fotógrafo de bodas, fotógrafo freelance, fotógrafo de estudio, fotógrafo autónomo, fotógrafo profesional"
  },
  {
    "nombre": "Traductores e Intérpretes",
    "slug": "traductores",
    "propia": false,
    "categoria": "Traducción e Interpretación",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "intérprete, interprete de conferencias, localizador, subtitulador, traductor audiovisual, traductor literario, traductor freelance, intérprete simultáneo, lexicógrafo"
  },
  {
    "nombre": "Bibliotecarios",
    "slug": "bibliotecarios",
    "propia": false,
    "categoria": "Cultura y Patrimonio",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "bibliotecario, bibliotecaria, biblioteca, archivero, archivera, archivo, documentalista, técnico de biblioteca, auxiliar de biblioteca, biblioteca pública, facultativo de archivos y bibliotecas, asistente bibliotecario"
  },
  {
    "nombre": "Agentes de Seguros",
    "slug": "agentes-seguros",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto",
    "alias": "agente de seguros, agente de seguros exclusivo, agente vinculado, corredor de seguros, correduría de seguros, mediador de seguros, comercial de seguros, asesor de seguros, seguros, agencia de seguros, mediación de seguros"
  },
  {
    "nombre": "Auxiliares de Enfermería de Atención Primaria",
    "slug": "auxiliares-enfermeria-primaria",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "auxiliar de enfermería, TCAE atención primaria, auxiliar de enfermería de centro de salud, auxiliar de atención primaria, auxiliar de consultorio"
  },
  {
    "nombre": "Peones Agrícolas",
    "slug": "peones-agricolas",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Empleado",
    "alias": "peón agrícola, jornalero, temporero, recolector, trabajador del campo, fijo discontinuo agrario, peón de campo, operario de horticultura, recolector de frutas y verduras"
  },
  {
    "nombre": "Podadores",
    "slug": "podadores",
    "propia": false,
    "categoria": "Jardinería y Flores",
    "color": "lime",
    "cotizacion": "Mixto",
    "alias": "podador, podadora, podadores, poda, poda de árboles, poda de olivos, poda de frutales, poda de viñedo, palmerero, palmereros, podador de palmeras, podador en altura, trepador de árboles, trepador de palmeras"
  },
  {
    "nombre": "Peones de Construcción",
    "slug": "peones-construccion",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "peón, peón de obra, peón de albañil, peón ordinario, peón especialista, peón de construcción, ayudante de obra, peonaje, peón de obra pública, obrero de construcción civil, obrero de la construcción"
  },
  {
    "nombre": "Montadores de Muebles",
    "slug": "montadores-muebles",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "montador de muebles, montadora de muebles, montadores de muebles, instalador de muebles, instaladores de muebles, montador de armarios, montador de mobiliario, instalador de mobiliario, montador de mobiliario comercial, montaje de muebles, montador-transportista de muebles"
  },
  {
    "nombre": "Instaladores de Cocinas",
    "slug": "instaladores-cocinas",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "instalador de cocinas, instaladora de cocinas, montador de cocinas, montadora de cocinas, montadores de cocinas, montador de muebles de cocina, carpintero de cocinas, cocinas a medida, instalador de encimeras, instalador de electrodomésticos de cocina, montaje de cocinas"
  },
  {
    "nombre": "Carpinteros",
    "slug": "carpinteros",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "carpintero, carpintera, carpintería, carpintero de madera, ebanista, ebanistería, carpintero de obra, carpintero de taller, carpintero autónomo, muebles a medida"
  },
  {
    "nombre": "Taxistas",
    "slug": "taxistas",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Autónomo",
    "alias": "taxista, taxistas, taxi, conductor de taxi, licencia de taxi, titular de licencia, eurotaxi, auto-taxi, cartilla municipal, flotero, taxi autónomo"
  },
  {
    "nombre": "Trabajadores Sociales",
    "slug": "trabajadores-sociales",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "trabajador social, trabajadora social, asistente social, servicios sociales, mediador familiar, perito social, intervención social, burnout, técnico de atención a víctimas, auxiliar de trabajo social"
  },
  {
    "nombre": "Técnicos de Laboratorio Sanitario",
    "slug": "tecnicos-laboratorio-sanitario",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "técnico de laboratorio, TEL, laboratorio clínico, analistas, técnico superior laboratorio clínico y biomédico, laboratorio hospitalario, analista de alimentos, auxiliar de laboratorio de análisis clínicos"
  },
  {
    "nombre": "Flebotomistas y Técnicos de Extracción de Sangre",
    "slug": "flebotomistas",
    "propia": false,
    "alias": "flebotomista, extractor de sangre, técnico de extracción, venopunción, pinchador, sacador de sangre",
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Técnicos de Radiología",
    "slug": "tecnicos-radiologia",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "técnico de radiología, TSID, radiodiagnóstico, imagen para el diagnóstico, medicina nuclear, rayos X, TAC, resonancia, técnico radiólogo"
  },
  {
    "nombre": "Técnicos de Emergencias Sanitarias",
    "slug": "tecnicos-emergencias-sanitarias",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "TES, técnicos de emergencias, ambulancias, transporte sanitario, SAMUR, SUMMA, 061, 112, soporte vital básico"
  },
  {
    "nombre": "Celadores",
    "slug": "celadores",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "camillero, celador de hospital, celador sanitario, celador de urgencias, celador de quirófano, celador conductor, personal no sanitario hospital"
  },
  {
    "nombre": "Educadores Infantiles",
    "slug": "educadores-infantiles",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "educador infantil, educadora infantil, escuela infantil, guardería, TSEI, técnico superior en educación infantil, 0-3 años, maestra de infantil, primer ciclo, auxiliar de educación infantil"
  },
  {
    "nombre": "Ingenieros Agrónomos",
    "slug": "ingenieros-agronomos",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Mixto",
    "alias": "ingeniero agrónomo, ingeniero técnico agrícola, perito agrícola, consultor agroambiental, ingeniero agrícola, técnico agrario, ingeniero superior agrónomo"
  },
  {
    "nombre": "Ingenieros de Montes",
    "slug": "ingenieros-montes",
    "propia": false,
    "categoria": "Forestal y Medio Ambiente",
    "color": "green",
    "cotizacion": "Mixto",
    "alias": "ingeniero forestal, ingeniero técnico forestal, ingeniero de montes, técnico forestal, gestión forestal, ordenación de montes, Tragsa, técnico consultor forestal y en silvicultura"
  },
  {
    "nombre": "Leñadores y Motosierristas",
    "slug": "lenadores-motosierristas",
    "propia": false,
    "categoria": "Forestal y Medio Ambiente",
    "color": "green",
    "cotizacion": "Mixto",
    "alias": "leñador, leñadora, motosierrista, talador, tala de árboles, apeo, corta de árboles, aprovechamiento maderero, aprovechamientos forestales, rematante forestal, trabajador forestal a destajo, madera, motosierra, desramado"
  },
  {
    "nombre": "Delineantes",
    "slug": "delineantes",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "delineante proyectista, técnico en delineación, dibujante técnico, modelador BIM, proyectista CAD, técnico superior en proyectos de edificación, delineante de obra civil"
  },
  {
    "nombre": "Técnicos de Mantenimiento",
    "slug": "tecnicos-mantenimiento",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "técnicos de mantenimiento, técnico de mantenimiento, mantenimiento de edificios, mantenedor, retén"
  },
  {
    "nombre": "Gestores Administrativos",
    "slug": "gestores-administrativos",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto",
    "alias": "gestor administrativo, gestora administrativa, gestor, gestor colegiado, trámites administrativos, colegio de gestores, gestoría administrativa, despacho de gestoría, tramitador de permisos y licencias"
  },
  {
    "nombre": "Graduados Sociales",
    "slug": "graduados-sociales",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto",
    "alias": "graduado social, asesor laboral, asesoría laboral, graduada social, relaciones laborales, despacho laboral, laboralista"
  },
  {
    "nombre": "Asesores Fiscales",
    "slug": "asesores-fiscales",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Mixto",
    "alias": "asesor fiscal, consultor tributario, asesoría, gestoría, impuestos, renta, Veri*Factu"
  },
  {
    "nombre": "Analistas Financieros",
    "slug": "analistas-financieros",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "analistas de inversión, equity research, analistas de riesgos, banca de inversión, gestores de fondos, CFA, banquero de inversión, profesional de capital riesgo, planificador financiero, valorador de empresas, analista de fusiones y adquisiciones, analista de tarificación de seguros, analista de valores, gestor de activos, analista de riesgo crediticio"
  },
  {
    "nombre": "Agentes Inmobiliarios",
    "slug": "agentes-inmobiliarios",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto",
    "alias": "agente inmobiliario, asesor inmobiliario, API, agente de la propiedad, captador, comercial inmobiliario, inmobiliaria, agencia inmobiliaria, franquicia inmobiliaria, intermediario inmobiliario, intermediario de crédito inmobiliario, gestor de arrendamientos, inversor inmobiliario"
  },
  {
    "nombre": "Guías Turísticos",
    "slug": "guias-turisticos",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto",
    "alias": "guías turísticos, guía turístico, guía oficial, free tour, visitas guiadas, guía de turismo, guía de espacios naturales, informador turístico"
  },
  {
    "nombre": "Agentes de Viajes",
    "slug": "agentes-de-viajes",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Empleado",
    "alias": "agente de viajes, agencia de viajes, touroperador, turismo, billetaje, asesor de viajes, representante de turoperador"
  },
  {
    "nombre": "Reponedores",
    "slug": "reponedores",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Empleado",
    "alias": "reponedor, reponedor de supermercado, mozo de reposición, reposición nocturna, lineal"
  },
  {
    "nombre": "Ayudantes de Cocina",
    "slug": "ayudantes-cocina",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Empleado",
    "alias": "ayudante de cocina, pinche, pinche de cocina, auxiliar de cocina, marmitón, fregador, plonge, office, cocina de colectividades, comedor escolar, ayudante de cocinero, hostelería cocina"
  },
  {
    "nombre": "Carniceros",
    "slug": "carniceros",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Mixto",
    "alias": "carnicero, carnicera, charcutero, charcutera, despiezador, despiece, sala de despiece, industria cárnica, carnicería, cortador de carne, operario de preparados cárnicos"
  },
  {
    "nombre": "Pescaderos",
    "slug": "pescaderos",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Mixto",
    "alias": "pescadero, pescadera, pescadería, pescado fresco, vendedor de pescado, mayorista de pescado, tienda de pescado"
  },
  {
    "nombre": "Panaderos",
    "slug": "panaderos",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Mixto",
    "alias": "panadero, panadera, panadería, obrador, horno de pan, maestro panadero, panadero artesano, panadero autónomo, panadería artesana, oficial de panadería, hornero de panadería"
  },
  {
    "nombre": "Soldadores",
    "slug": "soldadores",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "soldador, soldadura, soldadores homologados, TIG, MIG, MAG, electrodo, argonero, tubero, soldador submarino, oxicorte, soldadura hiperbárica, buceador industrial"
  },
  {
    "nombre": "Instaladores de Climatización",
    "slug": "instaladores-climatizacion",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "aire acondicionado, aerotermia, bomba de calor, instaladores térmicos, RITE, gases fluorados, climatización"
  },
  {
    "nombre": "Cerrajeros",
    "slug": "cerrajeros",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "cerrajero, cerrajera, cerrajería, cerrajero 24 horas, cerrajero urgente, apertura de puertas, cerrajero de metal, cerrajero autónomo, cerraduras, taller de cerrajería, cerrajero de urgencias, armero, herrero, herrera, forja"
  },
  {
    "nombre": "Transportistas Autónomos",
    "slug": "transportistas-autonomos",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Autónomo",
    "alias": "transportista autónomo, transportista autónoma, transportistas autónomos, camionero autónomo, autónomo del transporte, TRADE, tarjeta de transporte, MDPE, MDLE, RETA transporte, camión propio"
  },
  {
    "nombre": "Mozos de Almacén",
    "slug": "mozos-almacen",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "mozo de almacén, operario logístico, carretillero, picking, almacenero"
  },
  {
    "nombre": "Peones Forestales",
    "slug": "peones-forestales",
    "propia": false,
    "categoria": "Forestal y Medio Ambiente",
    "color": "green",
    "cotizacion": "Empleado",
    "alias": "peón forestal, peona forestal, brigadista, cuadrilla forestal, trabajador forestal, selvicultura, tratamientos selvícolas, monte, limpieza de montes, forestal"
  },
  {
    "nombre": "Jardineros",
    "slug": "jardineros",
    "propia": false,
    "categoria": "Jardinería y Flores",
    "color": "lime",
    "cotizacion": "Mixto",
    "alias": "jardinero, jardinera, jardinería, mantenimiento de jardines, jardinero de comunidades, jardinero autónomo, césped, empresa de jardinería, vivero"
  },
  {
    "nombre": "Arboristas",
    "slug": "arboristas",
    "propia": false,
    "categoria": "Jardinería y Flores",
    "color": "lime",
    "cotizacion": "Mixto",
    "alias": "arborista, arboristas, arboricultor, arboricultora, arboricultores, arborista trepador, cirujano de árboles, técnico de arbolado, mantenimiento de arbolado"
  },
  {
    "nombre": "Floristas",
    "slug": "floristas",
    "propia": false,
    "categoria": "Jardinería y Flores",
    "color": "lime",
    "cotizacion": "Mixto",
    "alias": "florista, floristería, tienda de flores, diseñador floral, diseñadora floral, arreglos florales, arte floral, ramos de flores, flores, tienda de plantas, decoración floral"
  },
  {
    "nombre": "Conserjes",
    "slug": "conserjes",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "conserje, conserja, portero, portera, portero de finca, portero de comunidad, portería, conserje de colegio, conserje de edificio, vivienda de portería, portero de vivienda, finca urbana, ordenanza, bedel"
  },
  {
    "nombre": "Empleados de Tintorería y Lavandería",
    "slug": "tintoreria-lavanderia",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Mixto",
    "alias": "tintorero, tintorera, tintorería, tintorerías, empleado de tintorería, empleada de tintorería, lavandería, lavandería industrial, empleado de lavandería, empleada de lavandería, operario de lavandería, operaria de lavandería, lavandera, lavandero, limpieza en seco, manchista, desmanchador, lavandería hospitalaria, lavandería hotelera, lavandería autoservicio"
  },
  {
    "nombre": "Planchadores Industriales",
    "slug": "planchadores-industriales",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Mixto",
    "alias": "planchador, planchadora, planchadores, planchadoras, planchadora de tintorería, planchador industrial, planchadora industrial, operaria de planchado, calandra, calandrista, operaria de calandra, prensa de planchado, planchado industrial, acabado textil"
  },
  {
    "nombre": "Lenceras y Operarias de Lencería",
    "slug": "lenceras",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Mixto",
    "alias": "lencera, lenceras, lencero, lenceros, operaria de lencería, operario de lencería, lencería, lencería hotelera, lencería de hotel, lencería hospitalaria, lencería de hospital, lencería de residencia, ropa blanca, ropería, costurera de lencería, corsetera, corseteras, corsetería, confección de lencería, lencería y corsetería"
  },
  {
    "nombre": "Barrenderos",
    "slug": "barrenderos",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "barrendero, barrendera, limpieza viaria, limpieza viaria y RSU, operario de limpieza viaria, peón de limpieza, limpieza urbana, baldeo, barredora, servicio de limpieza del ayuntamiento, saneamiento público"
  },
  {
    "nombre": "Poceros",
    "slug": "poceros",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Mixto",
    "alias": "pocero, pocera, limpiador de alcantarillado, alcantarillero, operario de saneamiento, desatascos, desatascador, desatasco de tuberías, fosas sépticas, fosa séptica, camión cuba, cisterna de limpieza, pozos de registro, redes de saneamiento, espacios confinados, limpieza de pozos, colectores"
  },
  {
    "nombre": "Limpiadores de Fosas Sépticas",
    "slug": "limpiadores-fosas-septicas",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Mixto",
    "alias": "limpiador de fosas sépticas, limpiadora de fosas sépticas, fosa séptica, fosas sépticas, pozos negros, pozo negro, vaciado de fosas, vaciador de fosas, camión cuba, camión cisterna de saneamiento, depósitos de aguas residuales, separador de grasas, limpieza de fosas, desatascos, aguas fecales"
  },
  {
    "nombre": "Operarios de Plantas de Reciclaje",
    "slug": "operarios-plantas-reciclaje",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "operario de planta de reciclaje, operaria de planta de reciclaje, operario de reciclaje, operarios de reciclaje, reciclador, recicladora, recicladores, operario de triaje, triaje de residuos, cinta de triaje, clasificador de residuos, clasificación de materiales, planta de triaje, planta de valorización, valorización de residuos, planta de tratamiento de residuos, punto de transferencia, ecoparque, selección de envases, reciclaje"
  },
  {
    "nombre": "Operarios de Plantas de Tratamiento de Aguas",
    "slug": "operarios-plantas-tratamiento-aguas",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "operario de planta de tratamiento de aguas, operaria de planta de tratamiento de aguas, operario de depuradora, operaria de depuradora, operarios de depuradoras, operario de potabilizadora, operario de EDAR, operario de ETAP, operador de EDAR, operador de ETAP, operador de planta de aguas, operador de planta de tratamiento de aguas, estación depuradora de aguas residuales, estación de tratamiento de agua potable, depuradora, depuradoras, potabilizadora, potabilizadoras, EDAR, ETAP, tratamiento de aguas, aguas residuales, depuración de aguas, potabilización, ciclo integral del agua, gestión del agua, empresa de aguas, fangos, lodos, decantador, reactor biológico, cloración, SCADA, planta de agua, técnico de planta desaladora"
  },
  {
    "nombre": "Operarios de Descontaminación",
    "slug": "operarios-descontaminacion",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "operario de descontaminación, operaria de descontaminación, operarios de descontaminación, descontaminación, descontaminación industrial, residuos peligrosos, gestión de residuos peligrosos, limpieza de tanques, desgasificación de tanques, suelos contaminados, descontaminación radiactiva, descontaminación nuclear, descontaminación biológica, traje estanco, técnico de descontaminación"
  },
  {
    "nombre": "Recogedores de Residuos",
    "slug": "recogedores-residuos",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "basurero, basurera, recogedor de basura, peón de recogida, operario de limpieza viaria, recogida de residuos, RSU, camión de basura, estribo, contrata de basuras"
  },
  {
    "nombre": "Biólogos",
    "slug": "biologos",
    "propia": false,
    "categoria": "Ciencia",
    "color": "emerald",
    "cotizacion": "Mixto",
    "alias": "biólogo, bióloga, biólogas, biotecnólogo, biotecnólogos, biotecnología, genetista, genetistas, bioinformático, investigador biológico, biólogo sanitario, biólogos marinos, biofísico, bioquímico, fisiólogo, inmunólogo, microbiólogo, nutricionista animal, toxicólogo"
  },
  {
    "nombre": "Químicos",
    "slug": "quimicos",
    "propia": false,
    "categoria": "Ciencia",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "químico, química, ingeniero químico, laboratorio químico, farmoquímica, técnico químico"
  },
  {
    "nombre": "Técnicos de Prevención de Riesgos Laborales",
    "slug": "tecnicos-prevencion-riesgos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "técnico de prevención, prevencionista, técnico PRL, PRL, coordinador de seguridad, servicio de prevención ajeno, riesgos laborales, ergonomista, inspector de seguridad e higiene, ingeniero en salud y seguridad"
  },
  {
    "nombre": "Técnicos Medioambientales",
    "slug": "tecnicos-medioambientales",
    "propia": false,
    "categoria": "Forestal y Medio Ambiente",
    "color": "green",
    "cotizacion": "Mixto",
    "alias": "técnico de medio ambiente, ambientólogo, consultor ambiental, ciencias ambientales, evaluación de impacto ambiental, auditor ISO 14001, técnico de residuos, técnico de calidad del agua, ecólogo, edafólogo, ingeniero ambiental, científico medioambiental, técnico en protección ambiental, técnico en salud ambiental especializado"
  },
  {
    "nombre": "Monitores Deportivos",
    "slug": "monitores-deportivos",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "monitor deportivo, instructor de fitness, monitor de gimnasio, clases dirigidas, spinning, pilates, zumba, crossfit, deporte base, técnico deportivo, TAFAD, TSEAS"
  },
  {
    "nombre": "Zapateros",
    "slug": "zapateros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "zapatero, zapatera, zapatero remendón, reparador de calzado, calzado, arreglo de calzado, zapatería, cobbler"
  },
  {
    "nombre": "Instaladores de Toldos y Pérgolas",
    "slug": "instaladores-toldos",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "toldero, toldera, instalador de toldos, instaladora de toldos, montador de toldos, montadora de toldos, instalador de pérgolas, montador de pérgolas, instalador de pérgolas bioclimáticas, instalador de lonas, confeccionista de toldos, operario de toldos"
  },
  {
    "nombre": "Parquetistas",
    "slug": "parquetistas",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "parquetista, instalador de parquet, instaladora de parquet, instaladores de parquet, instalador de suelos de madera, instalador de suelos laminados, instalador de tarima, instalador de tarima flotante, colocador de parquet, colocador de tarima, montador de parquet, entarimador, acuchillador, acuchillador de suelos, acuchilladores de parquet, barnizador de suelos"
  },
  {
    "nombre": "Pulidores de Suelos",
    "slug": "pulidores-suelos",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "pulidor de suelos, pulidora de suelos, pulidor, pulidora, pulidor de terrazo, pulidor de mármol, pulidor de hormigón, pulidor de pavimentos, abrillantador, abrillantadora, abrillantador de suelos, abrillantador de terrazo, cristalizador, cristalizadora, cristalizador de suelos, cristalizador de pavimentos, vitrificador de suelos, diamantador, decapador de suelos"
  },
  {
    "nombre": "Persianistas",
    "slug": "persianistas",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "persianista, instalador de persianas, instaladora de persianas, instaladores de persianas, reparador de persianas, reparadora de persianas, montador de persianas, técnico de persianas, instalador de mosquiteras, instalador de motores de persiana"
  },
  {
    "nombre": "Instaladores de Ventanas y Cerramientos",
    "slug": "instaladores-ventanas-cerramientos",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "instalador de ventanas, instaladora de ventanas, montador de ventanas, ventanas, cerramientos, carpintería de aluminio, carpintero de aluminio, ventanas de PVC, montador de PVC, cerramiento de terrazas, carpintería metálica"
  },
  {
    "nombre": "Cristaleros",
    "slug": "cristaleros",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "instaladores de vidrio, vidrio, cristalería, acristalamiento, doble acristalamiento, cristaleros de obra, reparador de lunas de automóvil"
  },
  {
    "nombre": "Escayolistas",
    "slug": "escayolistas",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "escayola, molduras, falsos techos, escayolista, montador de escayola, rosetones, placas de escayola"
  },
  {
    "nombre": "Alicatadores",
    "slug": "alicatadores",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "alicatador, alicatadora, alicatado, azulejador, enchapador, colocador de azulejos, colocador de cerámica, alicatador autónomo, reformas de baños, reformas de cocinas"
  },
  {
    "nombre": "Encofradores",
    "slug": "encofradores",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "encofrador, encofradores, estructurista, encofrado, oficial de encofrados, hormigón, desencofrar"
  },
  {
    "nombre": "Ferrallistas",
    "slug": "ferrallistas",
    "propia": false,
    "alias": "ferrallista, ferrallistas, ferralla, armador de ferralla, armadores de ferralla, montador de ferralla, oficial ferrallista, ayudante de ferrallista, ferralla en obra, taller de ferralla, armaduras de acero, atado de ferralla, encofrador ferrallista",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Techadores",
    "slug": "techadores",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "tejadores, impermeabilizadores, cubiertas, tejados, montadores de cubiertas, pizarreros"
  },
  {
    "nombre": "Andamistas",
    "slug": "andamistas",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "montadores de andamios, andamios, estructuras tubulares, cimbras, montadores de andamiaje"
  },
  {
    "nombre": "Pintores de Coches",
    "slug": "pintores-coches",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "pintor de coches, pintor de carrocería, chapa y pintura, cabina de pintura, isocianatos, pintor de automóviles, lacador"
  },
  {
    "nombre": "Chapistas del Automóvil",
    "slug": "chapistas-automocion",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "chapista, chapista de coches, carrocero, chapa y pintura, bancada, reparador de carrocería, técnico en carrocería, taller de chapa"
  },
  {
    "nombre": "Tapiceros",
    "slug": "tapiceros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "tapicero, tapicería, retapizado, tapizado, tapicería náutica, tapicería de automoción, mueble tapizado, sofás, colchonero"
  },
  {
    "nombre": "Auxiliares de Clínica",
    "slug": "auxiliares-clinica",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "auxiliar de clínica, auxiliar de enfermería de hospital, auxiliar de planta, auxiliar de hospital, auxiliar geriátrico, auxiliar pediátrico, auxiliar de esterilización, TCAE hospital"
  },
  {
    "nombre": "Técnicos de Farmacia",
    "slug": "tecnicos-farmacia",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "técnico en farmacia, técnico en farmacia y parafarmacia, auxiliar de farmacia, parafarmacia, farmacia hospitalaria, técnico de almacén de medicamentos"
  },
  {
    "nombre": "Dietistas-Nutricionistas",
    "slug": "dietistas-nutricionistas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "dietista, nutricionista, dietista-nutricionista, nutrición, dietética, técnico en dietética"
  },
  {
    "nombre": "Ópticos-Optometristas",
    "slug": "opticos-optometristas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "óptico, optometrista, óptica, optometría, gafas, lentes de contacto, graduación de la vista, optica, ortóptico"
  },
  {
    "nombre": "Terapeutas Ocupacionales",
    "slug": "terapeutas-ocupacionales",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "terapeuta ocupacional, terapia ocupacional, TO, auxiliar de terapia ocupacional"
  },
  {
    "nombre": "Técnicos de Anatomía Patológica",
    "slug": "tecnicos-anatomia-patologica",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "anatomía patológica, citodiagnóstico, citotécnico, histología, biopsias, formol, formaldehído, técnico de patología"
  },
  {
    "nombre": "Técnicos en Cuidados Auxiliares de Enfermería",
    "slug": "tcae",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "TCAE, técnico en cuidados auxiliares de enfermería, técnica en cuidados auxiliares de enfermería, auxiliar sanitario, enfermería auxiliar, técnico auxiliar de enfermería"
  },
  {
    "nombre": "Esteticistas",
    "slug": "esteticistas",
    "propia": false,
    "categoria": "Belleza y Estética",
    "color": "pink",
    "cotizacion": "Mixto",
    "alias": "esteticista, técnico de estética, estética, depilación, micropigmentación, centro de estética, técnico en depilación y tratamientos corporales, empleado de centro termal, empleado de salón de belleza, especialista de centro de bronceado, estilista personal"
  },
  {
    "nombre": "Manicuristas",
    "slug": "manicuristas",
    "propia": false,
    "categoria": "Belleza y Estética",
    "color": "pink",
    "cotizacion": "Mixto",
    "alias": "manicura, pedicura, estilista de uñas, técnica de uñas, uñas de gel, nail artist, uñas acrílicas, nail bar"
  },
  {
    "nombre": "Masajistas",
    "slug": "masajistas",
    "propia": false,
    "categoria": "Belleza y Estética",
    "color": "pink",
    "cotizacion": "Mixto",
    "alias": "masajista, quiromasajista, masoterapeuta, masaje deportivo, masaje relajante"
  },
  {
    "nombre": "Tatuadores",
    "slug": "tatuadores",
    "propia": false,
    "categoria": "Belleza y Estética",
    "color": "pink",
    "cotizacion": "Autónomo",
    "alias": "tatuador, piercer, perforador corporal, micropigmentador, anillador, artista corporal, estudio de tatuajes"
  },
  {
    "nombre": "Sastres",
    "slug": "sastres",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "sastre, sastrería, sastre a medida, alta costura, arreglos de ropa, maestro sastre, vestuario, sastre de vestuario escénico, sombrerero"
  },
  {
    "nombre": "Modistas",
    "slug": "modistas",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "modista, modistería, costurera, costura, arreglos de ropa, alta costura, vestuario, atelier"
  },
  {
    "nombre": "Torneros",
    "slug": "torneros",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "tornero, torno, torno paralelo, torno CNC, torneado, arranque de viruta, plato de garras, tornero fresador, operador de torno metalúrgico"
  },
  {
    "nombre": "Fresadores",
    "slug": "fresadores",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "fresador, fresadora, tornero fresador, torneros fresadores, mecanizado CNC, operador de fresadora, centro de mecanizado, arranque de viruta, programador CNC"
  },
  {
    "nombre": "Montadores Industriales",
    "slug": "montadores-industriales",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "montador de estructuras, montador mecánico, tubero industrial, instalador de maquinaria, montador de plantas"
  },
  {
    "nombre": "Operarios y Mecánicos de Atracciones de Feria",
    "slug": "operarios-mecanicos-atracciones",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "operario de atracciones, operaria de atracciones, operarios de atracciones, mecánico de atracciones, mecánicos de atracciones, montador de atracciones, montadores de atracciones, atracciones de feria, atracción de feria, parque de atracciones, mecánico de feria, operario de feria, coches de choque, autochoques, noria, mantenimiento de atracciones, taquillero de feria"
  },
  {
    "nombre": "Reparadores de Electrodomésticos",
    "slug": "reparadores-electrodomesticos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "reparador de electrodomésticos, técnico SAT, servicio de asistencia técnica, gama blanca, lavadoras, frigoríficos, técnico de electrodomésticos, derecho a reparar"
  },
  {
    "nombre": "Técnicos Electrónicos",
    "slug": "tecnicos-electronicos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "técnico electrónico, electrónica, microsoldadura, SMD, reballing, reparación de placas, electromedicina, mantenimiento electrónico, colofonia, técnico de reparación de móviles"
  },
  {
    "nombre": "Ceramistas",
    "slug": "ceramistas",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "ceramista, alfarero, alfarera, alfarería, cerámica, cerámica artesanal, fábrica de azulejos, taller de cerámica, torno de alfarero, azulejero, artesano de la cerámica"
  },
  {
    "nombre": "Joyeros",
    "slug": "joyeros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "joyera, taller de joyería, joyería artesanal, diseñador de joyas, engastador, platero, lapidario, filigranista, grabador de joyería, pulidor de joyería, reparador de joyería"
  },
  {
    "nombre": "Orfebres",
    "slug": "orfebres",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "orfebre, orfebrería, platería, arte sacro, cincelador, repujado, joyería, metales preciosos"
  },
  {
    "nombre": "Tallistas",
    "slug": "tallistas",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Autónomo",
    "alias": "tallista, talla de madera, tallista de madera, tallista de piedra, imaginero, imaginería, escultor, escultora, escultor artesano, talla artesanal, ebanista tallista"
  },
  {
    "nombre": "Restauradores de Arte",
    "slug": "restauradores-arte",
    "propia": false,
    "categoria": "Cultura y Patrimonio",
    "color": "stone",
    "cotizacion": "Mixto",
    "alias": "restaurador de arte, restauradora de arte, restauración de obras de arte, conservador-restaurador, restaurador de bienes culturales, restauración de patrimonio, restaurador de pintura, restaurador de escultura, conservación del patrimonio, restauración artística, restaurador de muebles"
  },
  {
    "nombre": "Afiladores",
    "slug": "afiladores",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "afilador, vaciador, vaciadores, afilador de cuchillos, afilado industrial, rectificador de herramientas, pulidor de metales"
  },
  {
    "nombre": "Sumilleres",
    "slug": "sumilleres",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Empleado",
    "alias": "sumiller, sumillera, sommelier, sumillería, enólogo de sala, jefe de sala de vinos, bodega de restaurante, vinos, cavista, experto en vinos, catador de vinos"
  },
  {
    "nombre": "Maîtres",
    "slug": "maitres",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "maîtres, maitre, jefe de sala, jefe de comedor"
  },
  {
    "nombre": "Recepcionistas de Hotel",
    "slug": "recepcionistas-hotel",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "recepción hotel, night auditor, auditor nocturno, front desk, check-in, jefe de recepción, conserjería, reservas, recepcionista de camping"
  },
  {
    "nombre": "Animadores Turísticos",
    "slug": "animadores-turisticos",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "animadores turísticos, animador turístico, animación turística, animadora, miniclub, resort, crucero"
  },
  {
    "nombre": "Personal de Crucero",
    "slug": "personal-crucero",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "personal de crucero, personal de cruceros, trabajar en un crucero, trabajador de crucero, tripulante de crucero, camarero de crucero, camarera de crucero, cocinero de crucero, animador de crucero, cruceros, buque de pasaje, fonda"
  },
  {
    "nombre": "Encargados de Tienda",
    "slug": "encargados-tienda",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Empleado",
    "alias": "encargado de tienda, store manager, director de tienda, responsable de tienda, jefe de sección"
  },
  {
    "nombre": "Dependientes de Farmacia",
    "slug": "dependientes-farmacia",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "auxiliar de farmacia, mancebo de farmacia, auxiliar de oficina de farmacia, dependiente de parafarmacia, dependienta de farmacia, vendedor de parafarmacia"
  },
  {
    "nombre": "Asistentes Personales",
    "slug": "asistentes-personales",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Mixto",
    "alias": "asistente personal, asistentes personales, asistenta personal, asistencia personal, asistente personal de dependencia, asistente de vida independiente, vida independiente, prestación de asistencia personal, acompañante de persona con discapacidad"
  },
  {
    "nombre": "Cuidadores de Mayores",
    "slug": "cuidadores-mayores",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "cuidador de mayores, cuidadora de mayores, cuidador de ancianos, cuidadora de ancianos, cuidadora interna, interna, cuidadora externa, cuidador de personas dependientes"
  },
  {
    "nombre": "Cuidadores No Profesionales",
    "slug": "cuidadores-no-profesionales",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "cuidador no profesional, cuidadora no profesional, cuidadora familiar, cuidador familiar, cuidador de un familiar dependiente, cuidadora de un familiar dependiente, cuidador informal, cuidadora informal, cuidador principal, cuidador de persona dependiente, cuidar a un familiar dependiente, convenio especial de cuidadores, convenio especial cuidadores no profesionales, prestación económica para cuidados en el entorno familiar"
  },
  {
    "nombre": "Auxiliares a Domicilio",
    "slug": "auxiliares-domicilio",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "auxiliar de ayuda a domicilio, SAD, servicio de ayuda a domicilio, ayuda a domicilio, cuidadora domiciliaria, auxiliar domiciliaria, dependencia, trabajador de asistencia domiciliaria"
  },
  {
    "nombre": "Niñeras",
    "slug": "nineras",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "niñera, niñero, cuidadora infantil, cuidador infantil, cuidadora de niños, canguro, au pair, babysitter, cuidado de niños, niñera interna, niñera externa, cuidador de niños, cuidador infantil por horas"
  },
  {
    "nombre": "Escoltas",
    "slug": "escoltas",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "escolta, escolta privado, escolta privada, guardaespaldas, protección de personas, seguridad personal, escolta de seguridad privada, vigilante escolta, protección personal"
  },
  {
    "nombre": "Detectives Privados",
    "slug": "detectives-privados",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Mixto",
    "alias": "detective privado, detective, detective privada, detectives, agencia de detectives, investigador privado, despacho de detectives, investigación privada, informes de detective"
  },
  {
    "nombre": "Directores de Seguridad",
    "slug": "directores-seguridad",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Mixto",
    "alias": "director de seguridad, directores de seguridad, directora de seguridad, director de seguridad privada, director de seguridad corporativa, director de seguridad integral, responsable de seguridad corporativa, CSO, chief security officer"
  },
  {
    "nombre": "Procuradores",
    "slug": "procuradores",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Autónomo",
    "alias": "procurador, procurador de los tribunales, procuradora, procura, mutualidad de procuradores, LexNET, representación procesal, J2"
  },
  {
    "nombre": "Notarios",
    "slug": "notarios",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Autónomo",
    "alias": "notario, notaria, notaría, oficial de notaría, empleado de notaría, notario colegiado, protocolo notarial, fe pública, fedatario, escritura pública, titular de notaría"
  },
  {
    "nombre": "Vendedores de Coches",
    "slug": "vendedores-coches",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "vendedor de coches, asesor comercial de automoción, concesionario, compraventa de coches, comercial de automoción"
  },
  {
    "nombre": "Electricistas del Automóvil",
    "slug": "electricistas-automocion",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "electricista del automóvil, electricista de coches, vehículo eléctrico, alta tensión, diagnosis, taller"
  },
  {
    "nombre": "Árbitros Deportivos",
    "slug": "arbitros-deportivos",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "árbitro, árbitra, árbitros, colegiado, juez de línea, juez deportivo, jueces deportivos, cronometrador, comisario técnico, árbitro de fútbol, árbitro de baloncesto, VAR, informador arbitral, árbitro profesional"
  },
  {
    "nombre": "Entrenadores Personales",
    "slug": "entrenadores-personales",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Autónomo",
    "alias": "entrenador personal, entrenadora personal, personal trainer, preparador físico, preparadora física, instructor de fitness, entrenador de gimnasio, coach deportivo, entrenamiento personal"
  },
  {
    "nombre": "Técnicos de Sonido",
    "slug": "tecnicos-sonido",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "técnico de sonido, ingeniero de sonido, ingeniero de audio, sonidista, sonorista, microfonista, mezclador de sonido directo, FOH, técnico de directo, diseñador de sonido, foley, editor de sonido"
  },
  {
    "nombre": "Técnicos de Efectos Especiales",
    "slug": "tecnicos-efectos-especiales",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "técnico de efectos especiales, técnica de efectos especiales, efectos especiales, efectos especiales físicos, efectos prácticos, SFX, técnico SFX, especialista en efectos especiales de cine, pirotécnico de rodaje, artificiero de cine, técnico de squibs, rigger de efectos, técnico de lluvia y viento de rodaje, animatrónica"
  },
  {
    "nombre": "Actores y Actrices",
    "slug": "actores",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "actor, actriz, actor de teatro, actriz de teatro, actor de cine, actriz de cine, actor de televisión, actriz de series, actor de series, artista de espectáculos públicos, comediante, cómico"
  },
  {
    "nombre": "Músicos Instrumentistas",
    "slug": "musicos",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "músico, músico instrumentista, instrumentista, músico de orquesta, músico de banda, músico de sesión, guitarrista, pianista, violinista, violonchelista, saxofonista, trompetista, flautista, clarinetista, bajista, baterista, percusionista"
  },
  {
    "nombre": "DJs y Pinchadiscos",
    "slug": "dj-pinchadiscos",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "DJ, DJs, dj, pinchadiscos, pinchadiscos de discoteca, disc jockey, disc-jockey, discjockey, dj de discoteca, dj de bodas, dj de festivales, dj de eventos, productor de música electrónica, música electrónica, sala de fiestas"
  },
  {
    "nombre": "Modelos de Artista y de Pose",
    "slug": "modelos-artista",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "modelo de artista, modelos de artista, modelo de pose, modelos de pose, modelo vivo, modelo de desnudo, modelo de bellas artes, modelo de dibujo, modelo de academia, modelo de escultura, modelo para pintores, posar para artistas"
  },
  {
    "nombre": "Modelos de Moda y Publicidad",
    "slug": "modelos-moda-publicidad",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "modelo, modelos, modelo de moda, modelo de publicidad, modelo de pasarela, modelo publicitario, modelo publicitaria, modelo de fotografía, modelo de catálogo, maniquí, top model, modelaje, modelo de fitting, modelo comercial"
  },
  {
    "nombre": "Iluminadores",
    "slug": "iluminadores",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "iluminador, técnico de iluminación, técnico de luces, gaffer, jefe de eléctricos, diseñador de luces, diseñador de iluminación, operador de mesa de luces, rigger, eléctrico de rodaje"
  },
  {
    "nombre": "Escenógrafos",
    "slug": "escenografos",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "escenógrafo, escenógrafa, director de arte, directora de arte, diseñador de escenografía, diseñador de producción, decorador, decorador de espectáculos, escenografía, scenographer, constructor de decorados"
  },
  {
    "nombre": "Conductores de Autobús Urbano",
    "slug": "conductores-autobus-urbano",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "conductor de autobús urbano, conductora de autobús urbano, conductor de bus, chófer de autobús, conductor de autobús, conductor de EMT, conductor de TMB, autobús urbano, transporte urbano, transporte público, conductor de autobús interurbano"
  },
  {
    "nombre": "Operadores Logísticos",
    "slug": "operadores-logisticos",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "operario de logística, coordinador logístico, gestor de cadena de suministro, supply chain, jefe de tráfico, responsable de almacén, jefes de tráfico"
  },
  {
    "nombre": "Soladores",
    "slug": "soladores",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "solador, soladora, plaquetista, colocador de suelos, colocador de baldosas, baldosas, gres, porcelánico, terrazo, embaldosador, pavimentos cerámicos"
  },
  {
    "nombre": "Yeseros",
    "slug": "yeseros",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "yesero, yesera, yesista, enlucidor, guarnecedor, lucir yeso, proyectado de yeso, yeso proyectado, maestro yesero, revocos de yeso"
  },
  {
    "nombre": "Instaladores de Pladur",
    "slug": "instaladores-pladur",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "pladur, placa de yeso laminado, yeso laminado, obra seca, Knauf, Placo, montador de pladur, tabiquería seca"
  },
  {
    "nombre": "Vidrieros Artísticos",
    "slug": "vidrieros-artisticos",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "vidriero artístico, vidriera artística, vidriero, vitralista, vitrales, vidrio soplado, soplador de vidrio, vidrieras, artesano del vidrio, maestro vidriero, vidrio artesanal, biselador de vidrio"
  },
  {
    "nombre": "Médicos Ortopedas",
    "slug": "ortopedas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "ortopeda, médico ortopeda, ortopeda médico, cirujano ortopédico, cirujana ortopédica, cirugía ortopédica, prótesis de cadera y rodilla, discopatía"
  },
  {
    "nombre": "Técnicos Ortoprotésicos",
    "slug": "tecnicos-ortoprotesicos",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "técnico ortoprotésico, técnica ortoprotésica, ortoprotésico, ortopedia, ortopedista, ortesis, técnico ortopédico, técnico en ortoprótesis, taller ortopédico, ortopedia técnica"
  },
  {
    "nombre": "Higienistas Dentales",
    "slug": "higienistas-dentales",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "higienista, higienista dental, técnico superior en higiene bucodental, higiene bucodental, higienista bucodental, limpieza dental"
  },
  {
    "nombre": "Auxiliares de Odontología",
    "slug": "auxiliares-odontologia",
    "propia": false,
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "auxiliar de odontología, auxiliar dental, auxiliar de clínica dental, auxiliar de dentista, ayudante de dentista, asistente dental, auxiliar de gabinete dental, auxiliar de odontólogo"
  },
  {
    "nombre": "Caldereros Industriales",
    "slug": "caldereros-industriales",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "calderero industrial, calderero, caldereros, calderería, calderería industrial, calderería pesada, construcciones metálicas, estructuras metálicas, tubero industrial, trazador, recipientes a presión, calderero de cobre y aleaciones ligeras"
  },
  {
    "nombre": "Matriceros",
    "slug": "matriceros",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "matricero, matricería, ajustador de moldes, ajustador matricero, troquelista, moldes, troqueles, electroerosión, moldes de inyección, utillajes, herramentista-troquelador"
  },
  {
    "nombre": "Operadores de Máquinas CNC",
    "slug": "operadores-cnc",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "operador cnc, operador de máquinas cnc, control numérico, mecanizado cnc, centro de mecanizado, torno cnc, fresadora cnc, operador de cortadora, operador de esmeriladora, operador de mecanizado por electroerosión, operador de sierra mecánica para metal"
  },
  {
    "nombre": "Electromecánicos",
    "slug": "electromecanicos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "electromecánico, electromecánica, electromecánica del automóvil, técnico de diagnosis"
  },
  {
    "nombre": "Visual Merchandisers",
    "slug": "visual-merchandisers",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto",
    "alias": "visual merchandiser, visual merchandising, escaparatismo, merchandiser, decorador de tiendas, implantador, imagen de tienda, responsable de visual, VM, montaje de tiendas, implantación comercial"
  },
  {
    "nombre": "Escaparatistas",
    "slug": "escaparatistas",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto",
    "alias": "escaparatista, escaparate, escaparatismo, decorador de escaparates, montador de escaparates, diseñador de escaparates, window dresser, vestir escaparates, decorador comercial, decoración de tiendas"
  },
  {
    "nombre": "Patronistas",
    "slug": "patronistas",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Empleado",
    "alias": "patronista, patronaje, patrón de ropa, modelista, modelista de ropa, técnico de confección, escalador de patrones, diseñador de moda, técnica de patronaje, creador de prototipos digitales"
  },
  {
    "nombre": "Bordadoras",
    "slug": "bordadoras",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "bordadora, artesana del bordado, bordado a mano, bordado en oro, bordado de arte sacro, bordadora industrial, picadora de bordado, bordado de indumentaria tradicional, bordados de Lorca"
  },
  {
    "nombre": "Limpiacristales",
    "slug": "limpiacristales",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Mixto",
    "alias": "limpiacristales en altura, limpieza de fachadas, limpieza de cristales, limpiador de cristales, limpieza de muros cortina, operario de limpieza de ventanas"
  },
  {
    "nombre": "Fumigadores",
    "slug": "fumigadores",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "fumigador, fumigadora, control de plagas, técnico de plagas, desratización, desinsectación, DDD, aplicador de biocidas, empresa de plagas, exterminador, plagas, aplicador de plaguicidas"
  },
  {
    "nombre": "Deshollinadores",
    "slug": "deshollinadores",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Autónomo",
    "alias": "deshollinador, limpiador de chimeneas, limpiachimeneas, chimeneas, limpieza de conductos, mantenimiento de conductos, calderas de biomasa, extracciones de humos"
  },
  {
    "nombre": "Cesteros",
    "slug": "cesteros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Autónomo",
    "alias": "cestero, cestera, mimbre, esparto, cestería, artesano de fibras, caña, enea, junco, mimbrero, esparteros"
  },
  {
    "nombre": "Toneleros",
    "slug": "toneleros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Empleado",
    "alias": "tonelero, tonelera, tonelería, barricas, fabricante de barricas, barrica de roble, armador de barricas, bocoyes, cuberos, botas de vino, artesano de barricas, toneles"
  },
  {
    "nombre": "Calafates",
    "slug": "calafates",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "calafate, calafates, calafateador, calafateadores, calafateo, calafatear, carpintero de ribera, carpinteros de ribera, carpintería de ribera, astillero de ribera, calafate de varadero"
  },
  {
    "nombre": "Guarnicioneros",
    "slug": "guarnicioneros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "guarnicionero, albardero, talabartero, guadarnés, monturas, sillas de montar, arreos, lezna, enganche"
  },
  {
    "nombre": "Marroquineros",
    "slug": "marroquineros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "marroquinero, marroquinera, marroquineros, marroquineras, marroquinería, artesano de la piel, artesana de la piel, artesanos de la piel, artesano del cuero, artesana del cuero, cortador de piel, cortadora de piel, cosedor de piel, cosedora de piel, bolsero, bolsera, billetero, billetera de piel, taller de marroquinería, fábrica de marroquinería"
  },
  {
    "nombre": "Encuadernadores",
    "slug": "encuadernadores",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "encuadernador, encuadernación, artes gráficas, postimpresión, acabados gráficos, guillotinista, imprenta, restaurador de libros, manipulados de papel, impresor, impresora"
  },
  {
    "nombre": "Profesores de Autoescuela",
    "slug": "profesores-autoescuela",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Mixto",
    "alias": "profesor de autoescuela, profesora de autoescuela, profesor de formación vial, autoescuela, formador vial, profesor de conducir, profesor de prácticas de conducción, titular de autoescuela, instructor de conducción, escuela de conductores, carné de conducir, clases de conducir"
  },
  {
    "nombre": "Formadores Ocupacionales",
    "slug": "formadores-ocupacionales",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Mixto",
    "alias": "formador ocupacional, formador para el empleo, formación profesional para el empleo, certificado de profesionalidad, teleformación, tutor online, academia de formación, cursos del paro, FPE, formador de empresas"
  },
  {
    "nombre": "Profesores de Idiomas",
    "slug": "profesores-idiomas",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Mixto",
    "alias": "profesor de idiomas, profesor de inglés, profesor de francés, academia de idiomas, escuela oficial de idiomas, EOI, ELE, nativo, clases particulares de idiomas, preparador de exámenes, teacher"
  },
  {
    "nombre": "Monitores de Ocio y Tiempo Libre",
    "slug": "monitores-ocio-tiempo-libre",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "monitor de ocio y tiempo libre, monitora de ocio y tiempo libre, monitor de tiempo libre, monitor de comedor, monitor de campamentos, monitor de actividades, monitor infantil y juvenil, animador sociocultural, monitor de colonias, educador de tiempo libre, actividades extraescolares, campamentos"
  },
  {
    "nombre": "Montadores de Cine y TV",
    "slug": "montadores-cine-tv",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "montador de cine, editor de vídeo, editor audiovisual, colorista, etalonador, postproductor, montador de televisión"
  },
  {
    "nombre": "Guionistas",
    "slug": "guionistas",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "guionista, argumentista, guion de cine, guion de TV, guionista de series, showrunner, script doctor, escaletista, dialoguista, guionista de videojuegos, game writer, guionista de humor, sala de guion, derechos de autor DAMA SGAE"
  },
  {
    "nombre": "Escritores y Autores Literarios",
    "slug": "escritores",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "escritor, escritora, autor literario, novelista, poeta, dramaturgo, ensayista, autor de libros, escritor autónomo, autoedición, jubilación de escritores"
  },
  {
    "nombre": "Compositores Musicales y Letristas",
    "slug": "compositores",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "compositor, compositora, compositor musical, compositor de música, compositor de bandas sonoras, compositor de videojuegos, letrista, música para cine, música para publicidad"
  },
  {
    "nombre": "Arreglistas Musicales, Orquestadores y Adaptadores",
    "slug": "arreglistas",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "arreglista, arreglista musical, orquestador, orquestadora, adaptador musical, arreglos musicales, orquestación"
  },
  {
    "nombre": "Especialistas de Cine y Dobles de Acción",
    "slug": "especialistas-cine",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "especialista de cine, doble de acción, doble de riesgo, doble de cine, stunt, escenas de acción, coordinador de acción, especialista de riesgo"
  },
  {
    "nombre": "Productores Audiovisuales",
    "slug": "productores-audiovisuales",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "productor ejecutivo, director de producción, jefe de producción, line producer, ayudante de producción, producción de cine y televisión, productora audiovisual, productores musicales"
  },
  {
    "nombre": "Apicultores",
    "slug": "apicultores",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Autónomo",
    "alias": "apicultor, apicultora, apicultura, abejas, colmenas, miel, apicultor trashumante, explotación apícola, colmenero, producción de miel, apiario, extractor de miel"
  },
  {
    "nombre": "Viticultores",
    "slug": "viticultores",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Autónomo",
    "alias": "viticultor, viticultora, viticultura, viñedo, viña, vendimiador, cooperativa vitivinícola, viñador, explotación vitícola"
  },
  {
    "nombre": "Técnicos de Ascensores",
    "slug": "tecnicos-ascensores",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "técnico de ascensores, ascensorista, conservador de ascensores, montador de ascensores, mantenimiento de ascensores, escaleras mecánicas, montacargas, elevadores, foso, retén de rescate"
  },
  {
    "nombre": "Técnicos de Alarmas",
    "slug": "tecnicos-alarmas",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "técnico de alarmas, instalador de alarmas, sistemas de seguridad, CCTV, videovigilancia, control de accesos, detección de incendios, central receptora de alarmas, CRA, mantenedor de alarmas"
  },
  {
    "nombre": "Instaladores de Paneles Solares",
    "slug": "instaladores-paneles-solares",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto",
    "alias": "placas solares, fotovoltaica, autoconsumo, energía solar, renovables, instaladores fotovoltaicos, montadores de placas"
  },
  {
    "nombre": "Técnicos de Automatización Industrial",
    "slug": "tecnicos-automatizacion",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "plc, scada, robotica industrial, programador de autómatas, integrador de robots, instrumentación, commissioning, puesta en marcha"
  },
  {
    "nombre": "Diseñadores de Interiores",
    "slug": "disenadores-interiores",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "diseñador de interiores, diseñadora de interiores, interiorista, interiorismo, decorador de interiores, decoradora, diseño de interiores, estudio de interiorismo, home staging, proyectos de interiores"
  },
  {
    "nombre": "Diseñadores Industriales",
    "slug": "disenadores-industriales",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "diseñador industrial, diseñadora industrial, diseño industrial, diseño de producto, diseñador de producto, ingeniero de diseño, prototipado, estudio de diseño, ingeniero de diseño industrial"
  },
  {
    "nombre": "Ilustradores",
    "slug": "ilustradores",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Autónomo",
    "alias": "ilustrador, ilustradora, dibujante, historietista, comiquero, autor de cómic, concept artist, ilustración editorial, ilustrador freelance, dibujante de cómic, creador gráfico, dibujante de storyboard, viñetista"
  },
  {
    "nombre": "Taxidermistas",
    "slug": "taxidermistas",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Autónomo",
    "alias": "taxidermista, disecador, naturalizador, preparador de fauna, preparador naturalista, preparador de museo, disecar animales, trofeos de caza, taxidermia, preparador biológico"
  },
  {
    "nombre": "Relojeros",
    "slug": "relojeros",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "relojero, relojería, reparador de relojes, maestro relojero, fornituras, servicio técnico de relojes, calibre, cambiapilas, micromecánica"
  },
  {
    "nombre": "Encargados de Obra",
    "slug": "encargados-obra",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "capataz, jefe de obra, encargado general, encargado de edificación, encargado de construcción, recurso preventivo"
  },
  {
    "nombre": "Operadores de Grúa Torre",
    "slug": "operadores-grua-torre",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "gruista, gruistas, operador de grúa, grúa torre, maquinista de grúa, carné de gruista, grúa de obra, operario de grúa"
  },
  {
    "nombre": "Traductores Jurados",
    "slug": "traductores-jurados",
    "propia": false,
    "categoria": "Traducción e Interpretación",
    "color": "blue",
    "cotizacion": "Autónomo",
    "alias": "traductor-intérprete jurado, intérprete jurado, traducción jurada, traductor oficial, traductor público, perito lingüístico, traducción oficial"
  },
  {
    "nombre": "Baristas",
    "slug": "baristas",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto",
    "alias": "barista, baristas, café de especialidad, tercera ola, tostador de café, catador, Q-Grader, cafetería, jefe de barra, latte art, especialista en café"
  },
  {
    "nombre": "Reposteros",
    "slug": "reposteros",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Mixto",
    "alias": "repostero, repostera, pastelero, pastelera, pastelería, repostería, obrador de pastelería, pastelería artesanal, chocolatero, panadero y pastelero, cake designer, confitero, tartas, chef de pastelería"
  },
  {
    "nombre": "Heladeros",
    "slug": "heladeros",
    "propia": false,
    "categoria": "Alimentación",
    "color": "yellow",
    "cotizacion": "Mixto",
    "alias": "heladero, heladera, heladeros, heladeras, maestro heladero, maestra heladera, heladería, heladería artesanal, artesano heladero, elaborador de helados, dependiente de heladería, obrador de helados, fábrica de helados, helados"
  },
  {
    "nombre": "Maquilladores",
    "slug": "maquilladores",
    "propia": false,
    "categoria": "Belleza y Estética",
    "color": "pink",
    "cotizacion": "Mixto",
    "alias": "maquillador, maquilladora, caracterizador, caracterización, maquillaje profesional, maquillaje cine, maquillaje novias, FX, prótesis"
  },
  {
    "nombre": "Pilotos de Automovilismo",
    "slug": "pilotos-automovilismo",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Autónomo",
    "alias": "piloto de carreras, piloto de rallies, piloto de karting, fórmula, RFEDA, deportista del motor, piloto de circuito"
  },
  {
    "nombre": "Pilotos de Motociclismo",
    "slug": "pilotos-motociclismo",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Autónomo",
    "alias": "piloto de motos, MotoGP, motocross, trial, enduro, velocidad, RFME, piloto de moto"
  },
  {
    "nombre": "Tenistas",
    "slug": "tenistas",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Autónomo",
    "alias": "tenista, tenista profesional, tenis, jugador de tenis, jugadora de tenis, deportista de tenis, circuito ATP, circuito WTA, entrenador de tenis, tenis profesional, raqueta"
  },
  {
    "nombre": "Deportistas Profesionales",
    "slug": "deportistas-profesionales",
    "propia": false,
    "alias": "baloncestistas, balonmanistas, ciclistas, golfistas, atletas, gimnastas, nadadores, deportista de alto nivel, DAN",
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Gericultores",
    "slug": "gericultores",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "gericultor, gericultora, gerocultor, gerocultora, auxiliar de geriatría, auxiliar de residencia, auxiliar de ayuda a domicilio en residencia, residencia de ancianos, centro de día, atención sociosanitaria, auxiliar de atención a personas con discapacidad, cuidador en residencia de adultos, cuidador residencial"
  },
  {
    "nombre": "Educadores Sociales",
    "slug": "educadores-sociales",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "educador social, educadora social, educación social, centro de menores, piso tutelado, CRAE, mediador socioeducativo, intervención socioeducativa, técnico en integración social"
  },
  {
    "nombre": "Agentes Forestales y Medioambientales",
    "slug": "jubilacion-agentes-forestales",
    "propia": true,
    "categoria": "Forestal y Medio Ambiente",
    "badge": "Coef. 0,20",
    "badgeColor": "emerald",
    "alias": "agente forestal, agente medioambiental, agente de medio ambiente, guarda forestal, guarda de medio ambiente, agente rural, agente del medio natural, guarda del medio natural, guardia forestal, agentes forestales y medioambientales, guarda de espacios naturales, agente de conservación de la naturaleza, agente de conservación forestal"
  },
  {
    "nombre": "Arqueólogos",
    "slug": "arqueologos",
    "propia": false,
    "categoria": "Cultura y Patrimonio",
    "color": "stone",
    "cotizacion": "Mixto",
    "alias": "arqueólogo, arqueóloga, arqueología, arqueología de campo, arqueología preventiva, excavación arqueológica, técnico de patrimonio, arqueólogo de gabinete, yacimientos, prospección arqueológica, patrimonio arqueológico"
  },
  {
    "nombre": "Futbolistas",
    "slug": "futbolistas",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Empleado",
    "alias": "futbolista, futbolista profesional, jugador de fútbol, jugadora de fútbol, fútbol, deportista profesional, futbolista de Primera, futbolista de Segunda, fútbol profesional, LaLiga, retirada del fútbol"
  },
  {
    "nombre": "Teleoperadores",
    "slug": "teleoperadores",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "teleoperador, teleoperadora, call center, centro de llamadas, contact center, atención telefónica, telemarketing, atención al cliente telefónica, operador telefónico, telefonista, televenta, agente de call center, operador de teléfono de ayuda, agente de atención al cliente por chat, agente de servicio de atención al cliente"
  },
  {
    "nombre": "Data Scientists / Analistas de Datos",
    "slug": "data-scientists",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Empleado",
    "alias": "científico de datos, científicos de datos, ciencia de datos, analista de datos, analistas de datos, data analyst, data engineer, ingeniero de datos"
  },
  {
    "nombre": "Diseñadores UX/UI",
    "slug": "ux-ui",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "diseñador UI, diseñadora UX/UI, diseño de interfaces, diseñador de producto digital, experiencia de usuario, product designer, investigador UX, analista de experiencia del usuario"
  },
  {
    "nombre": "Creadores de Contenido / Streamers",
    "slug": "creadores-contenido",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Autónomo",
    "alias": "creador de contenido, creadora de contenido, streamer, youtuber, influencer, tiktoker, instagramer, twitch, redes sociales, content creator, vloguero, podcaster, creador digital"
  },
  {
    "nombre": "Organizadores de Eventos",
    "slug": "organizadores-eventos",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto",
    "alias": "organizador de eventos, organizadora de eventos, wedding planner, planificador de bodas, regidor, event planner, eventos, producción de eventos, organización de bodas, coordinador de eventos, gestor de eventos, agencia de eventos, organizador de conferencias y eventos"
  },
  {
    "nombre": "Directivos y Gerentes de Empresas (CEOs)",
    "slug": "directivos-ceos",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto",
    "alias": "directivo, directiva, CEO, gerente, director general, consejero delegado, alta dirección, personal de alta dirección, gerente de empresa, directivo de empresa, administrador de sociedad, director ejecutivo, primer ejecutivo"
  },
  {
    "nombre": "Especialistas en Marketing Digital",
    "slug": "marketing-digital",
    "propia": false,
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto",
    "alias": "marketing digital, especialista en marketing digital, community manager, SEO, SEM, publicidad online, responsable de marketing, growth marketing, social media, social media manager, marketing online, publicista digital, especialista seo"
  },
  {
    "nombre": "Controladores de Accesos",
    "slug": "controladores-accesos",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "controlador de accesos, controlador, portero de discoteca, portero de local, portero de sala, control de acceso, puertas de locales, personal de control de accesos, controlador de sala, portero de pub, controlador de eventos, vigilante de accesos"
  },
  {
    "nombre": "Azafatas/os de Tierra y Promotores",
    "slug": "azafatas-tierra-promotores",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto",
    "alias": "azafata de tierra, azafato de tierra, azafato, promotora, promotor, azafata de congresos, azafata de eventos, azafata de ferias, promotor de ventas, imagen y promoción, demostrador de promociones"
  },
  {
    "nombre": "Policía Portuaria",
    "slug": "policia-portuaria",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "policía portuario, policía portuaria, agente de policía portuaria, policía del puerto, guardamuelles, celador guardamuelles, vigilante de puerto, policía de la Autoridad Portuaria"
  },
  {
    "nombre": "Agentes del CNI (Centro Nacional de Inteligencia)",
    "slug": "agentes-cni",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "agente del CNI, agente de inteligencia, espía, agente secreto, analista de inteligencia, oficial de inteligencia, personal del CNI, personal estatutario del CNI, Centro Nacional de Inteligencia, CNI"
  },
  {
    "nombre": "Funcionarios de Prisiones (Instituciones Penitenciarias)",
    "slug": "funcionarios-penitenciarios",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "funcionario de prisiones, funcionaria de prisiones, funcionario de instituciones penitenciarias, funcionario de cárceles, funcionario de prisión, ayudante de instituciones penitenciarias, vigilancia penitenciaria, carcelero, carcelera"
  },
  {
    "nombre": "Locutores de Radio",
    "slug": "locutores-radio",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "locutor de radio, locutora de radio, locutora, presentador de radio, radio, radiofonista, productor de radio, comunicador de radio, speaker, cuñas publicitarias, voz en off, presentador de informativos en televisión o radio"
  },
  {
    "nombre": "Operadores de Cámara y Técnicos de Imagen",
    "slug": "operadores-camara",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "operador de cámara, operadora de cámara, cámara de televisión, cámara de cine, cámara, cameraman, cámara de TV, técnico de imagen, técnico audiovisual, técnico de realización, rodajes, realizador, videógrafo, ENG, técnico de grabación, técnico de radio y televisión"
  },
  {
    "nombre": "Relaciones Públicas",
    "slug": "relaciones-publicas",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto",
    "alias": "relaciones públicas, RRPP, RR.PP., relaciones públicas de ocio nocturno, comunicación corporativa, dircom, director de comunicación, responsable de comunicación, jefe de prensa, gabinete de prensa, relaciones institucionales, agencia de comunicación"
  },
  {
    "nombre": "Instaladores de Gas",
    "slug": "instaladores-gas",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "instalador de gas, instaladora de gas, técnico de calefacción, instalador de calefacción, gasista, instalador autorizado de gas, instalación de gas, caldera de gas, fontanero y gasista, técnico de gas, mantenimiento de calderas"
  },
  {
    "nombre": "Jueces y Magistrados",
    "slug": "jueces-magistrados",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "juez, jueza, jueces, juezas, magistrado, magistrada, magistrados, magistradas, juez de instrucción, magistrado del Tribunal Supremo, carrera judicial"
  },
  {
    "nombre": "Fiscales",
    "slug": "fiscales",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "fiscal, fiscales, abogado fiscal, abogada fiscal, fiscal de sala, carrera fiscal, Ministerio Fiscal"
  },
  {
    "nombre": "Letrados de la Administración de Justicia",
    "slug": "letrados-administracion-justicia",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "letrado de la administración de justicia, LAJ, secretario judicial, letrada de la administración de justicia, secretario de juzgado, secretaria judicial, cuerpo de letrados, fe pública judicial"
  },
  {
    "nombre": "Funcionarios de Tramitación Procesal y Administrativa",
    "slug": "funcionarios-tramitacion-procesal",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "funcionario de tramitación procesal, funcionaria de tramitación procesal, tramitación procesal, tramitación procesal y administrativa, cuerpo de tramitación procesal, tramitador procesal, tramitadora procesal, tramitador de justicia, tramitador judicial, funcionario de juzgado, personal de justicia"
  },
  {
    "nombre": "Funcionarios de Gestión Procesal y Administrativa",
    "slug": "funcionarios-gestion-procesal",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "funcionario de gestión procesal, funcionaria de gestión procesal, gestión procesal, gestión procesal y administrativa, cuerpo de gestión procesal, gestor procesal, gestora procesal, gestor de justicia, gestor judicial, oficial de juzgado, oficial de la administración de justicia, oficial de justicia"
  },
  {
    "nombre": "Funcionarios del Registro Civil",
    "slug": "funcionarios-registro-civil",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "funcionario del Registro Civil, funcionaria del Registro Civil, empleado del Registro Civil, personal del Registro Civil, tramitador del Registro Civil, gestor del Registro Civil, auxilio judicial del Registro Civil, oficial del Registro Civil"
  },
  {
    "nombre": "Interventores",
    "slug": "interventores",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "interventor, interventora, interventor municipal, interventora municipal, interventor de ayuntamiento, interventor de diputación, interventor del Estado, interventor y auditor del Estado, interventora del Estado, secretario-interventor, secretaria-interventora, habilitado nacional de intervención, funcionario con habilitación nacional, interventor-tesorero, interventor general, interventor delegado, IGAE"
  },
  {
    "nombre": "Examinadores de Tráfico",
    "slug": "examinadores-trafico",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "examinador de tráfico, examinadora de tráfico, examinador de la DGT, examinadora de la DGT, examinador de conducir, examinador del carné, examinador del carnet de conducir, examinador de autoescuela, funcionario de la DGT, funcionario de Tráfico"
  },
  {
    "nombre": "Inspectores de Seguridad Aérea (AESA)",
    "slug": "inspectores-seguridad-aerea",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "inspector de seguridad aérea, inspectora de seguridad aérea, inspector de AESA, inspectora de AESA, AESA, Agencia Estatal de Seguridad Aérea, inspector aeronáutico, inspectora aeronáutica, inspector de aviación civil, inspección aeronáutica, inspector de operadores aéreos, inspector de operaciones aéreas, inspector de aeronavegabilidad, inspector en rampa, inspector de navegación aérea"
  },
  {
    "nombre": "Inspectores de Buques",
    "slug": "inspectores-buques",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "inspector de buques, inspectora de buques, inspector de seguridad marítima, inspectora de seguridad marítima, inspector marítimo, inspector naval, inspector de capitanía marítima, capitanía marítima, Cuerpo Especial Facultativo de Marina Civil, Marina Civil, Port State Control, inspector de sociedad de clasificación, sociedad de clasificación, surveyor, perito naval"
  },
  {
    "nombre": "Funcionarios de la Unión Europea",
    "slug": "funcionarios-union-europea",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "funcionario de la Unión Europea, funcionaria de la Unión Europea, funcionario de la UE, funcionaria de la UE, funcionario europeo, funcionaria europea, funcionario comunitario, eurofuncionario, agente temporal de la UE, agente contractual de la UE, funcionario de la Comisión Europea, funcionario del Parlamento Europeo, personal de las instituciones europeas"
  },
  {
    "nombre": "Personal Civil de Defensa",
    "slug": "personal-civil-defensa",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "personal civil del Ministerio de Defensa, civil de Defensa, funcionario civil de Defensa, personal laboral de Defensa, trabajador civil de las Fuerzas Armadas, maestranza, maestranza aérea, operario de maestranza, maestro de arsenales, personal civil de bases militares, empleado civil del Ejército"
  },
  {
    "nombre": "Funcionarios de Auxilio Judicial",
    "slug": "funcionarios-auxilio-judicial",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "funcionario de auxilio judicial, funcionaria de auxilio judicial, auxilio judicial, cuerpo de auxilio judicial, auxiliar judicial, auxiliar de justicia, notificador judicial, lanzamientos y embargos judiciales"
  },
  {
    "nombre": "Profesores Universitarios",
    "slug": "profesores-universitarios",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Mixto",
    "alias": "profesor universitario, profesora universitaria, catedrático, catedrática, profesor titular, profesor contratado doctor, profesor asociado, docente universitario, universidad, profesor de universidad, ayudante doctor, personal docente e investigador, PDI"
  },
  {
    "nombre": "PAS Universitario (Personal de Administración y Servicios)",
    "slug": "pas-universitario",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "PAS, PTGAS, personal de administración y servicios, personal técnico de gestión y de administración y servicios, administrativo de universidad, auxiliar administrativo de universidad, técnico de laboratorio de universidad, conserje de facultad, bibliotecario de universidad, gestor universitario, escala de gestión universitaria"
  },
  {
    "nombre": "Profesores de Enseñanza Privada y Concertada",
    "slug": "profesores-privada-concertada",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "profesor de colegio concertado, profesora de colegio concertado, profesor de colegio privado, profesor de enseñanza concertada, enseñanza concertada, enseñanza privada, colegio concertado, colegio privado, docente de concertada, maestro de concertada, pago delegado, maestra de colegio privado"
  },
  {
    "nombre": "Orientadores Educativos",
    "slug": "orientadores-educativos",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Mixto",
    "alias": "orientador educativo, orientadora educativa, orientador, orientadora, orientador escolar, departamento de orientación, psicopedagogo, psicopedagoga, orientación educativa, equipo de orientación, EOEP, docente de orientación, orientador de instituto, orientador laboral, pedagogo, pedagoga"
  },
  {
    "nombre": "Maestros de Educación Especial",
    "slug": "maestros-educacion-especial",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "maestro de educación especial, maestra de educación especial, pedagogía terapéutica, maestro de pedagogía terapéutica, maestra de pedagogía terapéutica, maestra de PT, maestro de PT, audición y lenguaje, maestra de audición y lenguaje, maestro de AL, profesor de educación especial, profesora de educación especial, profesora de apoyo"
  },
  {
    "nombre": "Auxiliares de Educación Especial",
    "slug": "auxiliares-educacion-especial",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "auxiliar de educación especial, auxiliar técnico educativo, auxiliar técnica educativa, ATE, educador de educación especial, educadora de educación especial, PTIS, técnico de integración social en colegio, cuidador de educación especial, cuidadora de educación especial, auxiliar de aula específica, monitor de educación especial, vetlladora, cuidadora escolar"
  },
  {
    "nombre": "Auxiliares de Conversación",
    "slug": "auxiliares-conversacion",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "auxiliar de conversación, auxiliares de conversación, auxiliar de conversación extranjero, language assistant, conversation assistant, auxiliar lingüístico, auxiliar de idiomas, auxiliar de inglés, auxiliar de francés, auxiliar de alemán, programa de auxiliares de conversación"
  },
  {
    "nombre": "Sociólogos e Investigadores Sociales",
    "slug": "sociologos",
    "propia": false,
    "categoria": "Ciencia",
    "color": "emerald",
    "cotizacion": "Mixto",
    "alias": "sociólogo, socióloga, sociología, investigador social, investigadora social, analista social, estudios sociales, consultor social, sociólogo investigador"
  },
  {
    "nombre": "Trabajadores Funerarios y Tanatopractores",
    "slug": "funerarios-tanatopractores",
    "propia": false,
    "categoria": "Cuidados y Servicio Doméstico",
    "color": "fuchsia",
    "cotizacion": "Empleado",
    "alias": "tanatopractor, tanatopractora, tanatopraxia, funeraria, empleado de funeraria, trabajador funerario, sepulturero, enterrador, conductor de coche fúnebre, tanatorio, servicios funerarios, embalsamador, director de funeraria"
  },
  {
    "nombre": "Mecánicos de Aviación",
    "slug": "mecanicos-aviacion",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "mecánico de aviación, mecánico de aeronaves, mecánico de avión, técnico de aviones, mecánico aeronáutico, mantenimiento de aeronaves, mecánico de línea, mecánico de hangar, licencia B1, licencia B2, hangar, aviones, especialista en motores de aeronaves, ingeniero de mantenimiento de aeronaves, inspector de aviónica"
  },
  {
    "nombre": "Técnicos de Mantenimiento Aeronáutico (TMA)",
    "slug": "tecnicos-mantenimiento-aeronautico",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "técnico de mantenimiento aeronáutico, TMA, técnico de mantenimiento de aeronaves, técnico de aviación, licencia EASA Parte 66, EASA Part-66, técnico B1, técnico B2, certifying staff, técnico de mantenimiento de aviones"
  },
  {
    "nombre": "Tripulantes de Cabina de Pasajeros (TCP)",
    "slug": "tcp-tripulantes-cabina",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "TCP, tripulante de cabina de pasajeros, tripulante de cabina, auxiliar de vuelo, azafata de vuelo, azafato de vuelo, personal de cabina, azafata de avión, sobrecargo, cabin crew"
  },
  {
    "nombre": "Operadores de Maquinaria de Movimiento de Tierras",
    "slug": "operadores-maquinaria-movimiento-tierras",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "operador de maquinaria, operador de excavadora, maquinista, maquinista de obra, operador de pala, operador de dúmper, operador de bulldozer, conductor de excavadora, retroexcavadora, excavadora, maquinaria pesada, movimiento de tierras, operador de maquinaria de obra, operador de buldócer, operador de draga, operador de motoniveladora, operador de traílla, operario de la construcción de carreteras"
  },
  {
    "nombre": "Operadores de Carretillas Elevadoras",
    "slug": "operadores-carretillas-elevadoras",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "operador de carretilla, carretillera, carretilla elevadora, mozo de almacén con carretilla, conductor de carretilla, transpaleta, apilador"
  },
  {
    "nombre": "Rederas, Neskatillas y Empacadoras",
    "slug": "rederas-neskatillas",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Mixto",
    "alias": "redera, rederas, neskatila, neskatilas, empacadora, empacadoras, empacadora de conservas, arreglo de redes, redes de pesca, rederas y neskatillas, remendar redes, trabajadoras del mar, puerto, conservera"
  },
  {
    "nombre": "Sacerdotes y Religiosos",
    "slug": "sacerdotes-religiosos",
    "propia": false,
    "categoria": "Cultura y Patrimonio",
    "color": "stone",
    "cotizacion": "Mixto",
    "alias": "sacerdote, cura, párroco, religioso, religiosa, monja, fraile, clero, clérigo, ministro de culto, obispo, diácono, religiosos y religiosas, congregación religiosa, agente pastoral, capellán, ministro de la iglesia, misionero, monje, sacristán"
  },
  {
    "nombre": "Visitadores Médicos",
    "slug": "visitadores-medicos",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Empleado",
    "alias": "visitador médico, visitadora médica, delegado de laboratorio, informador técnico sanitario, representante de laboratorio, propagandista farmacéutico, delegado comercial farmacéutico, informador médico, comercial farmacéutico, laboratorio farmacéutico"
  },
  {
    "nombre": "Técnicos de Mantenimiento Eólico",
    "slug": "tecnicos-mantenimiento-eolico",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "técnico de mantenimiento eólico, técnico eólico, técnica eólica, técnico de aerogeneradores, tecnico de turbinas eólicas, mantenimiento de aerogeneradores, técnico de parques eólicos en tierra"
  },
  {
    "nombre": "Personal de Limpieza Hospitalaria",
    "slug": "limpieza-hospitalaria",
    "propia": false,
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado",
    "alias": "limpieza hospitalaria, limpiador de hospital, limpiadora de hospital, personal de limpieza de hospital, limpiadora sanitaria, limpieza de centros sanitarios, limpieza de quirófanos, limpieza de centros de salud, limpiadora de clínica, contrata de limpieza, hospital, mozo de limpieza hospitalaria"
  },
  {
    "nombre": "Actuarios de Seguros",
    "slug": "actuarios-seguros",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Mixto",
    "alias": "actuario, actuaria, actuario de seguros, actuariado, ciencias actuariales, matemático de seguros, cálculo actuarial, analista de riesgos, actuario de pensiones, aseguradora, reaseguro, instituto de actuarios"
  },
  {
    "nombre": "Administradores de Fincas",
    "slug": "administradores-fincas",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Autónomo",
    "alias": "administrador de fincas, administradora de fincas, administrador de comunidades, gestor de comunidades de propietarios, comunidades de propietarios, propiedad horizontal, colegio de administradores de fincas, administrador colegiado, administración de fincas, presidente de comunidad"
  },
  {
    "nombre": "Agentes de Aduanas",
    "slug": "agentes-aduanas",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto",
    "alias": "agente de aduanas, agente de aduanas y transitario, representante aduanero, despachante de aduanas, transitario, agente transitario, agencia de aduanas, despacho de aduanas, logística aduanera, técnicos en comercio exterior"
  },
  {
    "nombre": "Agentes de Handling Aeroportuario",
    "slug": "agentes-handling-aeroportuario",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "agente de handling, handling aeroportuario, handling, personal de rampa, agente de rampa, mozo de rampa, facturación de aeropuerto, asistencia en tierra, personal de tierra de aeropuerto, aeropuerto, operario de handling, carga y descarga de aviones, limpiadores de aviones, señalista de pista, operario de combustible aeroportuario, mozo de equipaje aeroportuario"
  },
  {
    "nombre": "Controladores Aéreos",
    "slug": "controladores-aereos",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "controlador aéreo, controladora aérea, controlador de tráfico aéreo, controlador de tránsito aéreo, ATC, controlador aéreo de torre, controlador de ruta"
  },
  {
    "nombre": "Despachadores de Vuelo",
    "slug": "despachadores-vuelo",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "despachador de vuelo, despachadora de vuelo, operador de vuelo, técnico de operaciones de vuelo, flight dispatcher, dispatcher, dispatcher de aerolínea, EOV, encargado de operaciones de vuelo, planificación de vuelos, control de operaciones, despachador de transporte aéreo"
  },
  {
    "nombre": "Pilotos de Pruebas",
    "slug": "pilotos-pruebas",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "piloto de pruebas, piloto de ensayos, piloto de ensayos en vuelo, piloto de prueba, piloto de test, test pilot, flight test, ensayos en vuelo, piloto experimental, piloto de producción, piloto de certificación, piloto de fabricante, aviación de pruebas, licencia de piloto de pruebas"
  },
  {
    "nombre": "Prácticos de Puerto",
    "slug": "practicos-puerto",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto",
    "alias": "práctico de puerto, práctica de puerto, práctico, prácticos, practicaje, servicio de practicaje, corporación de prácticos, capitán de practicaje, piloto de puerto, piloto de puerto marítimo, harbour pilot, maritime pilot, pilot boat, lancha de prácticos, escala de práctico, estación de practicaje"
  },
  {
    "nombre": "Amarradores de Puerto",
    "slug": "amarradores-puerto",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto",
    "alias": "amarrador de puerto, amarrador, amarradora, amarre de buques, amarre y desamarre, servicio de amarre, servicios portuarios de amarre, estachas, amarrar buques, boteros amarradores, lancha de amarre, capataz de amarre, atraque de buques, mooring, linesman, tráfico interior de puertos"
  },
  {
    "nombre": "Personal de Salvamento Marítimo",
    "slug": "salvamento-maritimo",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "salvamento marítimo, Sasemar, tripulante de salvamento, guardamar, salvamar, rescate en la mar, rescatador marítimo, patrón de salvamento, remolcador de salvamento, buque de salvamento, centro de coordinación de salvamento, lucha contra la contaminación marina"
  },
  {
    "nombre": "Armadores de Buques y Pesqueros",
    "slug": "armadores",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Autónomo",
    "alias": "armador, armadora, armadores, armador de pesca, armador pesquero, armador de buque, armador de barco, patrón armador, patrón-armador, armador enrolado, empresa armadora, naviero, dueño de barco de pesca"
  },
  {
    "nombre": "Mecánicos Navales",
    "slug": "mecanicos-navales",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto",
    "alias": "mecánico naval, mecánica naval, mecánicos navales, mecánico de barco, mecánico de buque, maquinista naval, mecánico de máquinas navales, motorista naval, mecánico mayor naval, mecánico de pesquero, mecánico de motores marinos"
  },
  {
    "nombre": "Controladores de Tráfico Terrestre",
    "slug": "controladores-trafico-terrestre",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "controlador de tráfico terrestre, controladora de tráfico terrestre, controlador de tráfico, controladora de tráfico, operador de tráfico, operadora de tráfico, operador de centro de control de tráfico, operador de centro de gestión de tráfico, operador de sala de tráfico, operador de consola de tráfico, operador de CCTV de tráfico"
  },
  {
    "nombre": "Operadores de Control de Peajes y Túneles",
    "slug": "operadores-control-peajes-tuneles",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado",
    "alias": "operador de control de peajes, operadora de control de peajes, operador de peaje, operadora de peaje, cajero de peaje, cajera de peaje, operador de centro de control de peajes, operador de túnel, operadora de túnel, operador de control de túneles, controlador de túneles, técnico de sala de control de túneles, operador de sala de túneles, operador de autopista de peaje, operador de centro de operaciones de autopista"
  },
  {
    "nombre": "Bomberos de Aeropuerto (Aena)",
    "slug": "bomberos-aeropuerto",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "bombero de aeropuerto, bomberos de aeropuerto, bombero de Aena, bomberos de Aena, bombero aeroportuario, bomberos aeroportuarios, bombero Aena, Aena bomberos, bomberos del aeropuerto, bombero del aeropuerto, SEI aeropuerto, SSEI, servicio de extinción de incendios de aeropuerto, servicio de salvamento y extinción de incendios, extinción de incendios en aeropuertos, bombero de pista, retén de pista, bombero de Barajas, bombero de El Prat, rescate de aeronaves"
  },
  {
    "nombre": "Operadores del 112",
    "slug": "operadores-112",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "operador del 112, operadora del 112, operadores del 112, operador de emergencias, operadora de emergencias, gestor de emergencias 112, gestora de emergencias 112, gestor de emergencias, operador de demanda, teleoperador de emergencias, teleoperadora de emergencias, técnico de sala 112, jefe de sala 112, centro 112, centro de coordinación de emergencias, sala de emergencias, 112"
  },
  {
    "nombre": "Pilotos de Drones",
    "slug": "pilotos-drones",
    "propia": false,
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto",
    "alias": "piloto de drones, piloto de dron, pilotos de dron, operador de drones, operador de dron, operador RPAS, piloto RPAS, piloto UAS, operador UAS, piloto UAV, piloto remoto, aeronave no tripulada, aeronaves pilotadas por control remoto, dron, drones, fotogrametría con drones, inspección con drones, fotografía aérea con dron"
  },
  {
    "nombre": "Ingenieros Aeroespaciales",
    "slug": "ingenieros-aeroespaciales",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "ingeniero aeroespacial, ingeniera aeroespacial, ingeniero aeronáutico, ingeniería aeroespacial, ingeniero de aviones, ingeniero de estructuras aeronáuticas, ingeniero espacial, aviación, Airbus, satélites, ingeniero de sistemas aeroespaciales"
  },
  {
    "nombre": "Especialistas en Efectos Visuales (VFX)",
    "slug": "especialistas-vfx",
    "propia": false,
    "categoria": "Audiovisual, Medios y Creativo",
    "color": "purple",
    "cotizacion": "Mixto",
    "alias": "especialista en VFX, artista VFX, efectos visuales, VFX, postproducción, compositor digital, animador 3D, motion graphics, cine y televisión, rotoscopia"
  },
  {
    "nombre": "Croupiers y Personal de Casinos",
    "slug": "croupiers-casinos",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "croupier, crupier, crupiers, personal de casino, dealer, repartidor de cartas, sala de juego, juego de casino, casino de juego, cajeros de casino"
  },
  {
    "nombre": "Fruteros y Verduleros",
    "slug": "fruteros-verduleros",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto",
    "alias": "frutero, frutera, verdulero, verdulera, frutería, verdulería, tienda de frutas, puesto de frutas, fruta y verdura, vendedor de frutas, mayorista de frutas, comercio de alimentación"
  },
  {
    "nombre": "Inspectores de Trabajo y Seguridad Social",
    "slug": "inspectores-trabajo-seguridad-social",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "inspector de trabajo, inspectora de trabajo, inspector de trabajo y seguridad social, subinspector laboral, subinspector de empleo y seguridad social, inspección de trabajo, ITSS, cuerpo de inspección, inspector laboral, inspección laboral"
  },
  {
    "nombre": "Ingenieros en Electrónica y Automática Industrial",
    "slug": "ingenieros-electronica-automatica",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "ingeniero electrónico, ingeniera electrónica, ingeniero de automatización, ingeniero de automática, ingeniería electrónica industrial, automatización industrial, ingeniero de control, ingeniero de PLC, ingeniero de instrumentación, robótica industrial, ingeniero de electrónica, integrador de sistemas"
  },
  {
    "nombre": "Ingenieros Nucleares",
    "slug": "ingenieros-nucleares",
    "propia": false,
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto",
    "alias": "ingeniero nuclear, ingeniera nuclear, ingenieros nucleares, ingeniería nuclear, ingeniero de seguridad nuclear, ingeniero de central nuclear, ingeniera de central nuclear, ingeniero del CSN, Consejo de Seguridad Nuclear, CSN, tecnología nuclear, ingeniero de reactores, análisis de seguridad nuclear, desmantelamiento nuclear, residuos radiactivos"
  },
  {
    "nombre": "Gobernantas y Gobernantes de Hotel",
    "slug": "gobernantas-hotel",
    "propia": false,
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado",
    "alias": "gobernanta, gobernante, gobernanta de hotel, subgobernanta, subgobernante, jefa de pisos, jefe de pisos, ama de llaves, gobernanta de pisos, responsable de pisos, departamento de pisos, mayordomo de hostelería"
  },
  {
    "nombre": "Inspectores de Hacienda",
    "slug": "inspectores-hacienda",
    "propia": false,
    "categoria": "Economía y Finanzas",
    "color": "emerald",
    "cotizacion": "Empleado",
    "alias": "inspector de hacienda, inspectora de hacienda, inspector de Hacienda del Estado, inspector tributario, inspector de la Agencia Tributaria, cuerpo superior de inspectores de Hacienda"
  },
  {
    "nombre": "Protésicos Dentales",
    "slug": "protesicos-dentales",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "protésico dental, protésica dental, prótesis dental, técnico de prótesis dental, laboratorio dental, técnico de laboratorio dental, dentadura, coronas y puentes, mecánico dental, laboratorio de prótesis, CAD/CAM dental, implantes dentales"
  },
  {
    "nombre": "Socorristas Acuáticos",
    "slug": "socorristas-acuaticos",
    "propia": false,
    "categoria": "Deporte",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "socorrista, socorrista acuático, socorrista de piscina, socorrista de playa, socorrismo, salvamento acuático, salvavidas, lifeguard, socorrista de verano, vigilante de piscina, piscinas, playas, salvamento y socorrismo"
  },
  {
    "nombre": "Chóferes Privados y de Representación",
    "slug": "choferes-privados",
    "propia": false,
    "alias": "chofer particular, chofer de empresa, conductor de representación",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Conductores de Transporte Escolar",
    "slug": "conductores-transporte-escolar",
    "propia": false,
    "alias": "autobús escolar, autocar de menores, ruta escolar, auxiliar de transporte escolar",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Conductores de Ambulancia y Transporte Sanitario",
    "slug": "conductores-ambulancia",
    "propia": false,
    "alias": "conductor de ambulancia, conductora de ambulancia",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Conductores de Camión Hormigonera",
    "slug": "conductores-hormigonera",
    "propia": false,
    "alias": "autohormigonera, camión de hormigón",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Conductores de Grúa de Asistencia en Carretera",
    "slug": "conductores-grua-asistencia",
    "propia": false,
    "alias": "auxilio en carretera, asistencia en carretera, grúa de asistencia, gruista de carretera, rescate vehicular, conductor de grúa remolque",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Conductores de Camión de Basura",
    "slug": "conductores-camion-basura",
    "propia": false,
    "alias": "recogida de residuos urbanos, camión recolector",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Conductores de Metro y Tranvía",
    "slug": "conductores-metro-tranvia",
    "propia": false,
    "alias": "maquinista de metro, metro ligero, ferrocarril suburbano",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Acupuntores",
    "slug": "acupuntores",
    "propia": false,
    "alias": "medicina tradicional china, acupuntura, terapias naturales, aromaterapeuta",
    "categoria": "Belleza y Estética",
    "color": "pink",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Adiestradores y Educadores Caninos",
    "slug": "adiestradores-caninos",
    "propia": false,
    "alias": "educador canino, modificación de conducta canina, guía canino civil, entrenador de perros, instructor de perros guía",
    "categoria": "Mascotas y Cuidado Animal",
    "color": "amber",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Auxiliares Técnicos Veterinarios",
    "slug": "auxiliares-tecnicos-veterinarios",
    "propia": false,
    "alias": "ATV, auxiliar de clínica veterinaria, técnico veterinario, enfermero veterinario, auxiliar veterinario, recepcionista veterinario",
    "categoria": "Mascotas y Cuidado Animal",
    "color": "amber",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Audioprotesistas",
    "slug": "audioprotesistas",
    "propia": false,
    "alias": "audiología protésica, centro auditivo, gabinete auditivo, adaptador de audífonos, especialista en venta de audioprótesis",
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Auxiliares de Óptica",
    "slug": "auxiliares-optica",
    "propia": false,
    "alias": "vendedor de óptica, personal de comercio óptico, montador de óptica, asesor de imagen visual",
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Administradores de Bases de Datos (DBA)",
    "slug": "administradores-bases-datos-dba",
    "propia": false,
    "alias": "DBA, administrador de base de datos, database administrator, Oracle, SQL Server, PostgreSQL, desarrollador de bases de datos",
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Agentes de la Propiedad Industrial (Patentes y Marcas)",
    "slug": "agentes-patentes-marcas",
    "propia": false,
    "alias": "agente de la propiedad industrial, API, patentes, marcas, modelos de utilidad, OEPM, agente de la propiedad intelectual",
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Criminólogos",
    "slug": "criminologos",
    "propia": false,
    "alias": "criminología, criminólogo, análisis criminal, perfilador, victimología",
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Diplomáticos",
    "slug": "diplomaticos",
    "propia": false,
    "alias": "diplomático, diplomática, carrera diplomática, embajador, embajadores, cónsul, cónsules",
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Grabadores de Datos",
    "slug": "grabadores-datos",
    "propia": false,
    "alias": "grabador de datos, data entry, introducción de datos, operador de teclado, mecanógrafo",
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Inspectores de Educación",
    "slug": "inspectores-educacion",
    "propia": false,
    "alias": "inspección educativa, inspector de educación, cuerpo de inspectores",
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Mozos de Mudanzas",
    "slug": "mozos-mudanzas",
    "propia": false,
    "alias": "mozo de mudanzas, mudanzas, cargador, operario de capitoné, montador de muebles, transporte de enseres, guardamuebles, portes, montamuebles",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Lavacoches y Limpiadores de Vehículos",
    "slug": "lavacoches",
    "propia": false,
    "alias": "lavacoches, limpiador de vehículos, limpiadores de vehículos, lavadero de coches, detailing, detailer, preparador de vehículos, autolavado",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Inspectores de ITV",
    "slug": "inspectores-itv",
    "propia": false,
    "alias": "inspector de ITV, estaciones ITV, inspección técnica de vehículos",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Inspectores de Obra",
    "slug": "inspectores-obra",
    "propia": false,
    "alias": "inspector de obra, inspección de obras, control de calidad de obra, supervisor de obra",
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Inspectores de Sanidad",
    "slug": "inspectores-sanidad",
    "propia": false,
    "alias": "inspector de sanidad, inspección sanitaria, salud pública, inspectores farmacéuticos, inspectores médicos, técnico de seguridad alimentaria, inspector de salud ambiental",
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Antenistas e Instaladores de Telecomunicaciones",
    "slug": "antenistas",
    "propia": false,
    "alias": "antenista, instalador de antenas, instalador de telecomunicaciones, montador de torres, torrero, ICT, TDT, parabólica, estación base, radiofrecuencia, instalador de telefonía",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Instaladores de Fibra Óptica",
    "slug": "instaladores-fibra-optica",
    "propia": false,
    "alias": "instalador de fibra óptica, FTTH, técnico de telecomunicaciones, empalmador de fibra, técnico de redes",
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Instrumentistas de Quirófano",
    "slug": "instrumentistas-quirofano",
    "propia": false,
    "alias": "instrumentista de quirófano, enfermería quirúrgica, técnico de quirófano, instrumentación quirúrgica",
    "categoria": "Técnicos y Auxiliares Sanitarios",
    "color": "red",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Osteópatas",
    "slug": "osteopatas",
    "propia": false,
    "alias": "osteopatía, osteópata, terapia manual, medicina manual",
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Autónomo"
  },
  {
    "nombre": "Perfusionistas Cardiovasculares",
    "slug": "perfusionistas-cardiovasculares",
    "propia": false,
    "alias": "perfusionista, circulación extracorpórea, bypass cardiopulmonar, ECMO",
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Peritos Calígrafos",
    "slug": "peritos-caligrafos",
    "propia": false,
    "alias": "perito calígrafo, grafología, pericial caligráfica, grafólogo, documentoscopia",
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Autónomo"
  },
  {
    "nombre": "Peritos de Seguros",
    "slug": "peritos-seguros",
    "propia": false,
    "alias": "perito de seguros, peritaje, tasador de siniestros, perito de averías, investigador de fraudes a seguros",
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Peritos Tasadores Inmobiliarios",
    "slug": "peritos-tasadores-inmobiliarios",
    "propia": false,
    "alias": "tasador inmobiliario, perito tasador, tasación de viviendas, valoración inmobiliaria, tasadora, tasador de inmuebles",
    "categoria": "Ingeniería y Arquitectura Técnica",
    "color": "cyan",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Quiroprácticos",
    "slug": "quiropracticos",
    "propia": false,
    "alias": "quiropráctica, quiropráctico, ajustes vertebrales, quiropraxia",
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Autónomo"
  },
  {
    "nombre": "Técnicos de Nóminas y Seguros Sociales",
    "slug": "tecnicos-nominas-seguros-sociales",
    "propia": false,
    "alias": "técnico de nóminas, nóminas, seguros sociales, gestor de nóminas, payroll, laboral",
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Técnicos de Soporte Informático (Helpdesk)",
    "slug": "tecnicos-soporte-informatico-helpdesk",
    "propia": false,
    "alias": "helpdesk, soporte técnico, técnico de soporte, técnico informático, service desk, microinformática, agente del servicio de asistencia de tic",
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Tramitadores de Siniestros",
    "slug": "tramitadores-siniestros",
    "propia": false,
    "alias": "tramitador de siniestros, gestor de siniestros, siniestros de seguros, liquidador de siniestros",
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Registradores de la Propiedad",
    "slug": "registradores-propiedad",
    "propia": false,
    "alias": "registrador, registro de la propiedad, registro mercantil, registro de bienes muebles, funcionario registral",
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Barmans y Cocteleros",
    "slug": "barmans-cocteleros",
    "propia": false,
    "alias": "barman, bartender, coctelero, mixólogo, mixologo, camarero de barra, coctelería, cócteles, bar manager",
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Conserjes de Hotel y Botones",
    "slug": "conserjes-hotel-botones",
    "propia": false,
    "alias": "conserje de hotel, botones, bellboy, mozo de equipaje, concierge, portero de hotel, llaves de oro, pajería, conserjería de hotel",
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Creadores de Videojuegos",
    "slug": "creadores-videojuegos",
    "propia": false,
    "alias": "game designer, desarrollador de videojuegos, programador de videojuegos, indie developer, artista 3D, game developer, productor de videojuegos, videojuegos, gamedev",
    "categoria": "Tecnología e Informática",
    "color": "blue",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Directores de Hotel",
    "slug": "directores-hotel",
    "propia": false,
    "alias": "director de hotel, general manager, gerente de hotel, director de alojamiento, director de operaciones hoteleras, director de establecimiento, hotelero, revenue manager, gm",
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Estanqueros",
    "slug": "estanqueros",
    "propia": false,
    "alias": "estanquero, estanco, expendeduría de tabaco, expendedor de tabaco, titular de estanco, dependiente de estanco, tabacalera, timbres, concesionario de tabacos",
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Quiosqueros y Vendedores de Prensa",
    "slug": "quiosqueros",
    "propia": false,
    "alias": "quiosquero, quiosquera, quiosqueros, quiosco, quiosco de prensa, kiosco, kiosquero, kiosquera, vendedor de prensa, vendedora de prensa, vendedores de prensa, venta de prensa, venta de periódicos, periódicos, revistas, titular de quiosco, dependiente de quiosco",
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Puesteros de Mercado",
    "slug": "puesteros-mercado",
    "propia": false,
    "alias": "puestero, puestera, puesteros, puesteras, puestero de mercado, puesto de mercado, puesto en el mercado, mercado municipal, mercado de abastos, plaza de abastos, abastos, comerciante de abastos, comerciante de mercado, vendedor de mercado, vendedora de mercado, placero, placera, titular de puesto, concesión de puesto",
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Comerciantes Autónomos y Tenderos",
    "slug": "comerciantes-autonomos",
    "propia": false,
    "alias": "comerciante, comerciantes, comerciante autónomo, comerciante autónoma, tendero, tendera, tenderos, tienda de barrio, pequeño comercio, comercio de barrio, comercio de proximidad, comercio tradicional, ultramarinos, colmado, detallista, minorista, titular de tienda, dueño de tienda, dueña de tienda",
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Autónomo"
  },
  {
    "nombre": "Vendedores Ambulantes y Feriantes",
    "slug": "vendedores-ambulantes-feriantes",
    "propia": false,
    "alias": "vendedor ambulante, vendedora ambulante, vendedores ambulantes, venta ambulante, venta no sedentaria, ambulante, mercadillo, mercadillos, vendedor de mercadillo, mercadillero, mercadillera, rastro, feriante, feriantes, feria, ferias, puesto de feria, caseta de feria, tómbola, tombolero, caseta de tiro, atracción de feria, titular de atracción, venta itinerante",
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Jefes de Sala de Juegos",
    "slug": "jefes-sala-juegos",
    "propia": false,
    "alias": "jefe de sala, jefe de mesa, inspector de juego, pit boss, jefe de sector, director de casino, encargado de bingo, encargado de salón de juego, casino, bingo, salón de juegos, apuestas",
    "categoria": "Hostelería y Turismo",
    "color": "rose",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Agentes de Movilidad y Controladores de Estacionamiento",
    "slug": "agentes-movilidad",
    "propia": false,
    "alias": "agente de movilidad, agente de movilidad urbana, controlador de estacionamiento, controlador ORA, controlador SER, ORA, SER, zona azul, zona verde, estacionamiento regulado, parquímetros, multacar, vigilante de tráfico, auxiliar de movilidad",
    "categoria": "Limpieza y Servicios Urbanos",
    "color": "teal",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Compradores Retail y Category Managers",
    "slug": "compradores-retail",
    "propia": false,
    "alias": "comprador retail, compradores retail, buyer, buyers, retail buyer, category manager, jefe de compras, director de compras, gestor de surtido, aprovisionamiento, sourcing, central de compras, compras, jefes de compras",
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Ajustadores Mecánicos",
    "slug": "ajustadores-mecanicos",
    "propia": false,
    "alias": "ajustador mecánico, ajustadores mecánicos, mecánico ajustador, mecánicos ajustadores, ajustador, montador mecánico, mantenedor de maquinaria, mantenimiento mecánico, taller de mecanizado, CNC, metal, ajuste mecánico",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Preparadores de Pedidos y Pickers",
    "slug": "preparadores-pedidos",
    "propia": false,
    "alias": "preparador de pedidos, preparadores de pedidos, picker, pickers, preparación de pedidos, picking, voice picking, operario de almacén, operarios de almacén, clasificador de paquetería, e-commerce, fulfillment, almacén",
    "categoria": "Transporte y Automoción",
    "color": "sky",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Asfaltadores y Pavimentadores",
    "slug": "asfaltadores-pavimentadores",
    "propia": false,
    "alias": "asfaltador, asfaltadores, pavimentador, pavimentadores, operario de extendedora, maquinista de rodillo, compactadora, rastrillero, obra vial, aglomerado asfáltico, mezclas bituminosas, firmes y carreteras, asfalto, betún, carreteras",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Operarios de Conservación de Carreteras",
    "slug": "operarios-conservacion-carreteras",
    "propia": false,
    "alias": "operario de conservación de carreteras, operaria de conservación de carreteras, conservación de carreteras, conservación vial, mantenimiento de carreteras, mantenimiento vial, peón caminero, peones camineros, caminero, camineros, vialidad invernal, quitanieves, balizamiento, abanderado, señalista de obra, bacheo, biondas, cunetas, vigilante de conservación vial, explotación de carreteras, autovías, arcén",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Operarios de Vía",
    "slug": "operarios-via",
    "propia": false,
    "alias": "operario de vía, operaria de vía, operarios de vía, operario de vía y obras, montador de vía, montadores de vía, peón de vía, peones de vía, peón ferroviario, brigadista de vía, brigada de vía, capataz de vía, mantenimiento de vía, mantenimiento ferroviario, mantenimiento de infraestructura ferroviaria, operador de maquinaria de vía, ayudante de maquinaria de vía, bateadora, soldador aluminotérmico, renovación de vía",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Artilleros y Barrenistas",
    "slug": "artilleros-voladuras",
    "propia": false,
    "alias": "artillero, artilleros, barrenista, barrenistas, artillero de voladuras, pegador, cargador de explosivos, ayudante de artillero",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Sondistas",
    "slug": "sondistas",
    "propia": false,
    "alias": "sondista, sondistas, operador de sonda, operadores de sonda, sondeador, sondeadores, perforista de sondeos, sondeos geotécnicos, geotecnia, sondeos mineros, prospección minera, perforación de pozos, pozos de agua, oficial sondista, testigos de sondeo, cimentaciones especiales",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Peones de Perforación",
    "slug": "peones-perforacion",
    "propia": false,
    "alias": "peón de perforación, peones de perforación, peón de sondeos, peones de sondeos, peón de sonda, ayudante de sonda, ayudantes de sonda, ayudante de sondista, auxiliar de sondeos, peón perforista, peón de pozos, peón de cimentaciones especiales",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Operadores de Tuneladora",
    "slug": "operadores-tuneladora",
    "propia": false,
    "alias": "operador de tuneladora, operadores de tuneladora, tuneladora, tbm, tunnel boring machine, tunelero, tuneleros, piloto de escudo, topo, túneles, excavación subterránea, metro, dovelas",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Canteros y Labrantes de Piedra",
    "slug": "canteros",
    "propia": false,
    "alias": "cantero, canteros, labrante de piedra, labrantes, pizarra, cantera, picapedrero, escultor de piedra",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Marmolistas y Talladores de Piedra",
    "slug": "marmolistas",
    "propia": false,
    "alias": "marmolista, marmolistas, tallador de piedra, talladores, marmolería, encimeras, montador de encimeras, cuarzo, silestone, aglomerado de cuarzo, pulidor de piedra, cortador de piedra",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Caldereros Navales",
    "slug": "caldereros-navales",
    "propia": false,
    "alias": "calderero naval, caldereros navales, tubero naval, tuberos navales, trazador de calderería, montador naval, astillero, astilleros, reparación de buques, construcción naval, naval, calderería pesada, barcos, buques",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Pintores Navales",
    "slug": "pintores-navales",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "pintor naval, pintora naval, pintores navales, pintor de astillero, pintor de buques, pintor de barcos, aplicador de antifouling, pintor de dique seco, tratamiento de superficies naval"
  },
  {
    "nombre": "Granalladores",
    "slug": "granalladores",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto",
    "alias": "granallador, granalladora, granalladores, chorreador, chorreadora, chorreadores, operario de granallado, operario de chorreado, chorreado abrasivo, chorro de arena, arenador, decapador por chorro, operador de granalladora"
  },
  {
    "nombre": "Plataformas Petrolíferas",
    "slug": "plataformas-petroliferas",
    "propia": false,
    "alias": "plataforma petrolífera, plataformas petrolíferas, perforador, roughneck, plataforma marina, plataformas de gas, ayudante de perforación",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Operadores de Refinería",
    "slug": "operadores-refineria",
    "propia": false,
    "alias": "operador de refinería, operadores de refinería, refinería, petroquímica, panelista, operador de planta, refino, correturnos",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Operadores de Planta Química",
    "slug": "operadores-planta-quimica",
    "propia": false,
    "alias": "operador de planta química, operadores de planta química, panelista, operador de reactores, reactores, fertilizantes, correturnos, quinto turno",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Refractaristas y Albañiles de Hornos",
    "slug": "refractaristas",
    "propia": false,
    "alias": "refractarista, refractaristas, albañil de hornos, albañiles de hornos, refractario, refractarios, hornos industriales, revestimiento refractario, montador de refractario, siderurgia, cementera, parada de planta, paradas, fibras cerámicas",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Operadores de Caldera",
    "slug": "operadores-caldera",
    "propia": false,
    "alias": "operador de caldera, operadores de caldera, operador de calderas, operadores de calderas, fogonero, fogoneros, caldera industrial, calderas industriales, operador industrial de calderas, carné de calderas, sala de calderas, sala de máquinas, generador de vapor, vapor, central térmica, planta térmica, cogeneración, ITC EP-1, equipos a presión, encargado de calderas",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Técnicos de Ensayos No Destructivos",
    "slug": "tecnicos-ensayos-no-destructivos",
    "propia": false,
    "alias": "técnico de ensayos no destructivos, técnicos de ensayos no destructivos, END, NDT, ensayos no destructivos, inspector END, inspector de soldaduras, inspector de ensayos no destructivos, radiografía industrial, gammagrafía, gammagrafista, ultrasonidos industriales, partículas magnéticas, líquidos penetrantes, control de calidad de soldaduras, ISO 9712, CERTIAEND, licencia CSN, operador de instalaciones radiactivas, dosimetría, paradas de planta, técnico en ensayo de materiales, especialista en pruebas no destructivos",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Técnicos de Protección Radiológica",
    "slug": "tecnicos-proteccion-radiologica",
    "propia": false,
    "alias": "técnico de protección radiológica, técnicos de protección radiológica, técnica de protección radiológica, técnico experto en protección radiológica, técnico de radioprotección, técnico de dosimetría, jefe de protección radiológica, técnico de UTPR, técnico de SPR",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Técnicos de Central Nuclear",
    "slug": "tecnicos-central-nuclear",
    "propia": false,
    "alias": "técnico de central nuclear, técnicos de centrales nucleares, técnica de central nuclear, operador de central nuclear, operadores de central nuclear, operadores de centrales nucleares, operador de sala de control, supervisor de sala de control, licencia de operador, licencia de supervisor, técnico de operación nuclear, técnico de mantenimiento nuclear, personal de central nuclear, trabajador de central nuclear, recarga de combustible, parada de recarga, energía nuclear, nuclear",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Operadores de Central Eléctrica",
    "slug": "operadores-central-electrica",
    "propia": false,
    "alias": "operador de central eléctrica, operadora de central eléctrica, operadores de centrales eléctricas, operador de central térmica, operadora de central térmica, operador de central hidroeléctrica, operador de ciclo combinado, operador de central de ciclo combinado, operador de central de biomasa, operador de planta de cogeneración, operador de generación eléctrica, operador de sala de control de central eléctrica, operador de cuadro de control, jefe de turno de central eléctrica",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Pirotécnicos",
    "slug": "pirotecnicos",
    "propia": false,
    "alias": "pirotécnico, pirotécnica, pirotécnicos, pirotécnicas, maestro pirotécnico, maestra pirotécnica, maestros pirotécnicos, experto pirotécnico, aprendiz pirotécnico, artesano pirotécnico, operario de pirotecnia, operaria de pirotecnia, disparador de fuegos artificiales, fabricante de fuegos artificiales, polvorista, coetero, cohetero, pirotecnia, fuegos artificiales",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Curtidores de Piel",
    "slug": "curtidores-piel",
    "propia": false,
    "alias": "curtidor, curtidores, curtidor de pieles, curtidores de pieles, curtidor de piel, tenería, tenerías, curtiduría, curtidurías, trabajador de tenería, adobador, adobadores, adobo de pieles, industria del cuero, curtido al cromo, curtido vegetal, ribera, pelambre, descarnado, rebajado, bombos de curtido, acabado de pieles, tintado de pieles, peletería",
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado"
  },
  {
    "nombre": "Técnicos de Trabajos Verticales",
    "slug": "trabajos-verticales",
    "propia": false,
    "alias": "trabajos verticales, técnico de trabajos verticales, trabajador vertical, trabajadores verticales, acceso por cuerdas, trabajos en altura, posicionamiento mediante cuerdas, trabajos de acceso y posicionamiento mediante cuerdas, rehabilitación de fachadas, pintor en altura, alpinista industrial, alpinismo industrial, IRATA, ANETVA, aerogeneradores, inspección en altura, arnés, rescate en altura, cuerdas y anclajes",
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Mixto"
  },
  {
    "nombre": "Militares de Tropa y Marinería (RED)",
    "slug": "tropa-marineria",
    "propia": false,
    "categoria": "Seguridad y Vigilancia",
    "color": "stone",
    "cotizacion": "Empleado",
    "alias": "tropa y marinería, soldado profesional, soldado, marinería, reservista de especial disponibilidad, militar de tropa, tropa profesional, legionario"
  },
  {
    "nombre": "Monitores de Comedor Escolar",
    "slug": "monitores-comedor-escolar",
    "propia": false,
    "categoria": "Educación y Formación",
    "color": "indigo",
    "cotizacion": "Empleado",
    "alias": "monitora de comedor, monitor de comedor escolar, auxiliar de comedor, cuidador de comedor, cuidadora de comedor, ocio del mediodía, vigilante de comedor, monitora de comedor escolar, cuidador de niños en el comedor"
  },
  {
    "nombre": "Médicos Radiólogos",
    "slug": "medicos-radiologos",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "radiólogo, radióloga, médico radiólogo, médica radióloga, radiología, especialista en radiodiagnóstico, teleradiología, radiología intervencionista, ecografista"
  },
  {
    "nombre": "Radiofísicos Hospitalarios",
    "slug": "radiofisicos-hospitalarios",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "radiofísico, radiofísica, radiofísicos, radiofísico hospitalario, radiofísica hospitalaria, especialista en radiofísica hospitalaria, facultativo especialista en radiofísica, físico médico, física médica, físicos médicos, RFIR, residente de radiofísica, servicio de radiofísica, radiofísico de radioterapia, dosimetría clínica, planificación de radioterapia"
  },
  {
    "nombre": "Médicos Psiquiatras",
    "slug": "medicos-psiquiatras",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "psiquiatra, psiquiatría, médico psiquiatra, médica psiquiatra, psiquiatra infantil, especialista en psiquiatría, unidad de agudos psiquiátrica, hospitalización psiquiátrica"
  },
  {
    "nombre": "Médicos Anestesistas",
    "slug": "medicos-anestesistas",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "anestesista, anestesiólogo, anestesióloga, anestesiología, médico anestesista, médica anestesista, reanimación, unidad del dolor, gases anestésicos, anestesia y reanimación"
  },
  {
    "nombre": "Vendedores de la ONCE",
    "slug": "vendedores-once",
    "propia": false,
    "categoria": "Comercio y Venta",
    "color": "violet",
    "cotizacion": "Empleado",
    "alias": "vendedor de la ONCE, vendedora de la ONCE, agente vendedor de la ONCE, agente vendedor ONCE, cuponero, vendedor de cupones, vendedor del cupón, cupón de la ONCE, quiosco de la ONCE"
  },
  {
    "nombre": "Cargos Públicos Electos",
    "slug": "cargos-publicos-electos",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "cargo público electo, cargo electo, alcalde, alcaldesa, concejal, concejala, diputado, diputada, senador, senadora, parlamentario autonómico, político, política, dedicación exclusiva de concejal"
  },
  {
    "nombre": "Médicos Traumatólogos",
    "slug": "medicos-traumatologos",
    "propia": false,
    "categoria": "Sanidad",
    "color": "red",
    "cotizacion": "Mixto",
    "alias": "traumatóloga, traumatología, cirujano traumatólogo, cirujana traumatóloga, especialista en traumatología, fracturas"
  },
  {
    "nombre": "Asesores Políticos y Personal Eventual",
    "slug": "asesores-politicos-personal-eventual",
    "propia": false,
    "categoria": "Administración, Gestión y Asesoría",
    "color": "slate",
    "cotizacion": "Empleado",
    "alias": "asesor político, asesora política, asesores políticos, personal eventual, eventual, personal de confianza, cargo de confianza, asesor de gabinete, asesora de gabinete, jefe de gabinete, jefa de gabinete, asesor de alcaldía, asesor de ministro, asesor parlamentario, asesor de grupo municipal, jefe de prensa de un político, redactor de discursos, gabinete político, libre designación"
  },
  {
    "nombre": "Ensambladores de Equipos Electrónicos",
    "slug": "ensambladores-equipos-electronicos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "ensamblador electrónico, ensambladora electrónica, ensamblador de placas, ensambladora de placas, montador electrónico, montadora electrónica, montador de placas, montadora de placas, montador de circuitos, montador de componentes electrónicos, montadora de componentes electrónicos, operario de montaje electrónico, operaria de montaje electrónico, operario de electrónica, operaria de electrónica, soldador de placas, soldadora de placas, soldador SMD, soldador de estaño, placas electrónicas, circuitos impresos, PCB, fábrica de electrónica"
  },
  {
    "nombre": "Montadores de Cableado Industrial",
    "slug": "montadores-cableado-industrial",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "montador de cableado, montadora de cableado, montador de cableado eléctrico, montadora de cableado eléctrico, montador de mazos de cables, montadora de mazos de cables, montador de arneses, cableador, cableadora, cableador industrial, operario de cableado, operaria de cableado, operario de mazos, operaria de mazos, confeccionador de mazos de cables, confeccionadora de mazos de cables, ensamblador de cables, ensambladora de cables, ensamblador de arneses, mazos de cables, mazo de cables, arneses eléctricos, arnés de cables, crimpador, crimpadora, engastador de terminales, fábrica de cableado"
  },
  {
    "nombre": "Montadores de Cuadros Eléctricos",
    "slug": "montadores-cuadros-electricos",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "cuadrista, cuadristas, montador de cuadros, montadora de cuadros, montador de cuadros eléctricos, montadora de cuadros eléctricos, montadores de cuadros, montador de armarios eléctricos, montadora de armarios eléctricos, cableador de cuadros, cableadora de cuadros, cableador de armarios eléctricos, cuadrista eléctrico, electricista cuadrista, electricista de cuadros, oficial cuadrista, montador de cuadros de control, montador de cuadros de maniobra, montador de cuadros de distribución, montador de cuadros de automatización, ensamblador de cuadros eléctricos, ensambladora de cuadros eléctricos, taller de cuadros eléctricos"
  },
  {
    "nombre": "Operarios de Línea de Montaje de Automoción",
    "slug": "operarios-linea-montaje-automocion",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "operario de línea de montaje, operaria de línea de montaje, montador de coches, montador de vehículos, operario de montaje de automóviles, operario de cadena de montaje, línea de montaje, fábrica de coches, planta de automoción, operario de automoción, proveedor de primer nivel, ETT automoción, atornillador, operario de ensamblaje"
  },
  {
    "nombre": "Operarios de Desamiantado y Retirada de Amianto",
    "slug": "operarios-desamiantado-retirada-amianto",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "operario de desamiantado, operaria de desamiantado, desamiantado, retirada de amianto, amianto, asbesto, uralita, fibrocemento, descontaminación de amianto, RERA, buzo de protección, aspirador HEPA"
  },
  {
    "nombre": "Demoledores y Operarios de Derribos",
    "slug": "demoledores-operarios-derribos",
    "propia": false,
    "categoria": "Construcción y Reformas",
    "color": "orange",
    "cotizacion": "Empleado",
    "alias": "demoledor, demoledora, demolición, derribos, derribo de edificios, operario de derribos, martillo neumático, picador, cizalla hidráulica, desescombro, desmantelamiento, achatarramiento, retroexcavadora de largo alcance, Tarjeta Profesional de la Construcción, sílice, vibraciones mano-brazo"
  },
  {
    "nombre": "Técnicos de Protección contra Incendios (PCI)",
    "slug": "tecnicos-proteccion-contra-incendios",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "técnico de pci, técnica de pci, técnico de protección contra incendios, mantenedor de pci, extintores, recarga de extintores, retimbrado, rociadores, BIE, grupo de presión, detección de incendios, extinción por gases, RIPCI"
  },
  {
    "nombre": "Instaladores de Protección contra Incendios (PCI)",
    "slug": "instaladores-proteccion-contra-incendios",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "instalador de pci, instaladora de pci, instalador de protección contra incendios, instalador de rociadores, tubería de acero ranurado, cuarto de bombas, BIE, extinción por gases, detección y alarma de incendios, plataforma elevadora, PEMP, RIPCI, carné de instalador"
  },
  {
    "nombre": "Acuicultores y Piscifactorías",
    "slug": "acuicultores",
    "propia": false,
    "categoria": "Agrario y Ganadero",
    "color": "green",
    "cotizacion": "Mixto",
    "alias": "acuicultor, acuicultora, acuicultura, piscicultor, piscicultora, piscicultura, piscifactoría, piscifactoria, trabajador de piscifactoría, criador de peces, criadero de peces, granja marina, jaulas de cultivo, bateas, parque de cultivos, cultivos marinos"
  },
  {
    "nombre": "Operarios de la Industria Cerámica",
    "slug": "operarios-industria-ceramica",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "operario de cerámica, operaria de cerámica, operario de fábrica de azulejos, fábrica de baldosas, baldosas cerámicas, pavimentos y revestimientos cerámicos, industria azulejera, azulejos, esmaltes cerámicos, fritas cerámicas, atomizado, prensista cerámico, horno de cocción cerámico, industria cerámica, sílice cristalina"
  },
  {
    "nombre": "Esmaltadores",
    "slug": "esmaltadores",
    "propia": false,
    "categoria": "Artesanía y Oficios Tradicionales",
    "color": "amber",
    "cotizacion": "Mixto",
    "alias": "esmaltador, esmaltadora, esmaltadores, esmaltadoras, esmaltado, esmaltado de cerámica, esmaltado de azulejos, esmaltado de sanitarios, esmaltado sobre metal, esmalte al fuego, esmalte vítreo, esmaltes cerámicos, preparación de esmaltes, cabina de esmaltado, pigmentos cerámicos, barnizado cerámico, joyería esmaltada, esmaltador joyero, esmaltador artístico"
  },
  {
    "nombre": "Ladrilleros",
    "slug": "ladrilleros",
    "propia": false,
    "categoria": "Industria, Metal y Mantenimiento",
    "color": "zinc",
    "cotizacion": "Empleado",
    "alias": "ladrillero, ladrillera, ladrilleros, ladrilleras, ladrillo, operario de tejar, operaria de tejar, tejar, tejares, tejero, tejera, tejeros, fábrica de ladrillos, fabricante de ladrillos, fabricación de ladrillos, ladrillos y tejas, cerámica estructural"
  }
];
