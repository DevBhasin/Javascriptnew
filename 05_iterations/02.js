//for of loop  quite similar to range based for loop in cpp 

// aur yeh jo for of loop hota ha yeh bhai mere javascript specific loop ha samajh rha n


//mainly yeh array specific loops ha baaki loop to sabke liye use kr skte ha pr yeh array specific hote hai

// for (const element of object) {

//     //hereobject means anuthing it can be object it can be array it can be string tum samajh rhe n 
    
// }


//normal for loop mein let hi use krenge usmein const i= mt kr dena galat ho jaayega but 

//(for of) loop mein const bhi use kr skte ha vo bhi tabhi jab anad hi declare bhi kr rhe ho 

// const arr=["hello","hai","ji"]

// for(const i of arr)
// {
//     console.log(i);
    
// }


// iterable: Array, String, Set, Map, etc


//maps 

const map= new Map()

// map.set("IN",'INDIA')
// map.set("CAN",'CANADA')
// map.set("EN",'ENGLAND')
// map.set("IN",'AUSTRALIA')//ONLY UNIQUE KEYS ALLOWED JUST LIKE CPP BHAI 


//  console.log(map);

// for(const key of map)
// {
//     console.log(key);  //yeh array ki tarah output de rha hai bhai 
    
// }



// for(const [key,values] of map)
// {
//     console.log(`${key} :- ${values}`);
    
// }

const obj={
    name:"dev",
    age:21,

    location:"Lucknow"

}



// for(const i of obj)
// {
// console.log(i);       //mmeans object ko iterate nhi kr sakte throgh this loop

// }


