// ტერმინალი - node cafe.js
const cornerCafe = "Corner Cafe is Open";
const cafeName = "Corner Cafe";
const phoneNumber = "555 55 55 55";
const address = "Tbilisi, Abo Tbileli str. 1";
const tableNumber = 5;
const customer = "Nino";
let drink = "Latte";
let cupCount = 1;
let totalPrice = 6;
let isPaid = false;
console.log("Customer: " + customer); 
console.log("Order: " + cupCount + " X " + drink);
console.log("Total: " + totalPrice + " GEL ");
console.log("Paid: " + isPaid);
//console.log(typeof customer, typeof cupCount, typeof isPaid);
console.log( `Customer: ${customer}
ტელეფონი: ${phoneNumber}
მისამართი: ${address}
მაგიდის ნომერი: ${tableNumber}
Order: ${cupCount} X ${drink}
Total: ${totalPrice} GEL
Paid: ${isPaid} `);
cupCount = cupCount + 1;
totalPrice = totalPrice + 6;
isPaid = true;
console.log( "---after changes ---") 
console.log("Order:", cupCount + " X " + drink);
console.log("Total:", totalPrice + " GEL ");
console.log("Paid:", isPaid);
const thankYouMsg = "გმადლობთ, რომ აირჩიეთ ჩვენი კაფე!";
const receipt = `
${thankYouMsg}
სახელი: ${cafeName}
მომხმარებელი: ${customer}
--------------------------------------
შეკვეთა:
    ${cupCount} X ${drink} ...... $ ${totalPrice} GEL
--------------------------------------   
"სულ გადასახდელი" : ${totalPrice} GEL
სტატუსი:  ${isPaid ? "გადახდილია" : " ჯერ არ არის გადახდილი"}
--------------------------------------
`;
console.log(receipt);