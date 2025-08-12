//////////////                  OBJECTS                /////////////////////////

// let obj1 = {
//     name:"abhayyyy",
//     age:22,
//     city:"grNoida"
// }
// console.log(obj1.name);

// //<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// let obj2 = {
//     name:"abhay",
//     age: 22,
//     city: 'GrNoida',
//     bio:function(){
//         console.log(`${this.name} and ${this.age}`);
        
//     }
// };
// obj2.bio()

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// var user = {
//     name:"abhay",
//     age:21,
//     proffesion:"developer",
//     hobbies:['Reading','Dancing']
// };
// user.name
// user.hobbies;
// console.log(user.name);
// console.log(user.hobbies);

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>.

// function Car (make, model, year) {
//     this.make = make;
//     this.model = model;
//     this.year = year;
// }

// const car1 = new Car('eagle','talon Tsi',1993);
// console.log(car1);

// /////<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// class Rectangle{
//     constructor(height,width){
//         this.height = height;
//         this.wodth = width;
//     }
// }
// const square = new Rectangle(10,10)
// console.log(square);

// //<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

// const user = {
//     a:'student',
//     b:'42',
// };
// console.log(Object.keys(user));
// console.log(Object.values(user));

//<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

function Id(name,age){
   this.name = name;
   this.age = age;
}
const info = new Id('abhay',21)
console.log(info);

class Id1{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
}
const info1 = new Id1('abbhay',22)
console.log(info1);

const str = "abhay";
console.log(...str);

