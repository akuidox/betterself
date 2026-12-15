'use strict';
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let lang='fr';try{if(localStorage.lang==='en')lang='en'}catch{}
const CONTENT={"T'étirer doucement": "Stretch gently", "Faire 20 squats": "Do 20 squats", "Faire 3 séries de pompes": "Do 3 sets of push-ups", "Marcher lentement dehors": "Take a slow walk outside", "Marcher 20 minutes": "Walk for 20 minutes", "Faire un circuit au poids du corps": "Do a bodyweight circuit", "Faire une longue marche": "Take a long walk", "Aller au gym": "Go to the gym", "Aller courir": "Go for a run", "Respirer lentement 3 minutes": "Breathe slowly for 3 minutes", "Écrire une gratitude": "Write down one thing you're grateful for", "Lire 10 pages": "Read 10 pages", "Écrire une page de journal": "Write a journal page", "Lire un chapitre sans ton cell": "Read a chapter without your phone", "Noter les dépenses du jour": "Log today's expenses", "Trouver un abonnement à couper": "Find a subscription to cut", "Réviser le budget du mois": "Review this month's budget", "Calculer ton taux d'épargne et ta valeur nette": "Work out your savings rate and net worth", "Noter une idée de projet": "Write down a project idea", "Écouter un album en entier": "Listen to a full album", "Pratiquer ton hobby": "Practise your hobby", "Essayer un nouveau hobby": "Try a new hobby", "Avancer ton projet perso": "Move your personal project forward", "Relire tes notes de cours": "Reread your course notes", "Écrire ta prochaine étape": "Write your next step", "Suivre une leçon": "Take a lesson", "Faire un exercice pratique": "Do a practical exercise", "Faire un lab ou un module complet": "Do a lab or a full module", "Choisir le souper de demain": "Choose tomorrow's supper", "Ranger une surface de la cuisine": "Clear one kitchen surface", "Jouer par terre avec les enfants": "Play on the floor with the kids", "Planifier les soupers de la semaine": "Plan the week's suppers", "Partir une brassée et plier la dernière": "Start a load of laundry and fold the last one", "Cuisiner deux repas d'avance": "Cook two meals ahead", "Préparer une activité de famille": "Prepare a family activity", "Marcher 60 km à deux": "Walk 60 km together", "Lire 300 pages à deux": "Read 300 pages together", "Faire 12 entraînements à deux": "Do 12 workouts together", "séances": "sessions", "Bien joué, continue !": "Well done, keep going!", "On lâche pas, il reste du temps.": "Don't give up, there's still time.", "Repose-toi, ça compte aussi.": "Get some rest, that counts too."};
const EN={...CONTENT,...{"Défaire": "Undo", "Ouverture de ton espace…": "Opening your space…", "Aujourd'hui": "Today", "J'ai combien de temps ?": "How much time do I have?", "Avec quelle énergie ?": "How much energy?", "À plat": "Drained", "Correct": "Okay", "En feu": "On fire", "Accepter la quête": "Accept quest", "C'est fait": "Done", "Autre idée": "Another idea", "Quêtes du jour": "Today's quests", "Nouvelle quête": "New quest", "Marcher jusqu'au parc": "Walk to the park", "Pilier": "Pillar", "Ajouter": "Add", "Reprendre les quêtes d'hier": "Bring back yesterday's quests", "Journée de repos": "Rest day", "Une ligne pour toi": "A line for yourself", "Ce que je retiens d'aujourd'hui": "What I'm keeping from today", "Ma gratitude": "What I'm grateful for", "S'enregistre tout seul. Ton partenaire ne voit jamais ces lignes.": "Saves by itself. Your partner never sees these lines.", "S'enregistre tout seul. Ton partenaire ne voit pas ces lignes. La personne qui gère la base de données pourrait techniquement les lire.": "Saves by itself. Your partner can't see these lines. The person who runs the database could technically read them.", "Entre dans le duo": "Enter the duo", "Choisis le nom que ton partenaire verra. Il verra aussi ton nombre de quêtes par jour, ton engagement de la semaine et ta part du défi. Rien d'autre.": "Choose the name your partner will see. They'll also see your quest count per day, your weekly commitment and your share of the challenge. Nothing else.", "Ton prénom ou surnom": "Your name or nickname", "Ton prénom": "Your name", "Rejoindre": "Join", "Nouveau défi à deux": "New challenge for two", "Le défi": "The challenge", "Objectif": "Goal", "Unité": "Unit", "Durée en jours": "Length in days", "Lancer le défi": "Start challenge", "Annuler": "Cancel", "Cette semaine": "This week", "Nombre de quêtes faites. R : journée de repos.": "Number of quests done. R: rest day.", "Nos engagements": "Our commitments", "Le mien cette semaine": "Mine this week", "Trois marches avant dimanche": "Three walks before Sunday", "Envoyer un encouragement": "Send encouragement", "Bien joué": "Well done", "On lâche pas": "Don't give up", "Repose-toi": "Get some rest", "Ce que je partage": "What I share", "Ces piliers comptent dans ton nombre de quêtes visible. Finances, Famille et ton journal ne sont jamais partagés.": "These pillars count in your visible number of quests. Finances, Family and your journal are never shared.", "Quitter le duo": "Leave the duo", "Tes parts du défi seront effacées.": "Your challenge entries will be erased.", "Invite ton partenaire": "Invite your partner", "Envoie-lui ce lien. Il sert une seule fois et expire après 7 jours.": "Send them this link. It works once and expires after 7 days.", "Lien d'invitation": "Invitation link", "Copier le lien": "Copy link", "Créer un nouveau lien": "Create a new link", "Ma semaine": "My week", "Semaine précédente": "Previous week", "Semaine suivante": "Next week", "Mes lignes de la semaine": "My lines this week", "Revue en 10 minutes": "10-minute review", "Qu'est-ce qui a bien marché ?": "What went well?", "Qu'est-ce que je change ?": "What will I change?", "Mon engagement pour la semaine d'après": "My commitment for the week after", "Une seule chose": "Just one thing", "Ma saison": "My season", "Douze semaines, un objectif, deux piliers en focus. Les quatre autres restent en mode maintien.": "Twelve weeks, one goal, two pillars in focus. The other four stay in maintenance mode.", "Mon objectif de saison": "My season goal", "Courir 5 km sans arrêter": "Run 5 km without stopping", "Début": "Start", "Mes deux piliers en focus": "My two focus pillars", "Enregistrer ma saison": "Save my season", "Mes idées d'actions": "My action ideas", "C'est là que pige le bouton « J'ai combien de temps ».": "This is where the “How much time do I have” button draws from.", "Nouvelle action": "New action", "Pratiquer un accord de guitare": "Practise a guitar chord", "Temps": "Time", "Énergie demandée": "Energy needed", "Voir le pilier": "Show pillar", "Mon compte": "My account", "Exporter mes données": "Export my data", "Me déconnecter": "Log out", "Semaine": "Week", "Saison": "Season", "Tes quêtes du jour, six piliers à faire progresser et un défi avec un ami.": "Your daily quests, six pillars to grow and a challenge with a friend.", "Continuer avec Discord": "Continue with Discord", "Physique": "Body", "Carrière": "Career", "Famille": "Family", "Connexion perdue. Garde la page ouverte : tes changements s'enregistreront au retour du réseau.": "Connection lost. Keep this page open: your changes will save once you're back online.", "Le dernier changement n'a pas été enregistré. Recharge la page et réessaie.": "The last change wasn't saved. Reload the page and try again.", "Rien ne s'enregistre : ton accès est en lecture seule. Demande à la personne qui t'a invité de te donner l'accès pour modifier.": "Nothing is being saved: your access is read-only. Ask the person who invited you for edit access.", "Le dernier changement n'est pas enregistré. Vérifie ta connexion et réessaie.": "The last change isn't saved. Check your connection and try again.", "Plus rien à piger. Ajoute une action dans Saison.": "Nothing left to draw. Add an action in Season.", "Trois quêtes ouvertes, c'est assez. Termines-en une ou retire-la.": "Three open quests is enough. Finish one or remove it.", "Choisis ton objectif dans Saison pour lancer ta première saison.": "Choose your goal in Season to start your first season.", "Saison terminée. Lance la suivante dans Saison.": "Season over. Start the next one in Season.", "Journée de repos. Ça compte aussi.": "Rest day. That counts too.", "Choisis jusqu'à trois petites quêtes. Une seule suffit.": "Choose up to three small quests. One is enough.", "Toi et ": "You and ", "Pas encore de partenaire.": "No partner yet.", "Tu as reçu une invitation.": "You've been invited.", "Crée ton duo, puis envoie le lien à un ami.": "Create your duo, then send the link to a friend.", "Rejoindre le duo": "Join the duo", "Créer mon duo": "Create my duo", "Ce lien est expiré": "This link has expired", " t'attend.": " is waiting for you.", "Pas encore de partenaire. Invite-le par courriel avec le bouton de partage de la page, en lui donnant l'accès pour modifier.": "No partner yet. Invite them by email with the page's Share button, and give them edit access.", "Défi réussi !": "Challenge complete!", "Défi terminé.": "Challenge over.", "Dernier jour.": "Last day.", " jours restants.": " days left.", " jour restant.": " day left.", "repos": "rest", "Toi": "You", " : fait !": ": done!", " : en cours": ": in progress", "N'a pas encore écrit son engagement.": "Hasn't written a commitment yet.", " au ": " to ", "quêtes faites": "quests done", "quête faite": "quest done", " jours": " days", " jour": " day", " de repos": " of rest", "Ton partenaire verra cet engagement.": "Your partner will see this commitment.", "Rejoins le duo pour partager un engagement chaque semaine.": "Join the duo to share a commitment each week.", "à plat": "drained", "correct": "okay", "en feu": "on fire", "Quête acceptée": "Quest accepted", "+10 XP. Tu peux fermer la page.": "+10 XP. You can close the page.", "+10 XP, quête accomplie": "+10 XP, quest complete", "Quête retirée": "Quest removed", "Action retirée": "Action removed", "Part retirée": "Entry removed", "Défi repoussé de 7 jours": "Challenge extended by 7 days", "Confirmer : quitter le duo": "Confirm: leave the duo", "Tu as quitté le duo": "You left the duo", "Lien copié": "Link copied", "Copie le lien sélectionné": "Copy the selected link", "Nouveau lien prêt": "New link ready", "Des changements ne sont pas encore enregistrés.": "Some changes aren't saved yet.", "Encouragement envoyé": "Encouragement sent", "Écris ta quête.": "Write your quest.", "Écris un nom.": "Enter a name.", "Il faut un titre, un objectif plus grand que zéro, une unité et une durée de 1 à 366 jours.": "Enter a title, a goal above zero, a unit and a length from 1 to 366 days.", "Défi lancé": "Challenge started", "Entre un nombre plus grand que zéro.": "Enter a number above zero.", "Ajouté au défi": "Added to the challenge", "Écris un objectif, une date de début et choisis un ou deux piliers.": "Enter a goal, a start date and choose one or two pillars.", "Saison enregistrée": "Season saved", "Écris ton action.": "Write your action.", "Tu es déjà dans un duo.": "You're already in a duo.", "Configuration manquante : ajoute ton adresse et ta clé publique Supabase dans public/config.js.": "Setup missing: add your Supabase URL and public key to public/config.js.", "Un ami t'invite dans son duo. Connecte-toi pour le rejoindre.": "A friend invited you to their duo. Sign in to join.", "Connexion impossible. Réessaie.": "Couldn't sign in. Try again.", "Les nouvelles inscriptions sont fermées. Demande à la personne qui gère le site.": "New sign-ups are closed. Ask the person who runs the site.", "La connexion n'a pas abouti. Réessaie.": "Sign-in didn't go through. Try again.", "compte Discord": "Discord account", "La base de données refuse la connexion. Vérifie que supabase/schema.sql a été exécuté.": "The database refused the connection. Check that supabase/schema.sql was run.", "Impossible de joindre tes données. Nouvel essai dans quelques secondes.": "Can't reach your data. Trying again in a few seconds.", "Tes données tardent à arriver. Vérifie ta connexion ; la page continue d'essayer.": "Your data is taking a while. Check your connection; the page keeps trying.", "Mode essai : rien n'est enregistré. Connecte-toi à Claude pour garder tes données.": "Trial mode: nothing is saved. Sign in to Claude to keep your data.", "Impossible d'ouvrir tes données. Recharge la page dans un instant.": "Couldn't open your data. Reload the page in a moment.", "La connexion aux données est coupée. Recharge la page pour continuer.": "The data connection was lost. Reload the page to continue.", "Cette invitation est expirée ou a déjà servi. Demande un nouveau lien.": "This invitation has expired or was already used. Ask for a new link.", "Ce duo est déjà complet.": "This duo is already full.", "Tu es déjà dans un duo. Quitte-le avant d'en rejoindre un autre.": "You're already in a duo. Leave it before joining another.", "Entre un nom de 1 à 30 caractères.": "Enter a name of 1 to 30 characters.", "Ça n'a pas fonctionné. Réessaie.": "That didn't work. Try again."}};
const FR=Object.fromEntries(Object.entries(CONTENT).map(([f,e])=>[e,f]));
const tr=s=>lang==='en'&&Object.hasOwn(EN,s)?EN[s]:s,L=(f,e)=>lang==='en'?e:f,X=s=>{const m=lang==='en'?CONTENT:FR;return Object.hasOwn(m,s)?m[s]:s};
const P={},PN={physique:'Physique',mindful:'Mindful',wealth:'Finances',passion:'Passion',career:'Carrière',family:'Famille'};for(const k in PN)Object.defineProperty(P,k,{enumerable:true,get:()=>tr(PN[k])});const PK=Object.keys(P),SH=['physique','mindful','passion','career'];
const BASE=[['physique',5,0,"T'étirer doucement"],['physique',5,1,'Faire 20 squats'],['physique',5,2,'Faire 3 séries de pompes'],['physique',20,0,'Marcher lentement dehors'],['physique',20,1,'Marcher 20 minutes'],['physique',20,2,'Faire un circuit au poids du corps'],['physique',60,1,'Faire une longue marche'],['physique',60,2,'Aller au gym'],['physique',60,2,'Aller courir'],
['mindful',5,0,'Respirer lentement 3 minutes'],['mindful',5,0,'Écrire une gratitude'],['mindful',20,0,'Lire 10 pages'],['mindful',20,1,'Écrire une page de journal'],['mindful',60,0,'Lire un chapitre sans ton cell'],
['wealth',5,0,'Noter les dépenses du jour'],['wealth',5,1,'Trouver un abonnement à couper'],['wealth',20,1,'Réviser le budget du mois'],['wealth',60,1,"Calculer ton taux d'épargne et ta valeur nette"],
['passion',5,0,'Noter une idée de projet'],['passion',20,0,'Écouter un album en entier'],['passion',20,1,'Pratiquer ton hobby'],['passion',60,1,'Essayer un nouveau hobby'],['passion',60,2,'Avancer ton projet perso'],
['career',5,0,'Relire tes notes de cours'],['career',5,1,'Écrire ta prochaine étape'],['career',20,1,'Suivre une leçon'],['career',20,2,'Faire un exercice pratique'],['career',60,2,'Faire un lab ou un module complet'],
['family',5,0,'Choisir le souper de demain'],['family',5,1,'Ranger une surface de la cuisine'],['family',20,0,'Jouer par terre avec les enfants'],['family',20,1,'Planifier les soupers de la semaine'],['family',20,2,'Partir une brassée et plier la dernière'],['family',60,1,'Cuisiner deux repas d\'avance'],['family',60,1,'Préparer une activité de famille']].map((a,i)=>({id:'b'+i,p:a[0],m:a[1],e:a[2],t:a[3]}));
const PRE=[['Marcher 60 km à deux',60,'km',14],['Lire 300 pages à deux',300,'pages',21],['Faire 12 entraînements à deux',12,'séances',21]];

