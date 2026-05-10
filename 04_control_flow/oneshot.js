// if else statement hi ha bhai control flow u know 

if(false)
   { console.log(`ha bhai ji`)
console.log(`if ke bahar hu yrr`);
   }

   if (true)console.log(`same line waala ek method`);
   


   //logical operator && and || 


   //switch case statement


//    switch(expression) {
//   case value1:
//     // code block
//     break;

//   case value2:
//     // code block
//     break;

//   default:
//     // code block
// }


// 🔍 Explanation:
// expression: Jo value evaluate karni hai (e.g., variable)

// case value: Agar expression is value ke equal hai, to is block ka code chalega

// break: Yeh batata hai ki execution yahin ruk jaaye. Agar break nahi likhoge to next case bhi chal jaayega (fall-through hoga).

// default: Jab koi case match na kare tab yeh chalega (optional but useful)


// let day = 2;

// switch(day) {
//   case 2:
//     console.log("Tuesday");

//   case 3:
//     console.log("Wednesday");

//   default:
//     console.log("Invalid");
// }


//break nhi lagaaya to bhai match ke baad ka poora code bhi execute hogya 


// let fruit = "apple";

// switch(fruit) {
//   case "apple":
//     console.log("Red fruit");
//     break;

//   case "banana":
//     console.log("Yellow fruit");
//     break;

//   default:
//     console.log("Unknown fruit");
// }




//falsy 

// | Value       | Type      | Explanation                 |
// | ----------- | --------- | --------------------------- |
// | false     | Boolean   | Obviously false             |
// | 0         | Number    | Zero is falsy               |
// | -0        | Number    | Negative zero is also falsy |
// | 0n        | BigInt    | Zero BigInt is falsy        |
// | "" / '' | String    | Empty string is falsy       |
// | null      | Object    | Represents absence of value |
// | undefined | Undefined | No value assigned           |
// | NaN       | Number    | Not a Number is falsy       |


//  Bas ye 7 hi values falsy hoti hain — baaki sab truthy hoti hain, even:

// " " (space wali string)

// [] (empty array)

// {} (empty object)

// function(){}
// ➡️ All are truthy





let arr = [];

if (arr.length === 0) {
  console.log("Array is empty");
} else {
  console.log("Array is NOT empty");
}



let obj = {};

if (Object.keys(obj).length === 0) {
  console.log("Object is empty");
} else {
  console.log("Object is NOT empty");
}

// Language	    Keyword Used	Example
// JavaScript	null	        let a = null;
// C++	        nullptr	        int* p = nullptr;
// (Old C++)	NULL	        int* p = NULL;



//nullish coalescing operator (??)


//?? ka use tab hota hai jab tum kisi value ke null ya undefined hone par koi default value assign karna chahte ho.

//ternary operator(conditional operator)


(condition)?expression1:expression2//u know yrr very clearly 



