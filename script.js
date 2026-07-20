*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

html,body{
    width:100%;
    height:100%;
    overflow:hidden;
    font-family:'Poppins',sans-serif;
    background:#000;
    color:#fff;
}

body{
    position:relative;
}

.background{
    position:fixed;
    inset:0;
    background:linear-gradient(-45deg,#090909,#1b0b18,#301934,#111);
    background-size:400% 400%;
    animation:gradientMove 15s ease infinite;
    z-index:-3;
}

.background::after{
    content:"";
    position:absolute;
    inset:0;
    background:rgba(0,0,0,.35);
    backdrop-filter:blur(6px);
}

@keyframes gradientMove{
    0%{background-position:0% 50%;}
    50%{background-position:100% 50%;}
    100%{background-position:0% 50%;}
}

#sceneContainer{
    width:100%;
    height:100vh;
    position:relative;
}

.scene{
    position:absolute;
    inset:0;
    display:flex;
    justify-content:center;
    align-items:center;
    padding:25px;
    opacity:0;
    transform:scale(.92);
    pointer-events:none;
    transition:all .7s ease;
}

.scene.active{
    opacity:1;
    transform:scale(1);
    pointer-events:auto;
}

.glass{
    width:100%;
    max-width:420px;
    padding:35px;
    border-radius:28px;
    background:rgba(255,255,255,.08);
    border:1px solid rgba(255,255,255,.15);
    backdrop-filter:blur(18px);
    text-align:center;
    box-shadow:0 0 35px rgba(255,255,255,.08);
}

h1{
    font-family:'Playfair Display',serif;
    font-size:2.2rem;
    margin-bottom:20px;
}

p{
    font-size:1.1rem;
    line-height:1.8;
    color:#f4f4f4;
}

.buttons{
    margin-top:35px;
    display:flex;
    justify-content:center;
    gap:15px;
    flex-wrap:wrap;
}

button{
    border:none;
    outline:none;
    padding:14px 26px;
    border-radius:40px;
    font-size:16px;
    cursor:pointer;
    color:#fff;
    background:rgba(255,255,255,.12);
    border:1px solid rgba(255,255,255,.2);
    backdrop-filter:blur(12px);
    transition:.3s;
}

button:hover{
    transform:scale(1.08);
    background:rgba(255,255,255,.2);
}

.heart{
    position:fixed;
    bottom:-30px;
    color:#ff4f7d;
    animation:floatHeart linear forwards;
    z-index:-1;
}

@keyframes floatHeart{
    from{
        transform:translateY(0) scale(.8);
        opacity:0;
    }

    20%{
        opacity:1;
    }

    to{
        transform:translateY(-120vh) scale(1.6) rotate(360deg);
        opacity:0;
    }
}

.ripple{
    position:fixed;
    width:20px;
    height:20px;
    border-radius:50%;
    background:rgba(255,255,255,.35);
    transform:translate(-50%,-50%);
    animation:ripple .7s linear forwards;
    pointer-events:none;
}

@keyframes ripple{

    to{
        width:260px;
        height:260px;
        opacity:0;
    }

}