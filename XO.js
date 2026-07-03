let title =document.querySelector('.tit');
let t = 'x';
let T= [];
function end(num1,num2,num3){
title.innerHTML =`${T[num1]}winner `; 
document.getElementById('sc'+num1).style.background='green';
document.getElementById('sc'+num2).style.background='green';
document.getElementById('sc'+num3).style.background='green';
setInterval(function(){title.innerHTML += '.'} , 1000);
setTimeout(function(){location.reload()},4000);
}

function win(){
    for(let i = 1 ; i < 10 ; i++){
        T[i] = document.getElementById('sc'+i).innerHTML;
    }
    if(T[1]==T[2] && T[2]==T[3] && T[1] != ''){
        end(1,2,3);
        
    }
    if(T[4]==T[5] && T[5]==T[6] && T[4] != ''){
     end(4,5,6);
    }
     if(T[7]==T[8] && T[8]==T[9] && T[7] != ''){ 
     end(7,8,9);
    }
    if(T[1]==T[4] && T[4]==T[7] && T[1] != ''){
     end(1,4,7);
    }
    if(T[2]==T[5] && T[5]==T[8] && T[2] != ''){
     end(2,5,8);
    }
    if(T[3]==T[6] && T[6]==T[9] && T[3] != ''){
     end(3,6,9);
    }
    if(T[1]==T[5] && T[5]==T[9] && T[1] != ''){
     end(1,5,9);
    }
    if(T[3]==T[5] && T[5]==T[7] && T[3] != ''){
     end(3,5,7);
    }
   
}
function game(id){
 let el = document.getElementById(id);

    if(t === 'x' && el.innerHTML== ''){
        el.innerHTML = 'X';
        t = 'o';
        title.innerHTML ='O'; 
    }else if(t === 'o' && el.innerHTML== ''){
        el.innerHTML = 'O';
        t = 'x';
        title.innerHTML ='X'; 
    }
    win();
}
