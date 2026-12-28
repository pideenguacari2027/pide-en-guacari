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
    id:"galante", tipoNegocio:"comida", plan:"vitrina", domicilio:"negocio", destacado:false, nombre:"Galante", subtitulo:"Pizzería",
    tags:["Pizzas","Pastas","Cócteles"],
    descripcion:"Pizzas al horno, pastas y cócteles para compartir en pareja, en familia o con amigos.",
    whatsapp:"573225780396", telefono:"322 578 0396", instagram:"galante_pizzeria_",
    direccion:"Guacarí, Valle del Cauca",
    horas:{4:[[12,15],[18,24]],5:[[12,15],[18,24]],6:[[12,15],[18,24]],0:[[12,15],[18,24]]},
    envio:true,
    logo:"img/ga-logo.webp", portada:"img/ga-pizza-vino.webp", color:"#9b1b30",
    galeria:["img/ga-pizza-vino.webp","img/ga-margarita.webp","img/ga-lomo.webp","img/ga-carbonara.webp","img/ga-curazao.webp","img/ga-lasana.webp","img/ga-gratinada.webp"],
    promo:"Pizzas al horno desde $15.000, en tamaño pequeño o mediano",
    menu:[
      {cat:"Pizzas", tipo:"pizza", nota:"Cada pizza viene en tamaño pequeño o mediano.", items:[
        {id:"z1", n:"Margarita", d:"Tomate, orégano, albahaca, mozzarella y salsa napolitana.", opts:[["Pequeña",18000],["Mediana",28000]], img:"img/ga-margarita.webp", top:true},
        {id:"z2", n:"Peperoni", d:"Peperoni, mozzarella y salsa napolitana.", opts:[["Pequeña",18000],["Mediana",28000]], img:"img/ga-pizza-vino.webp", top:true},
        {id:"z3", n:"Carnes", d:"Chorizo, cabano, salchicha, jamón, mozzarella y salsa napolitana.", opts:[["Pequeña",22000],["Mediana",32000]]},
        {id:"z4", n:"Jamón y queso", d:"Jamón de cerdo, mozzarella y salsa napolitana.", opts:[["Pequeña",15000],["Mediana",25000]]},
        {id:"z5", n:"4 quesos", d:"Gouda, munchester, parmesano, mozzarella y salsa napolitana.", opts:[["Pequeña",20000],["Mediana",30000]]},
        {id:"z6", n:"Pollo y pesto", d:"Pollo, pesto, mozzarella y salsa napolitana.", opts:[["Pequeña",22000],["Mediana",32000]]},
        {id:"z7", n:"Hawaiana", d:"Piña calada, jamón, mozzarella y salsa napolitana.", opts:[["Pequeña",18000],["Mediana",28000]]},
        {id:"z8", n:"Camarón", d:"Camarón al ajillo, pesto, mozzarella y salsa napolitana.", opts:[["Pequeña",24000],["Mediana",34000]]},
        {id:"z9", n:"Galante", d:"Tomate seco, almendras, pesto, mozzarella y salsa napolitana.", opts:[["Pequeña",22000],["Mediana",32000]]},
        {id:"z10", n:"Serrano", d:"Champiñón, jamón serrano, mozzarella y salsa napolitana.", opts:[["Pequeña",22000],["Mediana",32000]]},
        {id:"z11", n:"Brisket", d:"Res ahumada, salsa de carnes, mozzarella y salsa napolitana.", opts:[["Pequeña",22000],["Mediana",32000]]},
        {id:"z12", n:"Pollo y champiñones", d:"Pollo, champiñón, mozzarella y salsa napolitana.", opts:[["Pequeña",22000],["Mediana",32000]]},
        {id:"z13", n:"Nutella", d:"Nutella, masmelos y maní.", opts:[["Pequeña",18000],["Mediana",28000]]}
      ]},
      {cat:"Pastas", tipo:"pasta", items:[
        {id:"p1", n:"Lomo y chimichurri", d:"Pasta fetuccini, lomo de res, chorizo y chimichurri.", p:24000, img:"img/ga-lomo.webp", top:true},
        {id:"p2", n:"Boloñesa", d:"Pasta fetuccini, carne molida, salsa napolitana y queso parmesano.", p:18000},
        {id:"p3", n:"Pasta gratinada", d:"Pollo, maíz, jamón, queso y pasta corta.", p:24000, img:"img/ga-gratinada.webp"},
        {id:"p4", n:"Pollo", d:"Pasta fetuccini, pollo, cilantro, queso crema y salsa bechamel.", p:22000},
        {id:"p5", n:"Carbonara", d:"Pasta fetuccini, tocineta y salsa bechamel.", p:18000, img:"img/ga-carbonara.webp", top:true},
        {id:"p6", n:"Camarones", d:"Pasta fetuccini, camarón, cebolla morada y salsa bechamel.", p:24000},
        {id:"p7", n:"Pollo y queso", d:"Pasta fetuccini, pollo, queso munchester, queso crema, mozzarella y parmesano.", p:25000},
        {id:"p8", n:"Pollo y champiñones", d:"Pasta fetuccini, pollo, champiñones, salsa bechamel y parmesano.", p:22000},
        {id:"p9", n:"Lasaña", d:"Carne molida, pollo, salsa napolitana, salsa bechamel y queso mozzarella.", p:25000, img:"img/ga-lasana.webp", top:true}
      ]},
      {cat:"Sándwiches", tipo:"sandwich", items:[
        {id:"w1", n:"Sándwich de tocineta", d:"Base de pizza, mozzarella, lechuga, tomate horneado, tocineta y maíz.", p:16000},
        {id:"w2", n:"Sándwich de pechuga", d:"Base de pizza, mozzarella, lechuga, tomate horneado y salsa de carnes.", p:18000},
        {id:"w3", n:"Sándwich de res", d:"Base de pizza, mozzarella, lechuga, tomate horneado, res ahumada y salsa de carnes.", p:20000},
        {id:"w4", n:"Sándwich ligero", d:"Mozzarella, albahaca, tomate horneado y salsa napolitana.", p:14000}
      ]},
      {cat:"Cócteles", tipo:"coctel", items:[
        {id:"c1", n:"Curazao", d:"Vodka, licor de curazao, limón, Sprite y Tajín. "+MAYORES, p:20000, img:"img/ga-curazao.webp", top:true},
        {id:"c2", n:"Margarita tropical", d:"Tequila, limón, blue curazao y jugo de naranja. "+MAYORES, p:18000},
        {id:"c3", n:"Calimocho", d:"Vino tinto y Coca-Cola. "+MAYORES, p:24000},
        {id:"c4", n:"Vino alegre", d:"Tequila, limón, sirope, soda y vino tinto. "+MAYORES, p:24000}
      ]},
      {cat:"Bebidas", tipo:"bebida", items:[
        {id:"d1", n:"Soda de frutos rojos", d:"", p:9000},
        {id:"d2", n:"Soda de frutos amarillos", d:"", p:9000},
        {id:"d3", n:"Limonada natural", d:"", p:6000},
        {id:"d4", n:"Limonada de coco", d:"", p:9000},
        {id:"d5", n:"Limonada cerezada", d:"", p:9000},
        {id:"d6", n:"Gaseosa personal", d:"", p:4000},
        {id:"d7", n:"Agua personal", d:"", p:4000},
        {id:"d8", n:"Té Hatsu", d:"", p:6000}
      ]},
      {cat:"Cervezas", tipo:"coctel", items:[
        {id:"k1", n:"Póker", d:MAYORES, p:4000},
        {id:"k2", n:"Águila", d:MAYORES, p:4000},
        {id:"k3", n:"Club Colombia", d:MAYORES, p:6000},
        {id:"k4", n:"Corona", d:MAYORES, p:8000},
        {id:"k5", n:"Stella Artois", d:MAYORES, p:8000}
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
        {id:"l4", n:"Cerveza", d:MAYORES, opts:[["Póker",5000],["Águila",5000]]}
      ]},
      {cat:"Bebidas e hidratantes", tipo:"bebida", items:[
        {id:"l5", n:"Agua", d:"", p:2000},
        {id:"l6", n:"Gatorade", d:"Escribe en la nota el sabor.", p:5000},
        {id:"l7", n:"Soda grande", d:"", p:6000},
        {id:"l8", n:"Bonfiest", d:"", p:5000},
        {id:"l9", n:"Electrolit", d:"Escribe en la nota el sabor.", p:10000}
      ]}
    ]
  }
];
/* Destacados (pauta semanal). Quita ejemplo:true cuando el negocio pague. */
const PUBLICIDAD = [
  {neg:"galante", t:"Noche de pizza", d:"Pizzas al horno desde $15.000, en tamaño pequeño o mediano.", img:"img/ga-pizza-vino.webp", ejemplo:true},
  {neg:"glampa", t:"Combo Glampa", d:"Hamburguesa clásica, papas y gaseosa personal por $25.000.", img:"img/clasica.webp", ejemplo:true},
  {neg:"galante", t:"Pasta fetuccini", d:"Lomo y chimichurri, carbonara, camarones y más, desde $18.000.", img:"img/ga-lomo.webp", ejemplo:true},
  {neg:"glampa", t:"Fresas con crema", d:"Oreo, brownie, Vaso Ramo y más, desde $12.000.", img:"img/ramo.webp", ejemplo:true}
];
/* ================================================= */

/* Negocio de la semana: escribe el id de un negocio (ej. "galante").
   Vacío = cambia solo cada semana entre todos los negocios. */
const NEGOCIO_SEMANA = "";

/* Promociones de la semana: el espacio principal de pauta (plato estrella de cada negocio).
   Quita ejemplo:true cuando sea una promoción pagada de verdad. */
const PROMOS_SEMANA = [
  {neg:"galante", t:"Pizza Margarita mediana", d:"Tomate, albahaca y mozzarella al horno, a $28.000.", img:"img/ga-margarita.webp", ejemplo:true},
  {neg:"glampa", t:"Fresa Vaso Ramo", d:"Fresas, crema artesanal y Chocoramo, a $15.000.", img:"img/ramo.webp", ejemplo:true},
  {neg:"galante", t:"Lasaña de la casa", d:"Carne molida y pollo gratinados, a $25.000.", img:"img/ga-lasana.webp", ejemplo:true},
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
