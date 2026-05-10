// "use strict"//bas aise hi likha ha yaad rhe jisse u know n iska object se koi lena dena nhi ha bhai


//singleton object
//agar ham constructor ki tarah declar krenge object ko to vo singleton object hi banta ha 
//Object.create 


//const tinderuser=new Object()   (iske andar bahar se properties add kr sakte ha bhai aur iska output jo ha vo literal jaisa hi hota ha bhai koi as such chaap nhi ha)


//object literals padhenge filhaal ok ..do hi type se declare kraa jaa sakta ha object literals aur constructor type ok ji 

const mysym=Symbol("this is a description of the symbol being made")


const jsuser={
        
    // mysym:29,

    [mysym]:29,
      name:"dev",
      age:21,
      location:"Gurgaon",
      email:"devbhasin0587@gmail.com"
                           // iske andar ham jitni bhi keys dete ha jo bhi u know un  sabko as a string treat kiya jaata ha mtlb ki jo keys di ha vo as a string store hoti h values un string ki kuch bhi ho sakti hai koi bhi datatypes but keys ko as a string dekhta ha compiler 


}
// console.log(typeof jsuser.mysym);//number dega agar symbol as a key use nhi krenge u know 
// console.log(typeof jsuser.mysym);//undefined de rha ha bhai u know n kyunki symbol type ko object mein access krne ke liye second way se hi possible hai bhai mere 

// console.log(typeof jsuser[mysym ]);//de yeh bhi number hi rha hai output but vhi h correct syntax hki baat hai bhai 
// console.log(jsuser.mysym);//undefined aayega kyunki the only way to access the sumbol of the object is using bracket method 

// console.log(jsuser[mysym])//29


// Object.freeze(jsuser)//now object jsuser is unchangeable bhai 




// let myfunction=function()
// {
//     console.log("this is a function");
    
// }
// console.log(myfunction());//()<-yeh lagaana padhega agr function ke andar jo hai usko access krna ha to 


// jsuser.greeting=function()
// {
//     console.log("hello js user ");   //yeh dekh bahar se main ek aur property add kr rha hu in the object unlike that of cpp language

    
// }

//  console.log(jsuser.greeting());//hello js user

// console.log(jsuser.greeting);//[Function (anonymous)]



// jsuser.greetingtwo=function()
// {
//     console.log(`hello js user , ${this.name}`);   //yeh dekh bahar se main ek aur property add kr rha hu in the object unlike that of cpp language

    
// }
// console.log(jsuser.greetingtwo());//hello js user , dev


const obj1={1:"a",2:"b"}
const obj2={3:"c",4:"d"}
const obj3={5:"e",6:"f"}

// //assign method ka jo syntax hota ha 
// //const anyobj=Object.assign(target,source)
// //target jismein value copy ho rhi hoti ha aur source mtlb jinki value copy ho rhi hoti ha 
// const obj4=Object.assign({},obj1,obj2,obj3)

// console.log(obj4);


//another way to do so it is much of array jaise array mein array copy krne ke liye krte the array ka syntax ke saath similar ismein kr rhe ha 

// const obj4={...obj1,...obj2,...obj3}
// console.log(obj4);
 

//database se jab bhi information aayegi usually it will come in the form of arrays of objects

// const databasearray=[
//     {
// name:"dev",
// age:"21"
//     },
//     {
// name:"bhasin",
// title:"surname"
//     }
// ]

// console.log(databasearray[1].title);


// console.log(Object.keys(jsuser));//[ 'name', 'age', 'location', 'email' ](dekh bhai yeh sabhi keys ko as a array store kr deta h u know aur jab loops wagaara krenge it will help a lot)

// console.log(Object.values(jsuser)); 
// console.log(Object.entries(jsuser)); //saari entries de dega yrr object ki u know key alon with the values array ke form mein ek array mein ek key aur uska value aise jitni bhi properties hongi us hisaab se cheeje ho jaayengi u know 



// console.log(jsuser.hasOwnProperty("location"));


// *****************de structure of objects (array ka bhi hota ha will se about it later on)*****************


// const{location}=jsuser
// console.log(location);



// const{location:jagah}=jsuser
// console.log(jagah);

//****************JSON*******************

//jaroori nhi ki APIs jo ha vo object ke form mein hi mile hamein kabhi kabhi array of object ke form mein bhi milti ha a=hamein APIs 

// {
//     "coursename":"javascript",
//     "price":555,
//     "courseInstructor":"hitesh chaudhary"

// }


//JSON means javascript object notations 