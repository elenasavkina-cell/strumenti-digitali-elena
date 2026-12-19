const grid=document.querySelector('#tool-grid');
const filters=document.querySelector('#filters');
const count=document.querySelector('#result-count');
const empty=document.querySelector('#empty');
const searchGuide=document.querySelector('#search-guide');
const advertisingGuide=document.querySelector('#advertising-guide');
const cards=[...grid.querySelectorAll('.tool-card')];
const preferredGroups=['Testi e ricerca','Video e immagini','Voce e audio','Automazione','Siti e sviluppo','AI locale e server','Organizzazione e dati','Pubblicità e misurazione','Farsi trovare su Google'];
const availableGroups=new Set(cards.flatMap(card=>(card.dataset.uses||'Altro').split('|').filter(Boolean)));
const groups=[...preferredGroups.filter(group=>availableGroups.has(group)),...availableGroups].filter((group,index,list)=>list.indexOf(group)===index);
const categories=['Tutte le categorie',...groups];
const requestedCategory=new URLSearchParams(window.location.search).get('cat');
let active=requestedCategory&&categories.includes(requestedCategory)?requestedCategory:'Tutte le categorie';
function cardUses(card){
 return (card.dataset.uses||'Altro').split('|').filter(Boolean);
}
function render(){
 let visible=0;
 cards.forEach(card=>{
  const show=active==='Tutte le categorie'||cardUses(card).includes(active);
  card.hidden=!show;
  if(show) visible+=1;
 });
 count.textContent=`${visible} strumenti`;
 empty.style.display=visible?'none':'block';
 if(searchGuide)searchGuide.hidden=active!=='Farsi trovare su Google';
 if(advertisingGuide)advertisingGuide.hidden=active!=='Pubblicità e misurazione';
}
function drawFilters(){
 filters.innerHTML=categories.map(category=>{
  const total=category==='Tutte le categorie'?cards.length:cards.filter(card=>cardUses(card).includes(category)).length;
  return `<button class="${category===active?'active':''}" data-cat="${category}">${category} <span>${total}</span></button>`;
 }).join('');
 filters.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{
  active=button.dataset.cat;
  drawFilters();
  render();
 }));
}
drawFilters();
render();