const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const dat=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c)};
const plus=(k,n)=>{const d=dat(k);d.setDate(d.getDate()+n);return key(d)};
const monday=k=>plus(k,-((dat(k).getDay()+6)%7));
const diff=(a,b)=>Math.round((dat(b)-dat(a))/864e5);
const fmt=(k,o)=>dat(k).toLocaleDateString(lang+'-CA',o),num=n=>(Math.round(n*10)/10).toLocaleString(lang+'-CA');
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),copy=o=>JSON.parse(JSON.stringify(o));
const isK=k=>/^\d{4}-\d\d-\d\d$/.test(k||'');
let sb=null,code=null,joinErr='';let T=key(new Date()),wk=monday(T),db=null,uid=null,ready=false,pick={t:20,e:0},cur=null,undoF=null,toastT,formOpen=false;
const mine=new Map,mem=new Map;let chal=null;
try{Object.assign(pick,JSON.parse(localStorage.pick||'{}'))}catch{}

/* Enregistrement : une seule écriture à la fois par document */
const pend=new Map;
function write(path,data){const p=pend.get(path);if(p){p.next={data};return}if(!db)return;const j={next:{data}};pend.set(path,j);pump(path,j)}
const wait=ms=>new Promise(r=>setTimeout(r,ms));let offline=false;
async function pump(path,j){while(j.next){const{data}=j.next;j.next=null;
  try{data?await db.doc(path).set(data):await db.doc(path).delete();if(offline){offline=false;bar('')}}
  catch(e){if(e?.code==='unavailable'){offline=true;bar(tr("Connexion perdue. Garde la page ouverte : tes changements s'enregistreront au retour du réseau."));j.next=j.next||{data};await wait(4000)}
    else{console.error(e);bar(tr("Le dernier changement n'a pas été enregistré. Recharge la page et réessaie."))}}}
  pend.delete(path)}
