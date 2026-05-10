//jo coding environment hota ha aur j brwoser ka console hota ha dono ka jo global scope hota ha vo alag hota ha u know

//in coding environment global scope doge to u will get {}


//in browser global scope jo ha vo window ke under aata ha 
//but in coding environment it is not so ok this






//in javascript we consider undefined and {} as the false statement u know yeh bhai if else wagaara ke liye bataa rha main 


//aur u know very clearly ki chote bacche badho ki ice-ceam cheen sakte ha bu tbadhe krenge yeh kitne bure lageneg to simikarly badhe nhi kr sakte aisa in scope also 
//above i talking abut the nested scope





// ++++++++++++++++INTERESTING (HOISTING)+++++++++++++++++


// abhi tk u know only two ways to define the function but aur bhi hote hai we will se later 

//[pehla method u can say function definition]


// console.log(addone(5));
function addone(num)
{
    return num+1          //the goood thing in javascript is ki ismein n to double colon aur sigle colon ka chaap hota ha in case of string aur n hi bhai vo jo colonlagaate ha at then end uska koi chaap hota halagaana h lagaao vrna agr nhi bhi lagaaya to bhi kou chaap nhi hai 

}








//[doosra h isko waise professionally function expression  kaha jaata hai]

//ismien ek variable mein store kr rhe hote hai already varaible ko 


// console.log(addtwo(5))  //yeh error throw kr dega bhai mere kyunki yrr define krne se pehle call kr rhe ha but in case of function declaration aisa nhi hota ha good thing ha jo  
const addtwo=function(num){

    return num+2
}



