/* Pide en Guacarí: datos de los negocios.
   Para agregar o cambiar un negocio, edita este archivo. */

const ADMIN_WHATSAPP = "573247734927"; // WhatsApp de Pide en Guacarí (57 + número)

/* Domicilios de Pide en Guacarí */
const DOMICILIOS = {
  tarifa: 3500,   // lo que paga el cliente por domicilio cuando lo lleva Pide en Guacarí (plan Vitrina)
  minutos: 40     // tiempo estimado de entrega
};
/* Planes para los negocios (en cada negocio: plan:"vitrina" o plan:"domicilios") */
const PLANES = {
  vitrina:    { n:"Plan Vitrina", precio:40000 },
  domicilios: { n:"Plan Domicilios", precio:90000, cupo:15 }
};
/* En cada negocio:
   domicilio:"pide"    -> los domicilios los lleva Pide en Guacarí
   domicilio:"negocio" -> el negocio hace sus propios domicilios
   destacado:true      -> pagó la pauta de Destacado de la semana: sale de primero */
const ANTOJOS = [
  {id:"todo", n:"Todo", c:"#ff5a1f"},
  {id:"pizza", n:"Pizzas", c:"#ff8a00"},
  {id:"parrilla", n:"Picadas y parrilla", c:"#e0571f"},
  {id:"hamburguesa", n:"Hamburguesas", c:"#ffc93c"},
  {id:"pasta", n:"Pastas", c:"#ffe08a"},
  {id:"sandwich", n:"Sándwiches", c:"#ffb066"},
  {id:"papas", n:"Papas", c:"#ffd84a"},
  {id:"postre", n:"Fresas y postres", c:"#ff7eb6"},
  {id:"bebida", n:"Bebidas", c:"#7ad3ff"},
  {id:"coctel", n:"Cócteles y cervezas", c:"#b48cff"}
];
const MAYORES = "Solo para mayores de 18 años.";
const NEGOCIOS = [
  {
    id:"glampa", tipoNegocio:"comida", plan:"vitrina", domicilio:"negocio", destacado:false, nombre:"Glampa", subtitulo:"Repostería & Restaurante",
    tags:["Hamburguesas","Sándwiches","Fresas con crema"],
    descripcion:"Todo tradicional y de la mejor calidad, con opciones diferentes para el paladar guacariceño.",
    whatsapp:"573107379624", telefono:"310 737 9624", instagram:"glampa_of",
    direccion:"Calle 6B # 5-36, esquina",
    horas:{0:[[15,22.5]],1:[[15,22]],2:[[15,22]],3:[[15,22]],4:[[15,22]],5:[[15,22]],6:[[15,23]]}, // 0 = domingo, horas de 24
    envio:true, // true: hace envíos · false: solo recoger · null: por confirmar
    logo:"img/logo.webp", portada:"img/gloria.webp", color:"#b04f8c",
    galeria:["img/gloria.webp","img/clasica.webp","img/beef.webp","img/fresa.webp","img/ramo.webp","img/papas2.webp"],
    promo:"Combo Glampa: hamburguesa clásica, papas y gaseosa por $25.000",
    menu:[
      {cat:"Hamburguesas", tipo:"hamburguesa", items:[
        {id:"h1", n:"Doble carne", d:"Pan artesanal, lechuga, tomate, doble porción de carne especialmente adobada, doble porción de queso, salsa de la casa y doble porción de tocineta.", p:30000},
        {id:"h2", n:"Gloria Premium", d:"Pan artesanal, maduro, cebolla caramelizada, lechuga, tomate, carne especialmente adobada, queso, salsa de la casa, adicional de tocineta y porción de papas.", p:25000, img:"img/gloria.webp", top:true},
        {id:"h3", n:"Piñita Glampa", d:"Pan artesanal, piña asada y caramelizada, lechuga, tomate, carne especialmente adobada, queso, salsa de la casa, tocineta y cebolla caramelizada.", p:22000},
        {id:"h4", n:"Glampa Clásica", d:"Pan artesanal, lechuga, tomate, carne especialmente adobada, queso, salsa de la casa, tocineta y cebolla caramelizada.", p:18000, img:"img/clasica.webp", top:true},
        {id:"h5", n:"Bacon cheese burger", d:"Pan artesanal, tocineta caramelizada, doble porción de queso fundido, lechuga, tomate, carne especialmente adobada, salsa de la casa, tocineta y cebolla caramelizada.", p:25000},
        {id:"h6", n:"Combo Glampa", d:"Hamburguesa clásica, porción de papas y gaseosa personal Coca-Cola.", p:25000, img:"img/clasica.webp"}
      ]},
      {cat:"Sándwiches", tipo:"sandwich", items:[
        {id:"s1", n:"Beef sandwich", d:"Pan brioche finas hierbas, carne desmechada a la BBQ, tocineta, maduritos crocantes, cebolla encurtida, lechuga crespa, salsa de la casa y papa a la francesa.", p:23000, img:"img/beef.webp", top:true},
        {id:"s2", n:"Sándwich de pollo", d:"Pan brioche finas hierbas, pollo en salsa bechamel, cebolla caramelizada, tocineta, lechuga crespa, salsa de la casa y papas a la francesa.", p:23000}
      ]},
      {cat:"Entradas Glampa", tipo:"papas", items:[
        {id:"e1", n:"Papas con tocineta", d:"Papas a la francesa, tocineta y queso fundido.", p:11000},
        {id:"e2", n:"Porción de papas", d:"Papas a la francesa.", p:7000, img:"img/papas2.webp"},
        {id:"e3", n:"Beef papas", d:"Papas a la francesa, carne desmechada, tocineta y queso fundido.", p:20000}
      ]},
      {cat:"Fresas con crema", tipo:"postre", items:[
        {id:"f1", n:"Fresa tradicional", d:"Fresas, crema artesanal y doble porción de queso.", p:12000, img:"img/fresa.webp", top:true},
        {id:"f2", n:"Fresa pasión", d:"Fresas, crema artesanal y chocolate.", p:12000},
        {id:"f3", n:"Fresa oreo", d:"Fresas, galleta Oreo triturada, crema artesanal y chocolate.", p:13000},
        {id:"f4", n:"Fresa Cofemocca", d:"Fresas, crema de café artesanal, crema artesanal, queso y chocolate.", p:14000},
        {id:"f5", n:"Fresa Vaso Ramo", d:"Fresas, crema artesanal, Chocoramo en trozos y chocolate.", p:15000, img:"img/ramo.webp", top:true},
        {id:"f6", n:"Fresa brownie", d:"Fresas, brownie en trozos, crema artesanal y chocolate.", p:16000},
        {id:"f7", n:"Súper fresa con crema", d:"Fresas, crema artesanal y el topping que prefieras. 22 onzas.", p:25000}
      ]},
      {cat:"Bebidas", tipo:"bebida", items:[
        {id:"b1", n:"Limonada natural", d:"", p:6000},
        {id:"b2", n:"Limonada de coco", d:"", p:10000},
        {id:"b3", n:"Jugo de mora", d:"Jugo natural.", opts:[["En agua",6000],["En leche",8000]]},
        {id:"b5", n:"Jugo de maracuyá", d:"Jugo natural.", opts:[["En agua",6000],["En leche",8000]]},
        {id:"b7", n:"Jugo de mango", d:"Jugo natural.", opts:[["En agua",6000],["En leche",8000]]},
        {id:"b9", n:"Soda italiana frutos amarillos", d:"", p:10000},
        {id:"b10", n:"Soda italiana frutos rojos", d:"", p:10000},
        {id:"b11", n:"Gaseosa personal", d:"", p:4500},
        {id:"b12", n:"Gaseosa 1,5 litros", d:"", p:8500}
      ]},
      {cat:"Cervezas", tipo:"coctel", items:[
        {id:"b13", n:"Cerveza", d:MAYORES, p:5000}
      ]}
    ]
  },
  {
    id:"barrilazo", tipoNegocio:"comida", plan:"vitrina", domicilio:"negocio", destacado:false, nombre:"El Barrilazo", subtitulo:"Picadas, parrilla y hamburguesas",
    tags:["Picadas","Parrilla","Hamburguesas"],
    descripcion:"Carnes ahumadas en barril, picadas para compartir, parrilla y hamburguesas artesanales.",
    whatsapp:"573052803292", telefono:"305 280 3292",
    direccion:"Calle 5 # 4-03",
    instagram:"elbarrilazo__", // facebook:"pagina" ← agrégalo cuando lo tengas
    horas:{0:[[18,23]],1:[[18,23]],2:[[18,23]],3:[[18,23]],4:[[18,23]],5:[[18,23]],6:[[18,23]]},
    envio:true,
    logo:"img/ba-logo.webp", portada:"img/ba-portada.webp", color:"#c2410c",
    galeria:["img/ba-salchibarril.webp","img/ba-picada3.webp","img/ba-doble.webp","img/ba-fina.webp","img/ba-churrasco.webp","img/ba-pecadora.webp","img/ba-chicharron.webp","img/ba-cerdo.webp"],
    promo:"Picadas ahumadas desde $25.000, personales o para compartir",
    menu:[
      {cat:"Picadas", tipo:"parrilla", items:[
        {id:"q1", n:"La caprichosa (personal)", d:"170 g de carne ahumada, costilla, chicharrón, chorizo, piña asada, moneditas de plátano y papa a la francesa.", p:25000, top:true},
        {id:"q2", n:"La pecadora (para 2)", d:"340 g de carne ahumada, costilla, chorizo, chicharrón, moneditas de plátano, piña asada y papa a la francesa.", p:35000, img:"img/ba-pecadora.webp"},
        {id:"q3", n:"Picada para 3 personas", d:"540 g de carne ahumada, costilla, chorizo, chicharrón, moneditas de plátano, piña asada y papa a la francesa.", p:60000, img:"img/ba-picada3.webp"},
        {id:"q4", n:"La del parche (para 4)", d:"680 g de carne ahumada, pollo, piña asada, costilla, chorizo, chicharrón y papa a la francesa.", p:75000, top:true},
        {id:"q5", n:"Salchi barril", d:"Chorizo y carnes ahumadas en barril, con chimichurri y guacamole.", img:"img/ba-salchibarril.webp", top:true}
      ]},
      {cat:"Parrilla", tipo:"parrilla", items:[
        {id:"r0", n:"Churrasco", d:"Churrasco a la parrilla con papas a la francesa y maduro.", img:"img/ba-churrasco.webp", top:true},
        {id:"r1", n:"Filete de cerdo", d:"250 g de filete asado, con papas a la francesa y ensalada.", p:25000, img:"img/ba-cerdo.webp"},
        {id:"r2", n:"Filete de pollo", d:"250 g de filete de pollo asado, con papas a la francesa y ensalada.", p:25000},
        {id:"r3", n:"Costilla BBQ", d:"300 g de costilla BBQ ahumada, con papas a la francesa y ensalada.", p:28000, top:true},
        {id:"r4", n:"Chicharrón", d:"250 g de chicharrón, con papas a la francesa y ensalada.", p:26000, img:"img/ba-chicharron.webp"},
        {id:"r5", n:"Bondiola", d:"250 g de bondiola, con papas a la francesa y ensalada.", p:26000}
      ]},
      {cat:"Hamburguesas", tipo:"hamburguesa", items:[
        {id:"u1", n:"La clásica Barrilazo", d:"150 g de carne mixta, pan artesanal, lechuga, tomate, cebolla caramelizada, salsa y queso cheddar.", p:22000},
        {id:"u2", n:"Doble tentación", d:"Doble carne y doble tocineta: 280 g de carne mixta, pan artesanal, lechuga, tomate, cebolla caramelizada, salsa y doble queso cheddar.", p:30000, top:true, img:"img/ba-doble.webp"},
        {id:"u3", n:"La Fina", d:"150 g de carne angus, pan artesanal, lechuga, tomate, tocineta, maduro gratinado, cebolla caramelizada y queso cheddar.", p:26000, img:"img/ba-fina.webp"},
        {id:"u4", n:"La tropical", d:"150 g de carne angus, pan artesanal, lechuga, tomate, piña asada, cebolla caramelizada, queso cheddar y tocineta.", p:25000}
      ]},
      {cat:"Adicionales", tipo:"papas", items:[
        {id:"a1", n:"Salsa verde o de ajo", d:"", p:1000},
        {id:"a2", n:"Guacamole", d:"", p:2000},
        {id:"a3", n:"Patacones", d:"", p:5000},
        {id:"a4", n:"Papas a la francesa", d:"", p:5000}
      ]},
      {cat:"Bebidas", tipo:"bebida", items:[
        {id:"v1", n:"Coca-Cola 1,5 litros", d:"", p:9000},
        {id:"v2", n:"Postobón 1,5 litros", d:"", p:9000},
        {id:"v3", n:"Coca-Cola personal", d:"", p:5000},
        {id:"v4", n:"Limonada de cereza", d:"", p:11000},
        {id:"v5", n:"Limonada de coco", d:"", p:12000},
        {id:"v6", n:"Soda italiana frutos rojos", d:"", p:12000},
        {id:"v7", n:"Soda italiana frutos amarillos", d:"", p:12000},
        {id:"v8", n:"Soda michelada", d:"", p:10000}
      ]}
    ]
  },
  {
    id:"aylicores", tipoNegocio:"licores", plan:"vitrina", domicilio:"negocio", destacado:false, nombre:"A&L Licores 24/7", subtitulo:"Licores a domicilio, 24 horas",
    tags:["Aguardiente","Ron","Cerveza","Por caja"],
    descripcion:"Aguardiente, ron, cerveza, hidratantes y agua las 24 horas, todos los días. Productos originales y servicio a domicilio.",
    whatsapp:"573160400583", // solo para recibir pedidos: no se muestra en la página
    direccion:"Guacarí, Valle del Cauca",
    horas:{0:[[0,24]],1:[[0,24]],2:[[0,24]],3:[[0,24]],4:[[0,24]],5:[[0,24]],6:[[0,24]]},
    envio:true,
    logo:"img/al-logo.webp", portada:"img/al-portada.webp", color:"#0f5132",
    galeria:["img/al-botellas.webp","img/al-tapaazul.webp","img/al-amarillo.webp","img/al-ron.webp"],
    promo:"Abierto las 24 horas, con domicilio. También venden por caja de 12 botellas",
    menu:[
      {cat:"Aguardiente", tipo:"coctel", items:[
        {id:"l1", n:"Aguardiente tapa azul", d:MAYORES, opts:[["Botella",50000],["Caja x 12 botellas",500000]], img:"img/al-tapaazul.webp", top:true},
        {id:"l2", n:"Aguardiente Amarillo de Manzanares", d:MAYORES, opts:[["Botella",65000],["Garrafa 1.500 ml",120000],["Caja x 12 botellas",660000]], img:"img/al-amarillo.webp", top:true}
      ]},
      {cat:"Ron", tipo:"coctel", items:[
        {id:"l3", n:"Ron Viejo de Caldas Esencial", d:MAYORES, opts:[["Botella",55000],["Garrafa",120000],["Caja x 12 botellas",580000]], img:"img/al-ron.webp"}
      ]},
      {cat:"Cervezas", tipo:"coctel", items:[
        {id:"l4", n:"Cerveza Póker", d:MAYORES, p:5000, img:"img/al-poker.webp"},
        {id:"l10", n:"Cerveza Águila Light", d:MAYORES, p:5000, img:"img/al-aguila.webp"}
      ]},
      {cat:"Bebidas e hidratantes", tipo:"bebida", items:[
        {id:"l5", n:"Agua", d:"", p:2000, img:"img/al-agua.webp"},
        {id:"l6", n:"Gatorade", d:"Escribe en la nota el sabor.", p:5000, img:"img/al-gatorade.webp"},
        {id:"l7", n:"Soda Bretaña grande", d:"", p:6000, img:"img/al-bretana.webp"},
        {id:"l8", n:"Bonfiest Plus", d:"Sobre efervescente.", p:5000, img:"img/al-bonfiest.webp"},
        {id:"l9", n:"Electrolit", d:"Escribe en la nota el sabor.", p:10000, img:"img/al-electrolit.webp"}
      ]}
    ]
  },
  {
    id:"salchisonic", tipoNegocio:"comida", plan:"vitrina", domicilio:"negocio", destacado:false, nombre:"Salchi Sonic", subtitulo:"Salchipapas, hamburguesas y costillas",
    tags:["Salchipapas","Para compartir","Hamburguesas"],
    descripcion:"Salchipapas personales y especiales para compartir, desde $10.000. También hamburguesa, suiza y costilla BBQ.",
    whatsapp:"573235019835", // solo para recibir pedidos: no se muestra en la página
    instagram:"salchisonic2024",
    direccion:"Guacarí, Valle del Cauca",
    envio:true,
    logo:"img/sc-logo.webp", color:"#14287a",
    promo:"Salchipapas para compartir: la Familiar alcanza para 5 personas",
    menu:[
      {cat:"Salchipapas personales", tipo:"papas", items:[
        {id:"sc1", n:"Salchipapa Gratinada", d:"Queso, salchicha, papas y maicitos.", p:10000},
        {id:"sc2", n:"Salchi Pollo", d:"Queso, pollo, salchicha, maicitos, papas y chicharrón.", p:12000},
        {id:"sc3", n:"Salchi Tocineta (caja grande)", d:"Tocineta, maicitos, pollo, jamón, queso, salchicha, papas y chicharrón.", p:18000, top:true}
      ]},
      {cat:"Salchipapas especiales", tipo:"papas", items:[
        {id:"sc4", n:"Salchi Costilla (para 2)", d:"Costilla, pollo, tocineta, jamón, maicitos, queso, codorniz, papas, salchicha y chicharrón.", p:22000},
        {id:"sc5", n:"Salchi Sonic Especial (para 2)", d:"Costilla, pollo, tocineta, jamón, maicitos, codorniz, chorizo, queso, salchicha, papas y chicharrón.", p:25000, top:true},
        {id:"sc6", n:"Salchi Sonic Reina (para 3)", d:"Costilla, pollo, tocineta, jamón, chorizo, codorniz, queso, salchicha, papas, madurito y chicharrón.", p:36000},
        {id:"sc7", n:"Salchi Sonic Familiar (para 5)", d:"Costilla, pollo, tocineta, jamón, chorizo, codorniz, queso, salchicha, papas, madurito y chicharrón.", p:53000, top:true}
      ]},
      {cat:"Platos", tipo:"parrilla", items:[
        {id:"sc8", n:"Hamburguesa", d:"Pan, carne, tocineta, jamón, cebolla caramelizada, tomate, doble queso, ripio y papas.", p:20000},
        {id:"sc9", n:"Suiza", d:"Suiza con papa y ensalada.", p:10000},
        {id:"sc10", n:"Costilla a la BBQ", d:"Costilla con papa y ensalada.", p:16000}
      ]},
      {cat:"Adiciones", tipo:"papas", items:[
        {id:"sc11", n:"Adición", d:"Escoge cuál quieres agregar.", opts:[["Costilla",5000],["Pollo",5000],["Madurito",5000],["Papas",5000],["Chicharrón",5000]]}
      ]}
    ]
  },
  {
    id:"ragnar", tipoNegocio:"ropa", sub:"accesorios", plan:"vitrina", domicilio:"negocio", destacado:false, nombre:"Ragnar Store", subtitulo:"Gorras, caretas y vapers",
    tags:["Gorras","Caretas","Vapers"],
    descripcion:"Gorras agro bordadas, caretas tipo motocross y vapers desechables.",
    whatsapp:"573247734927", // PROVISIONAL: llega al administrador hasta tener el número del negocio
    direccion:"Guacarí, Valle del Cauca",
    envio:null,
    logo:"img/rg-logo.webp", portada:"img/rg-portada.webp", color:"#14110c",
    galeria:["img/rg-gorra2.webp","img/rg-gorra3.webp","img/rg-careta1.webp","img/rg-careta2.webp"],
    promo:"Gorras agro bordadas a $65.000",
    menu:[
      {cat:"Gorras agro", tipo:"accesorio", items:[
        {id:"rg1", n:"Gorra agro escudo de caballo", d:"Gorra negra con caballo blanco bordado.", p:65000, img:"img/rg-gorra2.webp", top:true},
        {id:"rg2", n:"Gorra agro herradura", d:"Gorra café en gamuza con caballo y herradura bordados.", p:65000, img:"img/rg-gorra3.webp", top:true},
        {id:"rg3", n:"Gorra agro caballo y laureles", d:"Gorra negra con caballo y laureles bordados en negro.", p:65000, img:"img/rg-gorra1.webp"},
        {id:"rg11", n:"Gorra agro toro", d:"Gorra negra con toro bordado en dorado y visera en gamuza café.", p:65000, img:"img/rg-gorra4.webp"},
        {id:"rg12", n:"Gorra agro AY blanca y negra", d:"Gorra blanca con logo AY bordado y visera negra.", p:65000, img:"img/rg-gorra5.webp"},
        {id:"rg13", n:"Gorra agro AY negra", d:"Gorra negra con logo AY bordado y visera blanca.", p:65000, img:"img/rg-gorra6.webp"},
        {id:"rg14", n:"Gorra agro AY beige", d:"Gorra beige con logo AY bordado.", p:65000, img:"img/rg-gorra7.webp"}
      ]},
      {cat:"Caretas", tipo:"accesorio", items:[
        {id:"rg4", n:"Careta tipo motocross amarilla", d:"Lente transparente y correa ajustable.", p:60000, img:"img/rg-careta1.webp"},
        {id:"rg5", n:"Careta tipo motocross fucsia", d:"Lente oscuro y correa ajustable.", p:60000, img:"img/rg-careta2.webp"}
      ]},
      {cat:"Vapers (solo mayores de 18)", tipo:"vaper", nota:"Venta solo a mayores de 18 años. Contienen nicotina.", items:[
        {id:"rg6", n:"Fume 5.000 puffs", d:"Escribe en la nota el sabor. Contiene nicotina, una sustancia altamente adictiva. "+MAYORES, p:28000, img:"img/rg-fume5000.webp"},
        {id:"rg7", n:"Lost Mary MO5000 (5.000 puffs)", d:"Escribe en la nota el sabor. Contiene nicotina, una sustancia altamente adictiva. "+MAYORES, p:30000, img:"img/rg-lostmary.webp"},
        {id:"rg8", n:"Fume 10.000 puffs", d:"Escribe en la nota el sabor. Contiene nicotina, una sustancia altamente adictiva. "+MAYORES, p:35000, img:"img/rg-fume10000.webp"},
        {id:"rg9", n:"Beyond CLK6000 (12.000 puffs)", d:"Escribe en la nota el sabor. Contiene nicotina, una sustancia altamente adictiva. "+MAYORES, p:38000, img:"img/rg-beyond.webp"},
        {id:"rg10", n:"Lost Angel 50.000 puffs", d:"Escribe en la nota el sabor. Contiene nicotina, una sustancia altamente adictiva. "+MAYORES, p:55000, img:"img/rg-lostangel.webp"}
      ]}
    ]
  }
];
/* Destacados (pauta semanal). Quita ejemplo:true cuando el negocio pague. */
const PUBLICIDAD = [
  {neg:"barrilazo", t:"Picadas ahumadas", d:"Personales o para compartir, desde $25.000.", img:"img/ba-picada3.webp", ejemplo:true},
  {neg:"glampa", t:"Combo Glampa", d:"Hamburguesa clásica, papas y gaseosa personal por $25.000.", img:"img/clasica.webp", ejemplo:true},
  {neg:"aylicores", t:"Licores 24/7", d:"Aguardiente, ron y cerveza a cualquier hora. También por caja.", img:"img/al-botellas.webp", ejemplo:true},
  {neg:"glampa", t:"Fresas con crema", d:"Oreo, brownie, Vaso Ramo y más, desde $12.000.", img:"img/ramo.webp", ejemplo:true}
];
/* ================================================= */