addEventListener('beforeunload',e=>{flushAll();if(pend.size)e.preventDefault()});
const my=(id,d)=>mine.get(id)||d;
function put(id,data){data?mine.set(id,data):mine.delete(id);write('data/users/'+uid+'/'+id,data&&copy(data));render()}
function putMe(f){const m=copy(mem.get(uid)||{});f(m);mem.set(uid,m);write('members/'+uid,copy(m));render()}
const day=k=>copy(my('day-'+k,{q:[],note:'',grat:'',rest:false})),prof=()=>copy(my('profile',{}));
function putDay(k,d){put('day-'+k,d);sync([k])}
function shown(k){const d=day(k),s=prof().share||SH;return d.rest?-1:d.q.filter(q=>q.done&&s.includes(q.p)&&SH.includes(q.p)).length}
function sync(ks){const m=mem.get(uid);if(!m)return;const ch=ks.filter(k=>(m.days?.[k]??0)!==shown(k));if(ch.length)putMe(x=>{x.days=x.days||{};for(const k of ch)x.days[k]=shown(k);for(const k in x.days)if(k<plus(T,-35))delete x.days[k]})}

function bar(t){$('bar').hidden=!t;$('barT').textContent=t||''}
function toast(t,u){undoF=u||null;const b=$('toast');b.firstElementChild.textContent=t;b.lastElementChild.hidden=!u;b.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>b.hidden=true,6000)}

