
//                   forEach loop


//It is an array method not an object method 


//[{},{},{}]  array of object ki agar baat krein to yeh kaafi use hoga u know ki database se kaafi baar information isi form mein aayegi 
//iske liye yeh forEch kaafi useful hota ha bhai 


// | Loop        | Best For         | Break/Continue Support | Keys or Values |
// | ----------- | ---------------- | ---------------------- | -------------- |
// | `forEach()` | Arrays           | ❌ No                   | Values         |
// | `for...of`  | Arrays/Iterables | ✅ Yes                  | Values         |
// | `for...in`  | Objects          | ✅ Yes                  | Keys           |


// const obj={
//     name:"dev",
//     age:21,

//     location:"Lucknow"

// }


// Object.keys(obj)//u know this give us array includeing all the keys aur ab kyunki array aa gya ha we can use forEach method accordingly bhai 

// Object.keys(obj).forEach( (items)=>{
//     console.log(items);//yeh work kr raha hai bhai mere 
    
// })



const city=["Lucknow","Durgapur","gurugram"]

// city.forEach((item,index,arr)=>{
//     console.log(item,index,arr);
    
// })


//bhai its useful as compared to for loop kyunki  bhai ek to baar baar ptaa lagaane ki jaroorat nhi oadhegi how many elements are there in an array kyunki uske bina to for loop lag bhi nhi sakta hai u know very well 


function person(naam) {
    console.log(naam);
    
}

//ab agr har ek element of array ke liye yeh function use krna hai to we can do that also


// city.forEach(person)//it's great bhai bahar function banaake bhi kaam kr sakte haham baaki forEach jo ha method vo as a argument function hi leta ha chahe vo function andr hi define kro ya bahr define krke andar reference do 

//andar keval function ka reference denge use execute nhi krenge

