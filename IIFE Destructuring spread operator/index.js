// IIFE

async function sleep() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(45);
        }, 1000);
    });
}

(async function main() {
    let a = await sleep();
    console.log(a);
    let b = await sleep();
    console.log(b);
})()

// automaticallly calls main function

// Destructuring

(async function main() {
    let [x, y, ...rest] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    console.log(x, y, rest);
})()

// it will store x, y as 1 and 2 and rest as array of rest of the elements

// Spread operator

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(sum(arr[0], arr[1], arr[2], arr[3], arr[4], arr[5], arr[6], arr[7], arr[8], arr[9]));
console.log(sum(...arr));

// both will give same sum of the arrays