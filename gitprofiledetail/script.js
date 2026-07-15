let nam=document.querySelector("#na")
let btn=document.querySelector("button")
let data
let h1=document.querySelector("h1")
let img=document.querySelector("img")
let fol=document.querySelector("#fol")
let ot=document.querySelector(".output")
ot.hidden=true
let repono=document.querySelector("#repono")
let url=`https://api.github.com/users/`
function updateval(){
    ot.hidden=false
    h1.innerText=data.login
    img.src=data.avatar_url
    let str=fol.innerText
    str+=String(data.followers)
    fol.innerText=str
    str=null
    str=repono.innerText
    str+=String(data.public_repos)
    repono.innerText=str
    img.style.border="5px solid black"
    img.style.borderRadius="5px"
    let a=document.createElement("a")
    a.href=String(data.html_url)
    a.innerText=data.login
    a.target="new"
    ot.appendChild(a)
    ot.style.textAlign="center"
}
async function datagen() {
    try{
        let dat=await fetch(url)
        data=await dat.json()
        console.log(data)
        if(data.message==="Not Found")
        {
            alert("User not found")
            window.location.reload()
        }
        updateval()
    }
    catch(e){
        console.log("Error is"+e)
    }
}
btn.addEventListener("click",()=>{
    url+=nam.value
    console.log(url)
    datagen()
})
