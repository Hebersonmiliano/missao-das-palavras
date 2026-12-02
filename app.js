const MISSIONS = [
  {id:'sons', icon:'🔊', title:'Letras e sons', tag:'Começo', desc:'Reconheça o som inicial das palavras.', questions:[
    {icon:'⚽',say:'bola',prompt:'Qual letra começa a palavra BOLA?',choices:['B','D','P','V'],answer:'B'},
    {icon:'🏠',say:'casa',prompt:'Qual letra começa a palavra CASA?',choices:['G','C','S','A'],answer:'C'},
    {icon:'☀️',say:'sol',prompt:'Qual letra começa a palavra SOL?',choices:['Z','C','S','O'],answer:'S'},
    {icon:'🐟',say:'peixe',prompt:'Qual letra começa a palavra PEIXE?',choices:['B','P','F','T'],answer:'P'}]},
  {id:'silabas', icon:'🧩', title:'Sílabas', tag:'Base', desc:'Junte partes para completar palavras.', questions:[
    {icon:'🍌',say:'banana',prompt:'Complete: BA + ___ + NA',choices:['NA','MA','LA','DA'],answer:'NA'},
    {icon:'📱',say:'celular',prompt:'Complete: CE + LU + ___',choices:['RA','LAR','LA','AR'],answer:'LAR'},
    {icon:'🚲',say:'bicicleta',prompt:'Qual é a primeira sílaba de BICICLETA?',choices:['BI','CI','CLE','TA'],answer:'BI'},
    {icon:'⚽',say:'futebol',prompt:'Complete: FU + TE + ___',choices:['BO','BOL','OL','BEL'],answer:'BOL'}]},
  {id:'palavras', icon:'✍️', title:'Palavras', tag:'Prática', desc:'Leia e escolha palavras usadas no cotidiano.', questions:[
    {icon:'🚌',say:'ônibus',prompt:'Qual palavra combina com a imagem?',choices:['ÔNIBUS','ESCOLA','MERCADO','BICICLETA'],answer:'ÔNIBUS'},
    {icon:'🏥',say:'hospital',prompt:'Qual palavra combina com a imagem?',choices:['HOTEL','HOSPITAL','PARQUE','TRABALHO'],answer:'HOSPITAL'},
    {icon:'💧',say:'água',prompt:'Escolha a palavra ÁGUA.',choices:['AGORA','ÁGUA','ÁGUIA','RUA'],answer:'ÁGUA'},
    {icon:'📚',say:'livros',prompt:'Qual palavra está no plural?',choices:['LIVRO','LIVROS','LIVRARIA','LER'],answer:'LIVROS'}]},
  {id:'cotidiano', icon:'🗺️', title:'Leitura do dia a dia', tag:'Vida real', desc:'Interprete avisos, horários e mensagens.', questions:[
    {icon:'🚪',say:'saída',prompt:'Uma placa diz “SAÍDA”. O que ela indica?',choices:['Onde entrar','Onde sair','Onde pagar','Onde esperar'],answer:'Onde sair'},
    {icon:'🕗',say:'A aula começa às oito horas',prompt:'“A aula começa às 8h.” Quando você deve chegar?',choices:['Antes das 8h','Depois das 10h','Ao meio-dia','À meia-noite'],answer:'Antes das 8h'},
    {icon:'💵',say:'Promoção, dez reais',prompt:'“PROMOÇÃO: R$ 10”. O que o número indica?',choices:['O horário','O preço','A quantidade de dias','A idade'],answer:'O preço'},
    {icon:'📵',say:'Proibido usar celular',prompt:'O aviso “PROIBIDO USAR CELULAR” pede para:',choices:['Desligar ou guardar o celular','Ligar para alguém','Comprar um celular','Tirar uma foto'],answer:'Desligar ou guardar o celular'}]}
];
const listeningWords = [
  {say:'pato', choices:['PATO','GATO','RATO','POTE']},
  {say:'bola', choices:['BALA','BOLO','BOLA','MOLA']},
  {say:'mala', choices:['MOLA','MALA','MAPA','FALA']},
  {say:'celular', choices:['CIRCULAR','CALÇAR','CELULAR','COLAR']}
];
const dictationWords = ['mesa','vela','livro','ônibus'];
MISSIONS.push(
  {id:'ouca-escolha', icon:'🎧', title:'Ouça e escolha', tag:'Escuta',
   desc:'Escute a palavra e escolha como ela se escreve.',
   questions:listeningWords.map(item=>({...item, prompt:'Ouça e escolha a palavra', answer:item.say.toUpperCase(), audioOnly:true}))},
  {id:'ouca-escreva', icon:'🎙️', title:'Ouça e escreva', tag:'Ditado',
   desc:'Escute a palavra e digite o que ouviu.',
   questions:dictationWords.map(word=>({say:word, prompt:'Ouça e escreva a palavra', answer:word.toUpperCase(), audioOnly:true, written:true}))}
);