const advisor=document.querySelector('[data-tool-advisor]');
if(advisor){
 const questionBox=advisor.querySelector('.advisor-question');
 const progress=advisor.querySelector('.advisor-progress');
 const progressBar=progress.querySelector('span');
 const progressText=progress.querySelector('small');
 const resultBox=advisor.querySelector('.advisor-result');
 const answers={};
 const goals=[
  ['video','Creare o montare video'],['images','Creare immagini e grafiche'],['site','Costruire un sito o un’app'],['local','Usare l’AI sul computer o creare un server locale'],['server','Pubblicare un sito e collegarlo a dominio o hosting'],['automation','Automatizzare attività e collegare strumenti'],['ads','Iniziare a fare pubblicità online'],['search','Controllare se un sito si trova su Google'],['all','Fare più attività in un solo ambiente']
 ];
 const questions=[
  {key:'goal',title:'Che cosa vuoi realizzare?',options:goals},
  {key:'experience',title:'Come preferisci iniziare?',options:[['easy','Senza programmare, con passaggi semplici'],['guided','Con l’aiuto dell’AI e la possibilità di modificare'],['technical','Con maggiore controllo tecnico']]},
  {key:'budget',title:'Quanto vuoi investire nella prima prova?',options:[['free','Vorrei iniziare gratuitamente'],['small','Posso valutare un piccolo abbonamento'],['flexible','Scelgo in base al risultato']]}
 ];
 const plans={
  video:{title:'Crea un primo video breve',items:[['Canva','Prepara grafica, testo e formato verticale con un modello semplice.'],['OpusClip','Provalo se devi ricavare clip brevi da un video già esistente.'],['Runway','Usalo dopo per generare o trasformare singole scene con l’AI.']],task:'Crea un video verticale di 15 secondi usando prima materiali già disponibili.',category:'Video e immagini'},
  images:{title:'Crea e rifinisci una grafica',items:[['Canva','Parti da un formato preciso e costruisci la composizione.'],['Ideogram','Prova una proposta visiva quando nell’immagine deve comparire del testo.'],['Photoroom','Rimuovi lo sfondo e prepara fotografie o oggetti per la grafica finale.']],task:'Realizza una grafica 1080 × 1350 con un titolo, una foto e un invito all’azione.',category:'Video e immagini'},
  site:{title:'Costruisci un piccolo sito funzionante',items:[['Bolt.new o Lovable','Descrivi la pagina e genera il primo prototipo senza partire dal codice vuoto.'],['GitHub','Salva il progetto e conserva la cronologia delle modifiche.'],['Netlify','Pubblica il codice quando la prima versione è pronta da provare online.']],task:'Crea una pagina con titolo, descrizione e pulsante; pubblicala soltanto dopo averla controllata da telefono.',category:'Siti e sviluppo'},
  local:{title:'Avvia l’AI sul tuo computer',items:[['LM Studio','Parti da qui se preferisci un’interfaccia grafica per scaricare e provare modelli locali.'],['Ollama','Sceglilo se vuoi collegare il modello ad applicazioni, automazioni o un server locale.'],['Gemma, Llama o Qwen','Scarica un modello compatibile con la memoria e l’hardware del computer, controllandone la licenza.']],task:'Scarica un modello piccolo, avvialo localmente e ripeti una prova dopo aver scollegato Internet.',category:'AI locale e server'},
  server:{title:'Collega correttamente sito, dominio e servizi',items:[['GitHub','Conserva qui il codice che dovrà essere pubblicato.'],['Netlify','Collega il repository: gestisce pubblicazione, HTTPS e aggiornamenti del sito.'],['Supabase','Aggiungilo soltanto se servono database, accesso utenti o dati persistenti.']],task:'Pubblica prima una pagina di prova con indirizzo temporaneo; collega il dominio solo quando funziona.',category:'Siti e sviluppo'},
  automation:{title:'Automatizza un’attività reale',items:[['Make','Disegna visivamente il primo flusso e osserva ogni passaggio.'],['Zapier','Confrontalo se cerchi configurazioni rapide e integrazioni già pronte.'],['n8n','Valutalo dopo se vuoi più controllo o installazione su un tuo server.']],task:'Crea un flusso di prova che copia i dati di un modulo in un foglio, senza inviare messaggi pubblici.',category:'Automazione'},
  ads:{title:'Verifica prima di investire',items:[['Meta Ad Library','Osserva annunci attivi, messaggi e formati usati da attività simili alla tua.'],['Google Trends','Controlla interesse relativo, stagionalità e differenze tra aree.'],['Microsoft Clarity','Dopo il lancio, verifica come viene usata la pagina di arrivo senza fermarti ai clic.']],task:'Scegli un’offerta reale, confronta cinque annunci, controlla una ricerca e verifica che pagina o modulo funzionino da telefono.',category:'Pubblicità e misurazione'},
  search:{title:'Controlla come i motori vedono il sito',items:[['Google Search Console','Verifica proprietà, indicizzazione, query, impressioni e clic provenienti da Google.'],['PageSpeed Insights','Prova una pagina importante da telefono e controlla i problemi che rallentano l’esperienza.'],['Rich Results Test','Controlla se i dati strutturati presenti nella pagina vengono riconosciuti.']],task:'Controlla una pagina pubblica con Search Console, verifica che sia indicizzabile e annota un solo problema concreto da correggere.',category:'Farsi trovare su Google'},
  all:{title:'Prova un ambiente versatile senza fare tutto insieme',items:[['ChatGPT','Usalo per ricerca, testi, analisi e supporto alla costruzione del progetto.'],['Genspark','Prova un’attività completa che unisca ricerca e produzione di un risultato.'],['Canva','Completa la parte visuale e prepara formati pronti da condividere.']],task:'Scegli un solo risultato — per esempio una mini guida — e realizzalo con massimo due strumenti.',category:'Testi e ricerca'}
 };
 let step=0;
 function showQuestion(){
  const current=step===1&&answers.goal==='ads'?{key:'experience',title:'Hai già una pagina o un modulo pronto per ricevere contatti?',options:[['easy','Non ancora'],['guided','Sì, ma devo ancora verificarlo'],['technical','Sì, è pronto e posso misurare il risultato']]}:step===2&&answers.goal==='ads'?{key:'budget',title:'Quanto vuoi investire nella prima prova?',options:[['free','Vorrei iniziare gratuitamente'],['small','Posso investire un piccolo budget di prova'],['flexible','Scelgo in base al risultato']]}:questions[step];
  questionBox.innerHTML=`<h3>${current.title}</h3><div class="advisor-options">${current.options.map(([value,label])=>`<button type="button" data-value="${value}">${label}</button>`).join('')}</div>`;
  progressBar.style.width=`${((step+1)/questions.length)*100}%`;
  progressText.textContent=`Domanda ${step+1} di ${questions.length}`;
  questionBox.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{answers[current.key]=button.dataset.value;if(step<questions.length-1){step+=1;showQuestion()}else showResult()}));
 }
 function showResult(){
  const basePlan=plans[answers.goal];
  const plan=answers.goal==='ads'&&answers.experience==='easy'?{...basePlan,items:[basePlan.items[0],basePlan.items[1],['Tally','Crea un modulo semplice per ricevere le richieste prima di avviare la campagna.']],task:'Scegli un’offerta reale, confronta cinque annunci, controlla una ricerca e prepara un modulo funzionante da telefono.'}:basePlan;
  const budgetNote=answers.goal==='ads'?'Inizia dagli strumenti gratuiti e decidi il budget solo dopo aver verificato pagina, offerta e misurazione.':answers.goal==='search'?'Gli strumenti di questo percorso sono gratuiti: dedica la prima prova a una sola pagina e a un problema verificabile.':answers.budget==='free'?'Inizia dai piani gratuiti e verifica i limiti prima di inserire dati o acquistare crediti.':answers.budget==='small'?'Usa prima la prova gratuita; paga soltanto se il piccolo progetto riesce e la funzione necessaria è inclusa.':'Confronta comunque piano gratuito e pagamento: un prezzo maggiore non garantisce che lo strumento sia più adatto.';
  const technicalNote=answers.goal==='ads'?(answers.experience==='technical'?'La destinazione è pronta: controlla che misuri richieste, prenotazioni o vendite, non soltanto clic.':answers.experience==='guided'?'Prima della campagna, prova pagina o modulo da telefono e verifica che ogni richiesta arrivi correttamente.':'Prima di acquistare visibilità, prepara una pagina o un modulo semplice e un modo per registrare i risultati.'):answers.experience==='technical'?'Hai scelto maggiore controllo: verifica esportazione, proprietà dei dati e possibilità di installazione autonoma.':answers.experience==='guided'?'Conserva sempre una copia esportabile del progetto e controlla le modifiche proposte dall’AI.':'Parti con impostazioni gestite e pochi passaggi; aggiungi complessità soltanto quando serve.';
  const relatedLinks=answers.goal==='ads'?'<p class="advisor-related"><a href="/blog/google-meta-whatsapp-pubblicita-online/">Leggi la guida ai canali →</a><br><a href="/impara/#pubblicita">Apri i corsi ufficiali →</a></p>':'';
  questionBox.hidden=true;progress.hidden=true;resultBox.hidden=false;
  resultBox.innerHTML=`<p class="result-label">Percorso da provare</p><h3>${plan.title}</h3><ol>${plan.items.map(([name,why])=>`<li><strong>${name}</strong><span>${why}</span></li>`).join('')}</ol><p>${technicalNote} ${budgetNote}</p><p class="test-task"><strong>Prima prova:</strong> ${plan.task}</p><a href="#strumenti" data-filter="${plan.category}">Mostra gli strumenti consigliati ↓</a>${relatedLinks}<button type="button" data-advisor-restart>Ricomincia</button>`;
  resultBox.querySelector('[data-filter]').addEventListener('click',()=>{active=plan.category;drawFilters();render()});
  resultBox.querySelector('[data-advisor-restart]').addEventListener('click',restart);
  resultBox.focus();
 }
 function restart(){step=0;Object.keys(answers).forEach(key=>delete answers[key]);questionBox.hidden=false;progress.hidden=false;resultBox.hidden=true;showQuestion();questionBox.querySelector('button').focus()}
 showQuestion();
}

