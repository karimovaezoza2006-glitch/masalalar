//1-masala
function maxMin(n, sonlar) {
  let max = sonlar[0];
  let min = sonlar[0];
  for (let i = 1; i < n; i++) {
    if (sonlar[i] > max) max = sonlar[i];
    if (sonlar[i] < min) min = sonlar[i];
  }
  return { max, min };
}
console.log(maxMin( 5, [12, 7, 25, 3, 15])); 

//2-masala
function tubmi(n) {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}
console.log(tubmi(7));  // true
console.log(tubmi(10)); // false

//3-masala
function teskari(n) {
  for (let i = n; i >= 1; i--) {
    console.log(i);
  }
}
teskari(5);

//4-masala
function raqamlarYigindisi(n) {
  let sum = 0;
  let str = n.toString();
  for (let i = 0; i < str.length; i++) {
    sum += parseInt(str[i]);
  }
  return sum;
}
console.log(raqamlarYigindisi(1234)); 






function raqamlarYigindisi(n) {
  return n .toString() .split('')  .map(Number)  .reduce((a, b) => a + b) 
}

console.log(raqamlarYigindisi(1234)); 

//5-masala
function teskariSon(n) {
  let str = n.toString();
  let teskari = "";
  for (let i = 0; i < str.length; i++) {
    teskari = str[i] + teskari;
  }
  return parseInt(teskari);
}

console.log(teskariSon(123)); 


function teskariSon(n) {
  return parseInt( n.toString() .split('') .reverse().join('')
  );
}
console.log(teskariSon(123)); 



//6-masala

