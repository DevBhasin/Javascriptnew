//in javascript bhai ek array mein similar elements bhi store kr sakte hai aur bc mixed elements bhi store kr sakte h jo ki different from that in case of cpp
// const myarray1=new Array(1,5,6,9,2)

// console.log(typeof myarray1);//object hi show kr rha ha bhai mere 

// let myarray=[1,8,6,4,3]
// console.log(typeof myarray);//yeh bhi object hi show krega n bhai as u know in datatypes array non-primitive datatype ha aur vo saare jitne bhi non-primitive datatypes ha vo object hi show krenge jab bhi ham unka typeof search krkenge bhai mere 

// ⚠️ Important Notes:
// Original array change nahi hoti — join() returns a new string.

// Agar separator na do, default , lagta hai.



// Method	Kya karta hai
// split()	String ko array banata hai
// join()	Array ko string banata hai






// push() – Add at end
// arr.push(6); 
// console.log(arr); // [1, 2, 3, 4, 5, 6]

// 🔸 pop() – Remove from end
// arr.pop();
// console.log(arr); // [1, 2, 3, 4, 5]


// 🔸 unshift() – Add at start
// arr.unshift(0);
// console.log(arr); // [0, 1, 2, 3, 4, 5]


// 🔸 shift() – Remove from start
// arr.shift();
// console.log(arr); // [1, 2, 3, 4, 5]


// console.log(myarray.indexOf(5));//-1 as it is not in the array
// console.log(myarray.includes(5));


// let newarray=myarray.join()  //poore ek array ke sabhi elements ko join kr deta ha aur unhe ek string bana deta ha 

// console.log(newarray);//1,8,6,4,3
// console.log(typeof newarray);//string


// myarray=myarray.join();

// console.log(myarray);//kaam kr gya h


// myarray=myarray.join("-")
// console.log(myarray);//1-8-6-4-3


// myarray=myarray.join("*")
// console.log(myarray);//1*8*6*4*3


// arr.splice(2, 1, 99); // Replace 1 item at index 2 with 99
// console.log(arr); // [1, 2, 99, 4, 5]


// const arr=[1,2,8,4,5,6]

// arr.slice(1,4)
// console.log(arr);//[ 1, 2, 8, 4, 5, 6 ] (original array change nhi kr rha hota ha slice)

// arr.splice(1,4)//mtlb itne index ka part hi nikal diya h hamne aur kahi store bhi nhi kiya ha usko 
// console.log(arr);//[ 1 ](originak array mein yeh change kr deta ha )
//aur bhai const tha array fir bhi change ho gya h tum samajh rhe ho 
// arr.push(8)
// console.log(arr);//[ 1, 2, 8, 4, 5, 6, 8 ](mtlb bhai saare opertaions kaam kr rhe ha bas vo particular variable ko kisi aur value se assign nhi kr sakte ha what i believe)
// console.log(arr.slice(2,3));

// console.log(arr.splice(1,2));//great h bhai iska mtlb ha ki index 1 se start krke uske baad jo bhi mention h utne no. delete krdo bc original array se 


// arr.splice(0, 1) → index 0 se 1 element delete karo.

// Index 0 pe kya hai? 1

// Toh 1 delete ho gaya, aur splice() ne delete hua element [1] return kiya.

// Baaki array ban gaya: [2, 8, 4, 5]




// let narr=arr.splice(2,3)

// console.log(narr);

//u know n bhai push ,pop,unshift,shift yeh sab bhai original array mein changes laate ha i know 

const marvel_heros=["thor","Ironman","Spiderman"]

const dc_heros=["superman","flash","batman"]


// marvel_heros.push(dc_heros)//u know ki original arraymein hi change laata ha 

// console.log(marvel_heros);//[ 'thor', 'Ironman', 'Spiderman', [ 'superman', 'flash', 'batman' ] ]  


// marvel_heros.concat(dc_heros)

// console.log(marvel_heros);//[ 'thor', 'Ironman', 'Spiderman' ]


// const allheros=marvel_heros.concat(dc_heros)

// console.log(allheros);//[ 'thor', 'Ironman', 'Spiderman', 'superman', 'flash', 'batman' ]


// const allnewheros=[...marvel_heros,...dc_heros]
// console.log(allnewheros);//jyaada tar yehi use krte hai bhai mere 


// console.log(Array.isArray("DEVBHASIN"))
// console.log(Array.from("DEVBHASIN")


let score1=[100,400,500];
let score2=200;
let score3=300;


// console.log(Array.of(score1,score2,score3));//jo bhi element daalte hai unka yeh array banaa deta ha 

// let arr1=[1,2,3,[4,5,6],7,8,[9,10,11]]


// console.log(arr1.flat());//original array mein koi changes nhi hote ha 
// console.log(arr1);  





