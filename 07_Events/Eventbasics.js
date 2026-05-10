//events ke baare mein sab kuch bhai mere 

const { Children } = require("react");

//  < h1 onclick="alert('hello ji ')"></h1>


//  queryselector("").onclick=function(){}


//  addEventListener('event',function(){},false )


// *************IMP EVENTS************

// ->click,dblclick,mousemove
// ->keydown(jab koi bhi key press krenge tb activate hoga ya kaha jaaye fire hoga )


// ***************** Event object properties*****************

// ->type
// ->target//html element jise click ya interact kiya gya ho 
// ->timestamp
// ->preventDefault()//yeh ek method ha mtlb kisi bhi event ke default behavior ko rokta haa 
// ->clientX/clientY //yeh bhai x aur y coordinate batata ha yrr browser se x distance frome left aur y distance from top
// ->screenX/screenY //yeh bhai x aur y coordinate hi bata rha hota ha but bhai jo monitor ya screen ka actual size hota h usse 
// ->currentTarget   //yeh usko point krta ha jo actual mein event listen kr rha hota ha mtlb jispr actual mein event lagaa hua hota ha 
// ->defaultPrevented//yeh bhi ha ek jo ki true or false bataayega based on whether the default behavior is prevented or not




//***********IMP PROPERTIES HAI DOM KI HI************


//agar kisi property mein node h means text,comments wgaara bhi included ha yrr 

//aur agr node nhi ha mtlb keva element hi consider ho rha hoga aur element means tags buddy u know very well 


// ->parentNode
// ->childNodes
// ->Children
// ->nextElementSibling
// ->previousElementSibling
// ->firstElementChild
// ->lastElementChild


//jitni bhi properties ha in js vo bhai camel case  mein likhte ha but jaise event ke name ha vo to small mein hi haa yrr but unki properties camel case mein ha 


//yeh jo eventlistener ha yeeh kisi ek id pr lagaa diya ya class pr ya kisi particular element pr lagaa diya kaise bhi kr sakte ha pr pehle select krna is very imp bhai aur single id ,class ya element hi ho bhale hi us partcular class ,id wagaara ke andar kitne bhi elements ho usse itna khas koi mtlb nhi ha 