// //++++++++++++JAVASCRIPT EXECUTION METHOD ++++++++++++++


// // 1->global execution hota hai (this)

// // 2->Memory Creation Phase(Context)

// // 3->Execution phase(Context) 

// let val1=10
// let val2=5
// function addnum(num1,num2){
//     let total=num1+num2
//     return total
// }

// let result1=addnum(val1,val2)
// let result2=addnum(10,2)



// +++++++++++++++++++++MEMORY CREATION PHASE++++++++++++++++++++


// val1->undefined
// val2->undefined
// addnum->definition
// result1->undefined
// result2->undefined



// +++++++++++++++++++++EXECUTION PHASE++++++++++++++++++++

// val1->10
// val2->5

// now bhai result1 ke andar ek function execute ho rha hai aur jab bhi ek function execute hota ha vo alag se apna ek box mein environment tyaar krta ha aur us box ke andar [new variable environment hota ha aur execution thread bhi hoti ha ]

// to again *****MEMORY EXECUTION PHASE BANEGA ********(kyunki global to ek baar ban gya ha u know)

// now kyunki function execute jab ho rha hai usmein bhi ham 2 variable ki entry kra rhe hai n bhai isliye yeh funtion ka execution un dono variable ke liye memory allocate krega hi aur uske baad jo definiton ha usmein bhi ek varibale hai total naam se uski bhi memory allocate krni hi padhegi 

// num1->undefined
// num2->undefined
// total->undefined



// ****** ab again EXECUTION PHASE BANEGA ******
// num1->10
// num2->5
// total->15

// uske baad yeh jo box banaa ha vo delete ho jaayega aur 

// resukt1 mein 15 store ho jaayega

// same case hoga jab result2 ke liye again function call hoga 

// aur yeh sab stack pr ho rha hoga mtlb yeh caalling and all that stuff baaki hitesh sir ne bataaya to tha ki non-primitive datatypes jo hote hai jaise array ,object and function they are made in heap that is keh sakte hai ki unka call by reference hota ha baaki u know






//+++++++++++++++++STACK CALLING +++++++++++++++++++


// sabse pehle global execution context banta ha 

// [global execution context ]

// uske baad usi ke andar function calling ke time pr addnum ka execution context bnta ha 


// [addnum execution context]//yeh poora execute hota hai fir stack se hat jaaata ha 
// [global execution context]

// again [global execution context  ]reh jaata ha in stck kyunki abhi tk execute nhi hua hota ha vo

// fir agin [addnum execution context] aata ha in stack kyunki fir se us function ki calling hoti hai n bhai 

// ab kaisa dikhta hai stack 

// [addnum execution stack ]
// [global execution stack ]

// uske baad u know yrr kya hota ha bhai same 