"use strict";

import { greet, add, multiply, sumAll } from './utils.js';
import { userProfile, array1, array2 } from './data.js';

console.log("Модульний код успішно підключено!");

const { name, age, city, profession } = userProfile;

const userInfo = `Користувач: ${name}, Вік: ${age}, Місто: ${city}, Спеціальність: ${profession}`;
console.log(userInfo);

const combinedArray = [...array1, ...array2, 7, 8];
console.log("Об'єднаний масив:", combinedArray);

const greetingMessage = greet(name);
const sumResult = add(10, 5);
const multResult = multiply(10, 5);

const totalSum = sumAll(...combinedArray);

console.log(greetingMessage);
console.log("Сума всіх елементів масиву:", totalSum);

const appContainer = document.getElementById("app");
appContainer.innerHTML = `
    <div class="result-block">
        <h3>1. Деструктуризація та Шаблонні рядки</h3>
        <p>${userInfo}</p>
    </div>
    
    <div class="result-block">
        <h3>2. Spread оператор (Робота з масивами)</h3>
        <p>Перший масив: [${array1}]</p>
        <p>Другий масив: [${array2}]</p>
        <p><strong>Об'єднаний масив:</strong> [${combinedArray}]</p>
    </div>
    
    <div class="result-block">
        <h3>3. Робота модулів (Імпорт функцій з utils.js)</h3>
        <p>${greetingMessage}</p>
        <p>Результат add(10, 5) = <strong>${sumResult}</strong></p>
        <p>Результат multiply(10, 5) = <strong>${multResult}</strong></p>
        <p>Результат sumAll (сума всього об'єднаного масиву) = <strong>${totalSum}</strong></p>
    </div>
`;