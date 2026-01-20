let travelList = ["London", "Tokio", "NewYork"];
console.log(travelList[0]);
console.log(travelList[2]);

travelList[1] = "Sydney";
console.log(travelList[1]);

//

let prices = [10, 20, 50, 100];

prices.forEach((num) => {
  console.log("der Preis ist: " + num + "€");
});

//

let salePrices = prices.map((salePrices) => {
  return salePrices / 2;
});
console.log(salePrices);

//

const Book = {
  Title: "Marry Poppins",
  Author: "Pamaela L. Travers",
  isRead: true,
};

console.log(Book.Title);
console.log(Book.Author);
Book["Seiten"] = 60;
console.log(Book.Seiten);
Book.sprache = "deutsch";
console.log(Book.sprache);

console.log(Book); // vor dem löschen
delete Book.isRead;
console.log(Book); // nach dem löschen

//
let contacts = [
  {
    name: "Alice",
    number: "123-456",
    hobbies: ["Lesen", "Wandern"],
  },
  {
    name: "Im",
    number: "456-789",
    hobbies: ["schreiben", "Coding"],
  },
  {
    name: "Wunderland",
    number: "789-123",
    hobbies: ["Geschichten ausdenken", "Welten entdecken"],
  },
];
console.log(contacts[0].name);
console.log(contacts[1].hobbies[0]);

contacts[2].number = "123-789";
console.log(contacts[2].number);

contacts[0].hobbies.push("singen");
console.log(contacts[0].hobbies[2]);

console.log(contacts);