const acts=()=>{const h=prof().hidden||[];return[...[...mine].filter(([k])=>k.startsWith('act-')).map(([k,v])=>({...v,id:k})),...BASE.filter(b=>!h.includes(b.id))]};
function suggest(){const f=prof().season?.focus||[],had=day(T).q.map(q=>q.t);let pool=acts().filter(a=>a.m<=pick.t&&a.e<=pick.e&&!had.includes(a.t));
  if(pool.length>1&&cur)pool=pool.filter(a=>a.id!==cur.id);
  const w=pool.map(a=>(f.includes(a.p)?3:1)*(a.m===pick.t?4:1)*(a.e===pick.e?1.5:1));let r=Math.random()*w.reduce((a,b)=>a+b,0);
  cur=pool.find((a,i)=>(r-=w[i])<=0)||pool[0]||null;showSug()}
function showSug(){$('sugP').textContent=cur?P[cur.p]+', '+cur.m+' min':'';$('sug').textContent=cur?X(cur.t):tr('Plus rien à piger. Ajoute une action dans Saison.')}
function addQ(t,p,done){const d=day(T);if(!done&&d.q.filter(q=>!q.done).length>=3){$('qErr').textContent=tr("Trois quêtes ouvertes, c'est assez. Termines-en une ou retire-la.");return false}
  $('qErr').textContent='';d.q.push({id:nid(),t,p,done:!!done});putDay(T,d);return true}

const set=(el,v)=>{if(document.activeElement!==el&&!timers.has(el)&&el.value!==(v||''))el.value=v||''};
const timers=new Map;
function auto(el,save){const flush=()=>{const t=timers.get(el);if(t){clearTimeout(t.id);timers.delete(el);t.go()}};
  el.oninput=()=>{const old=timers.get(el);if(old)clearTimeout(old.id);const go=old?.go||save(el);timers.set(el,{go,id:setTimeout(flush,700)})};el.onblur=flush}
const flushAll=()=>{for(const[el,t]of[...timers]){clearTimeout(t.id);timers.delete(el);t.go()}};

const opts=Object.entries(P).map(([k,v])=>`<option value="${k}" data-p="${k}">${v}</option>`).join('');
for(const i of['qPil','aP'])$(i).innerHTML=opts;$('aV').innerHTML=opts;
$('presets').innerHTML=PRE.map((p,i)=>`<button type="button" data-pre="${i}">${p[0].replace(' à deux','')}</button>`).join('');
$('share').innerHTML=SH.map(k=>`<label class="row"><input type="checkbox" id="sh-${k}" data-sh="${k}"><span data-p="${k}">${P[k]}</span></label>`).join('');
$('sF').innerHTML=PK.map(k=>`<label class="row" style="min-height:40px"><input type="checkbox" id="fo-${k}" value="${k}"><span data-p="${k}">${P[k]}</span></label>`).join('');

/* Langue : le HTML est en français, le dictionnaire EN donne l'anglais. X() traduit aussi les textes fournis par l'app (actions, défis, encouragements). */
const fixed=[];{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);for(let e;e=w.nextNode();){if(e.nodeType===3){const s=e.data.trim();if(Object.hasOwn(EN,s))fixed.push([e,s,e.data])}else for(const a of['placeholder','aria-label']){const s=e.getAttribute(a);if(s&&Object.hasOwn(EN,s))fixed.push([e,s,a])}}}
let whoName='';const setWho=s=>{whoName=s;applyLang()};
function applyLang(){document.documentElement.lang=lang+'-CA';
  for(const[e,s,x]of fixed)e.nodeType===3?e.data=x.replace(s,()=>tr(s)):e.setAttribute(x,tr(s));
  for(const e of document.querySelectorAll('[data-p]'))e.textContent=P[e.dataset.p];
  for(const e of document.querySelectorAll('[data-pre]'))e.textContent=X(PRE[e.dataset.pre][0]).replace(/ à deux$| together$/,'');
  for(const e of document.querySelectorAll('.err'))e.textContent='';
  for(const e of document.querySelectorAll('.lang')){e.textContent=lang==='fr'?'EN':'FR';e.setAttribute('aria-label',lang==='fr'?'Switch to English':'Passer en français')}
  const t=$('loginT');if(t?.dataset.fr)t.textContent=tr(t.dataset.fr);if($('who'))$('who').textContent=whoName&&L('Connecté : ','Signed in: ')+whoName;
  $('toast').hidden=true;render();if(ready)showSug()}
for(const b of document.querySelectorAll('.lang'))b.onclick=()=>{flushAll();lang=lang==='fr'?'en':'fr';try{localStorage.lang=lang}catch{}applyLang()};
applyLang();

