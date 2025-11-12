const numbers = [1, 5, 8, 12, 3, 15, 7, 20];
const words = ['кіт', 'собака', 'миша', 'папуга', 'хомяк'];

function countItems(array, condition) {
  let count = 0;
  for (const element of array) {
    if (condition(element)) {
      count++;
    }
  }
  return count;
}

const isEven = num => num % 2 === 0;
const isLarge = num => num > 10;
const isShort = word => word.length <= 3;

console.log(' Завдання 1 ');
console.log('Парних чисел:', countItems(numbers, isEven));
console.log('Чисел більше 10:', countItems(numbers, isLarge));
console.log('Коротких слів:', countItems(words, isShort));


const calculate = (a, b, operation) => operation(a, b);

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => {
  if (b === 0) return 'Помилка: ділення на нуль!';
  return a / b;
};

console.log('\n Завдання 2 ');
console.log(calculate(10, 5, add));
console.log(calculate(10, 5, subtract));
console.log(calculate(10, 5, multiply));
console.log(calculate(10, 5, divide));
console.log(calculate(10, 0, divide));


function repeatMessage(times, messageCreator) {
  for (let i = 0; i < times; i++) {
    messageCreator(i);
  }
}

const greet = i => console.log(`Привіт! Це повідомлення №${i + 1}`);
const warn = i => console.log(`Попередження #${i + 1}`);
const cheer = i => console.log(`Молодець! (${i + 1})`);

console.log('\n Завдання 3 ');
repeatMessage(3, greet);
repeatMessage(2, warn);
repeatMessage(4, cheer);


const movies = [
  { title: 'Інтерстеллар', year: 2014, rating: 8.6 },
  { title: 'Матриця', year: 1999, rating: 8.7 },
  { title: 'Дюна', year: 2021, rating: 8.0 },
  { title: 'Тенет', year: 2020, rating: 7.4 }
];

function processMovies(movies, action) {
  for (let i = 0; i < movies.length; i++) {
    action(movies[i], i);
  }
}

const showTitles = (movie, index) => console.log(`${index + 1}. ${movie.title}`);
const showHighRated = movie => {
  if (movie.rating >= 8.5) console.log(`${movie.title} — чудовий рейтинг!`);
};
const showOldMovies = movie => {
  if (movie.year < 2000) console.log(`Класика: ${movie.title} (${movie.year})`);
};

console.log('\n Завдання 4 ');
console.log(' Список фільмів ');
processMovies(movies, showTitles);

console.log(' Високий рейтинг ');
processMovies(movies, showHighRated);

console.log(' Старі фільми ');
processMovies(movies, showOldMovies);
