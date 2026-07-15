let btn=[]
let levels=[2,3,4,5,6,7,8,9,12,14,16,20]
let levelpat=[]
let userpat=[]
let patshow=false
let st=true
let levelin=0;
let btnind=[0,1,2,3,4];
let h3=document.querySelector("h3")
let start=document.querySelector("#start")
let stop=document.querySelector("#stop")
btn[0]=document.querySelector("#bt1")
btn[1]=document.querySelector("#bt2")
btn[2]=document.querySelector("#bt3")
btn[3]=document.querySelector("#bt4")
btn[4]=document.querySelector("#bt5")
function disbut(val){
    btn.forEach((bt)=>{
        bt.disabled = val;
    })
}
function generator(){
    for(let i=0;i<levels[levelin];i++)
    {
        levelpat[i]=Math.floor(Math.random()*btnind.length)
    }
    levelin++;
    if(levelin==levels.length){
        h3.innerText="press reload to play again!!"
        start.disabled=true;
    }
    console.log(levelpat)
}
function showlevel(){
    let ind=1;
    let interval;
    btn[levelpat[0]].classList.add("active-glow")
    h3.innerText=btn[levelpat[0]].value
    interval=setInterval(()=>{
        btn[levelpat[ind-1]].classList.remove("active-glow")
        if(ind<levelpat.length){
            btn[levelpat[ind]].classList.add("active-glow");
            h3.innerText=btn[levelpat[ind]].value;
        }
        else{
            h3.innerText="click on the buttons"
            clearInterval(interval)
        }
        ind++
    },1500)
}
start.addEventListener("click",()=>{
    disbut(true)
    if(st){
        st=false
        start.innerText="Next"
    }
    generator()
    showlevel()
    start.disabled=true
    disbut(false)
})
stop.addEventListener("click",()=>{
    location.reload();
})
 btn.forEach((bt)=>{
    bt.addEventListener("click",()=>{
        userpat.push(parseInt(bt.value))
        console.log(userpat);
        if(userpat.length==levelpat.length){
            disbut(true)
            if(userpat.every((val, index) => val === levelpat[index])){
                h3.innerText="you won!!press next";
                userpat=[]
                start.disabled=false
            }
            else{
                h3.innerText="you Lose!!press reload"
            }
        }
    })
})