function html(id,h){const e=$(id);if(e._h!==h){e._h=h;e.innerHTML=h}}
function render(){if(!ready)return;rToday();rDuo();rWeek();rSeason()}
function rToday(){
  $('date').textContent=fmt(T,{weekday:'long',day:'numeric',month:'long'}).replace(/^./,c=>c.toUpperCase());
  const s=prof().season,w=s?Math.floor(diff(s.start,T)/7)+1:0;
  $('seaLine').textContent=!s?tr('Choisis ton objectif dans Saison pour lancer ta première saison.'):w>12?tr('Saison terminée. Lance la suivante dans Saison.'):w<1?s.goal+L(', départ le ',', starting ')+fmt(s.start,{day:'numeric',month:'long'}):s.goal+L(', semaine ',', week ')+w+L(' sur 12',' of 12');
  trail();
  for(const b of $('segT').children)b.setAttribute('aria-pressed',+b.dataset.t===pick.t);for(const b of $('segE').children)b.setAttribute('aria-pressed',+b.dataset.e===pick.e);
  const d=day(T),n=d.q.filter(q=>q.done).length;
  $('qCount').textContent=d.rest?tr('Journée de repos. Ça compte aussi.'):!d.q.length?tr("Choisis jusqu'à trois petites quêtes. Une seule suffit."):n+L((n>1?' faites':' faite')+' sur ',' of ')+d.q.length+L('',' done');
  html('qList',d.q.map(q=>`<div class="item ${q.done?'done':''}"><input type="checkbox" id="q-${esc(q.id)}" data-q="${esc(q.id)}" ${q.done?'checked':''} aria-label="${esc(X(q.t))}"><span>${esc(X(q.t))}<small>${P[q.p]||''}</small></span><button class="plain" data-a="qDel" data-id="${esc(q.id)}" aria-label="${L('Retirer','Remove')} ${esc(X(q.t))}">${L('Retirer','Remove')}</button></div>`).join(''));
  $('rest').setAttribute('aria-pressed',!!d.rest);$('carry').hidden=!!d.q.length||!day(plus(T,-1)).q.some(q=>!q.done);
  set($('note'),d.note);set($('grat'),d.grat)}
const xp=()=>{let n=0;for(const[k,d]of mine)if(k.startsWith('day-'))n+=10*(d.q||[]).filter(q=>q.done).length+(d.note?5:0)+(d.grat?5:0);return n},lvl=()=>Math.floor(xp()/100)+1;
const gain=(l,m)=>toast(lvl()>l?L('Niveau '+lvl()+' atteint !','Level '+lvl()+' reached!'):m);
function trail(){const s=prof().season,w=s?Math.floor(diff(s.start,T)/7):-1,f=s?.focus||[],XP=xp(),LV=lvl();
  html('sea',[...Array(12)].map((_,i)=>`<i class="${i<w?'p':i===w?'n':''}"></i>`).join(''));
  $('xpL').textContent=L(`Niveau ${LV}, ${XP%100} XP sur 100. Une quête vaut 10 XP, une ligne de journal ou de gratitude 5 XP.`,`Level ${LV}, ${XP%100} of 100 XP. A quest is worth 10 XP, a journal or gratitude line 5 XP.`);
  const at=(r,a)=>{a=a*Math.PI/180;return[(260+r*Math.cos(a)).toFixed(1),(200+r*Math.sin(a)).toFixed(1)]},arc=(r,a,b)=>`M${at(r,a)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${at(r,b)}`;
  const wq=[...Array(7)].flatMap((_,i)=>day(plus(monday(T),i)).q).filter(q=>q.done);
  let h=`<circle cx="260" cy="200" r="66" fill="#0b2c38"/><circle class="spin" cx="260" cy="200" r="96" fill="none" stroke="#2b7d93" stroke-width="5" stroke-dasharray="26 8 4 8"/><circle cx="260" cy="200" r="150" fill="none" stroke="#1c4452" stroke-width="2"/><circle cx="260" cy="200" r="79" fill="none" stroke="#0e2732" stroke-width="10"/>`;
  if(XP%100)h+=`<path d="${arc(79,-90,-90+XP%100*3.6)}" fill="none" stroke="var(--gold)" stroke-width="10"/>`;
  PK.forEach((p,i)=>{const c=-90+60*i,n=wq.filter(q=>q.p===p).length;
    for(let j=0;j<5;j++)h+=`<path d="${arc(126,c-26+j*10.5,c-17.5+j*10.5)}" fill="none" stroke="${j<n?'var(--acc)':'#12323f'}" stroke-width="30"/>`;
    const[x,y]=at(i%3?178:170,c),an=i%3?(i<3?'start':'end'):'middle';h+=`<text x="${x}" y="${+y+(i===0?2:i===3?14:6)}" style="text-anchor:${an};${f.includes(p)?'fill:var(--gold)':''}">${P[p]} ${n}</text>`});
  h+=`<text x="260" y="176" style="fill:var(--mute)">${L('Niveau','Level')}</text><text x="260" y="236" style="font-family:'VT323','Chakra Petch',sans-serif;font-size:78px;font-weight:400;fill:var(--acc)">${LV}</text>`;
  html('core',h)}
