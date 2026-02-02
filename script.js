let mainImg=document.getElementById('mainImg');
let img1=document.getElementById('img1');
// img1.style.backgroundColor='#dfba5a';

let colors=["#dfba5a","#9bb5cc","#575652","#e2ceb3","#e60000"]


function changeColor(color){
document.body.style.backgroundColor=colors[color];
}

function chang(img,i){
mainImg.src=img.src;
changeColor(i);
}