const moreLetters = [
  ['🎲','DADO','D','T','B','P'],['🗺️','MAPA','M','N','B','P'],
  ['📷','FOTO','F','V','T','P'],['📕','LIVRO','L','R','V','N'],
  ['🐈','GATO','G','C','T','D'],['🧳','MALA','M','N','L','B'],
  ['🦓','ZEBRA','Z','S','X','V'],['☕','CAFÉ','C','G','F','T']
];
const moreSyllables = [
  ['🥫','LATA','LA + ___','TA','TE','TO','DA'],
  ['🗺️','MAPA','___ + PA','MA','ME','NA','LA'],
  ['🪁','PIPA','PI + ___','PA','PE','BA','PO'],
  ['🍅','TOMATE','TO + ___ + TE','MA','ME','NA','LA'],
  ['🥾','BOTA','___ + TA','BO','BA','PO','DO'],
  ['🦓','ZEBRA','___ + BRA','ZE','ZA','SE','VE'],
  ['🐱','GATO','GA + ___','TO','TE','DO','TA'],
  ['🎲','DADO','DA + ___','DO','TO','DE','BO']
];
const moreWords = [
  ['🔑','CHAVE','CHUVA','CHALEIRA','CHÃO'],['🧳','MALA','MOLA','MAPA','MATA'],
  ['☕','CAFÉ','CASA','CAPA','CAFUNÉ'],['🪟','JANELA','PANELA','CANELA','JANGADA'],
  ['🧢','BONÉ','BONECA','BOLO','BOLSA'],['🍅','TOMATE','TOMADA','TAPETE','BATATA'],
  ['🥾','BOTA','BOLA','BOCA','BOLO'],['🐱','GATO','RATO','PATO','GOTA']
];
const moreReading = [
  ['📚','Biblioteca fechada na sexta.','Em que dia a biblioteca estará fechada?','Sexta-feira','Quarta-feira','Segunda-feira','Domingo'],
  ['⚽','Treino no pátio.','Onde será o treino?','No pátio','Na quadra','Na sala','Na biblioteca'],
  ['📅','Reunião na terça, às 14h.','Qual é o horário da reunião?','14h','10h','12h','16h'],
  ['🚌','Ônibus para o Centro: 7h30.','Para onde vai o ônibus?','Para o Centro','Para o parque','Para a escola','Para a praia'],
  ['📵','Use o modo silencioso.','O que o aviso pede?','Silenciar o celular','Aumentar o volume','Fazer uma ligação','Tirar uma foto'],
  ['📦','Retire o material na secretaria.','Onde se retira o material?','Na secretaria','Na cantina','Na quadra','No pátio'],
  ['🥪','Sanduíche: oito reais.','Qual é o preço do sanduíche?','R$ 8','R$ 6','R$ 10','R$ 12'],
  ['🚪','Entrada pela porta lateral.','Por onde se deve entrar?','Pela porta lateral','Pela janela','Pela saída de emergência','Pelo portão da frente']
];
const extraListening = [
  ['fita','FITA','FILA','FICA','VITA'],['lata','LATA','LAVA','LAPA','LUTA'],
  ['bolo','BOLO','BOLA','BOLSO','BOCA'],['copo','COPO','CAPA','CORPO','COCO'],
  ['dado','DADO','DEDO','DATA','DANO'],['tela','TELA','VELA','TELHA','TEIA'],
  ['mapa','MAPA','MALA','MATA','CAPA'],['garrafa','GARRAFA','GIRAFA','GARRA','GRAVATA']
];
MISSIONS[0].questions.push(...moreLetters.map(([icon,word,answer,...others])=>({icon,say:word,prompt:'Qual letra começa a palavra '+word+'?',choices:[answer,...others],answer})));
MISSIONS[1].questions.push(...moreSyllables.map(([icon,word,pattern,answer,...others])=>({icon,say:word,prompt:'Complete: '+pattern,choices:[answer,...others],answer})));
MISSIONS[2].questions.push(...moreWords.map(([icon,answer,...others])=>({icon,say:answer,prompt:'Qual palavra combina com a imagem?',choices:[answer,...others],answer})));
MISSIONS[3].questions.push(...moreReading.map(([icon,say,question,answer,...others])=>({icon,say,prompt:'“'+say+'” '+question,choices:[answer,...others],answer})));
MISSIONS[4].questions.push(...extraListening.map(([say,answer,...others])=>({say,answer,prompt:'Ouça e escolha a palavra',choices:[answer,...others],audioOnly:true})));
MISSIONS[5].questions.push(...['mala','fita','mapa','lata','copo','dado','pato','bola'].map(say=>({say,answer:say.toUpperCase(),prompt:'Ouça e escreva a palavra',written:true,audioOnly:true})));

