const q=[
"Dificuldade de atenção?","Não escuta quando falam?","Não termina tarefas?","Distração fácil?",
"Esquecimentos frequentes?","Evita esforço mental?","Perde objetos?","Erros por descuido?",
"Agitação excessiva?","Não fica sentado?","Corre sem parar?","Fala demais?",
"Impulsividade?","Não espera a vez?","Interrompe pessoas?","Evita contato visual?",
"Dificuldade social?","Prefere brincar sozinho?","Não entende emoções?","Poucos amigos?",
"Movimentos repetitivos?","Sensibilidade a sons?","Apego a rotinas?","Raiva com mudanças?",
"Interesses restritos?","Repete palavras?","Crises emocionais?","Frustração intensa?",
"Reação exagerada?","Explosões emocionais?"
];
let i=0,score=0;
const quiz=document.getElementById("quiz");
const btn=document.getElementById("nextBtn");
function render(){
quiz.innerHTML=`<h3>${i+1}. ${q[i]}</h3>`+
["Nunca","Raramente","Às vezes","Frequentemente","Quase sempre"]
.map((o,n)=>`<label><input type='radio' name='opt' value='${n}'> ${o}</label>`).join("");
}
btn.onclick=()=>{
const s=document.querySelector("input[name=opt]:checked");
if(!s)return alert("Selecione");
score+=parseInt(s.value);i++;
if(i<q.length)render();
else location.href="paywall.html?score="+score;
};
render();