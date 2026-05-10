//  Oops u know very well 


//4 pillars of  Oops 

// ->Encapsulation(vhi yrr object ya classes jo banaate ha usmein secured hoti ha yrr mtlb ek scope ke andar hota ha sab properties and methods )
// ->Inheritance(choti classes jo hai vo badhi classes ki properties and methods jo chahe access kr sakti ha  )
// ->Polymorphism(mtlb ek hi method jo ha vo different kaam kr sakta ha   )
// ->Abstraction(mtlb imp cheeze hi dikhata ha aur jo complex logic hote ha vo user se chupa ke rkhta ha  )


 // **************new************
 

 //u know n object ko define krne ka do method hota ha ek to object literal hota ha aur ek constructor method hota ha 

 //aur jo constructor method hota ha vo non-singleton hota ha aur jo object literal waal ahota ha vo singleton hota ha bhai mere 

 //connstructor method just because jab bhi calling hogi bhai mere vo new  keyword ki wajah se harr baar nayi cheej dega samjh rhe ho n
 
//  const user=new Object()//constructo method 

//  const user1={

//  }//object literal method h bai yeh 


//normal conventional tareeka h n bhai jaise function ke andar normal object declare hua ha aur value li gyi ha to bhai jo bhi hoga mtlb calling wagaara vo bhai mere normal jaise function calling wgaara hoti ha waise hi hoga n v



// function user(username,logincount,isloggedin)
// {
//     const userobj={
//     naam:username,
//     ct:logincount,
//     login:isloggedin

// }
// return userobj

// }

// const storeobj=user("dev",15,true)

// const storeobj2=user('piyush',15,true)

// console.log(storeobj);//{ naam: 'dev', ct: 15, login: true }
// console.log(storeobj2);//{ naam: 'piyush', ct: 15, login: true }


//ab aata ha this ek method this kya krta ha u know very well ki ek empty object create kr deta ha 

// function user()
// {
//     console.log(this);  //function ke andar this use krte ha bhai mere to ek object banta ha aur uske andar kaafi properties bhi hoti h jinka hamne use nhi kiya hota ha but h ek object create hota ha 
             
                         
// }

// user()

// u know n jab function define kr rhe hote ha bhai usmein jo parameters likhte ha bhai vo actual mein varibales hi hote ha yrr isliye to jab this lagaa rhe h to cheeje  ho jaati ha 

// const user= ()=>{
//    console.log(this);
    
// }  //    arrow function ke andar jo this krte ha vo bhai empty object hi deta ha but but normal funtion mein u know ki kya detaa ha

// user()  //arrow fun ka apna this nhi hota ha bhai isliye vo global waala this ki value deta ha aur isliye usko as a constructor use nhi kiya jaa sakta ha bhai mere 

// const user=function()
// {
//     console.log(this);
    
// }                //yeh bhi constructor ban jaata h bhai aur iska bhi function definition ki tarah poora same scene hota ha brother

            
// user()

function user1(username,logincount,isloggedin)
{
    this.username=username
    this.logincount=logincount     //backend mein cheeje kaise chal rhi hogi i know very well see now i know very clearly ki jab bhi ham function banaate ha to uska andar ka jo this hota ha vo ek object ko access krta ha jo ki uska apna hota ha aur jab this.kuch bhi likhte ha to as u know jo constructor method hota ha usmein in js bahar se bihi tum properties anadr daal sakte ho waise hi this. krke ham jo function ham banaate ha uske anda rjo uska apna object hota h uske andar ek value ham daal dete ha aur bhai return kuch krne ki koi 

    this.isloggedin=isloggedin
   

    return this //dekh bhai jab tum function jo define kr rhe ho uske andar ka jo object h bhai vo access kroge tab to return krna hi padhega bhai mere     
      
                 //lekin jab new lagaenge to har baar vo ek naya object banaayega isliye tb kuch return krne ki need nhi hogi kyunki jab call krunga new lagaake bhai mere tb kyunki yrr ek naya object banaega new aur jo yeh this lagaake properties wagaara lagaa rha bhai mere vo isi new ke object mein  store hoga to return ki koi jaroorat hi nhi hogi 

}


//jo bhi function ke andar ka object h vo to function ke anadr hi ha n bhai koi js mein thodi decalaration hui h uski isliye bhai kisi mein store to krna hi padhega bhai

// const naam=user1('dev',14,true)


// const naam2=user1('piyush',16,true)


// console.log(naam);   //agr new n likhe to bhai mere original function ke jo object h uske andar hi to backend mein dircet changes chal rhe honge bhai yrr

// const naam =new user1('dev',14,true)

// console.log(naam);


