const partner=()=>[...mem].filter(([k,v])=>k!==uid&&v.name).sort((a,b)=>(a[1].joined||0)-(b[1].joined||0))[0];
const sum=(m,c)=>(m?.contrib?.[c]||[]).reduce((a,x)=>a+(+x.n||0),0);
function rDuo(){const m=mem.get(uid),o=partner(),pm=o?.[1];$('join').hidden=!!m;$('duoIn').hidden=!m;
  $('duoLine').textContent=pm&&m?tr('Toi et ')+pm.name:m?tr('Pas encore de partenaire.'):code?tr('Tu as reçu une invitation.'):tr('Crée ton duo, puis envoie le lien à un ami.');
  $('joinB').textContent=code?tr('Rejoindre le duo'):tr('Créer mon duo');if(!m)return;const W=monday(T);
  $('inv').hidden=!!pm;const iv=db.invite();$('invL').value=iv?location.origin+'/#invite-'+iv:tr('Ce lien est expiré');$('invC').hidden=!iv;
  const k=pm?.kudos,fresh=k&&k.to===uid&&Date.now()-k.at<1728e5;$('kudo').hidden=!fresh;if(fresh)$('kudo').textContent=pm.name+L(' : ',': ')+X(k.text);
  const c=chal;$('chalF').hidden=!!c&&!formOpen;$('chalX').hidden=!c;
  let h='';if(c&&!formOpen){const a=sum(m,c.id),b=sum(pm,c.id),t=a+b,g=+c.goal||1,left=isK(c.end)?diff(T,c.end):0,win=t>=g;
    h=`<h2>${esc(X(c.title))}</h2><p><span class="big">${num(t)}</span> ${L('sur','of')} ${num(g)} ${esc(X(c.unit))}</p><div class="bar" role="img" aria-label="${Math.round(t/g*100)}${L(' % du défi','% of the challenge')}"><i style="width:${Math.min(100,t/g*100)}%"></i></div><p style="margin-top:10px">${win?tr('Défi réussi !'):left<0?tr('Défi terminé.'):left===0?tr('Dernier jour.'):left+(left>1?tr(' jours restants.'):tr(' jour restant.'))} ${L('Toi : ','You: ')}${num(a)}. ${pm?esc(pm.name)+L(' : ',': ')+num(b)+'.':''}</p>`;
    h+=`<form id="addF" class="row"><input id="addN" inputmode="decimal" aria-label="${L('Quantité à ajouter','Amount to add')}" placeholder="5" style="width:110px"><span>${esc(X(c.unit))}</span><button class="main">${L('Ajouter ma part','Add my share')}</button></form><p class="err" id="addE" role="alert"></p>`;
    h+=(m.contrib?.[c.id]||[]).slice(-5).reverse().map(x=>`<div class="item"><span>${num(x.n)} ${esc(X(c.unit))}<small>${isK(x.d)?fmt(x.d,{weekday:'long',day:'numeric',month:'short'}):''}</small></span><button class="plain" data-a="cDel" data-id="${esc(x.id)}">${L('Retirer','Remove')}</button></div>`).join('');
    h+=`<div class="row" style="margin-top:14px">${win?'':`<button data-a="ext">${L('Repousser de 7 jours','Extend by 7 days')}</button>`}<button class="plain" data-a="chalNew">${L('Changer de défi','Change challenge')}</button></div>`;
    if(c.past?.length)h+=`<p class="mute small" style="margin-top:14px">${L('Déjà faits : ','Past challenges: ')}${c.past.slice(-5).map(x=>esc(X(x.title))+' ('+num(+x.total||0)+L(' sur ',' of ')+num(+x.goal||0)+')').join(', ')}</p>`}
  if(document.activeElement?.id!=='addN'||!$('addN').value)html('chal',h);
  const ks=[...Array(7)].map((_,i)=>plus(W,i)),line=(n,x)=>`<b>${esc(n)}</b>`+ks.map(d=>{const v=+x?.days?.[d]||0;return`<span class="d ${v?'on':''}" aria-label="${fmt(d,{weekday:'long'})}${L(' : ',': ')}${v<0?tr('repos'):v+L(' quêtes',v===1?' quest':' quests')}">${v<0?'R':v||''}</span>`}).join('');
  html('days','<span></span>'+L('LMMJVSD','MTWTFSS').split('').map(x=>`<span class="mute">${x}</span>`).join('')+line(tr('Toi'),m)+(pm?line(pm.name,pm):''));
  const cm=m.commits?.[W];set($('cm'),cm?.text);$('cmDone').checked=!!cm?.done;$('cmDoneL').hidden=!cm?.text;
  const pc=pm?.commits?.[W];html('pCommit',pm?`<b>${esc(pm.name)}</b><p>${pc?.text?esc(pc.text)+(pc.done?tr(' : fait !'):tr(' : en cours')):tr("N'a pas encore écrit son engagement.")}</p>`:'');
  $('cheer').hidden=!pm;const s=prof().share||SH;for(const x of SH)$('sh-'+x).checked=s.includes(x)}
function rWeek(){const ks=[...Array(7)].map((_,i)=>plus(wk,i)),ds=ks.map(day),q=ds.flatMap(d=>d.q).filter(x=>x.done),f=prof().season?.focus||[];
  $('wkL').textContent=fmt(wk,{day:'numeric',month:'short'})+tr(' au ')+fmt(ks[6],{day:'numeric',month:'short'});$('wkN').hidden=wk>=monday(T);
  $('wkTot').textContent=q.length;const r=ds.filter(d=>d.rest).length;$('wkSub').textContent=(q.length!==1&&(lang==='en'||q.length)?tr('quêtes faites'):tr('quête faite'))+(r?', '+r+(r>1?tr(' jours'):tr(' jour'))+tr(' de repos'):'');
  const c=PK.map(p=>q.filter(x=>x.p===p).length),mx=Math.max(1,...c);
  html('wkBars',PK.map((p,i)=>`<div style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><span>${P[p]}${f.includes(p)?' <b>(focus)</b>':''}</span><b>${c[i]}</b></div><div class="bar"><i style="width:${c[i]/mx*100}%"></i></div></div>`).join(''));
  html('wkNotes',ds.map((d,i)=>d.note||d.grat?`<div class="item"><span><b>${fmt(ks[i],{weekday:'long'})}</b><br>${esc(d.note)}${d.grat?`<small>${L('Gratitude : ','Grateful for: ')}${esc(d.grat)}</small>`:''}</span></div>`:'').join('')||'<p class="mute">'+L('Tes lignes de journal et de gratitude apparaîtront ici.','Your journal and gratitude lines will show here.')+'</p>');
  const w=my('week-'+wk,{});set($('good'),w.good);set($('change'),w.change);const m=mem.get(uid);$('nxL').hidden=!m;$('nxH').textContent=m?tr('Ton partenaire verra cet engagement.'):tr('Rejoins le duo pour partager un engagement chaque semaine.');set($('nx'),m?.commits?.[plus(wk,7)]?.text)}
let seaSeen;
function rSeason(){const s=prof().season,j=JSON.stringify(s||0);if(seaSeen!==j&&!$('seaF').contains(document.activeElement)){seaSeen=j;$('sG').value=s?.goal||'';$('sS').value=s?.start||monday(T);for(const k of PK)$('fo-'+k).checked=!!s?.focus?.includes(k)}
  const E=[tr('à plat'),tr('correct'),tr('en feu')];html('aL',acts().filter(a=>a.p===$('aV').value).sort((a,b)=>a.m-b.m).map(a=>`<div class="item"><span>${esc(X(a.t))}<small>${+a.m} min, ${E[a.e]||''}</small></span><button class="plain" data-a="aDel" data-id="${esc(a.id)}" aria-label="${L('Retirer','Remove')} ${esc(X(a.t))}">${L('Retirer','Remove')}</button></div>`).join('')||'<p class="mute">'+L('Ajoute ta première action pour ce pilier.','Add your first action for this pillar.')+'</p>')}

