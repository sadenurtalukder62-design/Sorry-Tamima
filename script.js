*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Poppins',sans-serif;
}

body{
background:#0b0616;
overflow:hidden;
height:100vh;
color:white;
}

.background{
position:fixed;
top:0;
left:0;
width:100%;
height:100%;
background:linear-gradient(135deg,#16052f,#29084b,#080414);
background-size:400% 400%;
animation:bgMove 12s ease infinite;
z-index:-2;
}

@keyframes bgMove{
0%{background-position:0% 50%;}
50%{background-position:100% 50%;}
100%{background-position:0% 50%;}
}

.container,
#scene2,
#scene3,
#scene4{
height:100vh;
display:flex;
justify-content:center;
align-items:center;
padding:25px;
}

.glass{
width:100%;
max-width:420px;
padding:35px;
border-radius:25px;
background:rgba(255,255,255,.08);
backdrop-filter:blur(12px);
border:1px solid rgba(255,255,255,.18);
text-align:center;
animation:fade .8s ease;
box-shadow:0 0 35px rgba(255,105,180,.2);
}

.title{
font-size:40px;
margin-bottom:20px;
}

.typing{
font-size:18px;
line-height:1.8;
min-height:90px;
margin-bottom:25px;
}

button{
padding:14px 30px;
border:none;
border-radius:50px;
background:#ff4fa3;
color:#fff;
font-size:18px;
cursor:pointer;
transition:.3s;
}

button:hover{
transform:scale(1.08);
background:#ff2c8d;
}

.hidden{
display:none;
}

@keyframes fade{
from{
opacity:0;
transform:translateY(40px);
}
to{
opacity:1;
transform:translateY(0);
}
}