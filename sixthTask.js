// Task 1 - Employee Bonus (Spread Operator)
let employee = {
    name: "Naveen",
    salary: 35000
}
let details = {
    bonus : 5000,
    department : "Developer"
}
let employeeDetails = {...employee,...details}
console.log(employeeDetails);



// Task 2 - Shopping Cart (Rest Operator)
function calculateBill(...prices) {
    let total = 0;
    for (let price of prices) {
        total = total + price   ;
    }
    console.log("Items: ",prices.length);
    console.log("Total: "+ total);
}
calculateBill(10,20,30,40)


// Task 3 - Student Details (Object Destructuring)
let student = {
    name:"Rahul",
    age:22,
    course:"MERN",
    city:"Chennai"
}
let name = student.name
let age = student.age
let course = student.course
let city = student.city
console.log(name + "\n" + age + "\n" + course + "\n" + city);


// Task 4 - Online Food Order
let foods=[
"Pizza",
"Burger",
"Fries"
]
foods.push("Coke", "IceCream");
console.log(foods);

foods.splice(2, 1);
console.log(foods);


// Task 5 - Bank Transactions
let transactions=[1000,2000,3000,4000]
transactions.splice(0,1,500);
console.log(transactions);


// Task 6 - Company Departments
let dept1=["HR","Sales"]
let dept2=["Developer","Testing"]
let department = dept1.concat(dept2);
console.log(department);


// Task 7 - Product Search
let products=[
"Laptop",
"Mouse",
"Keyboard",
"Monitor"
]
let exist = products.includes("Keyboard");
if (exist === true) {
    console.log("Available");
} else {
    console.log("Not Available");
}


// Task 8 - User Login (Callback Function)
function login(callback) {
    console.log("Login Success");
    callback();
}
function dashboard() {
    console.log("Dashboard Opened");
}
login(dashboard);


// Task 9 - Coupon Generator (Generator Function)
function * coupGene() {
    yield "WELCOME10"
    yield "SAVE20"
    yield "MEGA50"
    yield "FREE100"
}
let coupon = coupGene();
console.log(coupon.next());
console.log(coupon.next());
console.log(coupon.next());
console.log(coupon.next());
console.log(coupon.next());


// Task 10 - Course Registration (Currying)
function Course(course) {
    return function(batch) {
        return function(room){
            console.log("Course: "+ course);
            console.log("Batch: "+ batch);
            console.log("Room: "+ room);
        }
    }
}
Course("JavaScript")("Morning")("Batch-36");


// Task 11 - Movie Collection
let movies=[
"Leo",
"GOAT",
"Dragon",
"Retro",
"Coolie"
]
let slctmovies = movies.slice(2,4);
console.log(slctmovies);


// Task 12 - Employee IDs
let ids=[101,102,103,104,105]
let replace = ids.splice(2,2,501,502);
console.log(replace);
console.log(ids);


// Task 13 - Sort Product Prices
let price=[
5000,
250,
700,
12000,
50
]
let sorted = price.sort()
console.log(sorted);


// Task 14 - Nested Categories
let data=[
"Electronics",
[
"Mobiles",
[
"Samsung",
"Apple"
]
]
]
let d1 = data[0];
let d2 = data[1][0];
let d3 = data[1][1][0];
let d4 = data[1][1][1];
console.log(d1 + "\n" + d2 +"\n"+ d3 + "\n"+ d4);


// Task 15 - Company Team
let developers=[
"John",
"David"
]

let designers=[
"Ram",
"Kiran"
]
let total = [...developers,...designers]
console.log(total);


// Task 16 - Return Function
function calculateSalary(salary, bonus) {
    return salary + bonus;
}
 let totalSalary = calculateSalary(35000, 3000)
 console.log(totalSalary);


// //  Task 17 - Scope Checking
// function employeeLogin() {
//     if (true) {
//         var companyName = "Stackly IT";
//         let employeeId = "EMP101";
//         const password = "12345";
//     }
//     console.log(companyName);  // Works
//     console.log(employeeId);   // Error
//     console.log(password);     // Error
// }
// employeeLogin();



// Task 18 - Customer Orders
let orders=[
"Pizza",
"Burger",
"Pizza",
"Sandwich",
"Pizza"
]
let first = orders.indexOf("Pizza");
let last = orders.lastIndexOf("Pizza");
console.log("First Index: ", first);
console.log("Last Index: ", last);


// Task 19 - Flatten Product Categories
let items=[1,2,[3,4,[5,6]]]
let flat = items.flat(Infinity);
console.log(flat);


// Task 20 - Mini Shopping Cart Challenge
// Perform the following:

let cart=["Mouse","Keyboard"]
// Add "Monitor" using push().
cart.push("Monitor")
console.log(cart);

// Add "Laptop" at the beginning.
cart.unshift("Laptop")
// Remove "Keyboard" using splice().
cart.splice(2, 1);
// Check whether "Mouse" exists.
let present = cart.includes("Mouse");
console.log(present);
// Merge with using the spread operator.
 let accessories=["Webcam","Speaker"]
 carts = [...cart, ...accessories];
// Finally print the completed cart.
console.log(carts);