/* Negocio de la semana: escribe el id de un negocio (ej. "barrilazo").
   Vacío = cambia solo cada semana entre todos los negocios. */
const NEGOCIO_SEMANA = "";

/* Promociones de la semana: el espacio principal de pauta (plato estrella de cada negocio).
   Quita ejemplo:true cuando sea una promoción pagada de verdad. */
const PROMOS_SEMANA = [
  {neg:"barrilazo", t:"Doble tentación", d:"Doble carne y doble tocineta, a $30.000.", img:"img/ba-doble.webp", ejemplo:true},
  {neg:"glampa", t:"Fresa Vaso Ramo", d:"Fresas, crema artesanal y Chocoramo, a $15.000.", img:"img/ramo.webp", ejemplo:true},
  {neg:"barrilazo", t:"La pecadora para 2", d:"Carne ahumada, costilla, chorizo y chicharrón, a $35.000.", img:"img/ba-pecadora.webp", ejemplo:true},
  {neg:"glampa", t:"Combo Glampa", d:"Hamburguesa clásica, papas y gaseosa, a $25.000.", img:"img/clasica.webp", ejemplo:true}
];

/* Tipos de negocio. tipoNegocio de cada negocio debe ser uno de estos id.
   Para ropa, agrega también sub:"ropa" o sub:"accesorios". */
