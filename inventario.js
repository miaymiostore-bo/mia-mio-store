/*
  Guarda las fotos en img/ y copia su nombre exacto en foto.
  Ejemplos: "Talla XS Código 200.jpg" y "Talla S Trunk Código 150.jpg".
  El nombre determina talla, código y corte. Cada código debe ser único.
  Cambia disponible a false cuando un modelo se agote.
*/
window.productos = [
  {
    "foto": "Talla XS Código 200.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Código 201.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Código 202.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Código 203.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Código 204.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Código 205.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Trunk Código 150.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Trunk Código 151.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 152.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Trunk Código 153.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 154.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Trunk Código 155.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 207.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 208.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 209.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 220.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 290.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 210.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 211.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 212.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 213.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 214.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 215.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 216.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 217.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 218.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 219.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 221.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 222.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 223.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 224.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 225.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 226.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 227.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 228.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 229.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 230.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 231.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 232.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Código 233.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 234.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 235.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 236.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 237.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 238.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 239.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 240.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 241.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 242.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 243.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 244.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 245.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 246.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 247.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 248.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 249.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 250.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 251.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 252.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 253.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 254.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 255.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 256.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 257.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 258.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 259.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 260.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 261.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 262.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 263.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 264.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 265.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 266.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 267.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 268.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 269.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 270.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 271.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 272.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 273.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 274.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Trunk Código 275.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 276.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Trunk Código 277.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Trunk Código 278.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Trunk Código 280.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Trunk Código 291.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Trunk Código 279.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Trunk Código 281.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Trunk Código 282.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Trunk Código 283.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 284.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 285.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 286.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 287.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 288.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 289.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Código 290.jpg",
    "id": "290-XL",
    "disponible": false
  },
  {
    "foto": "Talla XL Trunk Código 291.jpg",
    "disponible": true,
    "id": "291-XL"
  },
  {
    "foto": "Talla XL Código 292.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Código 293.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Mujer Código 1.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Mujer Código 2.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Mujer Código 3.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Mujer Código 4.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Mujer Código 5.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Mujer Código 6.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Mujer Código 7.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Mujer Código 8.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Mujer Código 9.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Mujer Código 15.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Mujer Código 17.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Mujer Código 18.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Mujer Código 19.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Mujer Código 21.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 40.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 41.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 42.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 43.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 44.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 45.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 46.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 48.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Mujer Código 49.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Mujer Código 60.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Mujer Código 61.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Mujer Código 62.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Mujer Código 63.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Mujer Código 64.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Mujer Código 65.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Mujer Código 66.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Mujer Código 67.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XL Mujer Código 68.jpg",
    "disponible": false
  },
  {
    "foto": "Talla XL Mujer Código 69.jpg",
    "disponible": true
  },
  {
    "foto": "Talla XS Mujer Código 88.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 1.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 9.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 10.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 13.jpg",
    "disponible": false
  },
  {
    "foto": "Talla L Código 15.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Código 28.jpg",
    "disponible": false
  },
  {
    "foto": "Talla S Código 85.jpg",
    "disponible": true
  },
  {
    "foto": "Talla L Código 300.jpeg",
    "disponible": false
  },
  {
    "foto": "Talla S Trunk Código 310.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 311.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 312.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 313.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 314.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 315.jpg",
    "disponible": true
  },
  {
    "foto": "Talla S Trunk Código 316.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 317.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 318.jpg",
    "disponible": false
  },
  {
    "foto": "Talla M Trunk Código 319.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 320.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 321.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 322.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 323.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 324.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 325.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 326.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 327.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 328.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 329.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 330.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 331.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 332.jpg",
    "disponible": true
  },
  {
    "foto": "Talla M Trunk Código 333.jpg",
    "disponible": true
  },
  {"foto":"Talla L Trunk Código 334.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 335.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 336.jpg","disponible":false},
  {"foto":"Talla L Trunk Código 337.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 338.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 339.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 340.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 341.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 342.jpg","disponible":true},
  {"foto":"Talla L Trunk Código 343.jpg","disponible":false},
  {"foto":"Talla L Trunk Código 344.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 345.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 346.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 347.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 348.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 349.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 350.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 351.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 352.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 353.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 354.jpg","disponible":true},
  {"foto":"Talla XL Trunk Código 355.jpg","disponible":false}
];