function shuffleQuestions(items) {
  const copy = [...items];
  for(let i=copy.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}

function startRound(id) {
  const mission = MISSIONS.find(item=>item.id===id);
  const history = saved[id]?.questionHistory || {};
  const pool = shuffleQuestions(mission.questions.map((question,index)=>({...question,key:String(index)})));
  const priority = question => {
    const record = history[question.key];
    if(!record) return 0;
    if(record.lastRound === saved[id]?.round) return 3;
    return record.missed ? 1 : 2;
  };
  pool.sort((a,b)=>priority(a)-priority(b) ||
    (history[a.key]?.lastRound||0)-(history[b.key]?.lastRound||0));
  const questions = pool.slice(0,4).map(question =>
    question.choices ? {...question,choices:shuffleQuestions(question.choices)} : question);
  Object.assign(state,{mission:id,round:{...mission,questions},screen:'game',index:0,
    selected:null,checked:false,retried:false,score:0,
    roundNumber:(saved[id]?.round||0)+1});
  render();
}

function rememberQuestion(question) {
  const id = state.mission;
  const progress = saved[id] ||= {};
  const history = progress.questionHistory ||= {};
  const previous = history[question.key];
  progress.round = state.roundNumber;
  history[question.key] = {
    lastRound:state.roundNumber,
    missed:previous?.lastRound===state.roundNumber && previous.missed
  };
  localStorage.setItem('missao-palavras-progress',JSON.stringify(saved));
}

function markMissed(question) {
  saved[state.mission].questionHistory[question.key].missed=true;
  localStorage.setItem('missao-palavras-progress',JSON.stringify(saved));
}

const CARDS=[['🏠','CASA'],['⚽','BOLA'],['🚌','ÔNIBUS'],['💧','ÁGUA'],['📚','LIVRO'],['☀️','SOL'],['🍌','BANANA'],['🚪','SAÍDA'],['🏥','HOSPITAL'],['📱','CELULAR'],['🚲','BICICLETA'],['💵','PREÇO']];
const state={screen:'home',mission:null,index:0,selected:null,checked:false,score:0,retried:false};
const saved=JSON.parse(localStorage.getItem('missao-palavras-progress')||'{}');
const app=document.querySelector('#app');

function speak(text){if(!('speechSynthesis'in window))return alert('O áudio não está disponível neste navegador.');speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='pt-BR';u.rate=.82;speechSynthesis.speak(u)}
function shell(body){return `<div class="shell"><header class="topbar"><div class="brand"><span class="brand-mark">A+</span><span class="brand-text">MISSÃO DAS PALAVRAS</span></div><nav class="top-actions" aria-label="Navegação"><button data-nav="home">Início</button><button data-nav="missions">Missões</button><button data-nav="teacher">Área do professor</button></nav></header><section class="content">${body}</section><footer class="footer-note">Aprender é avançar um passo de cada vez.</footer></div>`}
function render(){
  if(state.screen==='home')app.innerHTML=shell(`<section class="hero"><div><span class="eyebrow">Alfabetização inclusiva</span><h1>Missão das <span>Palavras</span></h1><p class="lead">Um jogo de leitura para avançar no próprio ritmo. Ouça, experimente, erre sem medo e conquiste novas palavras.</p><div class="actions"><button class="primary" data-nav="missions">Começar a jogar</button><button class="secondary" data-speak="Bem-vindo à Missão das Palavras. Escolha começar a jogar para selecionar uma missão.">🔊 Ouvir apresentação</button></div></div><aside class="hero-card"><span class="level-pill">${MISSIONS.length} TRILHAS</span><h2>Do som à leitura cotidiana</h2><div class="mini-path">${MISSIONS.map(m=>`<div class="mini-item"><span class="mini-icon">${m.icon}</span><b>${m.title}</b></div>`).join('')}</div></aside></section>`);
  if(state.screen==='missions')renderMissions();
  if(state.screen==='game')renderGame();
  if(state.screen==='teacher')renderTeacher();
  bind();
}
function renderMissions(){const total=Object.values(saved).reduce((a,b)=>a+(b.best||0),0);app.innerHTML=shell(`<h1 class="screen-title">Escolha uma missão</h1><p class="subtitle">Comece por qualquer trilha. O jogo guarda o melhor resultado neste aparelho.</p><div class="stats"><div class="stat"><b>${total}</b>pontos conquistados</div><div class="stat"><b>${Object.keys(saved).length}/${MISSIONS.length}</b>trilhas iniciadas</div><div class="stat"><b>${Math.max(0,...Object.values(saved).map(x=>x.best||0))}</b>melhor resultado</div></div><div class="missions">${MISSIONS.map(m=>{const p=saved[m.id]?.best||0;const stars=p>=400?'★★★':p>=250?'★★☆':p>0?'★☆☆':'☆☆☆';return `<button class="mission" data-mission="${m.id}"><span class="mission-tag">${m.tag}</span><span class="icon">${m.icon}</span><h3>${m.title}</h3><p>${m.desc}</p><div class="stars" aria-label="${stars.replaceAll('★','estrela ')}">${stars} <small>${p} pts</small></div></button>`}).join('')}</div>`)}
function answerField(q) {
  return `<div class="choices" style="display:block">
    <label for="dictation-answer">Digite a palavra</label>
    <input id="dictation-answer" class="choice" style="display:block;width:100%;padding:.75rem;text-align:left"
      type="text" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="40"
      ${state.checked?'disabled':''}>
  </div>`;
}
function renderGame(){const m=state.round,q=m.questions[state.index],pct=((state.index+(state.checked?1:0))/m.questions.length)*100;rememberQuestion(q);const feedback=state.checked?(state.selected===q.answer?`<div class="feedback ok">Muito bem! Você encontrou a resposta.</div>`:`<div class="feedback no">Quase! A resposta correta é <b>${q.answer}</b>. Ouça e tente a próxima.</div>`):'';app.innerHTML=shell(`<div class="game-panel"><div class="game-head"><div><span class="level-pill">${m.title}</span><b> ${state.index+1} de ${m.questions.length}</b></div><b>${state.score} pontos</b></div><div class="progress" aria-label="Progresso"><span style="width:${pct}%"></span></div><div class="prompt">${q.audioOnly?'':`<div class="prompt-icon" aria-hidden="true">${q.icon}</div>`}<h2>${q.prompt}</h2><p class="hint">${q.written?'Digite o que você ouviu.':'Escolha uma opção.'} Você pode ouvir quantas vezes precisar.</p><button class="secondary" data-speak="${q.say}">🔊 Ouvir</button></div>${q.written?answerField(q):`<div class="choices">${q.choices.map(c=>`<button class="choice ${state.selected===c?'selected':''} ${state.checked&&c===q.answer?'correct':''} ${state.checked&&state.selected===c&&c!==q.answer?'wrong':''}" data-choice="${c}" ${state.checked?'disabled':''}>${c}</button>`).join('')}</div>`}<p id="retry-hint" role="status"></p>${feedback}<div class="game-actions">${!state.checked?`<button class="primary" id="check" ${!state.selected?'disabled':''}>Confirmar resposta</button>`:`<button class="primary" id="next">${state.index===m.questions.length-1?'Ver resultado':'Próxima atividade'}</button>`}<button class="ghost" style="color:var(--navy);border-color:#8eb2cd" data-nav="missions">Sair da missão</button></div></div>`)}
function renderTeacher(){app.innerHTML=shell(`<h1 class="screen-title">Área do professor</h1><p class="subtitle">Sugestões de uso e um conjunto inicial de cartões para imprimir.</p><div class="teacher-grid"><section class="teacher-card"><h2>Como aplicar</h2><ol class="tips"><li>Faça uma sondagem individual e escolha a trilha pela habilidade, não pela série.</li><li>Use sessões de 10 a 15 minutos, duas ou três vezes por semana.</li><li>Permita fones e repetição do áudio, sem expor o estudante.</li><li>Trabalhe em duplas quando isso aumentar a segurança.</li><li>Registre palavras dominadas e retome as que ainda geram dúvida.</li></ol><h3>Progresso neste aparelho</h3>${MISSIONS.map(m=>`<p><b>${m.title}:</b> ${saved[m.id]?.best||0} pontos</p>`).join('')}<div class="actions no-print"><button class="primary" id="print">Imprimir cartões</button><button class="secondary" id="reset">Zerar progresso</button></div></section><section class="teacher-card"><h2>Cartões de palavras</h2><div class="print-grid">${CARDS.map(([pic,word])=>`<article class="print-card"><div><div class="pic">${pic}</div><b>${word}</b><div>${word.split('').join(' · ')}</div></div></article>`).join('')}</div></section></div>`)}
function bind(){document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>{state.screen=b.dataset.nav;render()});document.querySelectorAll('[data-speak]').forEach(b=>b.onclick=()=>speak(b.dataset.speak));document.querySelectorAll('[data-mission]').forEach(b=>b.onclick=()=>{startRound(b.dataset.mission)});document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{state.selected=b.dataset.choice;render()});const check=document.querySelector('#check');const input=document.querySelector('#dictation-answer');
if(input){
  input.value=state.selected||'';
  if(check){
    input.oninput=()=>{state.selected=input.value.trim().normalize('NFC').toLocaleUpperCase('pt-BR');check.disabled=!state.selected;};
    input.onkeydown=event=>{if(event.key==='Enter'&&!check.disabled)check.click();};
  }
}
if(check)check.onclick=()=>{
  const m=state.round,q=m.questions[state.index];
  if(state.selected!==q.answer)markMissed(q);
  if(q.audioOnly&&state.selected!==q.answer&&!state.retried){
    state.retried=true;
    document.querySelector('#retry-hint').textContent='Ouça de novo e faça mais uma tentativa.';
    if(input)input.focus();
    return;
  }
  state.checked=true;if(state.selected===q.answer){state.score+=100;speak('Muito bem!')}else speak(`Quase. A resposta correta é ${q.answer}`);render()};const next=document.querySelector('#next');if(next)next.onclick=()=>{const m=state.round;if(state.index<m.questions.length-1){state.index++;state.selected=null;state.checked=false;state.retried=false;render()}else finish(m)};const print=document.querySelector('#print');if(print)print.onclick=()=>window.print();const reset=document.querySelector('#reset');if(reset)reset.onclick=()=>{if(confirm('Deseja apagar todo o progresso salvo neste aparelho?')){localStorage.removeItem('missao-palavras-progress');Object.keys(saved).forEach(k=>delete saved[k]);render()}}}
function finish(m){const previous=saved[m.id]?.best||0;saved[m.id]={...saved[m.id],best:Math.max(previous,state.score),updated:new Date().toISOString()};localStorage.setItem('missao-palavras-progress',JSON.stringify(saved));app.insertAdjacentHTML('beforeend',`<div class="modal" role="dialog" aria-modal="true"><div class="modal-box"><div class="big">${state.score>=300?'🏆':'⭐'}</div><h2>Missão concluída!</h2><p>Você conquistou <b>${state.score} pontos</b>.</p><div class="actions" style="justify-content:center"><button class="primary" data-nav="missions">Escolher outra missão</button><button class="secondary" id="replay">Novo desafio</button></div></div></div>`);bind();document.querySelector('#replay').onclick=()=>startRound(m.id)}
render();
