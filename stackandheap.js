// stack(primitive) jo bhi stack mein jaayega uski copy hi jaayegi 
// heap(non-primitive)jo bhi heap mein jaata h uska reference jaata ha mtlb tum samjh rhe n 


//all primitive datatypes are stored in the stack 

// let myname="DevBhasin";

// let name1=myname;     //copy hi gyi hogi myname ki 
                           
// name1="Deva";

// console.log(myname);
// console.log(name1);


let userone={
    age:"22",                 
    email:"dev@gmail.com"

}

let usertwo=userone;

usertwo.age="21"

console.log(userone);//ismein bhi age 21
console.log(usertwo);//ismein bhi age 21
