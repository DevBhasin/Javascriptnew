//+++++++++filter()method++++++++++


//this is also an array method jab kisi element ko filter krna kyunki forEach method yeh nhi kr paa rha tha vo kuch bhi return nhi kr rha hota ha 

const mynums=[1,2,3,4,5,6]

// mynums.forEach( (num)=>{
//     console.log(num);
    
// })



//   const number=mynums.filter( (num)=>num>4)

// console.log(number);


//filter bhai filter out krke element return krta ha mtlb filtered array hi return krta ha ab chahe vo array of objects hi kyun n ho aur agar array of objects hoga to condition ke according array of objects hi return krega yeh method


// const hanji=mynums.map( (item)=> (item*item))

// console.log(hanji);

//map aur filter mein yeh difference h ki map har ek element of the array pr kaam krta ha kuch filter out krke specific elements nhi print krta h unlike filter 


// const hanji=mynums.map( (item)=>item>4)
// console.log(hanji);//[ false, false, false, false, true,true ]

//u can see map lagaaya to filter krne ke bajaaye true false de diya according to the condition whether its true or false 



//agar kuch modification krna ho in each element of the array  bhai mere to map ka use krna aur agar kisi particular condition apply krke filter out krna ho mtlb kuch condition based eleemnts hi return krwane ho to bhai filter ka use krna bhai mere aur agar ek particular single value chahiye ho from the entire array to bhai ham use krege reduced iteration method 

//aur reduced array method mein bhi sam earrow function ka hi use krenge but ismein kya ho raha hota ha as the parameters do parameters hote ha bhai mere ek accumulator aur doosra curr(current value ) u know cheeje kaise chalti ha 


//SYNTAX OF REDUCED ARRAY METHOD BHAI 


// array.reduce((acc, curr) => {
//     return acc + curr;
// }, initialValue);