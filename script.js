*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Poppins',sans-serif;
}

html,body{
width:100%;
height:100%;
overflow:hidden;
background:#0b0618;
color:#fff;
}

#bg{
position:fixed;
inset:0;
background:linear-gradient(-45deg,#120020,#2b0b55,#511281,#190028);
background-size:400% 400%;
animation:bgMove 15s ease infinite;
z-index:-5;
}

@keyframes bgMove{
0%{background-position:0% 50%;}
50%{background-position:100% 50%;}
100%{background-position:0% 50%;}
}

#particles{
position:fixed;
inset:0;
pointer-events:none;
overflow:hidden;
z-index:-1;
}

.heart{
position:absolute;
font-size:18px;
animation:floatUp linear forwards;
opacity:.8;
}

@keyframes floatUp{

0%{
transform:translateY(120vh) scale(.5);
opacity:0;
}

20%{
opacity:1;
}

100%{
transform:translateY(-20vh) scale(1.4);
opacity:0;
}

}

.scene{

position:absolute;

inset:0;

display:flex;

justify-content:center;

align-items:center;

padding:25px;

opacity:0;

visibility:hidden;

transform:scale(.92);

transition:all .7s ease;

}

.scene.active{

opacity:1;

visibility:visible;

transform:scale(1);

}

.card{

width:100%;

max-width:420px;

padding:35px;

border-radius:28px;

background:rgba(255,255,255,.08);

backdrop-filter:blur(18px);

border:1px solid rgba(255,255,255,.18);

box-shadow:0 0 40px rgba(255,105,180,.18);

text-align:center;

animation:popup .7s ease;

}

@keyframes popup{

from{

transform:translateY(40px) scale(.8);

opacity:0;

}

to{

transform:none;

opacity:1;

}

}

h1{

font-size:34px;

margin-bottom:20px;

}

p{

line-height:1.9;

font-size:18px;

color:#f4f4f4;

}

.tap{

margin-top:35px;

font-size:15px;

opacity:.7;

animation:pulse 1.8s infinite;

}

@keyframes pulse{

50%{

transform:scale(1.08);

opacity:1;

}

}

.btns{

display:flex;

gap:15px;

margin-top:30px;

justify-content:center;

}

button{

padding:14px 24px;

border:none;

border-radius:999px;

background:#ff4fa0;

color:#fff;

font-size:16px;

cursor:pointer;

transition:.3s;

}

button:hover{

transform:scale(1.08);

background:#ff2f86;

}// Ripple Effect

document.addEventListener("click",function(e){

const ripple=document.createElement("div");

ripple.className="ripple";

ripple.style.left=e.clientX+"px";

ripple.style.top=e.clientY+"px";

document.body.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},800);

});