// const user={

//     username:"dev",
//     price:999,

//     welcomeMessage: function(){
//         console.log(`${this.username}, welcome to the website `)//yaha agar this n lagaata to bhai error de rha tha kyunki bhai bataana to padhega hi n ki kis context ka ha username to same scope ka hi h jismein use kr rhe ham isliye bhai this use hota h to refer to the same context
//        console.log(this);
       
//     }


// }


// console.log(this);//{} (browser ke andar global object jo ha vo window ha  aur in node it is empty space )


//  user.welcomeMessage()

// let {username:naam}=user//destructuring the object u kow array ka bhi possible hai pr abhi tk seekha nhi hai 


// console.log(naam);



// function chai(){
    
//     console.log(this)//bhai function ke andar this dete hai to bhai this mein kaafi kuch stored hota hai it,s not like that of object 

// }



// function chai(){
//     let username="dev"
//     console.log(this.username)//undefined de rha hai means this jo ha vo object mein hi use hota ha funtions ke andar use  nhi kr sakte hai 
//     console.log(username)

// }

// chai()


//+++++++++++++ARROW METHOD OF DEFINING FUNCTION++++++++++++++++++

// function retobj(name1,age1){

//     let data={
// name:name1,age:age1
//     }

//     return  data
// }

// console.log(retobj("dev",21));




// function retobj(name1,age1){

   
                          
//     return   {
// name:name1,age:age1
//     }
// }

// console.log(retobj("dev",21));//same output as the above 







//basic syntax ()=>{}   (now u can store thi sarrow function in some variable u know how..)

// const arrfunc=(num1+num2)=>{
// jab bhi culry braces likhenge return likhna hi padhega bhai tabhi return ho rha hoga function
// return num1+num2
//expilicitly defined arrow function bhai mere 
// }


// // const  arrfunc=(num1,num2)=>num1+num2//10
// const  arrfunc=(num1,num2)=>(num1+num2)//10

// //implicitly defined function mtlb ki alag se bataana nhi padh rha ki return kro 

// console.log(arrfunc(2,8));

    
const arrfunc=()=>{

    let username ="dev"
    console.log(this.username);//undefined hi de rha hai output bhai 
    
    console.log(this)   //yeh bhi jo ha {}output de rha hai just likhe global scope
 }

arrfunc()





