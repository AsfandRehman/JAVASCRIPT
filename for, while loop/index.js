// for loop

for(let i=1 ; i<=7 ;i++){
    console.log(i)
    document.write(i)
}

let table = +prompt("enter your table")
for(let i=1 ; i<=10 ;i++){
    console.log(`${table} X ${i} = ${table*i}`)
    document.write(`${table} X ${i} = ${table*i}`)
}


// WHILE Loop
// same as for but difference is that the var is before while , inside while is the condition and after calling it we write the statement.

let g = 1;
while(g<=10){
    console.log(g)
    document.write(g)
    g++
}

let table1 = +prompt("enter your table")
let f = 1;
while(f<=10){
    console.log(`${table} X ${f} = ${table*f}`)
    document.write(`${table} X ${f} = ${table*f}`)
    f++
}