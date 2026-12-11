// /// Interface ////

// interface Address{
    
//       city: string;
//       country: string;
//       pincode: number;
//       houseNO?: number;
// };

// ///  ? ? its means in typescript optional mean we can put this in any object or not 

// /// optional property call this ? if any declare 

// interface User {
//     name: string;
//     age: number;
//     address: Address
// };
//  /// interface can use another interfaec //?

//  interface Office {
//     address: Address

// };

// let user: User = {
//     name: "balaji",
//     age: 20,
//     address: {
//         city: "five area",
//         country: "uus",
//         pincode: 4040,

//     },
// };

// function islegal(user: User): boolean{
//     if( user.age >= 18) {
//         return true
//     } else {
//         return false
//     }
// }


// const ans = islegal(user)
//  if (ans) { 
//     console.log("I am legal")
//  } else {
//     console.log("I am ilegal");
    
//  }

/// interface in function
// interface People {
//     name: string,
//     age: number,
//     greet: () => string,

//     greet2?(): string,
// }

// let person: People  ={
//     name: "balaji",
//     age: 20,
//     greet: () => {
//         return "hi"
//     }
// }


// let greeting  = person.greet()
// console.log(greeting);

////   Implementing interfaces
 
// interface User {
//     name: string,
//     age: number,
//     islegal?(): boolean,
// }

// class Manager implements User {
//     name: string;
//     age: number;
//     constructor(name: string, age: number) {
//         this.name = name;
//         this.age = age;
//     }

//     islegal() {
//         return this.age > 18
//     }
//     }
// class God extends Manager {
//     constructor(name: string, age: number) {
//         super(name, age)
//     }
// }


// interview question what is difference types and interface

// what is difference between  types and interface (ANS)=> is interface can be implement into and class
//what is difference between Abstract class and types   


// abstract class User {
//     name: string;
//     constructor(name:string) {
//         this.name =  name;
//     }

//     abstract greet: () => string;
//     hello() {
//         console.log("hi there");
        
//     }
// }

// class Employee extends User {
//     name: string;
//     constructor(name: string) {
//         super(name)
//         this.name = name;
//     }
//     greet()  {
//         return "hi" + this.name
//     }
// }


// interface

// interface User {
//     name: string;
//     age: number;
// }

//// type // how we defined the type

// type User = {
//     name: string;
//     age: number;
// }


// intersection 

// type Employee = {
//     name: string;
//     startDate: string;
// };

// type Manager = {
//     name: string;
//     department: string;
// };


// type TeamLead = Employee & Manager;

// let e: Employee = {
//     name: "balaji",
//     startDate: "01-02-2004",
// };

// let m: Manager = {
//     name: "raman",
//     department: "plumber",

// };

// let t: TeamLead = {
//     name: "raju",
//     startDate: "01-02-2004",
//     department: "plumber",
// };

// union ///////////////////////////////////////// 

/// ARRAYS in TS ///////////////////////////////////////


interface User {
    firstname: string;
    lastname: string;
    age: number;
}

function filterUsers(users: User[]) {
    let ans = [];
    for(let i = 0; i < users.length; i++) {
        if (users[i].age > 18) {
            ans.push(users[i]);
        }
    }
    return ans;
}

const filteredUsers = filterUsers([
    {
        firstname: "balaji",
        lastname: "chn",
        age: 20,
    },
]);

console.log(filteredUsers);
