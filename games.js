
"use strict";
const GAMES = [
["Adivina el número","Memoria y lógica","Adivina el secreto; las pistas indican si es mayor o menor."],
["Encuentra las parejas de números","Memoria y lógica","Voltea tarjetas y encuentra parejas antes de que termine el tiempo."],
["Memoria de secuencias","Memoria y lógica","Memoriza la secuencia y repítela en el orden exacto."],
["Ordena los números","Memoria y lógica","Selecciona los números de menor a mayor."],
["Completa la serie","Memoria y lógica","Descubre el patrón y escribe el término que falta."],
["Adivina la palabra","Memoria y lógica","Ordena las letras mezcladas para formar una palabra."],
["Encuentra el número diferente","Memoria y lógica","Encuentra el único número distinto en la cuadrícula."],
["Código secreto","Memoria y lógica","Descifra el código usando la cantidad de posiciones acertadas."],
["Sudoku sencillo","Memoria y lógica","Completa un tablero latino sin repetir números en filas ni columnas."],
["Resuelve las operaciones","Memoria y lógica","Resuelve la operación y elige una de cuatro respuestas."],
["Atrapa el círculo","Habilidad y rapidez","Toca el círculo móvil tantas veces como puedas."],
["Toca el color correcto","Habilidad y rapidez","Identifica el color solicitado entre varias opciones."],
["Esquiva los bloques","Habilidad y rapidez","Mueve el cuadrado para evitar los bloques que caen."],
["Atrapa los números","Habilidad y rapidez","Selecciona solo los números que cumplen la regla indicada."],
["No toques el rojo","Habilidad y rapidez","Pulsa los botones seguros y evita los rojos."],
["Pulsa antes de que termine el tiempo","Habilidad y rapidez","Completa una cantidad de pulsaciones antes del límite."],
["Sigue el movimiento","Habilidad y rapidez","Mantén el dedo sobre el punto mientras recorre la pista."],
["Destruye los bloques","Habilidad y rapidez","Despeja los bloques usando la plataforma y la pelota."],
["Salta los obstáculos","Habilidad y rapidez","Pulsa para saltar obstáculos que se acercan."],
["Reacción rápida","Habilidad y rapidez","Espera la señal y tócala lo más rápido posible."],
["Carrera matemática","Matemáticas","Resuelve operaciones para avanzar hasta la meta."],
["Multiplica contra el tiempo","Matemáticas","Resuelve multiplicaciones cada vez más exigentes."],
["Suma hasta llegar a 100","Matemáticas","Elige una combinación que alcance el objetivo exacto."],
["Resta correctamente","Matemáticas","Resuelve restas y elige el resultado correcto."],
["Mayor o menor","Matemáticas","Compara números, decimales y negativos."],
["Encuentra el resultado","Matemáticas","Elige cuál de las operaciones produce el objetivo."],
["Desafío de divisiones","Matemáticas","Resuelve divisiones exactas y decimales."],
["Completa el número faltante","Matemáticas","Completa la igualdad encontrando el valor ausente."],
["Batalla de operaciones","Matemáticas","Compite contra el rival resolviendo operaciones."],
["El número objetivo","Matemáticas","Combina números con operaciones para alcanzar el objetivo."],
["Laberinto de bloques","Estrategia y entretenimiento","Guía el bloque hasta la salida sin cruzar paredes."],
["Tres en raya","Estrategia y entretenimiento","Juega X contra la computadora en un tablero de 3 por 3."],
["Piedra, papel o tijera","Estrategia y entretenimiento","Gana la serie contra la computadora."],
["Ahorcado","Estrategia y entretenimiento","Adivina la palabra letra por letra antes de agotar intentos."],
["Conecta cuatro","Estrategia y entretenimiento","Deja cuatro fichas conectadas antes que la computadora."],
["Torres de Hanoi","Estrategia y entretenimiento","Mueve los discos respetando el tamaño de cada torre."],
["Rompecabezas de números","Estrategia y entretenimiento","Desliza las fichas hasta ordenarlas."],
["Simón dice","Estrategia y entretenimiento","Obedece solo las instrucciones que empiezan con Simón dice."],
["Tic tac toe avanzado","Estrategia y entretenimiento","Con tres fichas por jugador, mueve la más antigua para crear línea."],
["Construye la torre","Estrategia y entretenimiento","Apila bloques intentando mantenerlos centrados."]
];
const $=s=>document.querySelector(s), rand=n=>Math.floor(Math.random()*n), choose=a=>a[rand(a.length)];
let current=-1, level=1, score=0, data={}, clock=null, saved=JSON.parse(localStorage.getItem("fortyGamesSave")||"{}");
const arena=$("#arena"), status=$("#status");
function persist(){saved[current]={level,score};try{localStorage.setItem("fortyGamesSave",JSON.stringify(saved))}catch(e){say("No se pudo guardar el progreso en este navegador.")}}
function menu(){let q=$("#search").value.toLowerCase(),c=$("#category").value;$("#catalog").innerHTML="";GAMES.forEach((g,i)=>{if((!c||g[1]===c)&&g[0].toLowerCase().includes(q)){let b=document.createElement("button");b.className="card";const deco=["🎀","🌷","🦋","🍓","🌸","💖","🐰","⭐","🍬","🧁"][i%10];
b.innerHTML=`<small>${deco} ${String(i+1).padStart(2,"0")} · ${g[1]}</small><b>${g[0]}</b><p>${g[2]}</p><p>Récord: nivel ${saved[i]?.level||1} · ${saved[i]?.score||0} puntos</p>`;b.onclick=()=>start(i);$("#catalog").append(b)}})}
$("#search").oninput=menu;$("#category").onchange=menu;
function stop(){if(clock!==null){clearInterval(clock);clearTimeout(clock);clock=null}}
function start(i){
 current=i;level=saved[i]?.level||1;score=saved[i]?.score||0;
 $("#menu").hidden=true;$("#screen").hidden=false;
 $("#name").textContent=GAMES[i][0];$("#group").textContent=GAMES[i][1];
 $("#instructions").textContent=GAMES[i][2];
 stop();arena.innerHTML="";status.textContent="";
 prompt("🌸 ¡Lista para jugar! 🌸");
 prompt(GAMES[i][2]);
 prompt("Tu mejor progreso: nivel "+level+" · "+score+" puntos");
 arena.append(button("¡Comenzar! 💗",()=>launch(),"action"));
 $("#level").textContent=level;$("#score").textContent=score;
}
$("#back").onclick=()=>{stop();$("#screen").hidden=true;$("#menu").hidden=false;menu()};
$("#restart").onclick=launch;
function launch(){stop();data={};arena.innerHTML="";status.textContent="";$("#level").textContent=level;$("#score").textContent=score;const f=handlers[current];f()}
function say(t){status.textContent=t}
function point(n=10){score+=n;$("#score").textContent=score;persist()}
function win(t="¡Nivel superado!"){stop();say("🎉 "+t+" · ¡Nivel "+level+" completado!");level++;persist();const next=button("Siguiente nivel 💗",()=>launch(),"action");arena.append(next);}
function lose(t="Reto no superado. Reinicia el nivel para intentarlo de nuevo."){
 stop();say("💗 "+t);
 if(!arena.querySelector(".retry")){let b=button("Intentar otra vez 🔄",()=>launch(),"action");b.classList.add("retry");arena.append(b)}
}
function prompt(t){let e=document.createElement("div");e.className="prompt";e.textContent=t;arena.append(e);return e}
function row(){let e=document.createElement("div");e.className="row";arena.append(e);return e}
function grid(cols){let e=document.createElement("div");e.className="grid";e.style.gridTemplateColumns=`repeat(${cols}, minmax(42px,58px))`;arena.append(e);return e}
function button(label,fn,cls="choice"){let b=document.createElement("button");b.className=cls;b.textContent=label;b.onclick=fn;return b}
function field(ph="Respuesta"){let e=document.createElement("input");e.className="entry";e.placeholder=ph;e.inputMode="text";arena.append(e);return e}
function answer(v,correct){if(v===correct){point();win()}else lose("Respuesta incorrecta. Prueba reiniciando el nivel.")}
function op(level,kind){let a=rand(8+level*2)+2,b=rand(8+level*2)+1;let v=kind==="+"?a+b:kind==="-"?a-b:kind==="×"?a*b:a/b;return [a,kind,b,v]}
const words=["CASA","LUNA","GATO","MESA","FLOR","LIBRO","CAMINO","PLANETA","VENTANA","ESCUELA","ESTRELLA","MARIPOSA","BIBLIOTECA"];
function g1(){let max=20+level*15,secret=1+rand(max),tries=Math.max(3,9-Math.floor(level/2));data.left=tries;prompt(`Número secreto entre 1 y ${max}. Intentos: ${tries}`);let x=field("Tu intento"),hint=prompt("Pista: el número secreto está oculto.");row().append(button("Adivinar",()=>{let n=Number(x.value);if(!Number.isInteger(n)||n<1||n>max)return say("Escribe un entero dentro del rango.");data.left--;if(n===secret){point(data.left*2+10);win("¡Adivinaste el número!")}else if(data.left===0)lose("Se acabaron los intentos. El número era "+secret);else hint.textContent=(n<secret?"Es MAYOR":"Es MENOR")+" · intentos restantes: "+data.left}))}
function g2(){let pairs=Math.min(9,2+Math.floor(level/2)),vals=Array.from({length:pairs},(_,i)=>i+1).flatMap(n=>[n,n]).sort(()=>Math.random()-.5),open=[],found=[],time=Math.max(12,50-level*3);prompt(`Encuentra ${pairs} parejas. Tiempo: ${time} segundos.`);let board=grid(4),clockText=prompt("Tiempo: "+time);function draw(){board.innerHTML="";vals.forEach((v,i)=>{let b=button(found.includes(i)||open.includes(i)?v:"?",()=>{if(open.length===2||found.includes(i)||open.includes(i))return;open.push(i);draw();if(open.length===2){if(vals[open[0]]===vals[open[1]]){found.push(...open);open=[];point(4);draw();if(found.length===vals.length)win("¡Todas las parejas encontradas!")}else setTimeout(()=>{open=[];draw()},650)}});board.append(b)})}draw();clock=setInterval(()=>{time--;clockText.textContent="Tiempo: "+time;if(time<=0)lose("Se acabó el tiempo.")},1000)}
function g3(){let seq=Array.from({length:Math.min(3+level,10)},()=>rand(4)),colors=["#e75c73","#e6b94d","#3cbd99","#628ee8"],buttons=row(),tiles=colors.map((c,i)=>{let b=button("●",()=>tap(i));b.style.background=c;b.style.width="62px";buttons.append(b);return b}),idx=0,playing=false;prompt("Mira la secuencia y luego repítela.");let msg=prompt("Memoriza...");function show(k){if(k===seq.length){playing=true;msg.textContent="Tu turno";return}tiles[seq[k]].style.transform="scale(1.25)";setTimeout(()=>tiles[seq[k]].style.transform="",260);setTimeout(()=>show(k+1),Math.max(300,700-level*25))}function tap(i){if(!playing)return;if(seq[idx]!==i)return lose("Secuencia incorrecta.");idx++;if(idx===seq.length){point(15);win("¡Secuencia correcta!")}}show(0)}
function g4(){let count=5+Math.min(5,Math.floor(level/2)),nums=Array.from({length:count},()=>rand(40)-Math.floor(level/3)*5),sorted=[...nums].sort((a,b)=>a-b),idx=0;prompt("Toca los números de menor a mayor.");let r=row();nums.forEach(n=>{let b=button(n,()=>{if(Number(b.textContent)!==sorted[idx])return lose("Ese no era el siguiente número.");b.disabled=true;idx++;if(idx===sorted.length){point(12);win("¡Orden perfecto!")}});r.append(b)})}
function g5(){let kind=level%4,a=2+rand(5),d=2+rand(4),seq=Array.from({length:5},(_,i)=>kind===0?a+i*d:kind===1?a*(i+1):kind===2?a+i*i:a*Math.pow(2,i));let missing=seq[4];seq[4]="__";prompt(seq.join(" · "));let x=field("Número faltante");row().append(button("Comprobar",()=>answer(Number(x.value),missing)))}
function g6(){let w=choose(words.slice(0,Math.min(words.length,4+level))),letters=w.split("").sort(()=>Math.random()-.5).join(" · ");prompt("Forma una palabra con estas letras: "+letters);let x=field("Escribe la palabra");row().append(button("Comprobar",()=>{if(x.value.trim().toUpperCase()===w){point(12);win("¡Palabra correcta!")}else lose("No coincide. Intenta de nuevo.")}))}
function g7(){let n=Math.min(8,3+Math.floor(level/2)),total=n*n,odd=rand(total),base=rand(8)+1,diff=base+rand(4)+1;prompt("Encuentra el único número diferente.");let b=grid(n);for(let i=0;i<total;i++)b.append(button(i===odd?diff:base,()=>answer(i,odd)))}
function g8(){let len=Math.min(6,2+Math.floor(level/2)),secret=Array.from({length:len},()=>rand(6)).join(""),tries=6;prompt(`Descifra ${len} dígitos (0–5). La pista informa cuántos están en la posición exacta.`);let x=field("Código");let hint=prompt("Intentos restantes: 6");row().append(button("Probar",()=>{let s=x.value.trim();if(!new RegExp(`^\\\\d{${len}}$`).test(s))return say("Escribe exactamente "+len+" dígitos.");let hits=[...s].filter((v,i)=>v===secret[i]).length;tries--;hint.textContent=`Posiciones correctas: ${hits} · intentos: ${tries}`;if(s===secret){point(20);win("¡Código descifrado!")}else if(!tries)lose("El código era "+secret)}))}
function g9(){
 let n=4,solution=Array.from({length:16},(_,i)=>(i%4+Math.floor(i/4)*2+Math.floor(i/4/2))%4+1);
 let puzzle=[...solution],holes=level<3?4:6;
 let indices=[...Array(16).keys()].sort(()=>Math.random()-.5).slice(0,holes);
 indices.forEach(i=>puzzle[i]=0);
 let selected=null,values=Array(16).fill(null);
 prompt("🧩 Sudoku 4×4: completa los espacios. No repitas números en filas ni columnas.");
 let b=grid(4);b.classList.add("sudoku");
 function draw(){b.innerHTML="";puzzle.forEach((v,i)=>{let cell=button(v||"·",()=>{if(!indices.includes(i))return;selected=i;say("Casilla "+(Math.floor(i/4)+1)+", columna "+(i%4+1)+". Elige un número.");draw()});cell.disabled=!indices.includes(i);if(selected===i)cell.style.outline="3px solid #e94f9b";cell.style.minWidth="54px";cell.style.height="52px";b.append(cell)})}
 let pad=row();[1,2,3,4].forEach(v=>pad.append(button(v,()=>{if(selected===null)return say("Primero toca una casilla vacía.");values[selected]=v;puzzle[selected]=v;selected=null;draw();if(indices.every(i=>puzzle[i]===solution[i])){point(20);win("¡Sudoku completado!")}else if(indices.some(i=>puzzle[i]!==0)&&indices.some(i=>puzzle[i]!==solution[i]))say("Sigue completando el tablero.")})));
 draw();
}
function g10(){let [a,o,b,v]=op(level,choose(["+","-","×"]));prompt(`${a} ${o} ${b} = ?`);let opts=[v,v+rand(9)+1,v-rand(8)-1,v+rand(15)+2].sort(()=>Math.random()-.5),r=row();[...new Set(opts)].forEach(n=>r.append(button(n,()=>answer(n,v))))}
function g11(){let hits=0,goal=5+Math.min(5,level);prompt(`Toca el círculo ${goal} veces antes de que desaparezca.`);let board=document.createElement("div");board.className="board";arena.append(board);let d=button("","", "dot");d.onclick=()=>{hits++;point(2);d.style.left=rand(90)+"%";d.style.top=rand(82)+"%";if(hits>=goal)win("¡Círculo atrapado!")};board.append(d);d.style.left="40%";d.style.top="40%";let seconds=Math.max(4,12-Math.floor(level/2));clock=setTimeout(()=>lose("El círculo escapó."),seconds*1000)}
function g12(){let colors=[["ROJO","#e74c65"],["AZUL","#438ee8"],["VERDE","#39b88d"],["AMARILLO","#e8b94c"],["MORADO","#9a72dc"],["NARANJA","#e68b42"]],c=choose(colors.slice(0,Math.min(6,3+Math.floor(level/2))));prompt("Toca el color: "+c[0]);let r=row();colors.slice(0,Math.min(6,3+Math.floor(level/2))).forEach(x=>{let b=button("●",()=>answer(x[0],c[0]));b.style.background=x[1];b.style.width="58px";r.append(b)})}
function g13(){prompt("Mueve el cuadrado con los botones para evitar los bloques.");let board=document.createElement("div");board.className="board";arena.append(board);let p=document.createElement("div");p.className="player";board.append(p);let x=46,obstacles=[];for(let i=0;i<3+level;i++){let o=document.createElement("div");o.className="block";o.style.cssText=`width:32px;height:25px;left:${rand(90)}%;top:${rand(80)}%`;board.append(o);obstacles.push(o)}let r=row();function move(dx){x=Math.max(0,Math.min(92,x+dx));p.style.left=x+"%";if(obstacles.every(o=>o.offsetTop>board.clientHeight-35))win("¡Esquivaste los bloques!")}r.append(button("←",()=>move(-12)),button("→",()=>move(12)));clock=setInterval(()=>{obstacles.forEach(o=>o.style.top=Math.min(90,parseFloat(o.style.top)+3+level*.35)+"%");if(obstacles.some(o=>o.offsetTop>board.clientHeight-45&&Math.abs(o.offsetLeft-p.offsetLeft)<34))lose("Un bloque te alcanzó.")},180)}
function g14(){
 let rule=level%3===1?"números pares":level%3===2?"múltiplos de 3":"números mayores que 10";
 let valid=n=>level%3===1?n%2===0:level%3===2?n%3===0:n>10;
 let nums=Array.from({length:12},()=>rand(24)+1),need=nums.filter(valid).length;
 if(need<3){nums=[2,4,6,7,9,11,13,15,18,20,21,23];need=nums.filter(valid).length}
 let done=new Set();prompt(`🎯 Atrapa solo ${rule}. Selecciona todos los correctos sin tocar los demás.`);
 let info=prompt(`Atrapados: 0 / ${need}`),r=row();
 nums.forEach((n,i)=>{let b=button(n,()=>{if(done.has(i))return;if(!valid(n))return lose("Ese número no cumple la regla.");done.add(i);b.disabled=true;point(3);info.textContent=`Atrapados: ${done.size} / ${need}`;if(done.size===need)win("¡Capturaste todos los números correctos!")});r.append(b)});
}
function g15(){let count=8+level*2,need=Math.ceil(count*.6),done=0;prompt(`Pulsa ${need} botones seguros. No toques los rojos.`);let r=row();for(let i=0;i<count;i++){let red=Math.random()<.32,b=button("●",()=>{if(red)return lose("Tocaste un botón rojo.");b.disabled=true;done++;point(2);if(done>=need)win("¡Evitaste todos los rojos!")});if(red)b.classList.add("bad");r.append(b)}}
function g16(){let need=5+level*2,count=0,seconds=Math.max(4,13-level);prompt(`Pulsa ${need} veces antes de que pasen ${seconds} segundos.`);let b=button("PULSAR",()=>{count++;b.textContent=`${count} / ${need}`;if(count>=need){point(10);win("¡Lo lograste a tiempo!")}},"action");b.style.padding="24px 50px";arena.append(b);let t=prompt("Tiempo: "+seconds);clock=setInterval(()=>{seconds--;t.textContent="Tiempo: "+seconds;if(seconds<=0)lose("Se acabó el tiempo.")},1000)}
function g17(){
 prompt("🦋 Mantén presionado el punto rosa y llévalo hasta cada estrella en orden.");
 let board=document.createElement("div");board.className="board";board.style.touchAction="none";arena.append(board);
 let targets=Array.from({length:Math.min(5+Math.floor(level/2),12)},(_,i)=>({x:12+rand(76),y:12+rand(70)}));
 let marks=targets.map((t,i)=>{let m=document.createElement("div");m.textContent="★";m.style.cssText=`position:absolute;left:${t.x}%;top:${t.y}%;color:#d94b91;font-size:20px;transform:translate(-50%,-50%)`;board.append(m);return m});
 let d=document.createElement("div");d.className="dot";d.style.left="5%";d.style.top="5%";board.append(d);
 let held=false,target=0;let hint=prompt(`Destino 1 de ${targets.length}: toca la estrella marcada.`);
 d.onpointerdown=e=>{held=true;d.setPointerCapture(e.pointerId)};
 d.onpointerup=()=>held=false;d.onpointercancel=()=>held=false;
 d.onpointermove=e=>{if(!held)return;let r=board.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;d.style.left=x+"%";d.style.top=y+"%";let t=targets[target];if(Math.abs(x-t.x)<8&&Math.abs(y-t.y)<10){marks[target].textContent="💗";target++;point(2);if(target===targets.length)win("¡Recorrido completado!");else hint.textContent=`Destino ${target+1} de ${targets.length}: busca la siguiente estrella.`}};
}
function g18(){let hits=0,total=Math.min(18,6+level*2);prompt("Mueve la plataforma con el dedo para despejar los bloques.");let board=document.createElement("div");board.className="board";arena.append(board);let bricks=[];for(let i=0;i<total;i++){let b=document.createElement("div");b.className="brick";b.style.left=(i%6*16+2)+"%";b.style.top=(Math.floor(i/6)*13+5)+"%";board.append(b);bricks.push(b)}let bar=document.createElement("div");bar.className="bar";board.append(bar);let ball=document.createElement("div");ball.className="dot";ball.style.width="16px";ball.style.height="16px";ball.style.left="48%";ball.style.top="72%";board.append(ball);let bx=48,by=72,dx=1.7,dy=-1.6;board.onpointermove=e=>{let r=board.getBoundingClientRect();bar.style.left=Math.max(0,Math.min(78,(e.clientX-r.left)/r.width*100-11))+"%"};clock=setInterval(()=>{bx+=dx;by+=dy;if(bx>95||bx<0)dx*=-1;if(by<0)dy*=-1;if(by>88){if(bx>parseFloat(bar.style.left||39)&&bx<parseFloat(bar.style.left||39)+22)dy=-Math.abs(dy);else return lose("La pelota cayó.")}let brick=bricks.find(b=>b.isConnected&&by<parseFloat(b.style.top)+10&&bx>parseFloat(b.style.left)&&bx<parseFloat(b.style.left)+14);if(brick){brick.remove();point(3);dy=Math.abs(dy);hits++;if(hits===total)win("¡Todos los bloques destruidos!")}ball.style.left=bx+"%";ball.style.top=by+"%"},35)}
function g19(){
 let passed=0,goal=4+Math.floor(level/2),x=100,active=false,jumped=false,obstacle=null;
 prompt(`🏃 Salta ${goal} obstáculos. Pulsa SALTAR cuando el obstáculo esté cerca de tu personaje.`);
 let board=document.createElement("div");board.className="board";arena.append(board);
 let p=document.createElement("div");p.className="player";p.style.left="15%";board.append(p);
 let r=row(),jump=button("SALTAR ⬆️",()=>{if(!active||x>43||x<22)return say("Espera a que el obstáculo se acerque.");jumped=true;p.style.transform="translateY(-65px)";setTimeout(()=>p.style.transform="",320)});
 r.append(jump);
 function spawn(){if(passed>=goal)return;active=true;jumped=false;x=100;obstacle=document.createElement("div");obstacle.className="block";obstacle.style.cssText=`width:25px;height:${26+rand(20)}px;bottom:10px;right:0`;board.append(obstacle)}
 spawn();
 clock=setInterval(()=>{
  if(!active)return;x-=1.8+level*.18;obstacle.style.right=(100-x)+"%";
  if(x<=28){
   active=false;obstacle.remove();
   if(!jumped)return lose("El obstáculo te alcanzó. ¡Intenta de nuevo!");
   passed++;point(5);say(`🌟 Obstáculos superados: ${passed}/${goal}`);
   if(passed>=goal)return win("¡Llegaste al final!");
   setTimeout(spawn,350);
  }
 },30);
}
function g20(){prompt("Espera la señal verde. Si tocas antes, pierdes el intento.");let b=button("ESPERA...",()=>{if(!data.ready)return lose("Saliste antes de la señal.");point(15);win("¡Buena reacción!") },"action");b.style.width="min(100%,400px)";b.style.height="140px";arena.append(b);clock=setTimeout(()=>{data.ready=true;b.textContent="¡AHORA!";b.style.background="#16876e"},1200+rand(3500))}
function g21(){let [a,o,b,v]=op(level,choose(["+","-","×"]));let progress=0,goal=3+Math.floor(level/2);prompt(`Carrera matemática: resuelve ${goal} operaciones para llegar a la meta.`);let p=prompt(`AUTO  ━━━━━━━━━━ META · 0/${goal}`);function question(){let [x,s,y,z]=op(level,choose(["+","-","×"]));p.textContent=`AUTO  ━━━━━${progress*20}%━━━━ META · ${progress}/${goal}`;let q=prompt(`${x} ${s} ${y} = ?`),f=field("Resultado");row().innerHTML="";row().append(button("Acelerar",()=>{if(Number(f.value)===z){progress++;point(8);if(progress===goal)win("¡Ganaste la carrera!");else{arena.querySelectorAll(".entry").forEach(e=>e.remove());question()}}else lose("Respuesta incorrecta: perdiste velocidad.")}))}question()}
function g22(){let [a,o,b,v]=op(level,"×");prompt(`${a} × ${b} = ?`);let x=field("Resultado"),sec=Math.max(4,12-level),t=prompt("Tiempo: "+sec);row().append(button("Responder",()=>{if(Math.abs(Number(x.value)-v)<.0001){point(12);win()}else lose("Multiplicación incorrecta.")}));clock=setInterval(()=>{sec--;t.textContent="Tiempo: "+sec;if(sec<=0)lose("Se acabó el tiempo.")},1000)}
function g23(){let target=level<4?100:100+level*10,nums=[15,20,25,30,35,40,45,50].sort(()=>Math.random()-.5),selected=[],sum=0;prompt(`Selecciona números que sumen exactamente ${target}.`);let p=prompt("Suma actual: 0"),r=row();nums.forEach(n=>{let b=button(n,()=>{if(b.disabled)return;b.disabled=true;selected.push(n);sum+=n;p.textContent="Suma actual: "+sum;if(sum===target){point(15);win("¡Objetivo exacto!")}else if(sum>target)lose("Te pasaste del objetivo.")});r.append(b)})}
function g24(){let a=rand(80+level*30)+50,b=rand(a),v=a-b;prompt(`${a} − ${b} = ?`);let r=row();[v,v+rand(9)+1,Math.max(0,v-rand(8)-1),v+rand(15)+3].sort(()=>Math.random()-.5).forEach(n=>r.append(button(n,()=>answer(n,v))))}
function g25(){let a=level<3?rand(80)-20:(rand(200)-100)/10,b=level<3?rand(80)-20:(rand(200)-100)/10,correct=a===b?"=":a>b?">":"<";prompt(`${a}   ?   ${b}`);let r=row();["<","=",">"].forEach(s=>r.append(button(s,()=>answer(s,correct))))}
function g26(){
 let target=rand(25)+8,correct=rand(4);
 let ops=[`${target-2} + 2`,`${target+3} − 3`,`${target*2} ÷ 2`,`${target+4} − 1`];
 let values=[target,target,target,target+3];
 ops=ops.map((s,i)=>i===correct?`${target} × 1`:s);
 // Distractors are deliberately distinct from the target.
 let distract=[target+5,target-4,target*2+1,target+9],k=0;
 ops=ops.map((s,i)=>{if(i===correct)return s;let v=distract[k++];return `${v-1} + 1`});
 prompt(`🎯 ¿Qué operación da como resultado ${target}?`);
 let r=row();ops.forEach((s,i)=>r.append(button(s,()=>answer(i,correct))));
}
function g27(){let divisor=rand(9)+2,result=level<3?rand(12)+1:(rand(200)+1)/10,dividend=divisor*result;prompt(`${Number(dividend.toFixed(2))} ÷ ${divisor} = ?`);let x=field("Resultado decimal si hace falta");row().append(button("Comprobar",()=>{if(Math.abs(Number(x.value)-result)<.011){point(12);win()}else lose("División incorrecta.")}))}
function g28(){let a=rand(40)+10,b=rand(40)+10,opx=level%2?"+":"×",target=opx==="+"?a+b:a*b;prompt(`${a} ${opx} ___ = ${target}`);let x=field("Número faltante");row().append(button("Comprobar",()=>answer(Number(x.value),b)))}
function g29(){
 let goal=3+Math.floor(level/2),you=0,bot=0;
 prompt(`⚔️ Batalla matemática: gana quien consiga ${goal} puntos.`);
 let scoreboard=prompt("Tú 0 · Rival 0");
 function round(){
  let kinds=level<3?["+","-"]:["+","-","×"],[a,o,b,v]=op(level,choose(kinds));
  let question=prompt(`${a} ${o} ${b} = ?`),x=field("Tu respuesta");
  let r=row();r.append(button("Enviar respuesta",()=>{
   if(!x.value.trim())return say("Escribe tu respuesta antes de enviar.");
   if(Math.abs(Number(x.value)-v)<.0001){you++;point(10);say("✨ ¡Respuesta correcta!")}
   else{bot++;say("El rival gana esta ronda.")}
   scoreboard.textContent=`Tú ${you} · Rival ${bot}`;
   if(you>=goal)return win("¡Ganaste la batalla!");
   if(bot>=goal)return lose("El rival ganó la batalla. ¡Inténtalo otra vez!");
   x.remove();r.remove();round();
  }));
 }
 round();
}
function g30(){let a=2+rand(7),b=2+rand(7),c=1+rand(9),target=a*b+c;prompt(`Combina ${a}, ${b} y ${c} usando operaciones para obtener ${target}.`);let x=field("Escribe una operación, ej. 3*4+2");row().append(button("Comprobar",()=>{let s=x.value.replace(/\s/g,"");if(!/^[0-9+*/().-]+$/.test(s))return say("Usa solo números y + − × ÷.");try{let val=Function('"use strict";return ('+s+')')();if(Math.abs(val-target)<.001){point(20);win("¡Número objetivo conseguido!")}else lose("Ese cálculo no alcanza el objetivo.")}catch{lose("Operación no válida.")}}))}
function g31(){let maps=[["1111111","1000001","1011101","1000101","1110101","1000001","1111111"],["1111111","1000101","1010101","1010001","1011101","1000001","1111111"],["1111111","1000001","1110101","1000101","1011101","1000001","1111111"]],map=maps[(level-1)%maps.length],pos=[1,1];prompt("Encuentra la salida verde. Usa las flechas o toca las casillas.");let b=grid(7);function draw(){b.innerHTML="";map.forEach((line,y)=>[...line].forEach((v,x)=>{let cell=button(y===pos[0]&&x===pos[1]?"●":y===5&&x===5?"SAL":v==="1"?"■":"·",()=>move(y,x));cell.className="choice cell";cell.style.background=v==="1"?"#40516a":y===5&&x===5?"#16876e":"#21334b";b.append(cell)}))}function move(y,x){if(y<0||y>6||x<0||x>6||map[y][x]==="1")return;pos=[y,x];draw();if(y===5&&x===5)win("¡Encontraste la salida!")};draw();let r=row();[["↑",-1,0],["←",0,-1],["↓",1,0],["→",0,1]].forEach(([s,dy,dx])=>r.append(button(s,()=>move(pos[0]+dy,pos[1]+dx))))}
function g32(){let b=Array(9).fill(""),wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];prompt("Juega X. La computadora juega O.");let board=grid(3);function won(p){return wins.some(line=>line.every(i=>b[i]===p))}function draw(){board.innerHTML="";b.forEach((v,i)=>board.append(button(v||" ",()=>play(i))))}function play(i){if(b[i])return;b[i]="X";draw();if(won("X"))return win("¡Tres en raya!");if(b.every(Boolean))return lose("Empate.");let choices=b.map((v,i)=>v?"":i).filter(v=>v!=="");let move=choices.find(i=>{b[i]="O";let w=won("O");b[i]="";return w});if(move===undefined)move=choices.find(i=>{b[i]="X";let w=won("X");b[i]="";return w})??choose(choices);b[move]="O";draw();if(won("O"))lose("La computadora ganó.");else if(b.every(Boolean))lose("Empate.")}draw()}
function g33(){let goal=2+Math.floor(level/2),you=0,pc=0;prompt(`Gana ${goal} rondas para avanzar.`);let scoreline=prompt("Tú 0 · Computadora 0"),r=row();["Piedra","Papel","Tijera"].forEach(s=>r.append(button(s,()=>{let c=choose(["Piedra","Papel","Tijera"]);if(s!==c){if((s==="Piedra"&&c==="Tijera")||(s==="Papel"&&c==="Piedra")||(s==="Tijera"&&c==="Papel")){you++;point(5)}else pc++}say(`Elegiste ${s}; la computadora ${c}.`);scoreline.textContent=`Tú ${you} · Computadora ${pc}`;if(you>=goal)win("¡Ganaste la serie!");else if(pc>=goal)lose("La computadora ganó la serie.")})))}
function g34(){let word=choose(words.slice(0,Math.min(words.length,5+level))),used=[],errors=0,max=Math.max(4,8-Math.floor(level/2));prompt(`Ahorcado. Tienes ${max} errores permitidos.`);let shown=prompt("_ ".repeat(word.length)),hang=prompt("Muñeco: ○");let r=row();[..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"].forEach(ch=>r.append(button(ch,()=>{if(used.includes(ch))return;used.push(ch);if(!word.includes(ch)){errors++;hang.textContent="Errores: "+errors+"/"+max}else point(1);let s=[...word].map(c=>used.includes(c)?c:"_").join(" ");shown.textContent=s;if(!s.includes("_"))win("¡Palabra descubierta!");else if(errors>=max)lose("La palabra era "+word)})))}
function g35(){
 let b=Array(42).fill(0);prompt("🔴 Conecta cuatro: coloca fichas en una columna. Gana quien conecte cuatro.");
 let board=document.createElement("div");board.style.cssText="width:100%;display:flex;flex-direction:column;align-items:center;gap:8px";arena.append(board);
 function winner(p){for(let y=0;y<6;y++)for(let x=0;x<7;x++)for(let [dy,dx] of [[1,0],[0,1],[1,1],[1,-1]])if([0,1,2,3].every(k=>{let yy=y+dy*k,xx=x+dx*k;return yy>=0&&yy<6&&xx>=0&&xx<7&&b[yy*7+xx]===p}))return true;return false}
 function drop(col,p){for(let y=5;y>=0;y--)if(!b[y*7+col]){let idx=y*7+col;b[idx]=p;return idx}return -1}
 function draw(){board.innerHTML="";let controls=row();for(let c=0;c<7;c++){let col=button("↓",()=>play(c));col.style.minWidth="38px";controls.append(col)}let cells=grid(7);cells.style.gridTemplateColumns="repeat(7,minmax(32px,46px))";b.forEach(v=>{let cell=button(v===1?"🔴":v===2?"🟡":"·",()=>{});cell.style.minWidth="32px";cell.style.padding="3px";cells.append(cell)});board.append(controls,cells)}
 function play(c){
  if(drop(c,1)<0)return;draw();
  if(winner(1))return win("¡Conectaste cuatro!");
  let opts=Array.from({length:7},(_,i)=>i).filter(i=>b[i]===0);
  if(!opts.length)return lose("Empate: tablero lleno.");
  let best=opts.find(i=>{let idx=drop(i,2),w=winner(2);if(idx>=0)b[idx]=0;return w});
  if(best===undefined)best=opts.find(i=>{let idx=drop(i,1),w=winner(1);if(idx>=0)b[idx]=0;return w});
  drop(best??choose(opts),2);draw();
  if(winner(2))lose("La computadora conectó cuatro.");
  else if(b.every(Boolean))lose("Empate: tablero lleno.");
 }
 draw();
}
function g36(){let n=Math.min(7,2+Math.floor(level/2)),t=[Array.from({length:n},(_,i)=>n-i),[],[]],moves=0;prompt(`Torres de Hanoi: mueve ${n} discos a la tercera torre. Nunca pongas uno grande sobre uno pequeño.`);let wrap=document.createElement("div");wrap.className="towerrow";arena.append(wrap);let selected=-1;function draw(){wrap.innerHTML="";t.forEach((a,i)=>{let c=document.createElement("div");c.className="tower";a.forEach(d=>{let e=document.createElement("div");e.className="disc";e.style.width=(25+d*12)+"px";e.style.background="#"+["65dfbd","e6b34d","70a5ee","d18add"][d%4];e.textContent=d;c.append(e)});let b=button("Torre "+(i+1),()=>move(i));b.style.marginTop="6px";let box=document.createElement("div");box.append(c,b);wrap.append(box)})}function move(i){if(selected<0){if(!t[i].length)return;selected=i;say("Elige la torre destino.")}else{let d=t[selected].pop();if(t[i].length&&t[i][t[i].length-1]<d){t[selected].push(d);selected=-1;return say("Movimiento no permitido.")}t[i].push(d);moves++;selected=-1;if(t[2].length===n)return win("¡Resuelto en "+moves+" movimientos!")}draw()}draw()}
function g37(){
 let n=level<3?3:4,arr=Array.from({length:n*n-1},(_,i)=>i+1);arr.push(0);
 let blank=arr.length-1,prev=-1;
 for(let k=0;k<80+n*level*5;k++){
  let opts=[blank-n,blank+n,blank-1,blank+1].filter(i=>i>=0&&i<arr.length&&!(Math.abs(i-blank)===1&&Math.floor(i/n)!==Math.floor(blank/n))&&i!==prev);
  let j=choose(opts);[arr[blank],arr[j]]=[arr[j],arr[blank]];prev=blank;blank=j;
 }
 prompt(`🧩 Rompecabezas ${n}×${n}: desliza las fichas hasta ordenarlas. Este tablero siempre tiene solución.`);
 let b=grid(n);
 function draw(){b.innerHTML="";arr.forEach((v,i)=>b.append(button(v||"☆",()=>{let z=arr.indexOf(0),adj=[z-n,z+n,z-1,z+1].includes(i)&&!(Math.abs(i-z)===1&&Math.floor(i/n)!==Math.floor(z/n));if(!adj)return;[arr[i],arr[z]]=[arr[z],arr[i]];draw();if(arr.slice(0,-1).every((x,j)=>x===j+1))win("¡Rompecabezas resuelto!") })))}
 draw();
}
function g38(){let rounds=5+level*2,done=0;prompt("Haz clic solo cuando la orden comience con “Simón dice”. Si no lo dice, no hagas nada.");let instruction=prompt("Preparado...");function turn(){let cmds=["Simón dice: toca el botón","Toca el botón","Simón dice: pulsa continuar","No pulses nada","Simón dice: confirma"],c=choose(cmds),must=c.startsWith("Simón dice");instruction.textContent=c;let r=row();let b=button(must?"¡Obedecer!":"No hacer nada",()=>{if(!must)return lose("Esa orden no era de Simón.");done++;r.remove();if(done>=rounds)win("¡Atención perfecta!");else turn()});r.append(b);if(!must)clock=setTimeout(()=>{if(!$("#screen").hidden){done++;r.remove();if(done>=rounds)win("¡Atención perfecta!");else turn()}},950)}turn()}
function g39(){
 let b=Array(9).fill(""),hist={X:[],O:[]},turn=true;
 prompt("❎ Tres fichas por jugador: al colocar la cuarta, desaparece tu ficha más antigua. Forma una línea de tres.");
 let board=grid(3),statusLine=prompt("Tu turno: X.");
 const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 function won(p){return wins.some(a=>a.every(i=>b[i]===p))}
 function put(i,p){if(hist[p].length===3){let old=hist[p].shift();b[old]=""}b[i]=p;hist[p].push(i)}
 function draw(){board.innerHTML="";b.forEach((v,i)=>board.append(button(v||"·",()=>play(i))))}
 function ai(){
  let opts=b.map((v,i)=>v? -1:i).filter(i=>i>=0);
  for(let i of opts){let old=hist.O.length===3?hist.O[0]:null;let oldVal=old===null?null:b[old];if(old!==null)b[old]="";b[i]="O";let w=won("O");b[i]="";if(old!==null)b[old]=oldVal;if(w)return i}
  for(let i of opts){let old=hist.O.length===3?hist.O[0]:null;let oldVal=old===null?null:b[old];if(old!==null)b[old]="";b[i]="X";let block=won("X");b[i]="";if(old!==null)b[old]=oldVal;if(block)return i}
  return choose(opts);
 }
 function play(i){
  if(!turn||b[i])return;
  put(i,"X");draw();if(won("X"))return win("¡Conseguiste la línea!");
  turn=false;
  let m=ai();if(m===undefined)return lose("Empate.");
  put(m,"O");draw();if(won("O"))return lose("La computadora formó una línea.");
  turn=true;statusLine.textContent="Tu turno. Recuerda que solo conservas tres fichas.";
 }
 draw();
}
function g40(){let count=0,goal=5+Math.floor(level/2),width=82,x=0,dir=1;prompt(`Construye una torre de ${goal} bloques. Toca para soltar cada bloque; cada piso será más estrecho.`);let board=document.createElement("div");board.className="board";arena.append(board);let stack=document.createElement("div");stack.style.cssText="position:absolute;bottom:8px;left:9%;width:82%;height:18px;background:#65dfbd";board.append(stack);let moving=document.createElement("div");moving.style.cssText=`position:absolute;top:12px;left:0;width:${width}%;height:18px;background:#e6b34d;border-radius:4px`;board.append(moving);clock=setInterval(()=>{x+=dir*2.2;if(x>100-width||x<0)dir*=-1;moving.style.left=x+"%"},25);board.onclick=()=>{if(clock===null)return;clearInterval(clock);clock=null;let center=x+width/2,offset=Math.abs(center-50);if(offset>width*.23)return lose("El bloque quedó demasiado descentrado.");count++;let block=document.createElement("div");block.style.cssText=`position:absolute;bottom:${8+count*21}px;left:${x}%;width:${width}%;height:18px;background:#${["65dfbd","70a5ee","d18add","e6b34d"][count%4]};border-radius:4px`;board.append(block);if(count>=goal)return win("¡Torre estable construida!");width=Math.max(25,width-5);moving.style.width=width+"%";x=0;dir=1;clock=setInterval(()=>{x+=dir*2.2;if(x>100-width||x<0)dir*=-1;moving.style.left=x+"%"},25)}}
const handlers=[g1,g2,g3,g4,g5,g6,g7,g8,g9,g10,g11,g12,g13,g14,g15,g16,g17,g18,g19,g20,g21,g22,g23,g24,g25,g26,g27,g28,g29,g30,g31,g32,g33,g34,g35,g36,g37,g38,g39,g40];
menu();
