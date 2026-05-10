// let score=75



// let score =new Number(25)//[Number: 25](output yeh aa rha hai )//is tareeke se define krte ha n to bhai specify bhi krta ha ki number hi hai
// console.log(score);

// console.log(score.toString());//25
// console.log(score.toString().length);//string ban gya ha n bhai to string ke methods propertir=es bhi use kr sakte ha ham 
// console.log(score.toFixed(3));//25.000
// console.log(score.toFixed(0));//25
// console.log(score.toFixed(1));//25.0

// let amount=1558.455
// console.log(amount.toPrecision(1));//2e+3decimal ke pehle ke around agar precison kroge to bhai ho to jaayega but bhai exponential krke bataa bhi dega ki iske baad teen digits aur the air jaroori bhi hai kyunki decimal ke baad ke digits doesn't create any such difference

// console.log(amount.toPrecision(5));//1548.5


//  console.log(amount.toFixed(2));//yeh bhai kaafi shi hai yrr decimal ke baad kitne digits hone chshiye yeh fix krta hai yeh aur roundup bhi krta ha bhai but agar 5 hh to same rehne deta h roundup mein unlike precison u lnow n

// console.log(amount.toPrecision(2));

// let anotheramt=amount.toPrecision(3);//very imp to know that yeh bhai number ko string banake return krta ha 

// console.log(typeof anotheramt);//string de rha  ha bhai



// let number=59864589

// console.log(number.toLocaleString());//yhe bhi indian standard mein hi show kr rha hai
// console.log(number.toLocaleString("en-IN"));//yhe bhi indian standard mein hi show kr rha hai




//******************MATH***************** 

//Math ek library ha bhai aur ismein hi hamein kaafi saare methods mil rhe hote ha 

// console.log(Math.abs(-4));//4
// console.log(Math.abs(4));//4
// console.log(Math.round(4445.984));//4446

// console.log(Math.ceil(4468.78));//4469
// console.log(Math.floor(4468.78));//4468

// console.log(Math.pow(3,4));//81(power method)

// console.log(Math.sqrt(29));

// console.log(Math.min(5,8,2,0,45,7));
// console.log(Math.max(5,8,2,0,45,7));

console.log(Math.random());//iski value hamesha 0 aur 1 ke beech mein hoti h including both also

// console.log(Math.floor(Math.random()*10+1));  kaafi useful ha when u have to build a dice game u know very well ki 1 aur 6 ke beech mein hi no. chahiye hote ha 


//*************FORMULA**************


// const min=10
// const max=20
// console.log(Math.floor(Math.random()*(max-min+1)+min));
