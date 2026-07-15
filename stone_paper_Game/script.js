let stone=document.querySelector("#stone");
let paper=document.querySelector("#paper");
let sc=document.querySelector("#sc");
let comp_choice=Math.floor(Math.random()*3);
let user_choice;
let us=document.querySelector("#pls");
let cs=document.querySelector("#cs");
let display=document.querySelector(".diplay");
let tus=0,tcs=0;
stone.addEventListener("click",()=>{
    user_choice=0;
    comp_choice=Math.floor(Math.random()*3);
    setInterval(compshow(),1000);
    result();
});
paper.addEventListener("click",()=>{
    user_choice=1;
    comp_choice=Math.floor(Math.random()*3);
    setInterval(compshow(),1000);
    result();
})
sc.addEventListener("click",()=>{
    user_choice=2;
    comp_choice=Math.floor(Math.random()*3);
    compshow();
    result();
})

function result(){
    console.log(`${user_choice} ${comp_choice}`);
    if(comp_choice===user_choice)
    {
        display.innerHTML="Match is TIE!!";
    }
    if((comp_choice==0 && user_choice==2)||(comp_choice==1 && user_choice==0)||(comp_choice==2 && user_choice==1))
    {
        display.innerHTML="Computer is WIN!!";
        tcs++;
        let str=new String(tcs);
        cs.innerHTML=str
    }
    if((user_choice==0 && comp_choice==2)||(user_choice==1 && comp_choice==0)||(user_choice==2 && comp_choice==1))
    {
        display.innerHTML="You are WIN!!";
        tus++;
        let str=new String(tus);
        us.innerHTML=str;
    }
}
function compshow()
{
    if(comp_choice==0)
    {
        stone.style.backgroundColor="red";
    }
    if(comp_choice===1)
    {
        paper.style.backgroundColor="red";
    }
    if(comp_choice==2)
    {
        sc.style.backgroundColor="red";
    }
    setTimeout(()=>{
        stone.style.backgroundColor="";
        paper.style.backgroundColor="";
        sc.style.backgroundColor="";
    },1000);
}
