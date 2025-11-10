// // Funkce, která vrátí největší ze tří čísel

// const max3 = (a, b, c) => {
//   if (a > b) {
//     if (a > c) {
//       return a;
//     } else {
//       return c;
//     }
//   } else {
//     if (b > c) {
//       return b;
//     } else {
//       return c;
//     }
//   }
// };

// document.body.innerHTML += `Největší číslo je: ${max3(10, 25, 15)}`;

// Předělání úkolu pomocí logických operátorů

const max3 = (a, b, c) => {
  if (a > b && a > c) {
    return a;
  } else if (b > a && b > c) {
    return b;
  } else {
    return c;
  }
};

document.body.innerHTML += `Největší číslo je: ${max3(10, 25, 35)}`;