const A={
  sugNext:suggest,sugAdd(){if(cur&&addQ(cur.t,cur.p)){toast(tr('Quête acceptée'));suggest()}else if(cur)$('qErr').scrollIntoView({block:'center'})},
  sugDone(){if(cur){const l=lvl();addQ(cur.t,cur.p,true);gain(l,tr('+10 XP. Tu peux fermer la page.'));suggest()}},
  qDel(b){const k=T,d=day(k),i=d.q.findIndex(q=>q.id===b.dataset.id);if(i<0)return;const[x]=d.q.splice(i,1);putDay(k,d);toast(tr('Quête retirée'),()=>{const e=day(k);e.q.splice(i,0,x);putDay(k,e)})},
  carry(){const d=day(T);d.q.push(...day(plus(T,-1)).q.filter(q=>!q.done).slice(0,3).map(q=>({...q,id:nid()})));putDay(T,d)},
  rest(){const d=day(T);d.rest=!d.rest;putDay(T,d)},
  undo(){const u=undoF;$('toast').hidden=true;u?.()},
  wkPrev(){flushAll();wk=plus(wk,-7);render()},wkNext(){flushAll();wk=plus(wk,7);render()},
  aDel(b){const id=b.dataset.id;if(id[0]==='b'){const p=prof();p.hidden=[...(p.hidden||[]),id];put('profile',p);toast(tr('Action retirée'),()=>{const q=prof();q.hidden=q.hidden.filter(x=>x!==id);put('profile',q)})}else{const v=mine.get(id);put(id,null);toast(tr('Action retirée'),()=>put(id,v))}},
  cDel(b){const c=chal.id,x=mem.get(uid).contrib[c].find(x=>x.id===b.dataset.id);putMe(m=>{m.contrib[c]=m.contrib[c].filter(y=>y.id!==x.id)});toast(tr('Part retirée'),()=>putMe(m=>{m.contrib[c].push(x)}))},
  ext(){const old=chal;setChal({...copy(chal),end:plus(chal.end<T?T:chal.end,7)});toast(tr('Défi repoussé de 7 jours'),()=>setChal(old))},
  chalNew(){formOpen=true;render();$('cT').focus()},chalCancel(){formOpen=false;render()},
  async leave(b){if(b.dataset.sure!=='1'){b.dataset.sure='1';b.textContent=tr('Confirmer : quitter le duo');setTimeout(()=>{b.dataset.sure='';b.textContent=tr('Quitter le duo')},5000);return}
    flushAll();b.dataset.sure='';b.textContent=tr('Quitter le duo');await duoCall(()=>db.leave(),tr('Tu as quitté le duo'))},
  invCopy(){navigator.clipboard.writeText($('invL').value).then(()=>toast(tr('Lien copié')),()=>{$('invL').select();toast(tr('Copie le lien sélectionné'))})},
  async invNew(){await duoCall(()=>db.newInvite(''),tr('Nouveau lien prêt'))},
  export(){flushAll();const u=URL.createObjectURL(new Blob([JSON.stringify({exporte:new Date().toISOString(),prive:Object.fromEntries(mine),duo:mem.get(uid)||null,defi:chal},null,2)],{type:'application/json'}));const l=document.createElement('a');l.href=u;l.download='betterself-'+T+'.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),5000)},
  async logout(){flushAll();for(let i=0;i<20&&pend.size;i++)await wait(250);if(pend.size)return toast(tr('Des changements ne sont pas encore enregistrés.'));await sb.auth.signOut({scope:'local'});location.reload()}};
const MSG={bad_code:'Cette invitation est expirée ou a déjà servi. Demande un nouveau lien.',duo_full:'Ce duo est déjà complet.',already_in_duo:"Tu es déjà dans un duo. Quitte-le avant d'en rejoindre un autre.",bad_name:'Entre un nom de 1 à 30 caractères.'};
async function duoCall(f,ok){try{await f();if(ok)toast(ok);return true}catch(e){console.error(e);const k=Object.keys(MSG).find(k=>String(e?.message).includes(k));toast(tr(k?MSG[k]:"Ça n'a pas fonctionné. Réessaie."));return k||false}}
function setChal(c){chal=c;write('duo/current',copy(c));render()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!ready)return;const s=b.dataset;
  if(s.a)return A[s.a](b);
  if(s.t||s.e){if(s.t)pick.t=+s.t;else pick.e=+s.e;try{localStorage.pick=JSON.stringify(pick)}catch{}rToday();suggest()}
  if(s.k){const o=partner();if(o){putMe(m=>{m.kudos={to:o[0],text:s.k,at:Date.now()}});toast(tr('Encouragement envoyé'))}}
  if(s.pre){const p=PRE[s.pre];$('cT').value=X(p[0]);$('cG').value=p[1];$('cU').value=X(p[2]);$('cD').value=p[3]}});
document.addEventListener('change',e=>{const s=e.target.dataset;if(!ready)return;
  if(s.q){const d=day(T),q=d.q.find(q=>q.id===s.q);if(q){const l=lvl();q.done=e.target.checked;putDay(T,d);if(q.done)gain(l,tr('+10 XP, quête accomplie'))}}
  if(s.sh){const p=prof();p.share=SH.filter(k=>$('sh-'+k).checked);put('profile',p);sync([...Array(7)].map((_,i)=>plus(monday(T),i)).filter(k=>k<=T))}
  if(e.target.id==='cmDone'){const v=e.target.checked;putMe(m=>{m.commits[monday(T)].done=v})}
  if(e.target.id==='aV')rSeason()});
