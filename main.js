
// ======================
// USER (Рая)
// ======================
const user = {
  id: 1,
  name: 'Рая',
  age: 17,
  city: 'Osh',
  skills: ['JS', 'HTML', 'CSS'],
};

const numbers = [10, 20, 30, 40, 50];


// 1. Деструктуризация объекта
const { name: username, age, city, skills, isAdmin = false } = user;

console.log("USERNAME:", username);
console.log("AGE:", age);
console.log("CITY:", city);
console.log("SKILLS:", skills);
console.log("ISADMIN:", isAdmin);


// 2. rest объект
const { name, ...restUser } = user;

console.log("NAME:", name);
console.log("REST USER:", restUser);


// 3. массив
const [first, second, ...others] = numbers;

console.log("FIRST:", first);
console.log("SECOND:", second);
console.log("OTHERS:", others);


// 4. spread объект
const updatedUser = {
  ...user,
  city: 'Osh',
  status: 'active'
};

console.log("UPDATED USER:", updatedUser);


// ======================
// ДОВУД (18 лет)
// ======================
const person = {
  name: 'Довуд',
  age: 18,
  city: 'Osh',
};

function printUser({ name, age, city }) {
  console.log(`Имя: ${name}, Возраст: ${age}, Город: ${city}`);
}

printUser(person);


// ======================
// REST + SPREAD
// ======================

// сумма чисел
function sumAll(...nums) {
  return nums.reduce((sum, item) => sum + item, 0);
}

console.log("SUM:", sumAll(1, 2, 3));
console.log("SUM:", sumAll(5, 10, 15, 20));


// массивы spread
const a = [1, 2, 3];
const b = [4, 5];
const c = [6, 7, 8];

const allNumbers = [...a, ...b, ...c];

console.log("ALL NUMBERS:", allNumbers);


// обновление объекта
function updateProduct(product, changes) {
  return {
    ...product,
    ...changes
  };
}

const product = {
  id: 1,
  title: 'iPhone',
  price: 500,
  currency: 'USD',
};

const changes = {
  price: 450,
  currency: 'EUR',
};

const updated = updateProduct(product, changes);

console.log("UPDATED PRODUCT:", updated);