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