const TIPOS_NEGOCIO = [
  {id:"comida", n:"Restaurantes y comidas", c:"#ff5a1f"},
  {id:"ropa", n:"Ropa y moda", c:"#e6007e", vacio:"Muy pronto: ropa y moda", invita:"¿Vendes ropa, zapatos, gafas, gorras o accesorios en Guacarí? Muestra tu catálogo aquí y recibe pedidos por WhatsApp.",
    subs:[{id:"ropa", n:"Ropa y zapatos"}, {id:"accesorios", n:"Gafas, gorras y accesorios"}]},
  {id:"licores", n:"Licores 24/7", c:"#7b2cbf", vacio:"Muy pronto: licores 24/7", invita:"¿Vendes licores en Guacarí? Recibe pedidos por WhatsApp a cualquier hora.", nota:"Venta solo a mayores de 18 años, con los permisos y horarios que exige el municipio."}
];

/* Fotos de Guacarí (iglesia, letrero Yo amo Guacarí, parque...). Usa fotos propias o con permiso del autor.
   Ejemplo: {img:"img/iglesia.webp", t:"Iglesia de Guacarí"} */
const GUACARI_FOTOS = [
  {img:"img/gq-iglesia.webp", t:"Iglesia de Guacarí"},
  {img:"img/gq-saman.webp", t:"El samán histórico del parque"},
  {img:"img/gq-moneda.webp", t:"Monumento al Árbol de Guacarí"}
];
