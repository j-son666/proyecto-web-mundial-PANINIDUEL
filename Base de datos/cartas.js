export class Player{
    constructor(equipo,name, vel, tir, pas, reg, id, img, pos){
            this.equipo=equipo
            this.name=name
            this.vel=vel
            this.tir=tir
            this.pas=pas
            this.reg=reg
            this.id=id
            this.img=img
            this.pos=pos
}
}
export const totalCards =new Map();

// Porteros
const myCard1 = new Player("Colombia", "Camilo Vargas", 48, 25, 52, 70, "col1", "../Imagenes/Players/Colombia/jugador_01.jpg","POR")
const myCard2 = new Player("Colombia", "David Ospina", 45, 22, 55, 72, "col2", "../Imagenes/Players/Colombia/03_ospina.JPG", "POR")

// Defensas
const myCard3 = new Player("Colombia", "Dávinson Sánchez", 72, 40, 60, 78, "col3", "../Imagenes/Players/Colombia/jugador_24.JPG", "DEF")
const myCard4 = new Player("Colombia", "Yerry Mina", 68, 42, 55, 75, "col4", "../Imagenes/Players/Colombia/jugador_23.JPG", "DEF")
const myCard5 = new Player("Colombia", "Daniel Muñoz", 78, 52, 65, 80, "col5", "../Imagenes/Players/Colombia/jugador_06.JPG", "DEF")
const myCard6 = new Player("Colombia", "Johan Mojica", 76, 44, 68, 78, "col6", "../Imagenes/Players/Colombia/jugador_08.JPG","DEF")
const myCard7 = new Player("Colombia", "Jhon Lucumí", 74, 38, 63, 79, "col7", "../Imagenes/Players/Colombia/jugador_11.JPG", "DEF")
const myCard8 = new Player("Colombia", "Santiago Arias", 75, 46, 64, 77, "col8","../Imagenes/Players/Colombia/jugador_07.JPG", "DEF")

// Mediocampistas
const myCard9  = new Player("Colombia", "Jefferson Lerma", 72, 58, 74, 80, "col9", "../Imagenes/Players/Colombia/jugador_12.JPG", "MED")
const myCard10 = new Player("Colombia", "Kevin Castaño", 74, 60, 72, 78, "col10", "../Imagenes/Players/Colombia/jugador_11.JPG", "MED")
const myCard11 = new Player("Colombia", "Richard Ríos", 75, 62, 78, 81, "col11", "../Imagenes/Players/Colombia/jugador_13.JPG", "MED")
const myCard12 = new Player("Colombia", "James Rodríguez", 68, 82, 92, 83, "col12", "../Imagenes/Players/Colombia/jugador_05.JPG", "MED")
const myCard13 = new Player("Colombia", "Juan Fernando Quintero", 70, 78, 88, 84, "col13", "../Imagenes/Players/Colombia/jugador_04.JPG", "MED")
const myCard14 = new Player("Colombia", "Jorge Carrascal", 76, 72, 80, 82, "col14", "../Imagenes/Players/Colombia/jugador_14.JPG", "MED")
const myCard15 = new Player("Colombia", "Jhon Arias", 82, 70, 75, 79, "col15", "../Imagenes/Players/Colombia/jugador_02.JPG", "MED")

// Delanteros
const myCard16 = new Player("Colombia", "Jhon Córdoba", 80, 84, 60, 76, "col16","../Imagenes/Players/Colombia/jugador_15.JPG", "DEL")
const myCard17 = new Player("Colombia", "Luis Suárez", 78, 80, 62, 74, "col17", "../Imagenes/Players/Colombia/jugador_16.JPG", "DEL")
const myCard18 = new Player("Colombia", "Luis Díaz", 90, 78, 74, 85, "col18", "../Imagenes/Players/Colombia/jugador_24.JPG", "DEL")



totalCards.set("col1", myCard1);
totalCards.set("col2", myCard2);
totalCards.set("col3", myCard3);
totalCards.set("col4", myCard4);
totalCards.set("col5", myCard5);
totalCards.set("col6", myCard6);
totalCards.set("col7", myCard7);
totalCards.set("col8", myCard8);
totalCards.set("col9", myCard9);
totalCards.set("col10", myCard10);
totalCards.set("col11", myCard11);
totalCards.set("col12", myCard12);
totalCards.set("col13", myCard13);
totalCards.set("col14", myCard14);
totalCards.set("col15", myCard15);
totalCards.set("col16", myCard16);
totalCards.set("col17", myCard17);
totalCards.set("col18", myCard18);