const n=v=>Number((lang==='en'?String(v).replace(/,(?=\d{3}(\D|$))/g,''):String(v)).trim().replace(/\s/g,'').replace(',','.'));
document.addEventListener('submit',e=>{e.preventDefault();if(!ready)return;const f=e.target.id;
  if(f==='qForm'){const t=$('qText').value.trim();if(!t)return $('qErr').textContent=tr('Écris ta quête.');if(addQ(t,$('qPil').value))$('qText').value=''}
  if(f==='joinF'){const t=$('joinN').value.trim();if(!t)return $('joinE').textContent=tr('Écris un nom.');$('joinE').textContent='';const btn=$('joinB');if(btn.disabled)return;btn.disabled=true;
    duoCall(()=>code?db.join(code,t):db.newInvite(t)).then(r=>{btn.disabled=false;if(r===true||r==='bad_code'||r==='already_in_duo'||r==='duo_full')dropCode();if(typeof r==='string')$('joinE').textContent=tr(MSG[r]);render();if(r===true)sync([...Array(7)].map((_,i)=>plus(monday(T),i)).filter(k=>k<=T))})}
  if(f==='chalF'){const t=$('cT').value.trim(),g=n($('cG').value),u=$('cU').value.trim(),d=n($('cD').value);if(!t||!u||!(g>0&&g<1e6)||!(Number.isInteger(d)&&d>0&&d<=366))return $('cE').textContent=tr('Il faut un titre, un objectif plus grand que zéro, une unité et une durée de 1 à 366 jours.');
    $('cE').textContent='';const past=[...(chal?.past||[])];if(chal)past.push({title:chal.title,goal:chal.goal,total:sum(mem.get(uid),chal.id)+sum(partner()?.[1],chal.id)});const old=chal;formOpen=false;document.activeElement.blur();setChal({id:nid(),title:t,goal:g,unit:u,start:T,end:plus(T,d),past:past.slice(-20)});toast(tr('Défi lancé'),old&&(()=>setChal(old)))}
  if(f==='addF'){const v=n($('addN').value);if(!(v>0&&v<1e5))return $('addE').textContent=tr('Entre un nombre plus grand que zéro.');$('addN').value='';putMe(m=>{m.contrib=m.contrib||{};(m.contrib[chal.id]=m.contrib[chal.id]||[]).push({id:nid(),d:T,n:v})});toast(tr('Ajouté au défi'))}
  if(f==='seaF'){const fo=PK.filter(k=>$('fo-'+k).checked),g=$('sG').value.trim(),s=$('sS').value;if(!g||!isK(s)||fo.length<1||fo.length>2)return $('sE').textContent=tr('Écris un objectif, une date de début et choisis un ou deux piliers.');$('sE').textContent='';const p=prof();p.season={goal:g,start:s,focus:fo};put('profile',p);suggest();toast(tr('Saison enregistrée'))}
  if(f==='aF'){const t=$('aT').value.trim();if(!t)return $('aErr').textContent=tr('Écris ton action.');$('aErr').textContent='';$('aT').value='';$('aV').value=$('aP').value;put('act-'+nid(),{t,p:$('aP').value,m:+$('aM').value,e:+$('aE').value})}});
for(const i of['note','grat'])auto($(i),el=>{const k=T;return()=>{const d=day(k);d[i]=el.value;put('day-'+k,d)}});
for(const i of['good','change'])auto($(i),el=>{const k='week-'+wk;return()=>{const w=copy(my(k,{}));w[i]=el.value;put(k,w)}});
const commit=(el,k)=>()=>{const v=el.value.trim();if(mem.get(uid))putMe(m=>{m.commits=m.commits||{};m.commits[k]={text:v,done:v?!!m.commits[k]?.done:false}})};
auto($('cm'),el=>commit(el,monday(T)));auto($('nx'),el=>commit(el,plus(wk,7)));

function route(){if(/^#invite-/.test(location.hash))return location.reload();flushAll();const h=location.hash.slice(1),id=['aujourdhui','duo','semaine','saison'].includes(h)?h:'aujourdhui';for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==id;for(const a of document.querySelectorAll('nav a'))a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');scrollTo(0,0);render()}
addEventListener('hashchange',route);
function tick(){const k=key(new Date());if(k!==T){flushAll();if(wk===monday(T))wk=monday(k);T=k;if(ready){render();suggest()}}}
setInterval(tick,30000);document.addEventListener('visibilitychange',()=>document.hidden?flushAll():tick());

function start(){ready=true;bar('');document.querySelector('main').hidden=document.querySelector('nav').hidden=false;if(code)history.replaceState(null,'','/#duo');route();suggest();if(code&&mem.get(uid)){dropCode();toast(tr('Tu es déjà dans un duo.'))}}
/* L'invitation survit à l'aller-retour chez Discord */
const dropCode=()=>{code=null;try{localStorage.removeItem('invite')}catch{}};
(async()=>{
  const C=window.CONFIG||{},q=new URLSearchParams(location.search),iv=/^#invite-([0-9a-f]{32})$/.exec(location.hash);
  try{if(iv)localStorage.setItem('invite',iv[1]);code=localStorage.getItem('invite')}catch{code=iv?.[1]||null}
  if(!C.url||!C.key)return bar(tr('Configuration manquante : ajoute ton adresse et ta clé publique Supabase dans public/config.js.'));
  const login=t=>{bar('');$('login').hidden=false;$('loginE').textContent=t||'';if(code)$('loginT').textContent=$('loginT').dataset.fr=tr("Un ami t'invite dans son duo. Connecte-toi pour le rejoindre.")};
  sb=window.supabase.createClient(C.url,C.key,{auth:{flowType:'pkce'}});
  $('loginB').onclick=async()=>{const{error}=await sb.auth.signInWithOAuth({provider:'discord',options:{redirectTo:location.origin+'/'}});if(error)$('loginE').textContent=tr('Connexion impossible. Réessaie.')};
  const{data,error}=await sb.auth.getSession();
  if(location.search)history.replaceState(null,'',location.pathname+location.hash);
  if(!data?.session)return login(q.has('error')||q.has('code')||error?(/signup/i.test(q.get('error_description')||'')?tr("Les nouvelles inscriptions sont fermées. Demande à la personne qui gère le site."):tr("La connexion n'a pas abouti. Réessaie.")):'');
  uid=data.session.user.id;setWho(data.session.user.user_metadata?.full_name||data.session.user.email||tr('compte Discord'));
  sb.auth.onAuthStateChange(e=>{if(e==='SIGNED_OUT')location.reload()});
  db=window.openStore(sb,uid);
  const on=(map,base)=>s=>{const seen=new Set;for(const d of s.docs){seen.add(d.id);if(!pend.has(base+d.id))map.set(d.id,d.data())}
    for(const k of[...map.keys()])if(!seen.has(k)&&!pend.has(base+k))map.delete(k);render()};
  const base='data/users/'+uid;
  db.collection(base).onSnapshot(on(mine,base+'/'));db.collection('members').onSnapshot(on(mem,'members/'));
  db.doc('duo/current').onSnapshot(s=>{if(!pend.has('duo/current'))chal=s.exists?s.data():null;render()});
  for(;;)try{await db.refresh();break}catch(e){console.error(e);bar(e?.code==='refused'?tr('La base de données refuse la connexion. Vérifie que supabase/schema.sql a été exécuté.'):tr('Impossible de joindre tes données. Nouvel essai dans quelques secondes.'));await wait(5000)}
  start();
})();
if('serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});
