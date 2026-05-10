
//bhai in javascript lowercase aur uppercase boht sambhal ke use krna ha aur infact syntax bhi jaraa dhyan se bhai mere mtlb ki agar string ya number particularly define kr rhe ho to bhai mere S capital hoga in defining string and N capital hoga in defining number bhai 

// aur bhi jo function ha in case of prototype vo function h but in this case length is not a function unlike the cpp tum samajh rhe ho n

// const name=new String("DEV")
// console.log(typeof name);//yeh object de rha ha kyunki jis tareeke se hamne define kiya h vo ek object ka hi tareeka ha 

// const name="dev"
// console.log(typeof name);yeh ek string de rha hai 

// const name="Dev"
const repocount= 25

// console.log(name +repocount +" value");+ ki jagah ,bhi use krte the but u know ab nhi krna chahiye n hi + n , not the appropraite practice now a days galat nhi ha pr standard coder type nhi ha 



// console.log(`hello my name is ${name} and my repo is ${repocount}`);//better way to concatenate the strings 


// console.log();
// console.log(name[0])//isko array mt samjho bhai yeh key aur value waala concept ha   
 const gamename= new String ("devbhasin")

//  console.log(gamename);//[String:'devbhasin'](output yeh aa rha hai)
//  console.log(name);


// console.log(gamename[5]);//start 0 se hi hota ha bhai mere 

// console.log(name.length);//3

// console.log(name.toUpperCase());//yeh function aise hi likhte ha exact lower upper case jaise ha waise hi 
// console.log(name.toLowerCase());


// let capitalname=gamename.toUpperCase()

// console.log(capitalname);//DEVBHASIN(I told n bhai samajh aa rha h kaafi acche se mujhe sab )


// console.log(gamename.indexOf("s"));//string ko ham single colon ya double colon kisi se bhi present kr sakte ha usmein koi chaap nhi ha bhai mere 



// console.log(gamename.substring(3,9));//substring is also just great bhai mere u know n ki starting number ya u say index jo daalenge vo include hota ha pr ending number or index jo daalenge vo include nhi hoga usse pehle tk hi acciunt mein liya jaayega bhai 
// //in substring (-ve) value is not allowed 

//ek charAt()bhi h function i know how to use

// console.log(gamename.slice(-6,9));//bhasin
// //slice ke andar hi negative value use kr sakta hu aur 
// Negative index ka matlab hai:

// -1 = last character (!)

// -2 = second last (d)

// -6 = 6th from last (W)// character ki baat ho rhi n ki index ki samjh rhe hn bhai peeche se 0 nhi 1 hi mante h pehla element

 let str = "Hello, World!";
// let result = str.slice(7);
// console.log(result);  // Output: "World!"
// Yahaan 7 se leke string ke end tak slice kiya
console.log(str);//original string modify nhi ho rhi hoti h a

// const name="  hello ji  "
// console.log(name.trim());  // (hello ji <-yeh output aaya h means beech ke spaces safe rehte hai)//it clears the extra spaces,tabs and newlines  fron the starting and end of the string 
// console.log(name);



const url="https://dev.com/dev%25bhasin"
// console.log(url.replace(2,9));


// 

// console.log(url.includes("dev"));//true
// console.log(url.includes('d'));//error kyunki bhai d ek string ya u can say character h ya to "" ismein do ya fir '' ismien do
// console.log(url.includes(2));//number h to yeh to bina kisi bhi type ke colon doble colon ke kaam krega hi bhai mere

// const sentence="I am God's favourite child";
// // console.log(sentence.split(" ",2));//['I','am']
// // console.log(sentence.split(" "));
// const newsentence=sentence.split("")
// console.log(newsentence);
// console.log(typeof newsentence);//object de rha hai kyunki split jo ha vo actual mein agar dekha jaaye to string ko array mein badalta haa based on kaha se todhna ha vo ham dete ha u know 
// console.log(sentence);


const firstname="Dev ";
const secondname="Bhasin";

console.log(firstname.concat(secondname));

console.log(firstname);//concat doesnot alter the original string
