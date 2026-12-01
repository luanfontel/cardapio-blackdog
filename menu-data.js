/* =========================================================
   BLACK DOG ENGLISH PUB — DADOS DO CARDÁPIO
   ---------------------------------------------------------
   Para alterar preços, nomes ou descrições, edite apenas
   este arquivo. Cada item tem:
     name   : nome do prato
     sub    : (opcional) subtítulo
     price  : preço em reais (número) — use null para "consulte"
     img    : foto em /img (opcional)
     tags   : "lactose", "gluten", "veg"
     desc   : { pt, en, es }
   ========================================================= */

const MENU = [
  {
    id: "sanduiches",
    title: { pt: "Sanduíches", en: "Sandwiches", es: "Sándwiches" },
    theme: "paper",
    items: [
      { name: "BD Pulled Pork", price: 36, img: "pulled-pork", tags: ["lactose", "gluten"],
        desc: {
          pt: "Pão francês, porco defumado desfiado (barbudos defumados), salada de maionese de repolho e picles de cebola roxa. Acompanha fritas.",
          en: "French bread, shredded smoked pork (smoked barbudos), cabbage mayonnaise salad and red onion pickles. Served with fries.",
          es: "Pan francés, cerdo ahumado desmenuzado (barbudos ahumados), ensalada de repollo con mayonesa y encurtido de cebolla morada. Servido con papas fritas." } },
      { name: "BD Burguer", price: 41, img: "bd-burguer", tags: ["lactose", "gluten"],
        desc: {
          pt: "Pão brioche, blend de carne bovina, bacon, queijo prato, cebola caramelizada, salada crua opcional. Acompanha fritas.",
          en: "Brioche bun, beef blend, bacon, cheese, caramelized onion, optional raw salad. Served with fries.",
          es: "Pan brioche, mezcla de carne, tocino, queso, cebolla caramelizada, ensalada cruda opcional. Servido con papas fritas." } },
      { name: "BD Frango", price: 34, img: "bd-frango", tags: ["lactose", "gluten"],
        desc: {
          pt: "Pão brioche, blend de frango com bacon, salada crua, molho gorgonzola. Acompanha fritas.",
          en: "Brioche bun, chicken and bacon blend, raw salad, gorgonzola sauce. Served with fries.",
          es: "Pan brioche, mezcla de pollo y tocino, ensalada cruda, salsa gorgonzola. Servido con papas fritas." } },
      { name: "Sanduíche de Carne Assada", price: 43, img: "carne-assada", tags: ["lactose", "gluten"],
        desc: {
          pt: "Pão de forma de fermentação natural (Padaria Carneiro), carne assada de panela marinada na cerveja e queijo mussarela. Acompanha fritas.",
          en: "Naturally fermented loaf bread (Carneiro bakery), beer-marinated pot roast and mozzarella cheese. Served with fries.",
          es: "Pan de molde de fermentación natural (Panadería Carneiro), carne asada a la olla marinada en cerveza y queso mozzarella. Servido con papas fritas." } },
      { name: "MMQM", sub: "Melhor Misto Quente do Mundo", price: 29, img: "mqm", tags: ["lactose", "gluten"],
        desc: {
          pt: "Pão de forma de fermentação natural, queijo minas padrão, tender ou lombo suíno, molho de mostarda. Acompanha fritas.",
          en: "Naturally fermented bread, Minas cheese, tender ham or pork loin, mustard sauce. Served with fries.",
          es: "Pan de fermentación natural, queso Minas, jamón tender o lomo de cerdo, salsa de mostaza. Servido con papas fritas." } },
      { name: "Choripan", price: 29, img: "choripan", tags: ["lactose", "gluten"],
        desc: {
          pt: "Pão francês, linguiça toscana, molho chimichurri. Acompanha fritas.",
          en: "French bread, Tuscan sausage, chimichurri sauce. Served with fries.",
          es: "Pan francés, salchicha toscana, salsa chimichurri. Servido con papas fritas." } }
    ]
  },
  {
    id: "petiscos",
    title: { pt: "Petiscos", en: "Snacks", es: "Bocadillos" },
    theme: "paper",
    items: [
      { name: "Linguiça Artesanal com Fritas", price: 39, img: "linguica", tags: ["lactose", "gluten"], featured: true,
        desc: {
          pt: "Linguiça artesanal com opcional de vir com molho picante e queijo gratinado. Acompanha fritas.",
          en: "Handmade sausage with optional spicy sauce and cheese gratin. Served with fries.",
          es: "Chorizo artesanal con salsa picante y queso gratinado opcionales. Servido con papas fritas." } },
      { name: "Buffalo Chicken", price: 26, img: "buffalo-chicken", tags: ["lactose", "gluten"],
        desc: {
          pt: "Filé de frango cortado em tiras e frito, coberto com molho vermelho picante.",
          en: "Chicken fillet cut into strips and fried, covered with spicy red sauce.",
          es: "Filete de pollo cortado en tiras y frito, cubierto con salsa roja picante." } },
      { name: "Carne de Sol com Fritas", price: 38, img: "carne-de-sol", tags: ["lactose"],
        desc: {
          pt: "Carne de sol bovina acebolada, acompanha batata frita.",
          en: "Sun-dried beef sautéed with onions, served with fries.",
          es: "Carne de res seca al sol encebollada, servida con papas fritas." } },
      { name: "Chilli", price: 35, img: "chilli", tags: ["lactose", "gluten"],
        desc: {
          pt: "Uma camada de batata canoa cozida e frita, uma camada de chilli (feijão cavalo com picadinho e molho picante) e uma camada de queijo mussarela gratinado com maçarico.",
          en: "A layer of boiled and fried potato wedges, a layer of chilli (beans with minced beef and spicy sauce) and a layer of torch-gratinated mozzarella.",
          es: "Una capa de papas en gajos hervidas y fritas, una capa de chili (frijoles con carne picada y salsa picante) y una capa de mozzarella gratinada con soplete." } },
      { name: "Croquete de Cupim", price: 34, img: "croquete-cupim", tags: ["lactose", "gluten"],
        desc: {
          pt: "Cupim defumado e desfiado com farinha de trigo, empanado na farinha panko e frito. Contém 5 unidades.",
          en: "Smoked and shredded beef hump (cupim) with wheat flour, breaded in panko and fried. 5 pieces.",
          es: "Giba de res (cupim) ahumada y desmenuzada con harina de trigo, rebozada en panko y frita. 5 unidades." } },
      { name: "Crocante de Tapioca", price: 39, img: "crocante-tapioca", tags: ["lactose"],
        desc: {
          pt: "Porção de tapioca com queijo fritos, recheados de carne assada desfiada. Contém 3 unidades.",
          en: "Fried tapioca and cheese, topped with shredded roast beef. 3 pieces.",
          es: "Tapioca frita con queso, rellena de carne asada desmenuzada. 3 unidades." } },
      { name: "Dadinho de Tapioca", price: 29, img: "dadinho-tapioca", tags: ["lactose", "gluten"],
        desc: {
          pt: "Quadradinhos de tapioca com queijo fritos. Contém 8 unidades.",
          en: "Fried tapioca and cheese cubes. 8 pieces.",
          es: "Cuadritos de tapioca con queso fritos. 8 unidades." } },
      { name: "Feijão Amigo", price: 12, img: "feijao-amigo", tags: ["lactose", "gluten"],
        desc: {
          pt: "Caldo de feijão da casa com farofa de bacon e cebolinha. Acompanha massa crocante.",
          en: "House-made bean broth with bacon farofa and chives. Served with crispy dough.",
          es: "Caldo casero de frijoles con farofa de tocino y cebollino. Servido con masa crujiente." } },
      { name: "Filezinho da Casa", price: 45, img: "filezinho", tags: ["lactose"],
        desc: {
          pt: "Filé em tiras acebolado com batata frita.",
          en: "Beef fillet strips sautéed with onions, with french fries.",
          es: "Tiras de filete encebollado con papas fritas." } },
      { name: "Pastel de Carne", price: 31, img: "pastel-carne", tags: ["gluten"],
        desc: {
          pt: "Pastel com recheio de carne assada de panela marinada na cerveja. Contém 5 unidades.",
          en: "Fried pastry filled with beer-marinated pot roast. 5 pieces.",
          es: "Pastel frito relleno de carne asada marinada en cerveza. 5 unidades." } },
      { name: "Pastel Pulled Pork", price: 34, img: "pastel-pulled-pork", tags: ["gluten"],
        desc: {
          pt: "Pastel com recheio de porco desfiado defumado. Contém 5 unidades.",
          en: "Fried pastry filled with smoked shredded pork. 5 pieces.",
          es: "Pastel frito relleno de cerdo ahumado desmenuzado. 5 unidades." } }
    ]
  },
  {
    id: "vegetarianos",
    title: { pt: "Para Vegetarianos", en: "Vegetarian Options", es: "Opciones Vegetarianas" },
    theme: "green",
    items: [
      { name: "MQQM", sub: "Melhor Queijo Quente do Mundo", price: 29, img: "mqqm", tags: ["veg"],
        desc: {
          pt: "Pão de forma de fermentação natural, queijo minas padrão, molho de mostarda. Acompanha fritas.",
          en: "Naturally fermented bread, Minas cheese, mustard sauce. Served with fries.",
          es: "Pan de fermentación natural, queso Minas, salsa de mostaza. Servido con papas fritas." } },
      { name: "Sanduíche de Shimeji", price: 36, img: "shimeji", tags: ["veg", "lactose", "gluten"],
        desc: {
          pt: "Pão francês, shimeji frito na manteiga, salada de maionese de repolho. Acompanha fritas.",
          en: "French bread, shimeji mushrooms fried in butter, cabbage mayonnaise salad. Served with fries.",
          es: "Pan francés, shimeji frito en mantequilla, ensalada de repollo con mayonesa. Servido con papas fritas." } },
      { name: "Fritas", price: 22, img: "fritas", tags: ["veg"],
        desc: {
          pt: "Batata em tiras em mix de temperos secos, porção 300g.",
          en: "Potato strips in a mix of dry seasonings, 300g portion.",
          es: "Tiras de papa en una mezcla de condimentos secos, porción de 300g." } },
      { name: "Batata Rústica", price: 24, img: "batata-rustica", tags: ["veg"],
        desc: {
          pt: "Batata canoa cozida e depois frita, temperada com rub da casa e acompanha maionese da casa.",
          en: "Boiled then fried potato wedges, seasoned with house rub and served with house mayonnaise.",
          es: "Papas en gajos hervidas y luego fritas, sazonadas con adobo de la casa y servidas con mayonesa casera." } },
      { name: "Bolinho de Macaxeira", price: 27, img: "bolinho-macaxeira", tags: ["veg", "lactose", "gluten"],
        desc: {
          pt: "Massa de macaxeira frita com recheio de queijo com jambu. Contém 5 unidades.",
          en: "Fried cassava dough with cheese and jambu filling. 5 pieces.",
          es: "Masa de yuca frita rellena de queso con jambú. 5 unidades." } },
      { name: "Pastel Marguerita", price: 29, img: "pastel-marguerita", tags: ["veg", "lactose", "gluten"],
        desc: {
          pt: "Pastel recheado com queijo mussarela, tomate e manjericão. Contém 5 unidades.",
          en: "Fried pastry filled with mozzarella, tomato and basil. 5 pieces.",
          es: "Pastel frito relleno de mozzarella, tomate y albahaca. 5 unidades." } }
    ]
  },
  {
    id: "drinks",
    title: { pt: "Drinks", en: "Cocktails", es: "Cócteles" },
    theme: "dark",
    layout: "list",
    photos: ["daiquiri", "aperol", "caipirinha", "escolhido", "gin-tonica", "campari"],
    items: [
      { name: "Daiquiri", price: 22, desc: {
          pt: "Sumo de limão, xarope de açúcar, rum, raspas de limão.",
          en: "Lime juice, sugar syrup, rum, lime zest.",
          es: "Jugo de limón, almíbar, ron, ralladura de limón." } },
      { name: "Cuba Libre", price: 22, desc: {
          pt: "Limão, coca-cola, rum.", en: "Lime, coke, rum.", es: "Limón, coca-cola, ron." } },
      { name: "Mojito", price: 26, desc: {
          pt: "Limão, rum, hortelã, água com gás, xarope de açúcar.",
          en: "Lime, rum, mint, sparkling water, sugar syrup.",
          es: "Limón, ron, menta, agua con gas, almíbar." } },
      { name: "Caipirinha", price: 22, desc: {
          pt: "Limão, cachaça, xarope de açúcar.", en: "Lime, cachaça, sugar syrup.", es: "Limón, cachaça, almíbar." } },
      { name: "Caipiroska Nacional", price: 23, desc: {
          pt: "Limão, vodka nacional, xarope de açúcar.", en: "Lime, national vodka, sugar syrup.", es: "Limón, vodka nacional, almíbar." } },
      { name: "Caipiroska Importada", price: 28, desc: {
          pt: "Limão, vodka importada, xarope de açúcar.", en: "Lime, imported vodka, sugar syrup.", es: "Limón, vodka importado, almíbar." } },
      { name: "Tropical Gin", price: 31, desc: {
          pt: "Gin nacional, Red Bull Tropical, laranja.", en: "National gin, Red Bull Tropical, orange.", es: "Ginebra nacional, Red Bull Tropical, naranja." } },
      { name: "Tropical Gin Tanqueray", price: 37, desc: {
          pt: "Gin Tanqueray, Red Bull Tropical, laranja.", en: "Tanqueray gin, Red Bull Tropical, orange.", es: "Ginebra Tanqueray, Red Bull Tropical, naranja." } },
      { name: "Aperol Spritz", price: 31, desc: {
          pt: "Espumante, aperol, água com gás, rodela de laranja.",
          en: "Sparkling wine, aperol, sparkling water, orange slice.",
          es: "Vino espumoso, aperol, agua con gas, rodaja de naranja." } },
      { name: "Negroni", price: 35, desc: {
          pt: "Gin, campari, vermute, casca de laranja.", en: "Gin, campari, vermouth, orange peel.", es: "Ginebra, campari, vermú, piel de naranja." } },
      { name: "Rabo de Galo", price: 35, desc: {
          pt: "Cachaça, campari, cynar, vermute, rodela de limão.",
          en: "Cachaça, campari, cynar, vermouth, lemon slice.",
          es: "Cachaça, campari, cynar, vermú, rodaja de limón." } },
      { name: "Campari Tonic", price: 28, desc: {
          pt: "Campari, água tônica, rodela de limão tahiti.",
          en: "Campari, tonic water, Tahiti lime slice.",
          es: "Campari, agua tónica, rodaja de limón Tahití." } },
      { name: "Escolhido", price: 29, desc: {
          pt: "Limão, xarope de gengibre, hortelã, Red Bull Melancia, vodka nacional, rodela de limão, sumo de limão.",
          en: "Lime, ginger syrup, mint, watermelon Red Bull, national vodka, lime slice, lime juice.",
          es: "Limón, sirope de jengibre, menta, Red Bull de sandía, vodka nacional, rodaja de limón, jugo de limón." } },
      { name: "Jambu Citrus", price: 27, desc: {
          pt: "Licor de jambu, guaraná zero, chá matte, sumo de limão siciliano, meia rodela de limão, casca para aromatizar.",
          en: "Jambu liqueur, zero guaraná, matte tea, lemon juice, half lemon slice, lemon peel for aroma.",
          es: "Licor de jambú, guaraná cero, té mate, jugo de limón, media rodaja de limón, cáscara para aromatizar." } },
      { name: "Expresso Martini", price: 31, desc: {
          pt: "Café expresso, xarope simples, vodka nacional, pó de café.",
          en: "Espresso, simple syrup, national vodka, coffee powder.",
          es: "Espresso, almíbar, vodka nacional, café en polvo." } },
      { name: "Gin Tônica", price: 28, desc: {
          pt: "Água tônica, gin nacional, especiarias, limão siciliano.",
          en: "Tonic water, national gin, spices, lemon.",
          es: "Agua tónica, ginebra nacional, especias, limón." } },
      { name: "Gin Tônica Tanqueray", price: 31, desc: {
          pt: "Água tônica, gin Tanqueray, especiarias, limão siciliano.",
          en: "Tonic water, Tanqueray gin, spices, lemon.",
          es: "Agua tónica, ginebra Tanqueray, especias, limón." } },
      { name: "Morden Gin", price: null, desc: {
          pt: "Gin Morden, água tônica, limão siciliano.",
          en: "Morden gin, tonic water, lemon.",
          es: "Ginebra Morden, agua tónica, limón." } }
    ]
  },
  {
    id: "soft",
    title: { pt: "Soft Drinks", en: "Soft Drinks", es: "Bebidas sin alcohol" },
    theme: "dark",
    layout: "dots",
    items: [
      { name: { pt: "Água", en: "Water", es: "Agua" }, price: 5 },
      { name: { pt: "Água com gás", en: "Sparkling water", es: "Agua con gas" }, price: 6 },
      { name: { pt: "Refrigerante em lata", en: "Soda can", es: "Refresco en lata" }, price: 7 },
      { name: "Red Bull", price: 16 },
      { name: "Red Bull Tropical", price: 17 },
      { name: { pt: "Red Bull Zero Açúcar", en: "Red Bull Sugar Free", es: "Red Bull Sin Azúcar" }, price: 17 },
      { name: "Schweppes Citrus", price: 8 },
      { name: { pt: "Suco Amazonique", en: "Amazonique juice", es: "Jugo Amazonique" }, price: 10 }
    ]
  },
  {
    id: "doses",
    title: { pt: "Doses", en: "Shots", es: "Tragos" },
    theme: "dark",
    layout: "dots",
    items: [
      { name: "Cachaça de banana", price: 20 },
      { name: "Cachaça branca", price: 20 },
      { name: "Cachaça de jambu", price: 16 },
      { name: "Campari", price: 17 },
      { name: "Dom Luiz", price: 20 },
      { name: "Gin", price: 25 },
      { name: "Gin Premium", price: 28 },
      { name: { pt: "Hidromel (garrafa)", en: "Mead (bottle)", es: "Hidromiel (botella)" }, price: 49 },
      { name: "Jägermeister", price: 29 },
      { name: "Jack Daniel's", price: 27 },
      { name: "Old Parr", price: 27 },
      { name: "Red Label", price: 20 },
      { name: "Rum", price: 17 },
      { name: "Tanqueray", price: 28 },
      { name: "Tequila", price: 25 },
      { name: "Vodka", price: 20 },
      { name: { pt: "Vodka importada", en: "Imported vodka", es: "Vodka importado" }, price: 26 }
    ]
  }
];

const UI = {
  pt: { tagline: "English Pub", menu: "Cardápio", beers: "Cervejas", beersNote: "Consulte as opções no balcão", consult: "Consulte", lactose: "Contém lactose", gluten: "Contém glúten", veg: "Vegetariano", legend: "Legenda", footer: "Preços em reais (R$). Imagens meramente ilustrativas." },
  en: { tagline: "English Pub", menu: "Menu", beers: "Beers", beersNote: "Check the options at the pub counter", consult: "Ask", lactose: "Contains lactose", gluten: "Contains gluten", veg: "Vegetarian", legend: "Legend", footer: "Prices in Brazilian reais (R$). Images for illustration only." },
  es: { tagline: "English Pub", menu: "Menú", beers: "Cervezas", beersNote: "Consulta las opciones en el mostrador", consult: "Consultar", lactose: "Contiene lactosa", gluten: "Contiene gluten", veg: "Vegetariano", legend: "Leyenda", footer: "Precios en reales (R$). Imágenes ilustrativas." }
};
