*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:'Poppins',sans-serif;
}

body{

background:linear-gradient(135deg,#ffd6e8,#ffeec9);

height:100vh;

display:flex;

justify-content:center;

align-items:center;

overflow:hidden;

}

.container{

width:90%;

max-width:450px;

}

.card{

display:none;

background:white;

padding:40px 25px;

border-radius:25px;

box-shadow:0 20px 50px rgba(0,0,0,.15);

text-align:center;

animation:fade .6s;

position:relative;

}

.card.active{

display:block;

}

h1{

font-size:32px;

margin-bottom:20px;

color:#ff4f81;

}

p{

font-size:20px;

line-height:1.7;

color:#555;

margin-bottom:35px;

}

button{

padding:15px 35px;

font-size:18px;

border:none;

border-radius:50px;

cursor:pointer;

transition:.3s;

}

button:hover{

transform:scale(1.06);

}

.yes{

background:#ff4f81;

color:white;

}

.no{

background:#eeeeee;

margin-left:12px;

position:relative;

}

.buttons{

display:flex;

justify-content:center;

align-items:center;

margin-top:20px;

}

@keyframes fade{

from