//            Promise is an object bhai


//               PROMISE HAS THREE STATES

// ->Pending    (shuru hua ha )
// ->Fulfilled  (successfully completed )
// ->Rejected   (failed)


// as we  know ki javascript ek synchronised language ha if.e single threaded language jis sequence mein code likhenge usi sequence mein execute hota ha but in real world scenario jab information server se fetch wgaara krni hoti ha to yeh process time leta ha aur agar aise cheejo ko promise mein nhi krenge to app hang ho jaayegi isliye promise banaate ha jisse jab vo particular action complete ho jaaye tab hamein result mil jaaye tb tk jo baaki ka code h vo execute hoga araam se yeh boht imp h 






//then aur catch bhi ek function hi ha jo ki call back function le rhe hote ha 

// .then() ->resolve()  ko handle kr rha hota ha bhai 
// .catch()->reject() ko handle kr rha hota ha

// ab yeh jo resolve h yeh kisi bhi type ki infi de sakta h tum smjh rhe  n mtlb String,array kuch bhi haala ki  mainly to object deta h yrr



// new Promise(function(resolve,reject){

// setTimeout(function(){

// //resolve()//yehh setTimeout ke concole se pehle execute krwaaaya h fir bhi bhai execution pehle setTimeout waale function ka ho rha ha bhai aur hone bhi chahiye
//     console.log("first async task completed")

    
// },1000)

//  resolve()//jab yaha pr likh rhe ha to bhai pehle print ho rha ha then waal apart kyunki hoga bhi yrr yahi to ha khel async ka see setTimeout()jo h vo 1 sec baad apne andar ka fucntion chlaayega tab tk bhai resolve function call ho jaayega jo ki connect krta ha then ko aur pehle vo print ho jaayega 

// }).then(function(){
//     console.log("promise completed")
// })




//promise isliye banaa rhe ha jisse agar koi action time le to usko uska time de sake aur baaki code effect n ho


const promiseTwo=new Promise((resolve,reject)=>{

console.log("task completed once again")

resolve({username:"dev",password:2564})//yeh bhai ham in-built resolve function ko call kr rhe hai yrr aur vo kuch bhi argument mein pass kr sakta ha aur jo pass krta ha uska access ham .then se krte ha 

})


//yaha seedha jo hamne promise khud banaya tha usmein dircetly hi object hi pass ho rha tha to ham access kr sakte ha 

// promiseTwo.then((user)=>{

//     console.log(user.username);
    
// })


//but in general jab ham fetch kr rhe hote ha bhai to vo string ya text mein aa rha hota ha to jo .then ke andar hota ha uske baad .json() lagana padheg bhai aur yeh jo bhi fetch as a string ya aisa kuch mein aa rha hai usko bhai javascipt object bnaa dega aur as a promise hi dega yrr to again .then() ka use kr lenge bhai ji 



// obvious h yrr .then    .catch yeh promise ke saath hi aayenge bhai aur resolve aur reject se attach hote ha jab bhi api and all se request aati ha ya jaati ha to and u know the structure very well