//MEXICO---------------------------------------------------------------------------------
// Porteros
const myCard19 = new Player("México", "Luis Malagón", 60, 30, 55, 62, "mex1", "../Paginas-de-cartas/México/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard20 = new Player("México", "Johan Vásquez", 70, 42, 58, 74, "mex2", "../Paginas-de-cartas/México/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard21 = new Player("México", "César Montes", 68, 40, 56, 73, "mex3", "../Paginas-de-cartas/México/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard22 = new Player("México", "Jesús Gallardo", 76, 46, 66, 78, "mex4", "../Paginas-de-cartas/México/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard23 = new Player("México", "Israel Reyes", 77, 44, 65, 76, "mex5", "../Paginas-de-cartas/México/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard24 = new Player("México", "Jorge Sánchez", 78, 48, 68, 77, "mex6", "../Paginas-de-cartas/México/Imagenes/Players/jugador_07.jpg", "DEF")

// Mediocampistas
const myCard25 = new Player("México", "Orbelín Pineda", 74, 68, 78, 80, "mex7", "../Paginas-de-cartas/México/Imagenes/Players/jugador_08.jpg", "MED")
const myCard26 = new Player("México", "Edson Álvarez", 68, 50, 70, 76, "mex8", "../Paginas-de-cartas/México/Imagenes/Players/jugador_09.jpg", "MED")
const myCard27 = new Player("México", "Érick Sánchez", 72, 62, 74, 78, "mex9", "../Paginas-de-cartas/México/Imagenes/Players/jugador_10.jpg", "MED")
const myCard28 = new Player("México", "Carlos Rodríguez", 73, 60, 76, 79, "mex10", "../Paginas-de-cartas/México/Imagenes/Players/jugador_11.jpg", "MED")
const myCard29 = new Player("México", "Marcel Ruiz", 71, 58, 72, 77, "mex11", "../Paginas-de-cartas/México/Imagenes/Players/jugador_12.jpg", "MED")
const myCard30 = new Player("México", "Diego Laínez", 82, 66, 74, 80, "mex12", "../Paginas-de-cartas/México/Imagenes/Players/jugador_0.jpg", "MED")

// Delanteros
const myCard31 = new Player("México", "Raúl Jiménez", 74, 82, 68, 76, "mex13", "../Paginas-de-cartas/México/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard32 = new Player("México", "Santiago Giménez", 78, 85, 66, 77, "mex14", "../Paginas-de-cartas/México/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard33 = new Player("México", "Hirving Lozano", 88, 78, 70, 83, "mex15", "../Paginas-de-cartas/México/Imagenes/Players/jugador_15.jpg", "DEL")
const myCard34 = new Player("México", "Alexis Vega", 84, 76, 72, 81, "mex16", "../Paginas-de-cartas/México/Imagenes/Players/jugador_16.jpg", "DEL")
const myCard35 = new Player("México", "César Huerta", 86, 74, 71, 82, "mex17", "../Paginas-de-cartas/México/Imagenes/Players/jugador_17.jpg", "DEL")
const myCard36 = new Player("México", "Roberto Alvarado", 80, 72, 75, 79, "mex18", "../Paginas-de-cartas/México/Imagenes/Players/jugador_18.jpg", "DEL")

totalCards.set("mex1", myCard19);
totalCards.set("mex2", myCard20);
totalCards.set("mex3", myCard21);
totalCards.set("mex4", myCard22);
totalCards.set("mex5", myCard23);
totalCards.set("mex6", myCard24);
totalCards.set("mex7", myCard25);
totalCards.set("mex8", myCard26);
totalCards.set("mex9", myCard27);
totalCards.set("mex10", myCard28);
totalCards.set("mex11", myCard29);
totalCards.set("mex12", myCard30);
totalCards.set("mex13", myCard31);
totalCards.set("mex14", myCard32);
totalCards.set("mex15", myCard33);
totalCards.set("mex16", myCard34);
totalCards.set("mex17", myCard35);
totalCards.set("mex18", myCard36);


//Alemania

// Portero
const myCard37 = new Player("Alemania", "Marc-André Ter Stegen", 45, 20, 58, 68, "ale1", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_01.jpg", "POR")

// Mediocampistas
const myCard38 = new Player("Alemania", "Joshua Kimmich", 74, 68, 88, 82, "ale2", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_02.jpg", "MED")
const myCard45 = new Player("Alemania", "Leon Goretzka", 72, 70, 78, 80, "ale7", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_07.jpg", "MED")
const myCard46 = new Player("Alemania", "Florian Wirtz", 82, 78, 84, 87, "ale8", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_08.jpg", "MED")
const myCard47 = new Player("Alemania", "Felix Nmecha", 76, 66, 76, 78, "ale9", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_09.jpg", "MED")
const myCard49 = new Player("Alemania", "Jamal Musiala", 85, 80, 86, 90, "ale11", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_11.jpg", "MED")

// Defensas
const myCard48 = new Player("Alemania", "Joshua Kimmich", 74, 62, 86, 80, "ale10", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard50 = new Player("Alemania", "David Raum", 80, 55, 76, 79, "ale12", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard51 = new Player("Alemania", "Ridle Baku", 82, 58, 74, 78, "ale13", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_13.jpg", "DEF")
const myCard52 = new Player("Alemania", "Nico Schlotterbeck", 76, 45, 68, 77, "ale14", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard53 = new Player("Alemania", "Waldemar Anton", 70, 38, 62, 74, "ale15", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard54 = new Player("Alemania", "Jonathan Tah", 68, 40, 60, 74, "ale16", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard55 = new Player("Alemania", "Antonio Rüdiger", 74, 44, 65, 76, "ale17", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_17.jpg", "DEF")
const myCard56 = new Player("Alemania", "Maximilian Mittelstadt", 75, 42, 68, 76, "ale18", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_18.jpg", "DEF")

// Delanteros
const myCard39 = new Player("Alemania", "Nick Woltemade", 76, 82, 68, 78, "ale3", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard40 = new Player("Alemania", "Serge Gnabry", 84, 80, 74, 82, "ale4", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_04.jpg", "DEL")
const myCard41 = new Player("Alemania", "Karim Adeyemi", 90, 76, 70, 83, "ale5", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard42 = new Player("Alemania", "Leroy Sané", 88, 79, 75, 84, "ale6", "../Paginas-de-cartas/Alemania/Imagenes/Players/jugador_06.jpg", "DEL")

totalCards.set("ale1", myCard37);
totalCards.set("ale2", myCard38);
totalCards.set("ale3", myCard39);
totalCards.set("ale4", myCard40);
totalCards.set("ale5", myCard41);
totalCards.set("ale6", myCard42);
totalCards.set("ale7", myCard45);
totalCards.set("ale8", myCard46);
totalCards.set("ale9", myCard47);
totalCards.set("ale10", myCard48);
totalCards.set("ale11", myCard49);
totalCards.set("ale12", myCard50);
totalCards.set("ale13", myCard51);
totalCards.set("ale14", myCard52);
totalCards.set("ale15", myCard53);
totalCards.set("ale16", myCard54);
totalCards.set("ale17", myCard55);
totalCards.set("ale18", myCard56);

//ALGERIA---------------------------------------------------------------------------------
// Porteros
const myCard57 = new Player("Algeria", "Alexis Guendouz", 45, 20, 55, 65, "alg1", "../Paginas-de-cartas/Algeria/Imagenes/Players/ARQUERO.jpg", "POR")

// Defensas
const myCard58 = new Player("Algeria", "Ramy Bensebaini", 72, 45, 68, 75, "alg2", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard59 = new Player("Algeria", "Youcef Atal", 80, 50, 70, 78, "alg3", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard60 = new Player("Algeria", "Aïssa Mandi", 68, 38, 62, 72, "alg4", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard61 = new Player("Algeria", "Rayan Aït-Nouri", 86, 55, 74, 82, "alg5", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_16.jpg", "DEF")

// Mediocampistas
const myCard62 = new Player("Algeria", "Hicham Boudaoui", 76, 62, 76, 79, "alg6", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_02.jpg", "MED")
const myCard63 = new Player("Algeria", "Farès Chaïbi", 80, 70, 78, 83, "alg7", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_03.jpg", "MED")
const myCard64 = new Player("Algeria", "Ramiz Zerrouki", 70, 55, 74, 76, "alg8", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_05.jpg", "MED")
const myCard65 = new Player("Algeria", "Ismaël Bennacer", 74, 58, 82, 80, "alg9", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_06.jpg", "MED")
const myCard66 = new Player("Algeria", "Houssem Aouar", 75, 66, 80, 82, "alg10", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_15.jpg", "MED")

// Delanteros
const myCard67 = new Player("Algeria", "Anis Hadj Moussa", 88, 72, 68, 82, "alg11", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard68 = new Player("Algeria", "Baghdad Bounedjah", 68, 78, 60, 70, "alg12", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_08.jpg", "DEL")
const myCard69 = new Player("Algeria", "Amine Gouiri", 84, 80, 70, 81, "alg13", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard70 = new Player("Algeria", "Riyad Mahrez", 82, 84, 82, 88, "alg14", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard71 = new Player("Algeria", "Saïd Benrahma", 83, 76, 74, 82, "alg15", "../Paginas-de-cartas/Algeria/Imagenes/Players/jugador_13.jpg", "DEL")

totalCards.set("alg1", myCard57);
totalCards.set("alg2", myCard58);
totalCards.set("alg3", myCard59);
totalCards.set("alg4", myCard60);
totalCards.set("alg5", myCard61);
totalCards.set("alg6", myCard62);
totalCards.set("alg7", myCard63);
totalCards.set("alg8", myCard64);
totalCards.set("alg9", myCard65);
totalCards.set("alg10", myCard66);
totalCards.set("alg11", myCard67);
totalCards.set("alg12", myCard68);
totalCards.set("alg13", myCard69);
totalCards.set("alg14", myCard70);
totalCards.set("alg15", myCard71);

//QATAR---------------------------------------------------------------------------------
// Defensas
const myCard72 = new Player("Qatar", "Boualem Khoukhi", 62, 38, 60, 58, "qat1", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_01.jpg", "DEF")
const myCard73 = new Player("Qatar", "Lucas Mendes", 66, 40, 62, 62, "qat2", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard74 = new Player("Qatar", "Sultan Albrake", 70, 42, 62, 64, "qat3", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard75 = new Player("Qatar", "Tarek Salman", 68, 40, 60, 62, "qat4", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard76 = new Player("Qatar", "Homam Ahmed", 76, 50, 66, 72, "qat5", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard77 = new Player("Qatar", "Mohammed Waad", 74, 46, 64, 68, "qat6", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard78 = new Player("Qatar", "Pedro Miguel", 66, 40, 62, 62, "qat7", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_13.jpg", "DEF")

// Mediocampistas
const myCard79 = new Player("Qatar", "Assim Madibo", 72, 54, 74, 74, "qat8", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_03.jpg", "MED")
const myCard80 = new Player("Qatar", "Karim Boudiaf", 70, 55, 72, 74, "qat9", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_04.jpg", "MED")
const myCard81 = new Player("Qatar", "Ahmed Al-Ganehi", 76, 62, 74, 78, "qat10", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_06.jpg", "MED")
const myCard82 = new Player("Qatar", "Abdulaziz Hatem", 72, 58, 74, 76, "qat11", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_07.jpg", "MED")
const myCard83 = new Player("Qatar", "Hassan Al-Haydos", 72, 66, 80, 80, "qat12", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_08.jpg", "MED")

// Delanteros
const myCard84 = new Player("Qatar", "Almoez Ali", 80, 86, 70, 79, "qat13", "../Paginas-de-cartas/Qatar/Imagenes/Players/jugador_02.jpg", "DEL")

totalCards.set("qat1", myCard72);
totalCards.set("qat2", myCard73);
totalCards.set("qat3", myCard74);
totalCards.set("qat4", myCard75);
totalCards.set("qat5", myCard76);
totalCards.set("qat6", myCard77);
totalCards.set("qat7", myCard78);
totalCards.set("qat8", myCard79);
totalCards.set("qat9", myCard80);
totalCards.set("qat10", myCard81);
totalCards.set("qat11", myCard82);
totalCards.set("qat12", myCard83);
totalCards.set("qat13", myCard84);

//EGYPT---------------------------------------------------------------------------------
// Porteros
const myCard85 = new Player("Egypt", "Mohamed Elshenawy", 52, 24, 60, 60, "egy1", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_07.jpg", "POR")

// Defensas
const myCard86 = new Player("Egypt", "Khaled Sobhi", 68, 42, 62, 64, "egy2", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard87 = new Player("Egypt", "Ramy Rabia", 68, 44, 64, 64, "egy3", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard88 = new Player("Egypt", "Mohamed Hamdy", 70, 44, 62, 66, "egy4", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard89 = new Player("Egypt", "Khaled Sobhi", 68, 42, 62, 64, "egy5", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard90 = new Player("Egypt", "Ahmed Fatouh", 76, 44, 66, 72, "egy6", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard91 = new Player("Egypt", "Mohanad Lasheen", 70, 42, 62, 64, "egy7", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_10.jpg", "DEF")

// Delanteros
const myCard92 = new Player("Egypt", "Trezeguet", 80, 78, 76, 82, "egy8", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard93 = new Player("Egypt", "Mohamed Salah", 88, 90, 86, 92, "egy9", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard94 = new Player("Egypt", "Omar Marmoush", 86, 84, 76, 86, "egy10", "../Paginas-de-cartas/Egypt/Imagenes/Players/jugador_05.jpg", "DEL")

totalCards.set("egy1", myCard85);
totalCards.set("egy2", myCard86);
totalCards.set("egy3", myCard87);
totalCards.set("egy4", myCard88);
totalCards.set("egy5", myCard89);
totalCards.set("egy6", myCard90);
totalCards.set("egy7", myCard91);
totalCards.set("egy8", myCard92);
totalCards.set("egy9", myCard93);
totalCards.set("egy10", myCard94);

//SOUTH AFRICA---------------------------------------------------------------------------------
// Porteros
const myCard95 = new Player("South Africa", "Sipho Chaine", 54, 24, 58, 56, "rsa1", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_12.jpg", "POR")
const myCard96 = new Player("South Africa", "Ronwen Williams", 58, 28, 64, 60, "rsa2", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_10.jpg", "POR")

// Defensas
const myCard97 = new Player("South Africa", "Khulumani Ndamane", 74, 44, 62, 66, "rsa3", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard98 = new Player("South Africa", "Khuliso Mudau", 68, 42, 60, 62, "rsa4", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard99 = new Player("South Africa", "Siyabonga Ngezana", 68, 42, 66, 64, "rsa5", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_08.jpg", "DEF")

// Mediocampistas
const myCard100 = new Player("South Africa", "Thalente Mbatha", 74, 60, 74, 76, "rsa6", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_07.jpg", "MED")
const myCard101 = new Player("South Africa", "Sipho Mbule", 72, 62, 76, 76, "rsa7", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_09.jpg", "MED")

// Delanteros
const myCard102 = new Player("South Africa", "Mohau Nkota", 84, 76, 72, 82, "rsa8", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_01.jpg", "DEL")
const myCard103 = new Player("South Africa", "Iqraam Rayners", 79, 78, 66, 76, "rsa9", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard104 = new Player("South Africa", "Oswin Appollis", 82, 76, 72, 80, "rsa10", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard105 = new Player("South Africa", "Samukele Kabini", 76, 74, 64, 72, "rsa11", "../Paginas-de-cartas/South%20Africa/Imagenes/Players/jugador_11.jpg", "DEL")

totalCards.set("rsa1", myCard95);
totalCards.set("rsa2", myCard96);
totalCards.set("rsa3", myCard97);
totalCards.set("rsa4", myCard98);
totalCards.set("rsa5", myCard99);
totalCards.set("rsa6", myCard100);
totalCards.set("rsa7", myCard101);
totalCards.set("rsa8", myCard102);
totalCards.set("rsa9", myCard103);
totalCards.set("rsa10", myCard104);
totalCards.set("rsa11", myCard105);

//ARABIA SAUDI---------------------------------------------------------------------------------
// Porteros
const myCard106 = new Player("Arabia Saudi", "Abdulrahman Alsanbi", 55, 25, 60, 58, "ksa1", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard107 = new Player("Arabia Saudi", "Hassan Altambakti", 68, 42, 62, 64, "ksa2", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard108 = new Player("Arabia Saudi", "Saleh Abu Alshamat", 70, 44, 64, 66, "ksa3", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard109 = new Player("Arabia Saudi", "Ziyad Aljohani", 68, 42, 62, 64, "ksa4", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard110 = new Player("Arabia Saudi", "Abdulrahman Alobud", 66, 40, 60, 62, "ksa5", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard111 = new Player("Arabia Saudi", "Saud Abdulhamid", 78, 46, 66, 72, "ksa6", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard112 = new Player("Arabia Saudi", "Jehad Thikri", 72, 44, 64, 68, "ksa7", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard113 = new Player("Arabia Saudi", "Marwan Alsahafi", 74, 44, 62, 66, "ksa8", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_14.jpg", "DEF")

// Mediocampistas
const myCard114 = new Player("Arabia Saudi", "Musab Aljuwayr", 76, 66, 80, 80, "ksa9", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_16.jpg", "MED")
const myCard115 = new Player("Arabia Saudi", "Abdullah Alkhaibari", 74, 68, 76, 78, "ksa10", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_13.jpg", "MED")

// Delanteros
const myCard116 = new Player("Arabia Saudi", "Salem Aldawsari", 84, 82, 78, 86, "ksa11", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard117 = new Player("Arabia Saudi", "Moteb Alharbi", 82, 78, 72, 82, "ksa12", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard118 = new Player("Arabia Saudi", "Saleh Alshehri", 76, 80, 64, 74, "ksa13", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard119 = new Player("Arabia Saudi", "Nasser Aldawsari", 80, 76, 76, 82, "ksa14", "../Paginas-de-cartas/Arabia%20Saudi/Imagenes/Players/jugador_11.jpg", "DEL")

totalCards.set("ksa1", myCard106);
totalCards.set("ksa2", myCard107);
totalCards.set("ksa3", myCard108);
totalCards.set("ksa4", myCard109);
totalCards.set("ksa5", myCard110);
totalCards.set("ksa6", myCard111);
totalCards.set("ksa7", myCard112);
totalCards.set("ksa8", myCard113);
totalCards.set("ksa9", myCard114);
totalCards.set("ksa10", myCard115);
totalCards.set("ksa11", myCard116);
totalCards.set("ksa12", myCard117);
totalCards.set("ksa13", myCard118);
totalCards.set("ksa14", myCard119);

//ARGENTINA---------------------------------------------------------------------------------

// Porteros
const myCard120 = new Player("Argentina", "Emiliano Martínez", 58, 28, 66, 64, "arg1", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_01.jpg", "POR")

// Defensas
const myCard121 = new Player("Argentina", "Cristian Romero", 74, 48, 68, 72, "arg2", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard122 = new Player("Argentina", "Nicolás Otamendi", 66, 42, 64, 64, "arg3", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard123 = new Player("Argentina", "Nahuel Molina", 82, 55, 70, 78, "arg4", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard124 = new Player("Argentina", "Nicolás Tagliafico", 76, 50, 68, 72, "arg5", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_17.jpg", "DEF")
const myCard125 = new Player("Argentina", "Leonardo Balerdi", 68, 44, 64, 64, "arg6", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_14.jpg", "DEF")

// Mediocampistas
const myCard126 = new Player("Argentina", "Leandro Paredes", 68, 62, 84, 78, "arg7", "../Paginas-de-cartas/Argentina/Imagenes/Players/13_paredes.jpg", "MED")
const myCard127 = new Player("Argentina", "Enzo Fernández", 76, 72, 86, 84, "arg8", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_06.jpg", "MED")
const myCard128 = new Player("Argentina", "Alexis Mac Allister", 77, 74, 84, 83, "arg9", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_07.jpg", "MED")
const myCard129 = new Player("Argentina", "Nico Paz", 78, 74, 82, 86, "arg10", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_08.jpg", "MED")
const myCard130 = new Player("Argentina", "Rodrigo De Paul", 78, 68, 82, 82, "arg11", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_11.jpg", "MED")
const myCard131 = new Player("Argentina", "Exequiel Palacios", 76, 68, 80, 80, "arg12", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_13.jpg", "MED")

// Delanteros
const myCard132 = new Player("Argentina", "Nico González", 84, 80, 74, 82, "arg13", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard133 = new Player("Argentina", "Giuliano Simeone", 80, 76, 74, 80, "arg14", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard134 = new Player("Argentina", "Lautaro Martínez", 85, 88, 74, 84, "arg15", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_04.jpg", "DEL")
const myCard135 = new Player("Argentina", "Franco Mastantuono", 86, 80, 80, 88, "arg16", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard136 = new Player("Argentina", "Julián Álvarez", 84, 86, 78, 86, "arg17", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_09.jpg", "DEL")
const myCard137 = new Player("Argentina", "Lionel Messi", 85, 90, 92, 96, "arg18", "../Paginas-de-cartas/Argentina/Imagenes/Players/jugador_10.jpg", "DEL")

totalCards.set("arg1", myCard120);
totalCards.set("arg2", myCard121);
totalCards.set("arg3", myCard122);
totalCards.set("arg4", myCard123);
totalCards.set("arg5", myCard124);
totalCards.set("arg6", myCard125);
totalCards.set("arg7", myCard126);
totalCards.set("arg8", myCard127);
totalCards.set("arg9", myCard128);
totalCards.set("arg10", myCard129);
totalCards.set("arg11", myCard130);
totalCards.set("arg12", myCard131);
totalCards.set("arg13", myCard132);
totalCards.set("arg14", myCard133);
totalCards.set("arg15", myCard134);
totalCards.set("arg16", myCard135);
totalCards.set("arg17", myCard136);
totalCards.set("arg18", myCard137);

//AUSTRALIA---------------------------------------------------------------------------------
// Porteros
const myCard138 = new Player("Australia", "Mathew Ryan", 56, 26, 66, 60, "aus1", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_12.jpg", "POR")

// Defensas
const myCard139 = new Player("Australia", "Kusini Vengi", 68, 40, 58, 56, "aus2", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_01.jpg", "DEF")
const myCard140 = new Player("Australia", "Jordan Bos", 74, 44, 64, 68, "aus3", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard141 = new Player("Australia", "Alessandro Circati", 70, 40, 62, 60, "aus4", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard142 = new Player("Australia", "Lewis Miller", 76, 46, 64, 70, "aus5", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard143 = new Player("Australia", "Harry Souttar", 60, 42, 58, 58, "aus6", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard144 = new Player("Australia", "Aziz Behich", 74, 46, 64, 70, "aus7", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard145 = new Player("Australia", "Cameron Burgess", 62, 40, 58, 56, "aus8", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard146 = new Player("Australia", "Milos Degenek", 66, 38, 58, 60, "aus9", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_13.jpg", "DEF")

// Mediocampistas
const myCard147 = new Player("Australia", "Jackson Irvine", 70, 64, 76, 74, "aus10", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_09.jpg", "MED")
const myCard148 = new Player("Australia", "Aiden O'Neill", 68, 58, 74, 72, "aus11", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_041.jpg", "MED")

// Delanteros
const myCard149 = new Player("Australia", "Craig Goodwin", 78, 74, 70, 78, "aus12", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard150 = new Player("Australia", "Nestory Irankunda", 84, 72, 68, 80, "aus13", "../Paginas-de-cartas/Australia/Imagenes/Players/jugador_08.jpg", "DEL")

totalCards.set("aus1", myCard138);
totalCards.set("aus2", myCard139);
totalCards.set("aus3", myCard140);
totalCards.set("aus4", myCard141);
totalCards.set("aus5", myCard142);
totalCards.set("aus6", myCard143);
totalCards.set("aus7", myCard144);
totalCards.set("aus8", myCard145);
totalCards.set("aus9", myCard146);
totalCards.set("aus10", myCard147);
totalCards.set("aus11", myCard148);
totalCards.set("aus12", myCard149);
totalCards.set("aus13", myCard150);

//AUSTRIA---------------------------------------------------------------------------------
// Porteros
const myCard151 = new Player("Austria", "Alexander Schlager", 56, 26, 62, 60, "aut1", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_07.jpg", "POR")
const myCard152 = new Player("Austria", "Patrick Pentz", 54, 24, 60, 58, "aut2", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_12.jpg", "POR")

// Defensas
const myCard153 = new Player("Austria", "David Alaba", 68, 46, 78, 74, "aut3", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard154 = new Player("Austria", "Kevin Danso", 72, 44, 64, 66, "aut4", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard155 = new Player("Austria", "Alexander Prass", 76, 50, 68, 74, "aut5", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard156 = new Player("Austria", "Philipp Lienhart", 66, 40, 60, 62, "aut6", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard157 = new Player("Austria", "Stefan Posch", 74, 46, 66, 70, "aut7", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_13.jpg", "DEF")

// Mediocampistas
const myCard158 = new Player("Austria", "Marcel Sabitzer", 78, 74, 82, 82, "aut8", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_01.jpg", "MED")
const myCard159 = new Player("Austria", "Christoph Baumgartner", 76, 76, 80, 82, "aut9", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_02.jpg", "MED")
const myCard160 = new Player("Austria", "Konrad Laimer", 82, 64, 78, 80, "aut10", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_10.jpg", "MED")
const myCard161 = new Player("Austria", "Xaver Schlager", 74, 60, 78, 76, "aut11", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_11.jpg", "MED")
const myCard162 = new Player("Austria", "Nicolas Seiwald", 72, 56, 78, 74, "aut12", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_14.jpg", "MED")
const myCard163 = new Player("Austria", "Romano Schmid", 76, 70, 76, 78, "aut13", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_15.jpg", "MED")

// Delanteros
const myCard164 = new Player("Austria", "Michael Gregoritsch", 70, 78, 66, 72, "aut14", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard165 = new Player("Austria", "Patrick Wimmer", 80, 76, 74, 80, "aut15", "../Paginas-de-cartas/Austria/Imagenes/Players/jugador_16.jpg", "DEL")

totalCards.set("aut1", myCard151);
totalCards.set("aut2", myCard152);
totalCards.set("aut3", myCard153);
totalCards.set("aut4", myCard154);
totalCards.set("aut5", myCard155);
totalCards.set("aut6", myCard156);
totalCards.set("aut7", myCard157);
totalCards.set("aut8", myCard158);
totalCards.set("aut9", myCard159);
totalCards.set("aut10", myCard160);
totalCards.set("aut11", myCard161);
totalCards.set("aut12", myCard162);
totalCards.set("aut13", myCard163);
totalCards.set("aut14", myCard164);
totalCards.set("aut15", myCard165);

//BELGICA---------------------------------------------------------------------------------
// Defensas
const myCard166 = new Player("Belgica", "Brandon Mechele", 62, 40, 62, 60, "bel1", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_01.jpg", "DEF")
const myCard167 = new Player("Belgica", "Arthur Theate", 72, 44, 64, 68, "bel2", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard168 = new Player("Belgica", "Zeno Debast", 70, 42, 66, 68, "bel3", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard169 = new Player("Belgica", "Thomas Meunier", 72, 48, 68, 70, "bel4", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard170 = new Player("Belgica", "Timothy Castagne", 78, 50, 68, 74, "bel5", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard171 = new Player("Belgica", "Maxim De Cuyper", 76, 46, 66, 72, "bel6", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_12.jpg", "DEF")

// Mediocampistas
const myCard172 = new Player("Belgica", "Hans Vanaken", 72, 76, 82, 82, "bel7", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_02.jpg", "MED")
const myCard173 = new Player("Belgica", "Youri Tielemans", 76, 74, 84, 84, "bel8", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_05.jpg", "MED")
const myCard174 = new Player("Belgica", "Amadou Onana", 78, 66, 76, 78, "bel9", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_07.jpg", "MED")
const myCard175 = new Player("Belgica", "Alexis Saelemaekers", 80, 72, 76, 80, "bel10", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_08.jpg", "MED")
const myCard176 = new Player("Belgica", "Nicolas Raskin", 74, 64, 76, 76, "bel11", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_15.jpg", "MED")
const myCard177 = new Player("Belgica", "Kevin De Bruyne", 80, 82, 94, 92, "bel12", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_16.jpg", "MED")

// Delanteros
const myCard178 = new Player("Belgica", "Romelu Lukaku", 76, 88, 72, 80, "bel13", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard179 = new Player("Belgica", "Jeremy Doku", 90, 80, 72, 90, "bel14", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard180 = new Player("Belgica", "Loïs Openda", 86, 84, 70, 82, "bel15", "../Paginas-de-cartas/Belgica/Imagenes/Players/jugador_14.jpg", "DEL")

totalCards.set("bel1", myCard166);
totalCards.set("bel2", myCard167);
totalCards.set("bel3", myCard168);
totalCards.set("bel4", myCard169);
totalCards.set("bel5", myCard170);
totalCards.set("bel6", myCard171);
totalCards.set("bel7", myCard172);
totalCards.set("bel8", myCard173);
totalCards.set("bel9", myCard174);
totalCards.set("bel10", myCard175);
totalCards.set("bel11", myCard176);
totalCards.set("bel12", myCard177);
totalCards.set("bel13", myCard178);
totalCards.set("bel14", myCard179);
totalCards.set("bel15", myCard180);

//BOSNIA Y HERZEGOVINA---------------------------------------------------------------------------------
// Porteros
const myCard181 = new Player("Bosnia y Herzegovina", "Nikola Vasilj", 55, 26, 60, 58, "bih1", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_11.jpg", "POR")

// Defensas
const myCard182 = new Player("Bosnia y Herzegovina", "Amar Memić", 74, 46, 64, 70, "bih2", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_01.jpg", "DEF")
const myCard183 = new Player("Bosnia y Herzegovina", "Tarik Muharemović", 62, 38, 58, 58, "bih3", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard184 = new Player("Bosnia y Herzegovina", "Sead Kolašinac", 68, 42, 62, 66, "bih4", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard185 = new Player("Bosnia y Herzegovina", "Ivan Bašić", 66, 40, 60, 62, "bih5", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_09.jpg", "DEF")

// Mediocampistas
const myCard186 = new Player("Bosnia y Herzegovina", "Amir Hadžiahmetović", 68, 58, 76, 74, "bih6", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_02.jpg", "MED")
const myCard187 = new Player("Bosnia y Herzegovina", "Benjamin Tahirović", 66, 56, 74, 72, "bih7", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_03.jpg", "MED")
const myCard188 = new Player("Bosnia y Herzegovina", "Ivan Šunjić", 64, 54, 76, 72, "bih8", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_08.jpg", "MED")

// Delanteros
const myCard189 = new Player("Bosnia y Herzegovina", "Edin Džeko", 70, 86, 74, 80, "bih9", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard190 = new Player("Bosnia y Herzegovina", "Nihad Mujakić", 76, 74, 66, 74, "bih10", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard191 = new Player("Bosnia y Herzegovina", "Samed Baždar", 78, 76, 66, 76, "bih11", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard192 = new Player("Bosnia y Herzegovina", "Haris Tabaković", 72, 80, 64, 72, "bih12", "../Paginas-de-cartas/BosniaHerzegovina/Imagenes/Players/jugador_13.jpg", "DEL")

totalCards.set("bih1", myCard181);
totalCards.set("bih2", myCard182);
totalCards.set("bih3", myCard183);
totalCards.set("bih4", myCard184);
totalCards.set("bih5", myCard185);
totalCards.set("bih6", myCard186);
totalCards.set("bih7", myCard187);
totalCards.set("bih8", myCard188);
totalCards.set("bih9", myCard189);
totalCards.set("bih10", myCard190);
totalCards.set("bih11", myCard191);
totalCards.set("bih12", myCard192);

//BRAZIL---------------------------------------------------------------------------------
// Porteros
const myCard193 = new Player("Brazil", "Alisson", 60, 30, 68, 66, "bra1", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_01.jpg", "POR")
const myCard194 = new Player("Brazil", "Bento", 58, 28, 64, 60, "bra2", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_17.jpg", "POR")

// Defensas
const myCard195 = new Player("Brazil", "Marquinhos", 70, 46, 72, 74, "bra3", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard196 = new Player("Brazil", "Wesley", 78, 48, 66, 74, "bra4", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard197 = new Player("Brazil", "Gabriel Magalhães", 72, 46, 64, 68, "bra5", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard198 = new Player("Brazil", "Danilo", 76, 50, 72, 76, "bra6", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard199 = new Player("Brazil", "Éder Militão", 74, 44, 66, 70, "bra7", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_09.jpg", "DEF")

// Mediocampistas
const myCard200 = new Player("Brazil", "Lucas Paquetá", 80, 78, 84, 86, "bra8", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_07.jpg", "MED")
const myCard201 = new Player("Brazil", "Casemiro", 66, 60, 80, 76, "bra9", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_08.jpg", "MED")
const myCard202 = new Player("Brazil", "Bruno Guimarães", 78, 72, 84, 84, "bra10", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_16.jpg", "MED")

// Delanteros
const myCard203 = new Player("Brazil", "Luiz Henrique", 82, 78, 74, 82, "bra11", "../Paginas-de-cartas/Brazil/Imagenes/Players/11_luiz_henrique.jpg", "DEL")
const myCard204 = new Player("Brazil", "Gabriel Martinelli", 88, 80, 76, 86, "bra12", "../Paginas-de-cartas/Brazil/Imagenes/Players/13_martinelli.jpg", "DEL")
const myCard205 = new Player("Brazil", "Vinícius Júnior", 96, 88, 80, 96, "bra13", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard206 = new Player("Brazil", "Raphinha", 86, 84, 80, 88, "bra14", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard207 = new Player("Brazil", "Estêvão", 86, 76, 76, 88, "bra15", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard208 = new Player("Brazil", "Matheus Cunha", 82, 82, 74, 82, "bra16", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard209 = new Player("Brazil", "Rodrygo", 90, 84, 80, 90, "bra17", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard210 = new Player("Brazil", "João Pedro", 80, 82, 72, 80, "bra18", "../Paginas-de-cartas/Brazil/Imagenes/Players/jugador_15.jpg", "DEL")

totalCards.set("bra1", myCard193);
totalCards.set("bra2", myCard194);
totalCards.set("bra3", myCard195);
totalCards.set("bra4", myCard196);
totalCards.set("bra5", myCard197);
totalCards.set("bra6", myCard198);
totalCards.set("bra7", myCard199);
totalCards.set("bra8", myCard200);
totalCards.set("bra9", myCard201);
totalCards.set("bra10", myCard202);
totalCards.set("bra11", myCard203);
totalCards.set("bra12", myCard204);
totalCards.set("bra13", myCard205);
totalCards.set("bra14", myCard206);
totalCards.set("bra15", myCard207);
totalCards.set("bra16", myCard208);
totalCards.set("bra17", myCard209);
totalCards.set("bra18", myCard210);

//CABO VERDE---------------------------------------------------------------------------------
// Porteros
const myCard227 = new Player("Cabo Verde", "Vozinha", 54, 24, 58, 56, "cpv1", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_07.jpg", "POR")

// Defensas
const myCard228 = new Player("Cabo Verde", "Steven Moreira", 66, 40, 58, 60, "cpv2", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard229 = new Player("Cabo Verde", "Dinev", 68, 42, 60, 62, "cpv3", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard230 = new Player("Cabo Verde", "Pico", 64, 38, 56, 58, "cpv4", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard231 = new Player("Cabo Verde", "Wagner Pina", 74, 46, 64, 70, "cpv5", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard232 = new Player("Cabo Verde", "Dailon Livramento", 76, 44, 62, 72, "cpv6", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard233 = new Player("Cabo Verde", "Logan Costa", 70, 42, 58, 66, "cpv7", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_13.jpg", "DEF")
const myCard234 = new Player("Cabo Verde", "Yannick Semedo", 68, 40, 56, 62, "cpv8", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_15.jpg", "DEF")

// Mediocampistas
const myCard235 = new Player("Cabo Verde", "Willy Semedo", 70, 58, 72, 72, "cpv9", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_01.jpg", "MED")
const myCard236 = new Player("Cabo Verde", "Deroy Duarte", 72, 60, 74, 74, "cpv10", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_10.jpg", "MED")
const myCard237 = new Player("Cabo Verde", "Patrick Andrade", 68, 56, 70, 70, "cpv11", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_11.jpg", "MED")

// Delanteros
const myCard238 = new Player("Cabo Verde", "Ryan Mendes", 78, 78, 72, 78, "cpv12", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard239 = new Player("Cabo Verde", "Jovane Cabral", 84, 78, 72, 84, "cpv13", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard240 = new Player("Cabo Verde", "João Paulo", 72, 74, 62, 70, "cpv14", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_16.jpg", "DEL")
const myCard241 = new Player("Cabo Verde", "Bebé", 82, 80, 74, 82, "cpv15", "../Paginas-de-cartas/CaboVerde/Imagenes/Players/jugador_17.jpg", "DEL")

totalCards.set("cpv1", myCard227);
totalCards.set("cpv2", myCard228);
totalCards.set("cpv3", myCard229);
totalCards.set("cpv4", myCard230);
totalCards.set("cpv5", myCard231);
totalCards.set("cpv6", myCard232);
totalCards.set("cpv7", myCard233);
totalCards.set("cpv8", myCard234);
totalCards.set("cpv9", myCard235);
totalCards.set("cpv10", myCard236);
totalCards.set("cpv11", myCard237);
totalCards.set("cpv12", myCard238);
totalCards.set("cpv13", myCard239);
totalCards.set("cpv14", myCard240);
totalCards.set("cpv15", myCard241);

//CANADÁ---------------------------------------------------------------------------------
// Porteros
const myCard242 = new Player("Canadá", "Dayne St. Clair", 52, 24, 58, 56, "can1", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_08.jpg", "POR")

// Defensas
const myCard243 = new Player("Canadá", "Moïse Bombito", 72, 42, 60, 62, "can2", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard244 = new Player("Canadá", "Derek Cornelius", 68, 40, 58, 60, "can3", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard245 = new Player("Canadá", "Kamal Miller", 66, 40, 60, 62, "can4", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard246 = new Player("Canadá", "Samuel Adekugbe", 76, 46, 64, 68, "can5", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard247 = new Player("Canadá", "Alphonso Davies", 96, 60, 72, 88, "can6", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_02.jpg", "DEF")

// Mediocampistas
const myCard248 = new Player("Canadá", "Ismaël Koné", 78, 70, 78, 80, "can7", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_05.jpg", "MED")
const myCard249 = new Player("Canadá", "Stephen Eustáquio", 76, 68, 82, 80, "can8", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_07.jpg", "MED")
const myCard250 = new Player("Canadá", "Mathieu Choinière", 74, 62, 74, 76, "can9", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_11.jpg", "MED")
const myCard251 = new Player("Canadá", "Jonathan Osorio", 74, 66, 78, 78, "can10", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_13.jpg", "MED")

// Delanteros
const myCard252 = new Player("Canadá", "Cyle Larin", 80, 82, 66, 76, "can11", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_04.jpg", "DEL")
const myCard253 = new Player("Canadá", "Tajon Buchanan", 86, 78, 72, 82, "can12", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_09.jpg", "DEL")
const myCard254 = new Player("Canadá", "Jonathan David", 84, 88, 74, 82, "can13", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard255 = new Player("Canadá", "Liam Millar", 80, 74, 70, 78, "can14", "../Paginas-de-cartas/Canada/Imagenes/Players/jugador_15.jpg", "DEL")

totalCards.set("can1", myCard242);
totalCards.set("can2", myCard243);
totalCards.set("can3", myCard244);
totalCards.set("can4", myCard245);
totalCards.set("can5", myCard246);
totalCards.set("can6", myCard247);
totalCards.set("can7", myCard248);
totalCards.set("can8", myCard249);
totalCards.set("can9", myCard250);
totalCards.set("can10", myCard251);
totalCards.set("can11", myCard252);
totalCards.set("can12", myCard253);
totalCards.set("can13", myCard254);
totalCards.set("can14", myCard255);


//CONGO---------------------------------------------------------------------------------
// Porteros
const myCard256 = new Player("Congo", "Lionel Mpasi", 54, 24, 58, 56, "cod1", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_10.jpg", "POR")

// Defensas
const myCard257 = new Player("Congo", "Aaron Wan-Bissaka", 76, 44, 62, 72, "cod2", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard258 = new Player("Congo", "Arthur Masuaku", 78, 50, 68, 74, "cod3", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard259 = new Player("Congo", "Chancel Mbemba", 72, 46, 66, 68, "cod4", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard260 = new Player("Congo", "Axel Tuanzebe", 70, 42, 60, 64, "cod5", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard261 = new Player("Congo", "Joris Kayembe", 74, 44, 62, 66, "cod6", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_06.jpg", "DEF")

// Mediocampistas
const myCard262 = new Player("Congo", "Charles Pickel", 70, 56, 72, 70, "cod7", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_09.jpg", "MED")
const myCard263 = new Player("Congo", "Edo Kavembe", 68, 54, 74, 70, "cod8", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_14.jpg", "MED")
const myCard264 = new Player("Congo", "Brian Cipenga", 78, 62, 70, 76, "cod9", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_12.jpg", "MED")

// Delanteros
const myCard265 = new Player("Congo", "Nathanaël Mbuku", 84, 74, 68, 80, "cod10", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard266 = new Player("Congo", "Cédric Bakambu", 76, 80, 66, 74, "cod11", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard267 = new Player("Congo", "Fiston Mayele", 80, 80, 66, 76, "cod12", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard268 = new Player("Congo", "Ngal'avel Mukau", 82, 72, 68, 80, "cod13", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard269 = new Player("Congo", "Yoane Wissa", 84, 84, 72, 82, "cod14", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard270 = new Player("Congo", "Meschack Elia", 82, 76, 70, 82, "cod15", "../Paginas-de-cartas/Congo/Imagenes/Players/jugador_15.jpg", "DEL")

totalCards.set("cod1", myCard256);
totalCards.set("cod2", myCard257);
totalCards.set("cod3", myCard258);
totalCards.set("cod4", myCard259);
totalCards.set("cod5", myCard260);
totalCards.set("cod6", myCard261);
totalCards.set("cod7", myCard262);
totalCards.set("cod8", myCard263);
totalCards.set("cod9", myCard264);
totalCards.set("cod10", myCard265);
totalCards.set("cod11", myCard266);
totalCards.set("cod12", myCard267);
totalCards.set("cod13", myCard268);
totalCards.set("cod14", myCard269);
totalCards.set("cod15", myCard270);

//COSTA DE MARFIL---------------------------------------------------------------------------------
// Porteros
const myCard271 = new Player("Costa de Marfil", "Yahia Fofana", 56, 26, 62, 60, "civ1", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_05.jpg", "POR")

// Defensas
const myCard272 = new Player("Costa de Marfil", "Emmanuel Agbadou", 74, 46, 62, 66, "civ2", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard273 = new Player("Costa de Marfil", "Yan Diomande", 76, 44, 60, 68, "civ3", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard274 = new Player("Costa de Marfil", "Evan Ndicka", 72, 44, 62, 64, "civ4", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard275 = new Player("Costa de Marfil", "Willy Boly", 66, 40, 58, 60, "civ5", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard276 = new Player("Costa de Marfil", "Odilon Kossounou", 74, 46, 62, 66, "civ6", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_13.jpg", "DEF")
const myCard277 = new Player("Costa de Marfil", "Ousmane Diomande", 70, 42, 58, 62, "civ7", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard278 = new Player("Costa de Marfil", "Wilfried Singo", 82, 50, 66, 76, "civ8", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard279 = new Player("Costa de Marfil", "Ghislain Konan", 76, 48, 64, 70, "civ9", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_16.jpg", "DEF")

// Mediocampistas
const myCard280 = new Player("Costa de Marfil", "Amad Diallo", 84, 76, 76, 86, "civ10", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_03.jpg", "MED")
const myCard281 = new Player("Costa de Marfil", "Seko Fofana", 78, 72, 80, 80, "civ11", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_09.jpg", "MED")

// Delanteros
const myCard282 = new Player("Costa de Marfil", "Sébastien Haller", 76, 84, 68, 76, "civ12", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard283 = new Player("Costa de Marfil", "Simon Adingra", 86, 80, 74, 86, "civ13", "../Paginas-de-cartas/Costa-de-Marfil/Imagenes/Players/jugador_08.jpg", "DEL")

totalCards.set("civ1", myCard271);
totalCards.set("civ2", myCard272);
totalCards.set("civ3", myCard273);
totalCards.set("civ4", myCard274);
totalCards.set("civ5", myCard275);
totalCards.set("civ6", myCard276);
totalCards.set("civ7", myCard277);
totalCards.set("civ8", myCard278);
totalCards.set("civ9", myCard279);
totalCards.set("civ10", myCard280);
totalCards.set("civ11", myCard281);
totalCards.set("civ12", myCard282);
totalCards.set("civ13", myCard283);

//CROACIA---------------------------------------------------------------------------------
// Porteros
const myCard284 = new Player("Croacia", "Dominik Livaković", 58, 28, 66, 64, "cro1", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard285 = new Player("Croacia", "Joško Gvardiol", 76, 50, 74, 76, "cro2", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_18.jpg", "DEF")
const myCard286 = new Player("Croacia", "Duje Čaleta-Car", 66, 42, 60, 62, "cro3", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_13.jpg", "DEF")
const myCard287 = new Player("Croacia", "Josip Stanišić", 76, 46, 66, 70, "cro4", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard288 = new Player("Croacia", "Luka Vušković", 68, 44, 60, 62, "cro5", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard289 = new Player("Croacia", "Josip Šutalo", 70, 44, 64, 66, "cro6", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_16.jpg", "DEF")

// Mediocampistas
const myCard290 = new Player("Croacia", "Mateo Kovačić", 76, 70, 84, 86, "cro7", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_02.jpg", "MED")
const myCard291 = new Player("Croacia", "Mario Pašalić", 74, 70, 78, 78, "cro8", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_07.jpg", "MED")
const myCard292 = new Player("Croacia", "Petar Sučić", 76, 68, 78, 80, "cro9", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_08.jpg", "MED")
const myCard293 = new Player("Croacia", "Marco Pašalić", 70, 62, 72, 72, "cro10", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_09.jpg", "MED")
const myCard294 = new Player("Croacia", "Luka Modrić", 74, 74, 92, 92, "cro11", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_10.jpg", "MED")
const myCard295 = new Player("Croacia", "Kristijan Jakić", 70, 58, 74, 72, "cro12", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_12.jpg", "MED")
const myCard296 = new Player("Croacia", "Lovro Majer", 76, 72, 80, 82, "cro13", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_17.jpg", "MED")
const myCard301 = new Player("Croacia", "Martin Baturina", 74, 68, 78, 80, "cro14", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_19.jpg", "MED")

// Delanteros
const myCard297 = new Player("Croacia", "Andrej Kramarić", 80, 84, 76, 82, "cro15", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard298 = new Player("Croacia", "Franjo Ivanović", 76, 78, 66, 76, "cro16", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard299 = new Player("Croacia", "Ante Budimir", 68, 80, 62, 68, "cro17", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard300 = new Player("Croacia", "Ivan Perišić", 78, 80, 78, 84, "cro18", "../Paginas-de-cartas/Croacia/Imagenes/Players/jugador_11.jpg", "DEL")

totalCards.set("cro1", myCard284);
totalCards.set("cro2", myCard285);
totalCards.set("cro3", myCard286);
totalCards.set("cro4", myCard287);
totalCards.set("cro5", myCard288);
totalCards.set("cro6", myCard289);
totalCards.set("cro7", myCard290);
totalCards.set("cro8", myCard291);
totalCards.set("cro9", myCard292);
totalCards.set("cro10", myCard293);
totalCards.set("cro11", myCard294);
totalCards.set("cro12", myCard295);
totalCards.set("cro13", myCard296);
totalCards.set("cro14", myCard301);
totalCards.set("cro15", myCard297);
totalCards.set("cro16", myCard298);
totalCards.set("cro17", myCard299);
totalCards.set("cro18", myCard300);

//CURAZAO---------------------------------------------------------------------------------
// Porteros
const myCard313 = new Player("Curazao", "Eloy Room", 55, 25, 60, 58, "cuw1", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_05.jpg", "POR")

// Defensas
const myCard314 = new Player("Curazao", "Sherel Floranus", 72, 44, 64, 66, "cuw2", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard315 = new Player("Curazao", "Shurandy Sambo", 74, 46, 64, 68, "cuw3", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard316 = new Player("Curazao", "Armando Obispo", 66, 38, 60, 58, "cuw4", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard317 = new Player("Curazao", "Joshua Brenet", 72, 48, 66, 66, "cuw5", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_11.jpg", "DEF")

// Mediocampistas
const myCard318 = new Player("Curazao", "Juninho Bacuna", 76, 70, 80, 80, "cuw6", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_09.jpg", "MED")
const myCard319 = new Player("Curazao", "Godfried Roemeratoe", 68, 58, 72, 70, "cuw7", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_15.jpg", "MED")
const myCard320 = new Player("Curazao", "Juriën Gaari", 66, 56, 68, 68, "cuw8", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_06.jpg", "MED") // ⚠️ posición sin confirmar
const myCard321 = new Player("Curazao", "Roshon van Eijma", 64, 54, 66, 66, "cuw9", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_12.jpg", "MED") // ⚠️ posición sin confirmar
const myCard322 = new Player("Curazao", "Kenji Gorré", 68, 60, 70, 70, "cuw10", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_17.jpg", "MED") // ⚠️ posición sin confirmar

// Delanteros
const myCard323 = new Player("Curazao", "Jürgen Locadia", 78, 78, 68, 76, "cuw11", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard324 = new Player("Curazao", "Gervane Kastaneer", 74, 74, 66, 72, "cuw12", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_04.jpg", "DEL")
const myCard325 = new Player("Curazao", "Sontje Hansen", 76, 72, 70, 76, "cuw13", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard326 = new Player("Curazao", "Jeremy Antonisse", 72, 70, 68, 72, "cuw14", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_14.jpg", "DEL") // ⚠️ posición sin confirmar
const myCard327 = new Player("Curazao", "Jearl Margaritha", 74, 74, 66, 74, "cuw15", "../Paginas-de-cartas/Curazao/Imagenes/Players/jugador_16.jpg", "DEL")

totalCards.set("cuw1", myCard313);
totalCards.set("cuw2", myCard314);
totalCards.set("cuw3", myCard315);
totalCards.set("cuw4", myCard316);
totalCards.set("cuw5", myCard317);
totalCards.set("cuw6", myCard318);
totalCards.set("cuw7", myCard319);
totalCards.set("cuw8", myCard320);
totalCards.set("cuw9", myCard321);
totalCards.set("cuw10", myCard322);
totalCards.set("cuw11", myCard323);
totalCards.set("cuw12", myCard324);
totalCards.set("cuw13", myCard325);
totalCards.set("cuw14", myCard326);
totalCards.set("cuw15", myCard327);

//ECUADOR---------------------------------------------------------------------------------
// Porteros
const myCard328 = new Player("Ecuador", "Hernán Galíndez", 55, 25, 62, 60, "ecu1", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_04.jpg", "POR")
const myCard329 = new Player("Ecuador", "Gonzalo Valle", 52, 24, 58, 56, "ecu2", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_45.jpg", "POR")

// Defensas
const myCard330 = new Player("Ecuador", "Piero Hincapié", 74, 46, 66, 70, "ecu3", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_17.jpg", "DEF")
const myCard331 = new Player("Ecuador", "Willian Pacho", 72, 44, 64, 66, "ecu4", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard332 = new Player("Ecuador", "Pervis Estupiñán", 82, 54, 70, 78, "ecu5", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard333 = new Player("Ecuador", "Ángelo Preciado", 78, 50, 68, 74, "ecu6", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_18.jpg", "DEF")
const myCard334 = new Player("Ecuador", "Joel Ordóñez", 70, 42, 64, 66, "ecu7", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_13.jpg", "DEF")

// Mediocampistas
const myCard335 = new Player("Ecuador", "Moisés Caicedo", 78, 68, 84, 84, "ecu8", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_12.jpg", "MED")
const myCard336 = new Player("Ecuador", "Alan Franco", 70, 58, 76, 74, "ecu9", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_10.jpg", "MED")
const myCard337 = new Player("Ecuador", "Pedro Vite", 68, 56, 72, 72, "ecu10", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_08.jpg", "MED")
const myCard338 = new Player("Ecuador", "Kendry Páez", 76, 66, 78, 80, "ecu11", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_09.jpg", "MED")
const myCard339 = new Player("Ecuador", "Alan Minda", 76, 70, 76, 78, "ecu12", "../Paginas-de-cartas/Ecuador/Imagenes/Players/07_minda.jpg", "MED")

// Delanteros
const myCard340 = new Player("Ecuador", "Enner Valencia", 76, 86, 72, 80, "ecu13", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard341 = new Player("Ecuador", "Kevin Rodríguez", 82, 80, 68, 78, "ecu14", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard342 = new Player("Ecuador", "Leonardo Campana", 74, 78, 66, 74, "ecu15", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard343 = new Player("Ecuador", "Gonzalo Plata", 84, 78, 74, 84, "ecu16", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard344 = new Player("Ecuador", "Nilson Angulo", 82, 74, 72, 80, "ecu17", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard345 = new Player("Ecuador", "John Yeboah", 76, 76, 66, 74, "ecu18", "../Paginas-de-cartas/Ecuador/Imagenes/Players/jugador_14.jpg", "DEL")

totalCards.set("ecu1", myCard328);
totalCards.set("ecu2", myCard329);
totalCards.set("ecu3", myCard330);
totalCards.set("ecu4", myCard331);
totalCards.set("ecu5", myCard332);
totalCards.set("ecu6", myCard333);
totalCards.set("ecu7", myCard334);
totalCards.set("ecu8", myCard335);
totalCards.set("ecu9", myCard336);
totalCards.set("ecu10", myCard337);
totalCards.set("ecu11", myCard338);
totalCards.set("ecu12", myCard339);
totalCards.set("ecu13", myCard340);
totalCards.set("ecu14", myCard341);
totalCards.set("ecu15", myCard342);
totalCards.set("ecu16", myCard343);
totalCards.set("ecu17", myCard344);
totalCards.set("ecu18", myCard345);

//ESPAÑA---------------------------------------------------------------------------------
// Porteros
const myCard346 = new Player("España", "Unai Simón", 58, 28, 64, 62, "esp1", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard347 = new Player("España", "Dani Carvajal", 78, 50, 72, 76, "esp2", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard348 = new Player("España", "Marc Cucurella", 78, 52, 74, 78, "esp3", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard349 = new Player("España", "Aymeric Laporte", 68, 44, 72, 70, "esp4", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_18.jpg", "DEF")
const myCard350 = new Player("España", "Robin Le Normand", 70, 44, 66, 66, "esp5", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_19.jpg", "DEF")
const myCard351 = new Player("España", "Pedro Porro", 78, 58, 72, 76, "esp6", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard352 = new Player("España", "Dean Huijsen", 68, 42, 66, 64, "esp7", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_17.jpg", "DEF")

// Mediocampistas
const myCard353 = new Player("España", "Rodri", 74, 72, 90, 84, "esp8", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_11.jpg", "MED")
const myCard354 = new Player("España", "Pedri", 78, 78, 90, 90, "esp9", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_09.jpg", "MED")
const myCard355 = new Player("España", "Fabián Ruiz", 76, 74, 84, 84, "esp10", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_08.jpg", "MED")
const myCard356 = new Player("España", "Martín Zubimendi", 72, 64, 84, 78, "esp11", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_14.jpg", "MED")
const myCard357 = new Player("España", "Mikel Merino", 74, 72, 80, 80, "esp12", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_07.jpg", "MED")
const myCard358 = new Player("España", "Dani Olmo", 82, 82, 84, 88, "esp13", "../Paginas-de-cartas/Espana/Imagenes/Players/07_olmo.jpg", "MED")

// Delanteros
const myCard359 = new Player("España", "Álvaro Morata", 76, 84, 72, 78, "esp14", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard360 = new Player("España", "Mikel Oyarzabal", 78, 80, 76, 80, "esp15", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard361 = new Player("España", "Nico Williams", 92, 84, 76, 90, "esp16", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard362 = new Player("España", "Lamine Yamal", 88, 86, 86, 94, "esp17", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard363 = new Player("España", "Ferran Torres", 84, 82, 76, 84, "esp18", "../Paginas-de-cartas/Espana/Imagenes/Players/jugador_02.jpg", "DEL")

totalCards.set("esp1", myCard346);
totalCards.set("esp2", myCard347);
totalCards.set("esp3", myCard348);
totalCards.set("esp4", myCard349);
totalCards.set("esp5", myCard350);
totalCards.set("esp6", myCard351);
totalCards.set("esp7", myCard352);
totalCards.set("esp8", myCard353);
totalCards.set("esp9", myCard354);
totalCards.set("esp10", myCard355);
totalCards.set("esp11", myCard356);
totalCards.set("esp12", myCard357);
totalCards.set("esp13", myCard358);
totalCards.set("esp14", myCard359);
totalCards.set("esp15", myCard360);
totalCards.set("esp16", myCard361);
totalCards.set("esp17", myCard362);
totalCards.set("esp18", myCard363);

//FRANCIA---------------------------------------------------------------------------------
// Porteros
const myCard369 = new Player("Francia", "Mike Maignan", 60, 30, 68, 66, "fra1", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard370 = new Player("Francia", "Dayot Upamecano", 74, 44, 66, 78, "fra2", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard371 = new Player("Francia", "Ibrahima Konaté", 74, 46, 66, 68, "fra3", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard372 = new Player("Francia", "Jules Koundé", 76, 48, 70, 72, "fra4", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_18.jpg", "DEF")
const myCard373 = new Player("Francia", "Théo Hernández", 88, 60, 72, 84, "fra5", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_20.jpg", "DEF")
const myCard374 = new Player("Francia", "Lucas Digne", 76, 50, 70, 76, "fra6", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard375 = new Player("Francia", "William Saliba", 72, 44, 68, 68, "fra7", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_19.jpg", "DEF")

// Mediocampistas
const myCard376 = new Player("Francia", "Aurélien Tchouaméni", 74, 64, 82, 78, "fra8", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_15.jpg", "MED")
const myCard377 = new Player("Francia", "Eduardo Camavinga", 80, 70, 82, 84, "fra9", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_08.jpg", "MED")
const myCard378 = new Player("Francia", "Adrien Rabiot", 76, 70, 80, 80, "fra10", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_07.jpg", "MED")
const myCard379 = new Player("Francia", "Manu Koné", 76, 62, 76, 78, "fra11", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_13.jpg", "MED")
const myCard380 = new Player("Francia", "Michael Olise", 82, 72, 78, 82, "fra12", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_09.jpg", "MED")

// Delanteros
const myCard381 = new Player("Francia", "Kylian Mbappé", 97, 92, 84, 96, "fra13", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard382 = new Player("Francia", "Ousmane Dembélé", 92, 84, 80, 92, "fra14", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard383 = new Player("Francia", "Bradley Barcola", 86, 72, 70, 80, "fra15", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard384 = new Player("Francia", "Kingsley Coman", 88, 74, 72, 82, "fra16", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard385 = new Player("Francia", "Désiré Doué", 84, 72, 74, 82, "fra17", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_04 (2).jpg", "DEL")
const myCard386 = new Player("Francia", "Hugo Ekitiké", 84, 76, 68, 79, "fra18", "../Paginas-de-cartas/Francia/Imagenes/Players/jugador_02.jpg", "DEL")

totalCards.set("fra1", myCard369);
totalCards.set("fra2", myCard370);
totalCards.set("fra3", myCard371);
totalCards.set("fra4", myCard372);
totalCards.set("fra5", myCard373);
totalCards.set("fra6", myCard374);
totalCards.set("fra7", myCard375);
totalCards.set("fra8", myCard376);
totalCards.set("fra9", myCard377);
totalCards.set("fra10", myCard378);
totalCards.set("fra11", myCard379);
totalCards.set("fra12", myCard380);
totalCards.set("fra13", myCard381);
totalCards.set("fra14", myCard382);
totalCards.set("fra15", myCard383);
totalCards.set("fra16", myCard384);
totalCards.set("fra17", myCard385);
totalCards.set("fra18", myCard386);

//GHANA---------------------------------------------------------------------------------
// Defensas
const myCard390 = new Player("Ghana", "Iñaki Williams", 90, 82, 70, 84, "gha1", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard391 = new Player("Ghana", "Alexander Djiku", 68, 42, 62, 64, "gha2", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard392 = new Player("Ghana", "Abdul Issahaku Fatawu", 84, 76, 76, 84, "gha3", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard393 = new Player("Ghana", "Alidu Seidu", 78, 50, 68, 74, "gha4", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard394 = new Player("Ghana", "Tariq Lamptey", 82, 50, 66, 78, "gha5", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_06.jpg", "DEF")

// Mediocampistas
const myCard395 = new Player("Ghana", "Salis Abdul Samed", 70, 56, 76, 74, "gha6", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_07.jpg", "MED")
const myCard396 = new Player("Ghana", "Thomas Partey", 74, 64, 80, 78, "gha7", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_08.jpg", "MED")
const myCard397 = new Player("Ghana", "Osman Bukari", 82, 66, 64, 76, "gha8", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_10.jpg", "MED")
const myCard398 = new Player("Ghana", "Kamaldeen Sulemana", 86, 68, 66, 80, "gha9", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_11.jpg", "MED")
const myCard399 = new Player("Ghana", "Mohammed Salisu", 72, 42, 62, 76, "gha10", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_13.jpg", "MED")

// Delanteros
const myCard400 = new Player("Ghana", "Caleb Virenkyi", 80, 66, 62, 76, "gha11", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard401 = new Player("Ghana", "Joseph Paintsil", 82, 68, 62, 76, "gha12", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_15.jpg", "DEL")
const myCard402 = new Player("Ghana", "Antoine Semenyo", 84, 80, 70, 80, "gha13", "../Paginas-de-cartas/Ghana/Imagenes/Players/jugador_16.jpg", "DEL")

totalCards.set("gha1", myCard390);
totalCards.set("gha2", myCard391);
totalCards.set("gha3", myCard392);
totalCards.set("gha4", myCard393);
totalCards.set("gha5", myCard394);
totalCards.set("gha6", myCard395);
totalCards.set("gha7", myCard396);
totalCards.set("gha8", myCard397);
totalCards.set("gha9", myCard398);
totalCards.set("gha10", myCard399);
totalCards.set("gha11", myCard400);
totalCards.set("gha12", myCard401);
totalCards.set("gha13", myCard402);

//HAITÍ---------------------------------------------------------------------------------
// Porteros
const myCard406 = new Player("Haití", "Johny Placide", 54, 24, 58, 56, "hai1", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_13.jpg", "POR")

// Defensas
const myCard407 = new Player("Haití", "Hannes Delcroix", 70, 44, 62, 66, "hai2", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard408 = new Player("Haití", "Josué Casimir", 68, 42, 60, 64, "hai3", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard409 = new Player("Haití", "Derrick Etienne Jr.", 74, 56, 60, 64, "hai4", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard410 = new Player("Haití", "Carlens Arcus", 76, 48, 66, 72, "hai5", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard411 = new Player("Haití", "Duke Lacroix", 72, 44, 60, 66, "hai6", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard412 = new Player("Haití", "Jean-Kévin Duverne", 72, 44, 60, 66, "hai7", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_15.jpg", "DEF")

// Mediocampistas
const myCard413 = new Player("Haití", "Martin Expérience", 72, 60, 70, 72, "hai8", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_07.jpg", "MED")
const myCard414 = new Player("Haití", "Louicius Deedson", 70, 58, 68, 70, "hai9", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_08.jpg", "MED")
const myCard415 = new Player("Haití", "Christopher Attys", 72, 58, 68, 70, "hai10", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_09.jpg", "MED")
const myCard416 = new Player("Haití", "Leverton Pierre", 74, 60, 68, 72, "hai11", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_10.jpg", "MED")
const myCard417 = new Player("Haití", "Jean-Ricner Bellegarde", 76, 62, 72, 74, "hai12", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_16.jpg", "MED")

// Delanteros
const myCard418 = new Player("Haití", "Ricardo Adé", 76, 68, 60, 70, "hai13", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard419 = new Player("Haití", "Duckens Nazon", 78, 72, 64, 74, "hai14", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard420 = new Player("Haití", "Danley Jean Jacques", 74, 64, 60, 68, "hai15", "../Paginas-de-cartas/Haiti/Imagenes/Players/jugador_12.jpg", "DEL")

totalCards.set("hai1", myCard406);
totalCards.set("hai2", myCard407);
totalCards.set("hai3", myCard408);
totalCards.set("hai4", myCard409);
totalCards.set("hai5", myCard410);
totalCards.set("hai6", myCard411);
totalCards.set("hai7", myCard412);
totalCards.set("hai8", myCard413);
totalCards.set("hai9", myCard414);
totalCards.set("hai10", myCard415);
totalCards.set("hai11", myCard416);
totalCards.set("hai12", myCard417);
totalCards.set("hai13", myCard418);
totalCards.set("hai14", myCard419);
totalCards.set("hai15", myCard420);

//INGLATERRA---------------------------------------------------------------------------------
// Porteros
const myCard422 = new Player("Inglaterra", "Jordan Pickford", 58, 28, 66, 62, "eng1", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard423 = new Player("Inglaterra", "Dan Burn", 68, 42, 62, 68, "eng2", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard424 = new Player("Inglaterra", "John Stones", 66, 44, 74, 70, "eng3", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard425 = new Player("Inglaterra", "Reece James", 80, 54, 70, 80, "eng4", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard426 = new Player("Inglaterra", "Marc Guéhi", 70, 44, 66, 66, "eng5", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_17.jpg", "DEF")
const myCard427 = new Player("Inglaterra", "Ezri Konsa", 70, 42, 64, 66, "eng6", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_18.jpg", "DEF")
const myCard428 = new Player("Inglaterra", "Trent Alexander-Arnold", 74, 68, 88, 82, "eng7", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_19.jpg", "DEF")

// Mediocampistas
const myCard429 = new Player("Inglaterra", "Jordan Henderson", 72, 56, 74, 76, "eng8", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_11.jpg", "MED")
const myCard430 = new Player("Inglaterra", "Cole Palmer", 82, 86, 82, 88, "eng9", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_12.jpg", "MED")
const myCard431 = new Player("Inglaterra", "Declan Rice", 76, 68, 82, 80, "eng10", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_13.jpg", "MED")
const myCard432 = new Player("Inglaterra", "Jude Bellingham", 82, 84, 84, 88, "eng11", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_08.jpg", "MED")
const myCard433 = new Player("Inglaterra", "Morgan Rogers", 78, 64, 74, 79, "eng12", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_07.jpg", "MED")
const myCard434 = new Player("Inglaterra", "Anthony Gordon", 84, 72, 68, 79, "eng13", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_06.jpg", "MED")

// Delanteros
const myCard435 = new Player("Inglaterra", "Harry Kane", 78, 92, 84, 86, "eng14", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_09.jpg", "DEL")
const myCard436 = new Player("Inglaterra", "Bukayo Saka", 88, 86, 80, 90, "eng15", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard437 = new Player("Inglaterra", "Ollie Watkins", 82, 78, 68, 79, "eng16", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard438 = new Player("Inglaterra", "Phil Foden", 84, 86, 84, 90, "eng17", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard439 = new Player("Inglaterra", "Marcus Rashford", 90, 84, 76, 88, "eng18", "../Paginas-de-cartas/Inglaterra/Imagenes/Players/jugador_02.jpg", "DEL")

totalCards.set("eng1", myCard422);
totalCards.set("eng2", myCard423);
totalCards.set("eng3", myCard424);
totalCards.set("eng4", myCard425);
totalCards.set("eng5", myCard426);
totalCards.set("eng6", myCard427);
totalCards.set("eng7", myCard428);
totalCards.set("eng8", myCard429);
totalCards.set("eng9", myCard430);
totalCards.set("eng10", myCard431);
totalCards.set("eng11", myCard432);
totalCards.set("eng12", myCard433);
totalCards.set("eng13", myCard434);
totalCards.set("eng14", myCard435);
totalCards.set("eng15", myCard436);
totalCards.set("eng16", myCard437);
totalCards.set("eng17", myCard438);
totalCards.set("eng18", myCard439);

//IRÁN---------------------------------------------------------------------------------
// Porteros
const myCard443 = new Player("Irán", "Alireza Beiranvand", 55, 25, 62, 60, "irn1", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard444 = new Player("Irán", "Hossein Kanaani", 66, 40, 58, 60, "irn2", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard445 = new Player("Irán", "Milad Mohammadi", 76, 48, 64, 70, "irn3", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard446 = new Player("Irán", "Shojae Khalilzadeh", 72, 44, 62, 68, "irn4", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard447 = new Player("Irán", "Omid Noorafkan", 74, 46, 62, 68, "irn5", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard448 = new Player("Irán", "Roozbeh Cheshmi", 72, 44, 60, 66, "irn6", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard449 = new Player("Irán", "Morteza Pouraliganji", 62, 38, 58, 58, "irn7", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_12.jpg", "DEF")

// Mediocampistas
const myCard450 = new Player("Irán", "Saeed Ezatolahi", 72, 58, 74, 74, "irn8", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_09.jpg", "MED")
const myCard451 = new Player("Irán", "Saman Ghoddos", 80, 74, 76, 80, "irn9", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_08.jpg", "MED")
const myCard452 = new Player("Irán", "Saleh Hardani", 74, 56, 64, 68, "irn10", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_07.jpg", "MED")

// Delanteros
const myCard453 = new Player("Irán", "Mehdi Taremi", 78, 88, 76, 82, "irn11", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard454 = new Player("Irán", "Sardar Azmoun", 78, 86, 70, 78, "irn12", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard455 = new Player("Irán", "Alireza Jahanbakhsh", 82, 78, 76, 82, "irn13", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard456 = new Player("Irán", "Mohammad Mohebi", 72, 62, 62, 68, "irn14", "../Paginas-de-cartas/Iran/Imagenes/Players/jugador_14.jpg", "DEL")

totalCards.set("irn1", myCard443);
totalCards.set("irn2", myCard444);
totalCards.set("irn3", myCard445);
totalCards.set("irn4", myCard446);
totalCards.set("irn5", myCard447);
totalCards.set("irn6", myCard448);
totalCards.set("irn7", myCard449);
totalCards.set("irn8", myCard450);
totalCards.set("irn9", myCard451);
totalCards.set("irn10", myCard452);
totalCards.set("irn11", myCard453);
totalCards.set("irn12", myCard454);
totalCards.set("irn13", myCard455);
totalCards.set("irn14", myCard456);

//IRAK---------------------------------------------------------------------------------
// Porteros
const myCard458 = new Player("Irak", "Ali Jasim", 55, 25, 60, 58, "irq1", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_00.jpg", "POR")

// Defensas
const myCard459 = new Player("Irak", "Ibrahim Bavesh", 68, 42, 60, 62, "irq2", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard460 = new Player("Irak", "Akam Hashem", 66, 40, 58, 60, "irq3", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard461 = new Player("Irak", "Aimar Sher", 70, 44, 62, 64, "irq4", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard462 = new Player("Irak", "Ali Al-Hamadi", 72, 44, 62, 64, "irq5", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_06.jpg", "DEF")

// Mediocampistas
const myCard463 = new Player("Irak", "Hussein Ali", 74, 64, 76, 76, "irq6", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_07.jpg", "MED")
const myCard464 = new Player("Irak", "Zidane Iqbal", 70, 58, 74, 74, "irq7", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_08.jpg", "MED")
const myCard465 = new Player("Irak", "Zaid Tahseen", 72, 60, 74, 74, "irq8", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_09.jpg", "MED")
const myCard466 = new Player("Irak", "Youssef Amyn", 78, 72, 76, 78, "irq9", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_10.jpg", "MED")
const myCard467 = new Player("Irak", "Rebin Sulaka", 70, 58, 72, 72, "irq10", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_11.jpg", "MED")

// Delanteros
const myCard468 = new Player("Irak", "Osama Rashid", 78, 82, 68, 76, "irq11", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard469 = new Player("Irak", "Mohanad Ali", 80, 80, 70, 78, "irq12", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard470 = new Player("Irak", "Marko Farji", 76, 78, 66, 74, "irq13", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard471 = new Player("Irak", "Merchas Doski", 82, 80, 72, 80, "irq14", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_15.jpg", "DEL")
const myCard472 = new Player("Irak", "Manaf Younis", 74, 76, 64, 72, "irq15", "../Paginas-de-cartas/Irak/Imagenes/Players/jugador_16.jpg", "DEL")

totalCards.set("irq1", myCard458);
totalCards.set("irq2", myCard459);
totalCards.set("irq3", myCard460);
totalCards.set("irq4", myCard461);
totalCards.set("irq5", myCard462);
totalCards.set("irq6", myCard463);
totalCards.set("irq7", myCard464);
totalCards.set("irq8", myCard465);
totalCards.set("irq9", myCard466);
totalCards.set("irq10", myCard467);
totalCards.set("irq11", myCard468);
totalCards.set("irq12", myCard469);
totalCards.set("irq13", myCard470);
totalCards.set("irq14", myCard471);
totalCards.set("irq15", myCard472);

//JAPÓN---------------------------------------------------------------------------------

// Porteros
const myCard474 = new Player("Japón", "Zion Suzuki", 56, 26, 62, 60, "jpn1", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_01.jpg", "POR")

// Defensas
const myCard475 = new Player("Japón", "Yuki Soma", 68, 42, 66, 66, "jpn2", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard476 = new Player("Japón", "Daichi Kamada", 72, 44, 68, 68, "jpn3", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard477 = new Player("Japón", "Ao Tanaka", 78, 48, 68, 74, "jpn4", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard478 = new Player("Japón", "Ayase Ueda", 70, 42, 66, 66, "jpn5", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_05.jpg", "DEF")

// Mediocampistas
const myCard479 = new Player("Japón", "Takumi Minamino", 72, 60, 78, 76, "jpn6", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_06.jpg", "MED")
const myCard480 = new Player("Japón", "Tsuyoshi Watanabe", 74, 62, 78, 78, "jpn7", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_07.jpg", "MED")
const myCard481 = new Player("Japón", "Shogo Taniguchi", 76, 68, 78, 80, "jpn8", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_08.jpg", "MED")
const myCard482 = new Player("Japón", "Kaishu Sano", 78, 72, 78, 80, "jpn9", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_09.jpg", "MED")

// Delanteros
const myCard483 = new Player("Japón", "Keito Nakamura", 86, 82, 82, 90, "jpn10", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard484 = new Player("Japón", "Shuto Machino", 90, 82, 78, 92, "jpn11", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard485 = new Player("Japón", "Takefusa Kubo", 78, 82, 68, 76, "jpn12", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard486 = new Player("Japón", "Junya Ito", 84, 80, 74, 82, "jpn13", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard487 = new Player("Japón", "Junnosuke Suzuki", 82, 78, 70, 78, "jpn14", "../Paginas-de-cartas/Japon/Imagenes/Players/jugador_14.jpg", "DEL")

totalCards.set("jpn1", myCard474);
totalCards.set("jpn2", myCard475);
totalCards.set("jpn3", myCard476);
totalCards.set("jpn4", myCard477);
totalCards.set("jpn5", myCard478);
totalCards.set("jpn6", myCard479);
totalCards.set("jpn7", myCard480);
totalCards.set("jpn8", myCard481);
totalCards.set("jpn9", myCard482);
totalCards.set("jpn10", myCard483);
totalCards.set("jpn11", myCard484);
totalCards.set("jpn12", myCard485);
totalCards.set("jpn13", myCard486);
totalCards.set("jpn14", myCard487);

//JORDAN---------------------------------------------------------------------------------
// Porteros
const myCard488 = new Player("Jordan", "Yazeed Abulaila", 55, 25, 60, 58, "jor1", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_09.jpg", "POR")

// Defensas
const myCard489 = new Player("Jordan", "Ibrahim Saadeh", 68, 42, 62, 64, "jor2", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard490 = new Player("Jordan", "Ihsan Haddad", 70, 44, 62, 64, "jor3", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard491 = new Player("Jordan", "Ibrahim Sabra", 66, 40, 58, 60, "jor4", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard492 = new Player("Jordan", "Mahmoud Al-Mardi", 72, 44, 64, 66, "jor5", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard493 = new Player("Jordan", "Amer Jamous", 68, 40, 58, 60, "jor6", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_06.jpg", "DEF")

// Mediocampistas
const myCard494 = new Player("Jordan", "Yazan Al-Naimat", 72, 58, 74, 74, "jor7", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_07.jpg", "MED")
const myCard495 = new Player("Jordan", "Mohammad Abu Zravq", 70, 56, 72, 72, "jor8", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_08.jpg", "MED")
const myCard496 = new Player("Jordan", "Ali Olwan", 76, 64, 76, 76, "jor9", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_10.jpg", "MED")
const myCard497 = new Player("Jordan", "Mohannad Abu Taha", 70, 58, 72, 72, "jor10", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_11.jpg", "MED")

// Delanteros
const myCard498 = new Player("Jordan", "Noor Al-Rawabdeh", 74, 76, 66, 72, "jor11", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard499 = new Player("Jordan", "Nizar Al-Rashdan", 76, 76, 66, 74, "jor12", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard500 = new Player("Jordan", "Mousa Al-Taamari", 84, 80, 74, 84, "jor13", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard501 = new Player("Jordan", "Saleem Obaid", 76, 80, 68, 74, "jor14", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_15.jpg", "DEL")
const myCard502 = new Player("Jordan", "Mohammad Abualnadi", 80, 78, 70, 78, "jor15", "../Paginas-de-cartas/Jordan/Imagenes/Players/jugador_16.jpg", "DEL")

totalCards.set("jor1", myCard488);
totalCards.set("jor2", myCard489);
totalCards.set("jor3", myCard490);
totalCards.set("jor4", myCard491);
totalCards.set("jor5", myCard492);
totalCards.set("jor6", myCard493);
totalCards.set("jor7", myCard494);
totalCards.set("jor8", myCard495);
totalCards.set("jor9", myCard496);
totalCards.set("jor10", myCard497);
totalCards.set("jor11", myCard498);
totalCards.set("jor12", myCard499);
totalCards.set("jor13", myCard500);
totalCards.set("jor14", myCard501);
totalCards.set("jor15", myCard502);

//KOREA---------------------------------------------------------------------------------

// Porteros
const myCard503 = new Player("Korea", "Hyeonwoo Jo", 56, 26, 62, 60, "kor1", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_01.jpg", "POR")
const myCard504 = new Player("Korea", "Seunggyu Kim", 54, 24, 60, 58, "kor2", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_033.jpg", "POR")

// Defensas
const myCard505 = new Player("Korea", "Youngwoo Seol", 76, 46, 72, 70, "kor3", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard506 = new Player("Korea", "Myungjae Lee", 74, 48, 68, 72, "kor4", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard507 = new Player("Korea", "Yumin Cho", 70, 44, 64, 66, "kor5", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard508 = new Player("Korea", "Hanbeom Lee", 68, 42, 62, 64, "kor6", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_13.jpg", "DEF")

// Mediocampistas
const myCard509 = new Player("Korea", "Kangin Lee", 82, 78, 84, 88, "kor7", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_06.jpg", "MED")
const myCard510 = new Player("Korea", "Jens Castrop", 72, 58, 76, 74, "kor8", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_07.jpg", "MED")
const myCard511 = new Player("Korea", "Seungho Paik", 70, 56, 74, 74, "kor9", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_08.jpg", "MED")
const myCard512 = new Player("Korea", "Jaesung Lee", 78, 74, 78, 82, "kor10", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_10.jpg", "MED")

// Delanteros
const myCard513 = new Player("Korea", "Hyeongvu Oh", 78, 78, 66, 74, "kor11", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard514 = new Player("Korea", "Heungmin Son", 88, 90, 82, 92, "kor12", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard515 = new Player("Korea", "Heechan Hwang", 86, 84, 74, 84, "kor13", "../Paginas-de-cartas/Korea/Imagenes/Players/jugador_15.jpg", "DEL")

totalCards.set("kor1", myCard503);
totalCards.set("kor2", myCard504);
totalCards.set("kor3", myCard505);
totalCards.set("kor4", myCard506);
totalCards.set("kor5", myCard507);
totalCards.set("kor6", myCard508);
totalCards.set("kor7", myCard509);
totalCards.set("kor8", myCard510);
totalCards.set("kor9", myCard511);
totalCards.set("kor10", myCard512);
totalCards.set("kor11", myCard513);
totalCards.set("kor12", myCard514);
totalCards.set("kor13", myCard515);

//MARRUECOS---------------------------------------------------------------------------------

// Porteros
const myCard516 = new Player("Marruecos", "Yassine Bounou", 58, 28, 66, 62, "mar1", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_20.jpg", "POR")
const myCard517 = new Player("Marruecos", "Munir El Kajoui", 52, 24, 58, 56, "mar2", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard518 = new Player("Marruecos", "Achraf Hakimi", 90, 66, 76, 88, "mar3", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard519 = new Player("Marruecos", "Romain Saïss", 66, 42, 64, 62, "mar4", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard520 = new Player("Marruecos", "Jawad El Yamiq", 64, 40, 62, 60, "mar5", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard521 = new Player("Marruecos", "Nayef Aguerd", 70, 44, 66, 66, "mar6", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard522 = new Player("Marruecos", "Adam Masina", 68, 42, 62, 62, "mar7", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard523 = new Player("Marruecos", "Noussair Mazraoui", 80, 52, 72, 78, "mar8", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_09.jpg", "DEF")

// Mediocampistas
const myCard524 = new Player("Marruecos", "Ismael Saibari", 76, 68, 78, 78, "mar9", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_02.jpg", "MED")
const myCard525 = new Player("Marruecos", "Sofyan Amrabat", 72, 58, 80, 78, "mar10", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_15.jpg", "MED")
const myCard526 = new Player("Marruecos", "Azzedine Ounahi", 78, 72, 80, 82, "mar11", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_16.jpg", "MED")
const myCard527 = new Player("Marruecos", "Bilal El Khannouss", 82, 78, 80, 86, "mar12", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_18.jpg", "MED")
const myCard528 = new Player("Marruecos", "Brahim Díaz", 78, 76, 78, 82, "mar13", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_13.jpg", "MED")

// Delanteros
const myCard529 = new Player("Marruecos", "Youssef En-Nesyri", 78, 86, 68, 78, "mar14", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard530 = new Player("Marruecos", "Abde Ezzalzouli", 86, 78, 76, 84, "mar15", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard531 = new Player("Marruecos", "Soufiane Rahimi", 84, 80, 80, 86, "mar16", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard532 = new Player("Marruecos", "Ayoub El Kaabi", 74, 84, 68, 80, "mar17", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard533 = new Player("Marruecos", "Eliesse Ben Seghir", 86, 78, 76, 84, "mar18", "../Paginas-de-cartas/Marruecos/Imagenes/Players/jugador_17.jpg", "DEL")

totalCards.set("mar1", myCard516);
totalCards.set("mar2", myCard517);
totalCards.set("mar3", myCard518);
totalCards.set("mar4", myCard519);
totalCards.set("mar5", myCard520);
totalCards.set("mar6", myCard521);
totalCards.set("mar7", myCard522);
totalCards.set("mar8", myCard523);
totalCards.set("mar9", myCard524);
totalCards.set("mar10", myCard525);
totalCards.set("mar11", myCard526);
totalCards.set("mar12", myCard527);
totalCards.set("mar13", myCard528);
totalCards.set("mar14", myCard529);
totalCards.set("mar15", myCard530);
totalCards.set("mar16", myCard531);
totalCards.set("mar17", myCard532);
totalCards.set("mar18", myCard533);

//NORUEGA---------------------------------------------------------------------------------
// Porteros
const myCard542 = new Player("Noruega", "Ørjan Nyland", 66, 42, 64, 62, "nor3", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard552 = new Player("Noruega", "Torbjørn Heggem", 70, 60, 74, 74, "nor13", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard553 = new Player("Noruega", "Kristoffer Ajer", 88, 96, 74, 88, "nor14", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard554 = new Player("Noruega", "Leo Østigård", 78, 86, 68, 76, "nor15", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard555 = new Player("Noruega", "David Møller Wolfe", 84, 78, 74, 82, "nor16", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_17.jpg", "DEF")
const myCard557 = new Player("Noruega", "Julian Ryerson", 88, 80, 76, 88, "nor18", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_19.jpg", "DEF")

// Mediocampistas
const myCard546 = new Player("Noruega", "Martin Ødegaard", 74, 48, 66, 70, "nor7", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_08.jpg", "MED")
const myCard548 = new Player("Noruega", "Morten Thorsby", 72, 64, 76, 74, "nor9", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_10.jpg", "MED")
const myCard549 = new Player("Noruega", "Patrick Berg", 74, 66, 78, 78, "nor10", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_11.jpg", "MED")
const myCard550 = new Player("Noruega", "Sander Berge", 74, 70, 78, 80, "nor11", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_12.jpg", "MED")
const myCard551 = new Player("Noruega", "Andreas Schjelderup", 72, 62, 76, 76, "nor12", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_13.jpg", "MED")

// Delanteros
const myCard540 = new Player("Noruega", "Jørgen Strand Larsen", 52, 24, 58, 56, "nor1", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard541 = new Player("Noruega", "Alexander Sørloth", 68, 44, 68, 64, "nor2", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard543 = new Player("Noruega", "Antonio Nusa", 76, 50, 68, 74, "nor4", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard544 = new Player("Noruega", "Oscar Bobb", 78, 50, 68, 74, "nor5", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard545 = new Player("Noruega", "Aron Dønnum", 68, 42, 62, 62, "nor6", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard547 = new Player("Noruega", "Erling Haaland", 78, 82, 88, 90, "nor8", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_09.jpg", "DEL")
const myCard556 = new Player("Noruega", "Marcus Holmgren Pedersen", 84, 78, 74, 82, "nor17", "../Paginas-de-cartas/Noruega/Imagenes/Players/jugador_18.jpg", "DEL")

totalCards.set("nor1", myCard540);
totalCards.set("nor2", myCard541);
totalCards.set("nor3", myCard542);
totalCards.set("nor4", myCard543);
totalCards.set("nor5", myCard544);
totalCards.set("nor6", myCard545);
totalCards.set("nor7", myCard546);
totalCards.set("nor8", myCard547);
totalCards.set("nor9", myCard548);
totalCards.set("nor10", myCard549);
totalCards.set("nor11", myCard550);
totalCards.set("nor12", myCard551);
totalCards.set("nor13", myCard552);
totalCards.set("nor14", myCard553);
totalCards.set("nor15", myCard554);
totalCards.set("nor16", myCard555);
totalCards.set("nor17", myCard556);
totalCards.set("nor18", myCard557);

//NUEVA ZELANDA---------------------------------------------------------------------------------

// Porteros
const myCard571 = new Player("Nueva Zelanda", "Max Crocombe", 76, 76, 66, 74, "nzl11", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_14.jpg", "POR")
const myCard572 = new Player("Nueva Zelanda", "Alex Paulsen", 76, 72, 74, 76, "nzl12", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_15.jpg", "POR")

// Defensas
const myCard561 = new Player("Nueva Zelanda", "Michael Boxall", 54, 24, 58, 56, "nzl1", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_01.jpg", "DEF")
const myCard562 = new Player("Nueva Zelanda", "Tim Payne", 64, 40, 58, 58, "nzl2", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard564 = new Player("Nueva Zelanda", "Liberato Cacace", 78, 50, 68, 74, "nzl4", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard573 = new Player("Nueva Zelanda", "Finn Surman", 74, 74, 64, 70, "nzl13", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_16.jpg", "DEF")

// Mediocampistas
const myCard563 = new Player("Nueva Zelanda", "Joe Bell", 70, 44, 64, 64, "nzl3", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_04.jpg", "MED")
const myCard565 = new Player("Nueva Zelanda", "Ryan Thomas", 74, 62, 76, 76, "nzl5", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_06.jpg", "MED")
const myCard566 = new Player("Nueva Zelanda", "Matthew Garbett", 72, 60, 74, 74, "nzl6", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_07.jpg", "MED")
const myCard569 = new Player("Nueva Zelanda", "Marko Stamenić", 78, 78, 70, 76, "nzl9", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_12.jpg", "MED")

// Delanteros
const myCard567 = new Player("Nueva Zelanda", "Callum McCowatt", 70, 58, 74, 74, "nzl7", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_08.jpg", "DEL")
const myCard568 = new Player("Nueva Zelanda", "Kosta Barbarouses", 78, 72, 76, 80, "nzl8", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard570 = new Player("Nueva Zelanda", "Chris Wood", 80, 76, 72, 78, "nzl10", "../Paginas-de-cartas/Nueva%20Zelanda/Imagenes/Players/jugador_13.jpg", "DEL")

totalCards.set("nzl1", myCard561);
totalCards.set("nzl2", myCard562);
totalCards.set("nzl3", myCard563);
totalCards.set("nzl4", myCard564);
totalCards.set("nzl5", myCard565);
totalCards.set("nzl6", myCard566);
totalCards.set("nzl7", myCard567);
totalCards.set("nzl8", myCard568);
totalCards.set("nzl9", myCard569);
totalCards.set("nzl10", myCard570);
totalCards.set("nzl11", myCard571);
totalCards.set("nzl12", myCard572);
totalCards.set("nzl13", myCard573);

//PAÍSES BAJOS---------------------------------------------------------------------------------

// Porteros
const myCard579 = new Player("Países Bajos", "Bart Verbruggen", 68, 44, 72, 68, "ned4", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard583 = new Player("Países Bajos", "Micky van de Ven", 78, 50, 72, 76, "ned8", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard584 = new Player("Países Bajos", "Jeremie Frimpong", 74, 68, 90, 88, "ned9", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard585 = new Player("Países Bajos", "Virgil van Dijk", 78, 74, 82, 84, "ned10", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard587 = new Player("Países Bajos", "Jurriën Timber", 68, 58, 80, 76, "ned12", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard588 = new Player("Países Bajos", "Nathan Aké", 78, 70, 80, 82, "ned13", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_13.jpg", "DEF")
const myCard591 = new Player("Países Bajos", "Jan Paul van Hecke", 84, 84, 76, 84, "ned16", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_18.jpg", "DEF")
const myCard592 = new Player("Países Bajos", "Denzel Dumfries", 84, 80, 76, 84, "ned17", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_19.jpg", "DEF")

// Mediocampistas
const myCard576 = new Player("Países Bajos", "Xavi Simons", 58, 28, 66, 62, "ned1", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_01.jpg", "MED")
const myCard580 = new Player("Países Bajos", "Ryan Gravenberch", 74, 46, 74, 72, "ned5", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_05.jpg", "MED")
const myCard581 = new Player("Países Bajos", "Tijjani Reijnders", 84, 58, 70, 80, "ned6", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_06.jpg", "MED")
const myCard582 = new Player("Países Bajos", "Teun Koopmeiners", 88, 44, 68, 74, "ned7", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_07.jpg", "MED")
const myCard593 = new Player("Países Bajos", "Frenkie de Jong", 68, 82, 62, 70, "ned18", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_20.jpg", "MED")

// Delanteros
const myCard577 = new Player("Países Bajos", "Memphis Depay", 56, 28, 68, 62, "ned2", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard578 = new Player("Países Bajos", "Donvell Malen", 68, 48, 78, 72, "ned3", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard586 = new Player("Países Bajos", "Wout Weghorst", 82, 80, 84, 88, "ned11", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard589 = new Player("Países Bajos", "Cody Gakpo", 74, 78, 82, 84, "ned14", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard590 = new Player("Países Bajos", "Justin Kluivert", 78, 86, 80, 86, "ned15", "../Paginas-de-cartas/Paises-Bajos/Imagenes/Players/jugador_15.jpg", "DEL")

totalCards.set("ned1", myCard576);
totalCards.set("ned2", myCard577);
totalCards.set("ned3", myCard578);
totalCards.set("ned4", myCard579);
totalCards.set("ned5", myCard580);
totalCards.set("ned6", myCard581);
totalCards.set("ned7", myCard582);
totalCards.set("ned8", myCard583);
totalCards.set("ned9", myCard584);
totalCards.set("ned10", myCard585);
totalCards.set("ned11", myCard586);
totalCards.set("ned12", myCard587);
totalCards.set("ned13", myCard588);
totalCards.set("ned14", myCard589);
totalCards.set("ned15", myCard590);
totalCards.set("ned16", myCard591);
totalCards.set("ned17", myCard592);
totalCards.set("ned18", myCard593);

//PANAMÁ---------------------------------------------------------------------------------

// Porteros
const myCard597 = new Player("Panamá", "Luis Mejía", 56, 26, 60, 58, "pan1", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_04.jpg", "POR")

// Defensas
const myCard598 = new Player("Panamá", "Fidel Escobar", 66, 40, 60, 60, "pan2", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard599 = new Player("Panamá", "Eric Davis", 70, 44, 62, 64, "pan3", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard600 = new Player("Panamá", "Cesar Blackman", 68, 42, 60, 62, "pan4", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard601 = new Player("Panamá", "Michael Murillo", 78, 50, 68, 74, "pan5", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard602 = new Player("Panamá", "Carlos Harvey", 68, 42, 60, 62, "pan6", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard603 = new Player("Panamá", "José Córdoba", 70, 44, 64, 66, "pan7", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_12.jpg", "DEF")

// Mediocampistas
const myCard604 = new Player("Panamá", "Aníbal Godoy", 72, 58, 76, 74, "pan8", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_05.jpg", "MED")
const myCard605 = new Player("Panamá", "Édgar Bárcenas", 76, 70, 78, 80, "pan9", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_13.jpg", "MED")
const myCard606 = new Player("Panamá", "Adalberto Carrasquilla", 74, 68, 78, 78, "pan10", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_06.jpg", "MED")
const myCard607 = new Player("Panamá", "José Luis Rodríguez", 70, 60, 74, 74, "pan11", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_08.jpg", "MED")
const myCard608 = new Player("Panamá", "Alberto Quintero", 72, 66, 76, 76, "pan12", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_07.jpg", "MED")
const myCard609 = new Player("Panamá", "Cristian Martínez", 68, 62, 72, 72, "pan13", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_15.jpg", "MED")

// Delanteros
const myCard610 = new Player("Panamá", "José Fajardo", 76, 78, 68, 74, "pan14", "../Paginas-de-cartas/Panama/Imagenes/Players/jugador_02.jpg", "DEL")

totalCards.set("pan1", myCard597);
totalCards.set("pan2", myCard598);
totalCards.set("pan3", myCard599);
totalCards.set("pan4", myCard600);
totalCards.set("pan5", myCard601);
totalCards.set("pan6", myCard602);
totalCards.set("pan7", myCard603);
totalCards.set("pan8", myCard604);
totalCards.set("pan9", myCard605);
totalCards.set("pan10", myCard606);
totalCards.set("pan11", myCard607);
totalCards.set("pan12", myCard608);
totalCards.set("pan13", myCard609);
totalCards.set("pan14", myCard610);

//PARAGUAY---------------------------------------------------------------------------------

// Porteros
const myCard613 = new Player("Paraguay", "Roberto Fernández", 55, 25, 60, 58, "par1", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_13.jpg", "POR")
const myCard614 = new Player("Paraguay", "Orlando Gill", 60, 28, 62, 60, "par2", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_06.jpg", "POR")

// Defensas
const myCard615 = new Player("Paraguay", "Omar Alderete", 68, 42, 64, 62, "par3", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_01.jpg", "DEF")
const myCard616 = new Player("Paraguay", "Fabián Balbuena", 66, 40, 62, 60, "par4", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard617 = new Player("Paraguay", "Junior Alonso", 64, 38, 58, 58, "par5", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_04.jpg", "DEF")
const myCard618 = new Player("Paraguay", "Gustavo Gómez", 76, 50, 68, 72, "par6", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_16.jpg", "DEF")

// Mediocampistas
const myCard619 = new Player("Paraguay", "Mathías Villasanti", 72, 58, 74, 74, "par7", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_09.jpg", "MED")
const myCard620 = new Player("Paraguay", "Andrés Cubas", 74, 60, 76, 76, "par8", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_03.jpg", "MED")
const myCard621 = new Player("Paraguay", "Juan José Cáceres", 68, 58, 72, 72, "par9", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_10.jpg", "MED")
const myCard622 = new Player("Paraguay", "Diego Gómez", 82, 76, 78, 84, "par10", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_14.jpg", "MED")

// Delanteros
const myCard623 = new Player("Paraguay", "Ángel Romero", 78, 80, 74, 78, "par11", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard624 = new Player("Paraguay", "Ramón Sosa", 84, 78, 72, 82, "par12", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard625 = new Player("Paraguay", "Julio Enciso", 84, 80, 80, 86, "par13", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_08.jpg", "DEL")
const myCard626 = new Player("Paraguay", "Miguel Almirón", 82, 80, 76, 84, "par14", "../Paginas-de-cartas/Paraguay/Imagenes/Players/jugador_07.jpg", "DEL")

totalCards.set("par1", myCard613);
totalCards.set("par2", myCard614);
totalCards.set("par3", myCard615);
totalCards.set("par4", myCard616);
totalCards.set("par5", myCard617);
totalCards.set("par6", myCard618);
totalCards.set("par7", myCard619);
totalCards.set("par8", myCard620);
totalCards.set("par9", myCard621);
totalCards.set("par10", myCard622);
totalCards.set("par11", myCard623);
totalCards.set("par12", myCard624);
totalCards.set("par13", myCard625);
totalCards.set("par14", myCard626);


//PORTUGAL---------------------------------------------------------------------------------

// Porteros
const myCard629 = new Player("Portugal", "Diogo Costa", 60, 30, 68, 64, "por1", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_04.jpg", "POR")
const myCard630 = new Player("Portugal", "José Sá", 56, 28, 64, 62, "por2", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_14.jpg", "POR")

// Defensas
const myCard631 = new Player("Portugal", "Rúben Dias", 68, 46, 76, 70, "por3", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_13.jpg", "DEF")
const myCard632 = new Player("Portugal", "Nuno Mendes", 84, 54, 74, 82, "por4", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard633 = new Player("Portugal", "João Cancelo", 82, 60, 80, 84, "por5", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard634 = new Player("Portugal", "Gonçalo Inácio", 68, 44, 72, 68, "por6", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard635 = new Player("Portugal", "Diogo Dalot", 78, 50, 72, 76, "por7", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_11.jpg", "DEF")

// Mediocampistas
const myCard636 = new Player("Portugal", "Vitinha", 76, 72, 86, 86, "por8", "../Paginas-de-cartas/Portugal/Imagenes/Players/08_vitinha.jpg", "MED")
const myCard637 = new Player("Portugal", "Bruno Fernandes", 78, 84, 84, 86, "por9", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_06.jpg", "MED")
const myCard638 = new Player("Portugal", "João Neves", 76, 70, 84, 84, "por10", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_18.jpg", "MED")
const myCard639 = new Player("Portugal", "Rúben Neves", 70, 68, 82, 80, "por11", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_05.jpg", "MED")

// Delanteros
const myCard640 = new Player("Portugal", "Cristiano Ronaldo", 82, 92, 80, 86, "por12", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard641 = new Player("Portugal", "Bernardo Silva", 82, 82, 86, 90, "por13", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_10.jpg", "DEL")
const myCard642 = new Player("Portugal", "Rafael Leão", 92, 86, 78, 92, "por14", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_15.jpg", "DEL")
const myCard643 = new Player("Portugal", "João Félix", 82, 80, 80, 86, "por15", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard644 = new Player("Portugal", "Francisco Trincão", 80, 76, 78, 82, "por16", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard645 = new Player("Portugal", "Pedro Neto", 90, 76, 76, 86, "por17", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_16.jpg", "DEL")
const myCard646 = new Player("Portugal", "Gonçalo Ramos", 78, 82, 72, 78, "por18", "../Paginas-de-cartas/Portugal/Imagenes/Players/jugador_17.jpg", "DEL")

totalCards.set("por1", myCard629);
totalCards.set("por2", myCard630);
totalCards.set("por3", myCard631);
totalCards.set("por4", myCard632);
totalCards.set("por5", myCard633);
totalCards.set("por6", myCard634);
totalCards.set("por7", myCard635);
totalCards.set("por8", myCard636);
totalCards.set("por9", myCard637);
totalCards.set("por10", myCard638);
totalCards.set("por11", myCard639);
totalCards.set("por12", myCard640);
totalCards.set("por13", myCard641);
totalCards.set("por14", myCard642);
totalCards.set("por15", myCard643);
totalCards.set("por16", myCard644);
totalCards.set("por17", myCard645);
totalCards.set("por18", myCard646);


//REPÚBLICA CHECA---------------------------------------------------------------------------------

// Porteros
const myCard650 = new Player("República Checa", "Jindřich Staněk", 55, 25, 60, 58, "cze1", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_07.jpg", "POR")
const myCard651 = new Player("República Checa", "Matěj Kovář", 52, 24, 58, 56, "cze2", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_17.jpg", "POR")

// Defensas
const myCard652 = new Player("República Checa", "Ladislav Krejčí", 68, 42, 64, 64, "cze3", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard653 = new Player("República Checa", "Tomáš Holeš", 66, 40, 62, 62, "cze4", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard654 = new Player("República Checa", "Jaroslav Zelený", 64, 38, 58, 58, "cze5", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard655 = new Player("República Checa", "David Zima", 66, 40, 60, 60, "cze6", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard656 = new Player("República Checa", "Lukáš Červ", 72, 46, 64, 68, "cze7", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_13.jpg", "DEF")

// Mediocampistas
const myCard657 = new Player("República Checa", "Lukáš Provod", 76, 72, 78, 80, "cze8", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_05.jpg", "MED")
const myCard658 = new Player("República Checa", "Michal Sadílek", 70, 58, 74, 74, "cze9", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_02.jpg", "MED")
const myCard659 = new Player("República Checa", "Pavel Šulc", 74, 70, 76, 78, "cze10", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_03.jpg", "MED")

// Delanteros
const myCard660 = new Player("República Checa", "Patrik Schick", 78, 86, 72, 80, "cze11", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard661 = new Player("República Checa", "Adam Hložek", 82, 80, 78, 84, "cze12", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_09.jpg", "DEL")
const myCard662 = new Player("República Checa", "Václav Černý", 80, 78, 76, 80, "cze13", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard663 = new Player("República Checa", "Matěj Vydra", 74, 78, 68, 74, "cze14", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_04.jpg", "DEL")
const myCard664 = new Player("República Checa", "Tomáš Chorý", 68, 78, 62, 68, "cze15", "../Paginas-de-cartas/Republic-Checa/Imagenes/Players/jugador_15.jpg", "DEL")

totalCards.set("cze1", myCard650);
totalCards.set("cze2", myCard651);
totalCards.set("cze3", myCard652);
totalCards.set("cze4", myCard653);
totalCards.set("cze5", myCard654);
totalCards.set("cze6", myCard655);
totalCards.set("cze7", myCard656);
totalCards.set("cze8", myCard657);
totalCards.set("cze9", myCard658);
totalCards.set("cze10", myCard659);
totalCards.set("cze11", myCard660);
totalCards.set("cze12", myCard661);
totalCards.set("cze13", myCard662);
totalCards.set("cze14", myCard663);
totalCards.set("cze15", myCard664);

//SCOTLAND---------------------------------------------------------------------------------

// Porteros
const myCard665 = new Player("Scotland", "Angus Gunn", 56, 26, 62, 60, "sco1", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_01.jpg", "POR")

// Defensas
const myCard666 = new Player("Scotland", "Grant Hanley", 62, 40, 62, 60, "sco2", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard667 = new Player("Scotland", "Jack Hendry", 66, 42, 64, 62, "sco3", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard668 = new Player("Scotland", "Anthony Ralston", 74, 46, 64, 68, "sco4", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_08.jpg", "DEF")
const myCard669 = new Player("Scotland", "Scott McKenna", 62, 40, 60, 58, "sco5", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_02.jpg", "DEF")
const myCard670 = new Player("Scotland", "John Souttar", 64, 42, 62, 60, "sco6", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_07.jpg", "DEF")

// Mediocampistas
const myCard671 = new Player("Scotland", "Scott McTominay", 74, 76, 76, 78, "sco7", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_13.jpg", "MED")
const myCard672 = new Player("Scotland", "John McGinn", 78, 76, 78, 82, "sco8", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_04.jpg", "MED")
const myCard673 = new Player("Scotland", "Kenny McLean", 66, 62, 74, 72, "sco9", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_11.jpg", "MED")
const myCard674 = new Player("Scotland", "Lewis Ferguson", 70, 66, 74, 74, "sco10", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_06.jpg", "MED")

// Delanteros
const myCard675 = new Player("Scotland", "Lyndon Dykes", 68, 78, 62, 68, "sco11", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard676 = new Player("Scotland", "Ryan Christie", 78, 78, 74, 80, "sco12", "../Paginas-de-cartas/Scotland/Imagenes/Players/jugador_10.jpg", "DEL")

totalCards.set("sco1", myCard665);
totalCards.set("sco2", myCard666);
totalCards.set("sco3", myCard667);
totalCards.set("sco4", myCard668);
totalCards.set("sco5", myCard669);
totalCards.set("sco6", myCard670);
totalCards.set("sco7", myCard671);
totalCards.set("sco8", myCard672);
totalCards.set("sco9", myCard673);
totalCards.set("sco10", myCard674);
totalCards.set("sco11", myCard675);
totalCards.set("sco12", myCard676);

//SENEGAL---------------------------------------------------------------------------------

// Porteros
const myCard677 = new Player("Senegal", "Édouard Mendy", 58, 28, 64, 60, "sen1", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_12.jpg", "POR")

// Defensas
const myCard678 = new Player("Senegal", "Kalidou Koulibaly", 66, 44, 70, 66, "sen2", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard679 = new Player("Senegal", "Moussa Niakhaté", 68, 42, 64, 62, "sen3", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_05.jpg", "DEF")
const myCard680 = new Player("Senegal", "Abdoulaye Seck", 64, 40, 60, 58, "sen4", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard681 = new Player("Senegal", "Ismail Jakobs", 74, 46, 64, 68, "sen5", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_10.jpg", "DEF")

// Mediocampistas
const myCard682 = new Player("Senegal", "Idrissa Gueye", 74, 60, 76, 74, "sen6", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_13.jpg", "MED")
const myCard683 = new Player("Senegal", "Pape Matar Sarr", 78, 72, 78, 80, "sen7", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_08.jpg", "MED")
const myCard684 = new Player("Senegal", "Pape Gueye", 68, 58, 76, 72, "sen8", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_04.jpg", "MED")
const myCard685 = new Player("Senegal", "Habib Diarra", 74, 68, 78, 78, "sen9", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_11.jpg", "MED")
const myCard686 = new Player("Senegal", "Lamine Camara", 76, 70, 78, 80, "sen10", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_15.jpg", "MED")

// Delanteros
const myCard687 = new Player("Senegal", "Ismaïla Sarr", 88, 82, 74, 86, "sen11", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_01.jpg", "DEL")
const myCard688 = new Player("Senegal", "Krépin Diatta", 84, 78, 74, 82, "sen12", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard689 = new Player("Senegal", "Boulaye Dia", 78, 82, 70, 78, "sen13", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard690 = new Player("Senegal", "Nicolas Jackson", 84, 82, 68, 80, "sen14", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard691 = new Player("Senegal", "Iliman Ndiaye", 84, 80, 78, 84, "sen15", "../Paginas-de-cartas/Senegal/Imagenes/Players/jugador_09.jpg", "DEL")

totalCards.set("sen1", myCard677);
totalCards.set("sen2", myCard678);
totalCards.set("sen3", myCard679);
totalCards.set("sen4", myCard680);
totalCards.set("sen5", myCard681);
totalCards.set("sen6", myCard682);
totalCards.set("sen7", myCard683);
totalCards.set("sen8", myCard684);
totalCards.set("sen9", myCard685);
totalCards.set("sen10", myCard686);
totalCards.set("sen11", myCard687);
totalCards.set("sen12", myCard688);
totalCards.set("sen13", myCard689);
totalCards.set("sen14", myCard690);
totalCards.set("sen15", myCard691);

//SUECIA---------------------------------------------------------------------------------
// Portero
const myCard692 = new Player("Suecia", "Viktor Johansson", 52, 24, 58, 56, "swe1", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_11.jpg", "POR")

// Defensas
const myCard693 = new Player("Suecia", "Victor Nilsson Lindelöf", 70, 44, 72, 70, "swe2", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard694 = new Player("Suecia", "Gabriel Gudmundsson", 72, 46, 68, 66, "swe3", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard695 = new Player("Suecia", "Isak Hien", 74, 44, 70, 72, "swe4", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard696 = new Player("Suecia", "Daniel Svensson", 74, 48, 70, 68, "swe5", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard697 = new Player("Suecia", "Yasin Avari", 72, 46, 68, 66, "swe6", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_12.jpg", "DEF")

// Mediocampistas
const myCard698 = new Player("Suecia", "Jesper Karlström", 70, 56, 74, 72, "swe7", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_08.jpg", "MED")
const myCard699 = new Player("Suecia", "Hugo Larsson", 76, 64, 78, 78, "swe8", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_05.jpg", "MED")
const myCard700 = new Player("Suecia", "Lucas Bergvall", 78, 70, 80, 80, "swe9", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_02.jpg", "MED")

// Delanteros
const myCard701 = new Player("Suecia", "Ken Sema", 78, 72, 74, 76, "swe10", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_04.jpg", "DEL")
const myCard702 = new Player("Suecia", "Anthony Elanga", 90, 80, 72, 86, "swe11", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard703 = new Player("Suecia", "Roony Bardghiji", 84, 76, 76, 80, "swe12", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard704 = new Player("Suecia", "Alexander Isak", 84, 90, 76, 86, "swe13", "../Paginas-de-cartas/Suecia/Imagenes/Players/jugador_13.jpg", "DEL")

totalCards.set("swe1", myCard692);
totalCards.set("swe2", myCard693);
totalCards.set("swe3", myCard694);
totalCards.set("swe4", myCard695);
totalCards.set("swe5", myCard696);
totalCards.set("swe6", myCard697);
totalCards.set("swe7", myCard698);
totalCards.set("swe8", myCard699);
totalCards.set("swe9", myCard700);
totalCards.set("swe10", myCard701);
totalCards.set("swe11", myCard702);
totalCards.set("swe12", myCard703);
totalCards.set("swe13", myCard704);

//SUIZA---------------------------------------------------------------------------------
// Portero
const myCard705 = new Player("Suiza", "Gregor Kobel", 62, 30, 70, 66, "sui1", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_02.jpg", "POR")

// Defensas
const myCard706 = new Player("Suiza", "Manuel Akanji", 70, 44, 72, 68, "sui2", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard707 = new Player("Suiza", "Nico Elvedi", 66, 42, 68, 64, "sui3", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard708 = new Player("Suiza", "Ricardo Rodríguez", 74, 48, 68, 72, "sui4", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard709 = new Player("Suiza", "Silvan Widmer", 76, 48, 66, 72, "sui5", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard710 = new Player("Suiza", "Aurèle Amenda", 72, 46, 70, 70, "sui6", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_08.jpg", "DEF")

// Mediocampistas
const myCard711 = new Player("Suiza", "Granit Xhaka", 68, 66, 84, 78, "sui7", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_06.jpg", "MED")
const myCard712 = new Player("Suiza", "Remo Freuler", 72, 62, 78, 76, "sui8", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_15.jpg", "MED")
const myCard713 = new Player("Suiza", "Denis Zakaria", 76, 68, 74, 76, "sui9", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_09.jpg", "MED")
const myCard714 = new Player("Suiza", "Fabian Rieder", 78, 74, 78, 82, "sui10", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_07.jpg", "MED")
const myCard715 = new Player("Suiza", "Michel Aebischer", 74, 68, 76, 78, "sui11", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_04.jpg", "MED")
const myCard716 = new Player("Suiza", "Johan Manzambi", 80, 72, 76, 78, "sui12", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_12.jpg", "MED")

// Delanteros
const myCard717 = new Player("Suiza", "Rubén Vargas", 84, 80, 76, 84, "sui13", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard718 = new Player("Suiza", "Zeki Amdouni", 80, 82, 70, 78, "sui14", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_13.jpg", "DEL")
const myCard719 = new Player("Suiza", "Dan Ndoye", 86, 80, 72, 82, "sui15", "../Paginas-de-cartas/Suiza/Imagenes/Players/jugador_11.jpg", "DEL")

totalCards.set("sui1", myCard705);
totalCards.set("sui2", myCard706);
totalCards.set("sui3", myCard707);
totalCards.set("sui4", myCard708);
totalCards.set("sui5", myCard709);
totalCards.set("sui6", myCard710);
totalCards.set("sui7", myCard711);
totalCards.set("sui8", myCard712);
totalCards.set("sui9", myCard713);
totalCards.set("sui10", myCard714);
totalCards.set("sui11", myCard715);
totalCards.set("sui12", myCard716);
totalCards.set("sui13", myCard717);
totalCards.set("sui14", myCard718);
totalCards.set("sui15", myCard719);

//TUNEZ---------------------------------------------------------------------------------
// Portero
const myCard720 = new Player("Tunez", "Aymen Dahmen", 55, 25, 60, 58, "tun1", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_13.jpg", "POR")

// Defensas
const myCard721 = new Player("Tunez", "Yassine Meriah", 68, 42, 62, 64, "tun2", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard722 = new Player("Tunez", "Montassar Talbi", 66, 40, 60, 60, "tun3", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard723 = new Player("Tunez", "Ali Abdi", 74, 46, 64, 68, "tun4", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard724 = new Player("Tunez", "Yan Valery", 70, 44, 62, 64, "tun5", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_10.jpg", "DEF")

// Mediocampistas
const myCard725 = new Player("Tunez", "Ellyes Skhiri", 74, 64, 78, 76, "tun6", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_16.jpg", "MED")
const myCard726 = new Player("Tunez", "Aïssa Laïdouni", 76, 66, 78, 78, "tun7", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_03.jpg", "MED")
const myCard727 = new Player("Tunez", "Ferjani Sassi", 70, 60, 76, 76, "tun8", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_15.jpg", "MED")
const myCard728 = new Player("Tunez", "Hannibal Mejbri", 78, 74, 78, 82, "tun9", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_08.jpg", "MED")
const myCard729 = new Player("Tunez", "Ismaël Gharbi", 76, 70, 76, 78, "tun10", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_04.jpg", "MED")

// Delanteros
const myCard730 = new Player("Tunez", "Naïm Sliti", 80, 80, 76, 82, "tun11", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard731 = new Player("Tunez", "Elias Achouri", 82, 78, 74, 80, "tun12", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_14.jpg", "DEL")
const myCard732 = new Player("Tunez", "Sayfallah Ltaief", 78, 76, 72, 76, "tun13", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_02.jpg", "DEL")
const myCard733 = new Player("Tunez", "Hazem Mastouri", 74, 74, 66, 70, "tun14", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard734 = new Player("Tunez", "Elias Saad", 78, 78, 70, 76, "tun15", "../Paginas-de-cartas/Tunez/Imagenes/Players/jugador_12.jpg", "DEL")

totalCards.set("tun1", myCard720);
totalCards.set("tun2", myCard721);
totalCards.set("tun3", myCard722);
totalCards.set("tun4", myCard723);
totalCards.set("tun5", myCard724);
totalCards.set("tun6", myCard725);
totalCards.set("tun7", myCard726);
totalCards.set("tun8", myCard727);
totalCards.set("tun9", myCard728);
totalCards.set("tun10", myCard729);
totalCards.set("tun11", myCard730);
totalCards.set("tun12", myCard731);
totalCards.set("tun13", myCard732);
totalCards.set("tun14", myCard733);
totalCards.set("tun15", myCard734);

//TURQUIA---------------------------------------------------------------------------------
// Portero
const myCard735 = new Player("Turquia", "Uğurcan Çakır", 58, 28, 64, 60, "tur1", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_02.jpg", "POR")

// Defensas
const myCard736 = new Player("Turquia", "Merih Demiral", 70, 44, 68, 66, "tur2", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_14.jpg", "DEF")
const myCard737 = new Player("Turquia", "Zeki Çelik", 76, 48, 66, 72, "tur3", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard738 = new Player("Turquia", "Abdülkerim Bardakcı", 66, 40, 62, 60, "tur4", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard739 = new Player("Turquia", "Kaan Ayhan", 68, 42, 66, 64, "tur5", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard740 = new Player("Turquia", "Mert Müldür", 76, 50, 68, 74, "tur6", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_12.jpg", "DEF")
const myCard741 = new Player("Turquia", "Çağlar Söyüncü", 68, 42, 66, 64, "tur7", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_13.jpg", "DEF")

// Mediocampistas
const myCard742 = new Player("Turquia", "Orkun Kökçü", 76, 74, 80, 82, "tur8", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_04.jpg", "MED")
const myCard743 = new Player("Turquia", "Yunus Akgün", 82, 76, 76, 82, "tur9", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_10.jpg", "MED")
const myCard744 = new Player("Turquia", "İrfan Can Kahveci", 76, 72, 78, 80, "tur10", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_16.jpg", "MED")

// Delanteros
const myCard745 = new Player("Turquia", "Arda Güler", 82, 82, 86, 90, "tur11", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard746 = new Player("Turquia", "Kenan Yıldız", 84, 82, 80, 88, "tur12", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_09.jpg", "DEL")
const myCard747 = new Player("Turquia", "Barış Alper Yılmaz", 86, 78, 72, 82, "tur13", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard748 = new Player("Turquia", "Can Uzun", 82, 78, 74, 82, "tur14", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_08.jpg", "DEL")
const myCard749 = new Player("Turquia", "Kerem Aktürkoğlu", 84, 80, 74, 82, "tur15", "../Paginas-de-cartas/Turquia/Imagenes/Players/jugador_15.jpg", "DEL")

totalCards.set("tur1", myCard735);
totalCards.set("tur2", myCard736);
totalCards.set("tur3", myCard737);
totalCards.set("tur4", myCard738);
totalCards.set("tur5", myCard739);
totalCards.set("tur6", myCard740);
totalCards.set("tur7", myCard741);
totalCards.set("tur8", myCard742);
totalCards.set("tur9", myCard743);
totalCards.set("tur10", myCard744);
totalCards.set("tur11", myCard745);
totalCards.set("tur12", myCard746);
totalCards.set("tur13", myCard747);
totalCards.set("tur14", myCard748);
totalCards.set("tur15", myCard749);

//U.S.A---------------------------------------------------------------------------------
// Portero
const myCard750 = new Player("U.S.A", "Matt Freese", 54, 24, 60, 58, "usa1", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_16.jpg", "POR")

// Defensas
const myCard751 = new Player("U.S.A", "Chris Richards", 72, 44, 66, 66, "usa2", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_07.jpg", "DEF")
const myCard752 = new Player("U.S.A", "Antonee Robinson", 80, 50, 68, 74, "usa3", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_10.jpg", "DEF")
const myCard753 = new Player("U.S.A", "Alex Freeman", 78, 48, 66, 72, "usa4", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_11.jpg", "DEF")
const myCard754 = new Player("U.S.A", "Mark McKenzie", 68, 42, 66, 64, "usa5", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_14.jpg", "DEF")

// Mediocampistas
const myCard755 = new Player("U.S.A", "Weston McKennie", 78, 72, 76, 78, "usa6", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_02.jpg", "MED")
const myCard756 = new Player("U.S.A", "Diego Luna", 78, 74, 80, 80, "usa7", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_04.jpg", "MED")
const myCard757 = new Player("U.S.A", "Cristian Roldan", 72, 62, 76, 74, "usa8", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_05.jpg", "MED")
const myCard758 = new Player("U.S.A", "Tanner Tessmann", 70, 58, 76, 74, "usa9", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_09.jpg", "MED")
const myCard759 = new Player("U.S.A", "Tyler Adams", 76, 62, 78, 76, "usa10", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_15.jpg", "MED")

// Delanteros
const myCard760 = new Player("U.S.A", "Folarin Balogun", 80, 84, 70, 78, "usa11", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard761 = new Player("U.S.A", "Christian Pulisic", 86, 84, 82, 90, "usa12", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_06.jpg", "DEL")
const myCard762 = new Player("U.S.A", "Brenden Aaronson", 82, 76, 76, 80, "usa13", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_08.jpg", "DEL")
const myCard763 = new Player("U.S.A", "Timothy Weah", 86, 78, 72, 82, "usa14", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard764 = new Player("U.S.A", "Ricardo Pepi", 78, 80, 68, 76, "usa15", "../Paginas-de-cartas/U.S.A/Imagenes/Players/jugador_13.jpg", "DEL")

totalCards.set("usa1", myCard750);
totalCards.set("usa2", myCard751);
totalCards.set("usa3", myCard752);
totalCards.set("usa4", myCard753);
totalCards.set("usa5", myCard754);
totalCards.set("usa6", myCard755);
totalCards.set("usa7", myCard756);
totalCards.set("usa8", myCard757);
totalCards.set("usa9", myCard758);
totalCards.set("usa10", myCard759);
totalCards.set("usa11", myCard760);
totalCards.set("usa12", myCard761);
totalCards.set("usa13", myCard762);
totalCards.set("usa14", myCard763);
totalCards.set("usa15", myCard764);

//URUGUAY---------------------------------------------------------------------------------
// Porteros
const myCard765 = new Player("Uruguay", "Sergio Rochet", 58, 28, 64, 62, "uru1", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_04.jpg", "POR")
const myCard766 = new Player("Uruguay", "Santiago Mele", 54, 26, 60, 58, "uru2", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_18.jpg", "POR")

// Defensas
const myCard767 = new Player("Uruguay", "José María Giménez", 68, 44, 70, 66, "uru3", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_17.jpg", "DEF")
const myCard768 = new Player("Uruguay", "Ronald Araújo", 72, 46, 70, 68, "uru4", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_13.jpg", "DEF")
const myCard769 = new Player("Uruguay", "Sebastián Cáceres", 66, 42, 64, 62, "uru5", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_09.jpg", "DEF") // VERIFICAR: archivo duplicado, ver nota
const myCard770 = new Player("Uruguay", "Mathías Olivera", 78, 50, 68, 74, "uru6", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_16.jpg", "DEF")
const myCard771 = new Player("Uruguay", "Guillermo Varela", 76, 48, 66, 72, "uru7", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_15.jpg", "DEF")
const myCard772 = new Player("Uruguay", "Nahitan Nández", 74, 60, 72, 76, "uru8", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_14.jpg", "DEF")

// Mediocampistas
const myCard773 = new Player("Uruguay", "Federico Valverde", 84, 78, 84, 86, "uru9", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_11.jpg", "MED")
const myCard774 = new Player("Uruguay", "Rodrigo Bentancur", 76, 70, 82, 82, "uru10", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_10.jpg", "MED")
const myCard775 = new Player("Uruguay", "Manuel Ugarte", 74, 62, 78, 76, "uru11", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_12.jpg", "MED")
const myCard776 = new Player("Uruguay", "Nicolás de la Cruz", 78, 76, 80, 84, "uru12", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_08.jpg", "MED")
const myCard777 = new Player("Uruguay", "Giorgian de Arrascaeta", 80, 80, 82, 86, "uru13", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_06.jpg", "MED")

// Delanteros
const myCard778 = new Player("Uruguay", "Darwin Núñez", 88, 88, 74, 86, "uru14", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_09.jpg", "DEL") // VERIFICAR: archivo duplicado, ver nota
const myCard779 = new Player("Uruguay", "Facundo Pellistri", 84, 78, 76, 82, "uru15", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_03.jpg", "DEL")
const myCard780 = new Player("Uruguay", "Maximiliano Araújo", 82, 78, 74, 80, "uru16", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_07.jpg", "DEL")
const myCard781 = new Player("Uruguay", "Federico Viñas", 74, 76, 68, 76, "uru17", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_05.jpg", "DEL")
const myCard782 = new Player("Uruguay", "Rodrigo Aguirre", 68, 72, 66, 70, "uru18", "../Paginas-de-cartas/Uruguay/Imagenes/Players/jugador_02.jpg", "DEL")

totalCards.set("uru1", myCard765);
totalCards.set("uru2", myCard766);
totalCards.set("uru3", myCard767);
totalCards.set("uru4", myCard768);
totalCards.set("uru5", myCard769);
totalCards.set("uru6", myCard770);
totalCards.set("uru7", myCard771);
totalCards.set("uru8", myCard772);
totalCards.set("uru9", myCard773);
totalCards.set("uru10", myCard774);
totalCards.set("uru11", myCard775);
totalCards.set("uru12", myCard776);
totalCards.set("uru13", myCard777);
totalCards.set("uru14", myCard778);
totalCards.set("uru15", myCard779);
totalCards.set("uru16", myCard780);
totalCards.set("uru17", myCard781);
totalCards.set("uru18", myCard782);

//UZBEKISTÁN---------------------------------------------------------------------------------
// Portero
const myCard793 = new Player("Uzbekistán", "Farrukh Sayfiev", 55, 25, 60, 58, "uzb1", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_01.jpg", "POR")

// Defensas
const myCard794 = new Player("Uzbekistán", "Sherzod Nasrullaev", 68, 42, 62, 64, "uzb2", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_03.jpg", "DEF")
const myCard795 = new Player("Uzbekistán", "Rustamjon Ashurmatov", 68, 42, 62, 62, "uzb3", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_06.jpg", "DEF")
const myCard796 = new Player("Uzbekistán", "Igor Sergeev", 66, 40, 60, 60, "uzb4", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_09.jpg", "DEF")
const myCard797 = new Player("Uzbekistán", "Husniddin Aliqulov", 68, 42, 62, 64, "uzb5", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_14.jpg", "DEF")

// Mediocampistas
const myCard798 = new Player("Uzbekistán", "Khojiakbar Alijonov", 70, 58, 74, 72, "uzb6", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_02.jpg", "MED")
const myCard799 = new Player("Uzbekistán", "Abbosbek Fayzullaev", 82, 78, 80, 86, "uzb7", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_05.jpg", "MED")
const myCard800 = new Player("Uzbekistán", "Khojimat Erkinov", 74, 66, 76, 76, "uzb8", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_07.jpg", "MED")
const myCard801 = new Player("Uzbekistán", "Jamshid Iskanderov", 72, 62, 74, 74, "uzb9", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_10.jpg", "MED")
const myCard802 = new Player("Uzbekistán", "Jaloliddin Masharipov", 76, 70, 76, 78, "uzb10", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_13.jpg", "MED")
const myCard803 = new Player("Uzbekistán", "Otabek Shukurov", 74, 64, 76, 76, "uzb11", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_15.jpg", "MED")

// Delanteros
const myCard804 = new Player("Uzbekistán", "Umar Eshmurodov", 78, 80, 66, 76, "uzb12", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_08.jpg", "DEL")
const myCard805 = new Player("Uzbekistán", "Eldor Shomurodov", 78, 84, 70, 78, "uzb13", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_11.jpg", "DEL")
const myCard806 = new Player("Uzbekistán", "Azizbek Turgunboev", 78, 78, 68, 76, "uzb14", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_12.jpg", "DEL")
const myCard807 = new Player("Uzbekistán", "Oston Urunov", 76, 76, 66, 74, "uzb15", "../Paginas-de-cartas/Uzbekistan/Imagenes/Players/jugador_16.jpg", "DEL")

totalCards.set("uzb1", myCard793);
totalCards.set("uzb2", myCard794);
totalCards.set("uzb3", myCard795);
totalCards.set("uzb4", myCard796);
totalCards.set("uzb5", myCard797);
totalCards.set("uzb6", myCard798);
totalCards.set("uzb7", myCard799);
totalCards.set("uzb8", myCard800);
totalCards.set("uzb9", myCard801);
totalCards.set("uzb10", myCard802);
totalCards.set("uzb11", myCard803);
totalCards.set("uzb12", myCard804);
totalCards.set("uzb13", myCard805);
totalCards.set("uzb14", myCard806);
totalCards.set("uzb15", myCard807);