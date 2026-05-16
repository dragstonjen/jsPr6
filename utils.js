"use strict";

export function greet(name = "Гість") {
    return `Привіт, ${name}!`;
}

export const add = function(a, b) {
    return a + b;
};

export const multiply = (a, b) => a * b;

export function sumAll(...nums) {
    return nums.reduce((acc, num) => acc + num, 0);
}