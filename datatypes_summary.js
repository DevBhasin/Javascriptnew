//datatypes are divided into two categories based on ki kaise data memory mein store krte  hai aur extract krte ha

// ->primitive(call by value )

//7 types: String,Number,Boolean,null,Symbol,undefined,BigInt



// const id=Symbol('123')//unique banaa rha hai yeh id ko 

// const anotherid=Symbol('123')

// console.log(id===anotherid)//false same value ke baad bhi kyunki symbol is making both id and anotherid different bhai mere 


// const bignumber=641646131651616541651n//n lagaane se apne aap yeh BigInt datatype mein aa jaayega

// console.log(typeof bignumber);(output mein bigint show kr rha ha)

// ->non-primitive(reference type) 

//Arrays,Objects,Functions

//  let heros=["shaktiman","Krissh", "doga"];   //variable ki jagah const bhi banaa sakte ha 

// console.log(heros);
 



 let myobj={
    name:"dev",     //yahi as it is syntax ha objects define krne ka : iski jagah = nhi ho sakta ha  aur end mein , bhi must ha aur objeect mein let or const bhi use nhi hote ha directly naam hi likhna hota ha 
                     //ha jaise array ek variable mein store kra ha hamne kyunki tabhi to access kr paayenge ham vrna to access hi nhi ho paayega waise objects ko bhi put kr sakte ha 
     age:"22"
 }

 console.log(myobj);


// let myfunction=function(){
//     console.log("DevBhasin");
    
// }

// console.log(typeof myfunction);//function aa rha ha data type but actual mein object function aata ha 


//jitne bhi non-primitive h un sabka datatype object hi aata ha 

//symbol ka datatype symbol hi aata h