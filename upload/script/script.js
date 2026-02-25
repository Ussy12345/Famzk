'use strict';

/* ════════════════════════════════════════════════════
   DATA
════════════════════════════════════════════════════ */

var LAWS = [
  {id:'newton1',name:"Newton's First Law",field:"Physics",category:"mechanics",
   icon:"🔵",formula:"ΣF = 0  ⟹  v = constant",
   desc:"An object at rest stays at rest, and an object in motion stays in motion at the same velocity in a straight line, unless acted upon by an unbalanced external force. This is also known as the Law of Inertia.",
   vars:"ΣF = net force (N), v = velocity (m/s)",
   examples:["A book lying on a table remains stationary because the forces acting on it — gravity and normal force — are balanced.","A hockey puck sliding on ice continues moving at the same speed because friction is minimal.","Passengers lurch forward when a car brakes suddenly — their bodies tend to continue moving forward."]},

  {id:'newton2',name:"Newton's Second Law",field:"Physics",category:"mechanics",
   icon:"🔴",formula:"F = m × a",
   desc:"The acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass. The direction of acceleration is the same as the direction of the net force.",
   vars:"F = net force (N), m = mass (kg), a = acceleration (m/s²)",
   examples:["Pushing a shopping cart with more force causes it to accelerate faster.","A heavier car requires a more powerful engine to achieve the same acceleration as a lighter car.","A baseball bat exerts a large force on a ball, giving it high acceleration despite its small mass."]},

  {id:'newton3',name:"Newton's Third Law",field:"Physics",category:"mechanics",
   icon:"🟢",formula:"F₁₂ = −F₂₁",
   desc:"For every action, there is an equal and opposite reaction. When object A exerts a force on object B, object B simultaneously exerts a force of equal magnitude but opposite direction on object A.",
   vars:"F₁₂ = force of object 1 on object 2, F₂₁ = force of object 2 on object 1",
   examples:["A rocket expels gas downward (action); the rocket moves upward (reaction).","When you jump off a small boat, the boat moves backward as you jump forward.","A gun recoils backward when a bullet is fired forward."]},

  {id:'hooke',name:"Hooke's Law",field:"Physics",category:"mechanics",
   icon:"🌀",formula:"F = −k × x",
   desc:"The force needed to extend or compress a spring is proportional to the distance of extension or compression from its natural length. The negative sign indicates the restoring nature of the force.",
   vars:"F = restoring force (N), k = spring constant (N/m), x = displacement (m)",
   examples:["A stiffer spring (higher k) requires more force to stretch the same distance.","Bathroom scales use Hooke's Law — the spring compression is proportional to your weight.","Bungee cords and elastic bands follow this law during stretching."]},

  {id:'boyle',name:"Boyle's Law",field:"Chemistry",category:"thermodynamics",
   icon:"🫧",formula:"P₁V₁ = P₂V₂  (at constant T)",
   desc:"At constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume. If volume increases, pressure decreases proportionally, and vice versa.",
   vars:"P₁, P₂ = initial/final pressure (Pa), V₁, V₂ = initial/final volume (m³), T = temperature (constant)",
   examples:["Squeezing a balloon: reducing its volume increases the pressure inside.","Scuba diving regulators use this principle to deliver air at ambient pressure.","A syringe with its tip blocked: pushing the plunger decreases volume, increasing pressure."]},

  {id:'charles',name:"Charles' Law",field:"Chemistry",category:"thermodynamics",
   icon:"🌡️",formula:"V₁/T₁ = V₂/T₂  (at constant P)",
   desc:"At constant pressure, the volume of a fixed mass of gas is directly proportional to its absolute temperature (in Kelvin). As temperature increases, the gas expands.",
   vars:"V₁, V₂ = initial/final volume (m³), T₁, T₂ = initial/final temperature (K)",
   examples:["A balloon shrinks in cold weather and expands in warm weather.","Hot air balloons rise because heating the air inside increases its volume, reducing density.","A bread loaf rises more in a warmer oven due to CO₂ gas expanding with heat."]},

  {id:'avogadro',name:"Avogadro's Law",field:"Chemistry",category:"thermodynamics",
   icon:"⚗️",formula:"V₁/n₁ = V₂/n₂  (at constant T & P)",
   desc:"Equal volumes of all gases, at the same temperature and pressure, contain the same number of molecules. Volume is directly proportional to the number of moles of gas.",
   vars:"V = volume (m³), n = number of moles (mol), T = temperature (K), P = pressure (Pa)",
   examples:["Two identical balloons at the same temperature and pressure — one with helium, one with nitrogen — contain the same number of molecules.","Adding more gas molecules to a container at constant pressure increases its volume.","Avogadro's number: 1 mole of any gas occupies 22.4 L at STP."]},

  {id:'gaylusac',name:"Gay-Lussac's Law",field:"Chemistry",category:"thermodynamics",
   icon:"🔥",formula:"P₁/T₁ = P₂/T₂  (at constant V)",
   desc:"At constant volume, the pressure of a fixed mass of gas is directly proportional to its absolute temperature. Also known as Amonton's Law.",
   vars:"P₁, P₂ = initial/final pressure (Pa), T₁, T₂ = initial/final temperature (K)",
   examples:["Pressurized aerosol cans warn 'do not incinerate' — heating increases pressure which can cause explosion.","Automobile tyres have higher pressure on a hot day than a cold day.","A pressure cooker builds steam pressure as temperature rises."]},

  {id:'ideal-gas',name:"Ideal Gas Law",field:"Chemistry",category:"thermodynamics",
   icon:"💨",formula:"PV = nRT",
   desc:"A combination of Boyle's, Charles' and Avogadro's laws describing the behaviour of an ideal (hypothetical perfect) gas. It relates pressure, volume, moles, and temperature.",
   vars:"P = pressure (Pa), V = volume (m³), n = moles (mol), R = 8.314 J/mol·K, T = temperature (K)",
   examples:["Used in engineering to calculate gas behaviour in engines, compressors and refrigerators.","Predicting how much gas will be produced in a chemical reaction at given conditions.","Understanding atmospheric behaviour and weather systems."]},

  {id:'ohm',name:"Ohm's Law",field:"Physics",category:"electricity",
   icon:"⚡",formula:"V = I × R",
   desc:"The current through a conductor is directly proportional to the voltage across it and inversely proportional to its resistance, provided temperature and other physical conditions remain constant.",
   vars:"V = voltage (V), I = current (A), R = resistance (Ω)",
   examples:["Calculating how much current flows through a light bulb given its voltage and resistance.","Designing electrical circuits in phones, computers and appliances.","A higher resistance wire allows less current to flow for the same voltage."]},

  {id:'faraday1',name:"Faraday's First Law",field:"Physics",category:"electricity",
   icon:"🔋",formula:"m = Z × I × t",
   desc:"The mass of a substance deposited or dissolved at an electrode during electrolysis is directly proportional to the quantity of electricity (charge) that passes through the electrolyte.",
   vars:"m = mass deposited (g), Z = electrochemical equivalent, I = current (A), t = time (s)",
   examples:["Electroplating — calculating how much gold is deposited on jewellery.","Industrial production of aluminium by electrolysis of molten aluminium oxide.","Determining how long to electroplate copper onto a circuit board."]},

  {id:'hypothesis',name:"Scientific Hypothesis",field:"Science",category:"methodology",
   icon:"🧪",formula:"If [cause], then [effect], because [reason]",
   desc:"A hypothesis is a testable, falsifiable prediction that proposes a relationship between variables based on prior observation. It is the foundation of the scientific method and must be specific and measurable.",
   vars:"Independent variable (manipulated), Dependent variable (measured), Controlled variables (kept constant)",
   examples:["'If plants are exposed to more sunlight, then they will grow taller, because photosynthesis increases with light availability.'","'If temperature increases, then reaction rate will increase, because molecules have more kinetic energy.'","'If students study 2 more hours daily, then their exam scores will improve by at least 10%.'"]},

  {id:'archimedes',name:"Archimedes' Principle",field:"Physics",category:"mechanics",
   icon:"🚢",formula:"F_b = ρ × V × g",
   desc:"Any object completely or partially submerged in a fluid experiences an upward buoyant force equal to the weight of the fluid it displaces.",
   vars:"F_b = buoyant force (N), ρ = fluid density (kg/m³), V = volume displaced (m³), g = 9.81 m/s²",
   examples:["Ships float because they displace a weight of water equal to their own weight.","A person feels lighter in a swimming pool due to buoyant force.","Hot air balloons float because the displaced air weighs more than the balloon system."]},

  {id:'conservation-energy',name:"Law of Conservation of Energy",field:"Physics",category:"thermodynamics",
   icon:"⚡",formula:"E_total = KE + PE = constant",
   desc:"Energy cannot be created or destroyed; it can only be transferred or converted from one form to another. The total energy of an isolated system remains constant over time.",
   vars:"E = total energy (J), KE = kinetic energy = ½mv², PE = potential energy = mgh",
   examples:["A falling ball converts potential energy into kinetic energy (no friction).","A pendulum continuously converts between kinetic and potential energy.","In a power plant, chemical/nuclear energy converts to thermal, then to electrical energy."]},

  {id:'conservation-momentum',name:"Law of Conservation of Momentum",field:"Physics",category:"mechanics",
   icon:"🎱",formula:"p₁ + p₂ = p₁' + p₂'  (isolated system)",
   desc:"The total momentum of an isolated system remains constant unless acted upon by an external force. Momentum is the product of mass and velocity.",
   vars:"p = momentum = m × v (kg·m/s), m = mass (kg), v = velocity (m/s)",
   examples:["Billiard balls: the total momentum before and after collision is conserved.","A gun recoil — the forward momentum of the bullet equals the backward momentum of the gun.","Rocket propulsion: exhaust gases expelled backward give the rocket forward momentum."]},

  {id:'thermodynamics1',name:"First Law of Thermodynamics",field:"Physics",category:"thermodynamics",
   icon:"🌡️",formula:"ΔU = Q − W",
   desc:"The change in internal energy of a system equals the heat added to the system minus the work done by the system. This is a statement of conservation of energy applied to thermodynamic systems.",
   vars:"ΔU = change in internal energy (J), Q = heat added to system (J), W = work done by system (J)",
   examples:["A gas in a piston: heat added causes it to expand and do work.","Refrigerators use this law — work is input to move heat from inside to outside.","Human body: food energy converts to body heat and mechanical work."]},

  {id:'thermodynamics2',name:"Second Law of Thermodynamics",field:"Physics",category:"thermodynamics",
   icon:"🌊",formula:"ΔS_universe ≥ 0",
   desc:"The total entropy (disorder) of an isolated system can only increase over time or remain constant in ideal reversible processes. Heat naturally flows from hotter to cooler objects. No engine is 100% efficient.",
   vars:"ΔS = change in entropy (J/K), S_universe = total entropy of universe",
   examples:["Ice melts in a warm room — entropy increases as ordered ice becomes disordered liquid.","A hot cup of coffee always cools down; a cold cup never spontaneously heats up.","All engines waste some energy as heat, achieving less than 100% efficiency."]},

  {id:'dalton',name:"Dalton's Law of Partial Pressures",field:"Chemistry",category:"thermodynamics",
   icon:"🌬️",formula:"P_total = P₁ + P₂ + P₃ + …",
   desc:"The total pressure of a mixture of non-reacting gases equals the sum of the partial pressures of each individual gas in the mixture. Each gas behaves independently.",
   vars:"P_total = total pressure, P₁, P₂, P₃ = partial pressures of individual gases",
   examples:["Atmospheric air pressure is the sum of nitrogen, oxygen, argon and other gas pressures.","In scuba diving, calculating oxygen and nitrogen partial pressures is critical to avoid decompression sickness.","Collecting gas over water: total pressure = gas pressure + water vapour pressure."]},

  {id:'conservation-mass',name:"Law of Conservation of Mass",field:"Chemistry",category:"chemistry",
   icon:"⚖️",formula:"m_reactants = m_products",
   desc:"In a closed system, matter cannot be created or destroyed during a chemical reaction. The total mass of reactants equals the total mass of products. Proposed by Antoine Lavoisier.",
   vars:"m = mass (g or kg), reactants = starting materials, products = substances formed",
   examples:["2H₂ + O₂ → 2H₂O: 4g H₂ + 32g O₂ = 36g water (nothing is lost).","Burning wood: the mass of ash + gases + smoke equals the original mass of wood + oxygen.","Rusting iron: iron + oxygen → iron oxide, the combined mass is conserved."]},

  {id:'mendel',name:"Mendel's Law of Segregation",field:"Biology",category:"biology",
   icon:"🧬",formula:"P(dominant) : P(recessive) = 3:1 (F₂ cross)",
   desc:"During the formation of gametes, each pair of alleles separates (segregates) so that each gamete carries only one allele for each trait. Proposed by Gregor Mendel as the First Law of Heredity.",
   vars:"Allele = version of a gene, Gamete = reproductive cell (sperm/egg), F₁/F₂ = first/second filial generation",
   examples:["Cross of two pea plants — tall × short produces all tall offspring (F₁); F₂ gives 3 tall : 1 short.","Predicting whether a child will inherit a recessive genetic disease.","Used in agricultural breeding to produce crops with desired traits."]},
];

/* ════════════════════════════════════════════════════
   STATE
════════════════════════════════════════════════════ */
var state = {
  user: null,
  accounts: [],
  dictRecent: [],
  wordsSearched: 0,
  lawsViewed: 0,
  lawFilter: 'all',
  currentSubPage: 'home',
  obStep: 0,
  lawsData: LAWS
};

/* ════════════════════════════════════════════════════
   PAGE ROUTER
════════════════════════════════════════════════════ */
function showPage(id) {
  document.querySelectorAll('.page').forEach(function(p){ p.classList.remove('active'); });
  var pg = document.getElementById('page-' + id);
  if(pg){ pg.classList.add('active'); }
  window.scrollTo(0,0);
}

/* ════════════════════════════════════════════════════
   AUTH
════════════════════════════════════════════════════ */
function showAuth(tab){
  showPage('auth');
  switchAuthTab(tab);
}

function switchAuthTab(tab){
  document.getElementById('form-login').classList.toggle('active', tab==='login');
  document.getElementById('form-signup').classList.toggle('active', tab==='signup');
  document.getElementById('tab-login').classList.toggle('active', tab==='login');
  document.getElementById('tab-signup').classList.toggle('active', tab==='signup');
  clearAuthErrors();
}

function clearAuthErrors(){
  document.querySelectorAll('.field-error').forEach(function(e){ e.classList.remove('visible'); });
  document.querySelectorAll('.field input').forEach(function(e){ e.classList.remove('error'); });
  document.querySelectorAll('.alert').forEach(function(e){ e.classList.remove('visible'); e.textContent=''; });
}

function showFieldError(inputId, errId){
  var inp = document.getElementById(inputId);
  var err = document.getElementById(errId);
  if(inp){ inp.classList.add('error'); }
  if(err){ err.classList.add('visible'); }
  return false;
}

function handleLogin(){
  clearAuthErrors();
  var email = document.getElementById('login-email').value.trim();
  var pass  = document.getElementById('login-pass').value;
  var ok = true;
  if(!email || !email.includes('@')){ showFieldError('login-email','login-email-err'); ok=false; }
  if(!pass){ showFieldError('login-pass','login-pass-err'); ok=false; }
  if(!ok) return;

  var account = state.accounts.find(function(a){ return a.email===email && a.password===pass; });
  if(!account){
    var errEl = document.getElementById('login-error');
    errEl.textContent = 'Invalid email or password. Please try again.';
    errEl.classList.add('visible');
    return;
  }
  state.user = account;
  enterApp(false);
}

function handleSignup(){
  clearAuthErrors();
  var fname = document.getElementById('signup-fname').value.trim();
  var lname = document.getElementById('signup-lname').value.trim();
  var email = document.getElementById('signup-email').value.trim();
  var pass  = document.getElementById('signup-pass').value;
  var pass2 = document.getElementById('signup-pass2').value;
  var ok = true;
  if(!fname){ showFieldError('signup-fname','signup-fname-err'); ok=false; }
  if(!lname){ showFieldError('signup-lname','signup-lname-err'); ok=false; }
  if(!email || !email.includes('@')){ showFieldError('signup-email','signup-email-err'); ok=false; }
  if(!pass || pass.length<6){ showFieldError('signup-pass','signup-pass-err'); ok=false; }
  if(pass !== pass2){ showFieldError('signup-pass2','signup-pass2-err'); ok=false; }
  if(!ok) return;

  if(state.accounts.find(function(a){ return a.email===email; })){
    var errEl = document.getElementById('signup-error');
    errEl.textContent = 'An account with this email already exists.';
    errEl.classList.add('visible');
    return;
  }

  var newUser = {fname:fname, lname:lname, email:email, password:pass, joined:2026};
  state.accounts.push(newUser);
  state.user = newUser;
  enterApp(true);
}

function enterApp(isNew){
  updateProfileUI();
  if(isNew){
    document.getElementById('ob-welcome-title').textContent = 'Welcome, ' + state.user.fname + '!';
    state.obStep = 0;
    renderObStep();
    showPage('onboard');
  } else {
    launchMainApp();
  }
}

function handleLogout(){
  state.user = null;
  state.dictRecent = [];
  state.wordsSearched = 0;
  state.lawsViewed = 0;
  ['login-email','login-pass','signup-fname','signup-lname','signup-email','signup-pass','signup-pass2'].forEach(function(id){
    var el = document.getElementById(id);
    if(el) el.value = '';
  });
  showPage('landing');
}

/* ════════════════════════════════════════════════════
   ONBOARDING
════════════════════════════════════════════════════ */
function renderObStep(){
  for(var i=0;i<3;i++){
    document.getElementById('ob-step-'+i).classList.toggle('active', i===state.obStep);
    document.getElementById('prog-'+i).classList.toggle('done', i<=state.obStep);
  }
  document.getElementById('ob-step-label').textContent = 'Step '+(state.obStep+1)+' of 3';
  document.getElementById('ob-back').style.display = state.obStep>0 ? 'inline-flex' : 'none';
  document.getElementById('ob-next').textContent = state.obStep===2 ? 'Go to Famzk →' : 'Next →';
}

function obNext(){
  if(state.obStep < 2){ state.obStep++; renderObStep(); }
  else { launchMainApp(); }
}

function obBack(){
  if(state.obStep > 0){ state.obStep--; renderObStep(); }
}

function toggleSubject(el){
  el.classList.toggle('selected');
}

/* ════════════════════════════════════════════════════
   MAIN APP
════════════════════════════════════════════════════ */
function launchMainApp(){
  showPage('app');
  navTo('home');
  renderDashQuickLaws();
}

function navTo(sub){
  ['home','dict','laws','about'].forEach(function(k){
    var el = document.getElementById('nav-'+k);
    if(el) el.classList.toggle('active', k===sub);
  });

  document.querySelectorAll('.app-subpage').forEach(function(el){ el.style.display='none'; });
  var target = document.getElementById('sub-'+sub);
  if(target){ 
    target.style.display='block'; 
    target.classList.add('fade-up'); 
    setTimeout(function(){ target.classList.remove('fade-up'); },400); 
  }

  state.currentSubPage = sub;

  if(sub==='laws') renderLaws();
  if(sub==='profile') refreshProfile();
  if(sub==='settings') refreshSettings();
  if(sub==='home') updateDashGreeting();
  
  var scroller = document.getElementById('app-scroll');
  if(scroller) scroller.scrollTop = 0;
  
  closeMobileMenu();
}

function updateDashGreeting(){
  var h = new Date().getHours();
  var greeting = h<12 ? 'Good morning' : h<17 ? 'Good afternoon' : 'Good evening';
  var name = state.user ? state.user.fname : 'Student';
  document.getElementById('dash-title').textContent = greeting + ', ' + name + ' 👋';
}

function toggleMobileMenu(){
  var m = document.getElementById('mobileMenu');
  m.style.display = m.style.display==='none' ? 'flex' : 'none';
}
function closeMobileMenu(){ document.getElementById('mobileMenu').style.display='none'; }

/* ════════════════════════════════════════════════════
   PROFILE & SETTINGS UI
════════════════════════════════════════════════════ */
function updateProfileUI(){
  if(!state.user) return;
  var initial = (state.user.fname[0]||'U').toUpperCase();
  var fullName = state.user.fname + ' ' + state.user.lname;
  document.getElementById('navAvatar').textContent = initial;
  document.getElementById('profile-avatar-lg').textContent = initial;
  document.getElementById('profile-fullname').textContent = fullName;
  document.getElementById('profile-email-disp').textContent = state.user.email;
  document.getElementById('profile-join').textContent = 'Joined ' + state.user.joined;
  document.getElementById('pr-name').textContent = fullName;
  document.getElementById('pr-email').textContent = state.user.email;
}

function refreshProfile(){
  updateProfileUI();
  document.getElementById('stat-words').textContent = state.wordsSearched;
  document.getElementById('stat-laws').textContent = state.lawsViewed;
  var rw = document.getElementById('profile-recent-words');
  if(state.dictRecent.length===0){
    rw.textContent = 'No words searched yet.';
  } else {
    rw.innerHTML = state.dictRecent.map(function(w){
      return '<span class="dict-chip" style="display:inline-block;margin:0.2rem;cursor:pointer;" onclick="navTo(\'dict\');setTimeout(function(){dictSearch(\''+w+'\')},200)">'+w+'</span>';
    }).join('');
  }
}

function refreshSettings(){
  if(!state.user) return;
  document.getElementById('setting-name-disp').textContent = state.user.fname+' '+state.user.lname;
  document.getElementById('setting-email-disp').textContent = state.user.email;
}

function editName(){
  var newName = prompt('Enter your new first name:', state.user.fname);
  if(newName && newName.trim()){
    state.user.fname = newName.trim();
    updateProfileUI();
    refreshSettings();
  }
}

function clearHistory(){
  state.dictRecent = [];
  state.wordsSearched = 0;
  renderDictRecent();
  alert('Search history cleared.');
}

/* ════════════════════════════════════════════════════
   DICTIONARY
════════════════════════════════════════════════════ */
var dictAudioUrl = null;

function renderDictRecent(){
  var wrap  = document.getElementById('dictRecent');
  var chips = document.getElementById('dictRecentChips');
  if(!state.dictRecent.length){ wrap.style.display='none'; return; }
  wrap.style.display='block';
  chips.innerHTML='';
  state.dictRecent.forEach(function(w){
    var c=document.createElement('div');
    c.className='dict-chip';
    c.textContent=w;
    c.addEventListener('click',function(){ dictSearch(w); });
    chips.appendChild(c);
  });
}

function dictSearch(word){
  if(!word) return;
  word=word.trim().toLowerCase();
  if(!word) return;
  document.getElementById('dictInput').value=word;
  var area=document.getElementById('dictResult');
  area.innerHTML='<div class="status-box"><div class="spinner"></div><p style="color:var(--ink3);font-size:0.9rem;">Looking up <em>'+word+'</em>…</p></div>';
  dictAudioUrl=null;

  fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(word))
    .then(function(r){ if(!r.ok) throw new Error(); return r.json(); })
    .then(function(data){
      state.dictRecent = [word].concat(state.dictRecent.filter(function(w){ return w!==word; })).slice(0,8);
      state.wordsSearched++;
      renderDictRecent();
      renderDictResult(data);
    })
    .catch(function(){
      area.innerHTML='<div class="status-box"><div class="status-emoji">🔍</div><div class="status-title">No results</div><p class="status-msg">We couldn\'t find "<strong>'+word+'</strong>".<br/>Check the spelling and try again.</p></div>';
    });
}

function renderDictResult(data){
  var entry=data[0];
  var word=entry.word||'';
  var phonetic='', audio='';
  (entry.phonetics||[]).forEach(function(p){ if(!phonetic&&p.text) phonetic=p.text; if(!audio&&p.audio) audio=p.audio; });
  if(!phonetic&&entry.phonetic) phonetic=entry.phonetic;
  dictAudioUrl=audio||null;

  var syns=[],ants=[];
  (entry.meanings||[]).forEach(function(m){
    (m.synonyms||[]).forEach(function(s){ if(syns.indexOf(s)<0) syns.push(s); });
    (m.antonyms||[]).forEach(function(a){ if(ants.indexOf(a)<0) ants.push(a); });
    (m.definitions||[]).forEach(function(d){
      (d.synonyms||[]).forEach(function(s){ if(syns.indexOf(s)<0) syns.push(s); });
      (d.antonyms||[]).forEach(function(a){ if(ants.indexOf(a)<0) ants.push(a); });
    });
  });
  syns=syns.slice(0,12); ants=ants.slice(0,12);

  var area=document.getElementById('dictResult');
  area.innerHTML='';
  var card=mk('div','dict-result-card');

  var top=mk('div','dict-top');
  var head=mk('div','');
  var wt=mk('div','dict-word'); wt.textContent=word; head.appendChild(wt);
  if(phonetic){ var ph=mk('div','dict-phonetic'); ph.textContent=phonetic; head.appendChild(ph); }
  top.appendChild(head);
  if(audio){
    var ab=mk('button','dict-audio'); ab.innerHTML='🔊'; ab.title='Play pronunciation';
    ab.addEventListener('click',function(){ var u=dictAudioUrl; if(!u) return; if(u.startsWith('//')) u='https:'+u; try{ new Audio(u).play(); }catch(e){} });
    top.appendChild(ab);
  }
  card.appendChild(top);

  var mDiv=mk('div','dict-meanings');
  (entry.meanings||[]).forEach(function(m,mi){
    if(mi>0) mDiv.appendChild(mk('div','dict-sep'));
    var block=mk('div','');
    var pos=mk('div','dict-pos'); pos.textContent=m.partOfSpeech||''; block.appendChild(pos);
    var dl=mk('div','dict-def-list');
    (m.definitions||[]).slice(0,4).forEach(function(d,di){
      var row=mk('div','dict-def-row');
      var num=mk('div','dict-def-num'); num.textContent=(di+1)+'.'; row.appendChild(num);
      var cnt=mk('div','');
      var dt=mk('div','dict-def-text'); dt.textContent=d.definition||''; cnt.appendChild(dt);
      if(d.example){ var ex=mk('div','dict-def-example'); ex.textContent='\u201c'+d.example+'\u201d'; cnt.appendChild(ex); }
      row.appendChild(cnt); dl.appendChild(row);
    });
    block.appendChild(dl); mDiv.appendChild(block);
  });
  card.appendChild(mDiv);

  if(syns.length||ants.length){
    var cloud=mk('div','dict-cloud');
    if(syns.length){
      var sb=mk('div',''); var sl=mk('div','dict-cloud-label'); sl.textContent='Synonyms'; sb.appendChild(sl);
      var sc=mk('div','dict-cloud-chips');
      syns.forEach(function(s){ var c=mk('div','dict-cloud-chip chip-syn'); c.textContent=s; c.addEventListener('click',function(){ dictSearch(s); }); sc.appendChild(c); });
      sb.appendChild(sc); cloud.appendChild(sb);
    }
    if(ants.length){
      var ab2=mk('div',''); var al=mk('div','dict-cloud-label'); al.textContent='Antonyms'; ab2.appendChild(al);
      var ac=mk('div','dict-cloud-chips');
      ants.forEach(function(a){ var c=mk('div','dict-cloud-chip chip-ant'); c.textContent=a; c.addEventListener('click',function(){ dictSearch(a); }); ac.appendChild(c); });
      ab2.appendChild(ac); cloud.appendChild(ab2);
    }
    card.appendChild(cloud);
  }
  area.appendChild(card);
}

/* ════════════════════════════════════════════════════
   LAWS LIBRARY
════════════════════════════════════════════════════ */
function renderLaws(){
  renderLawFilters();
  filterLaws();
}

function renderLawFilters(){
  var categories = ['all','mechanics','thermodynamics','electricity','chemistry','biology','methodology'];
  var labels = {all:'All',mechanics:'Mechanics',thermodynamics:'Thermo',electricity:'Electricity',chemistry:'Chemistry',biology:'Biology',methodology:'Methodology'};
  var wrap = document.getElementById('lawFilters');
  wrap.innerHTML='';
  categories.forEach(function(cat){
    var btn=document.createElement('button');
    btn.className='filter-btn'+(state.lawFilter===cat?' active':'');
    btn.textContent=labels[cat]||cat;
    btn.addEventListener('click',function(){
      state.lawFilter=cat;
      renderLawFilters();
      filterLaws();
    });
    wrap.appendChild(btn);
  });
}

function filterLaws(){
  var q=(document.getElementById('lawSearch').value||'').toLowerCase().trim();
  var filtered=state.lawsData.filter(function(l){
    var matchCat = state.lawFilter==='all' || l.category===state.lawFilter;
    var matchQ = !q || l.name.toLowerCase().includes(q) || l.field.toLowerCase().includes(q) || l.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  var grid=document.getElementById('lawsGrid');
  grid.innerHTML='';
  if(!filtered.length){
    grid.innerHTML='<div class="status-box" style="grid-column:1/-1;"><div class="status-emoji">🔍</div><div class="status-title">No laws found</div><p class="status-msg">Try a different search or category filter.</p></div>';
    return;
  }
  filtered.forEach(function(law){
    var card=mk('div','law-card');
    var head=mk('div','law-card-header');
    var icon=mk('div','law-card-icon'); icon.textContent=law.icon; head.appendChild(icon);
    var badge=mk('div','badge badge-navy'); badge.textContent=law.field; head.appendChild(badge);
    card.appendChild(head);
    var name=mk('div','law-card-name'); name.textContent=law.name; card.appendChild(name);
    var field=mk('div','law-card-field'); field.textContent=law.field+' · '+law.category.charAt(0).toUpperCase()+law.category.slice(1); card.appendChild(field);
    var formula=mk('div','law-card-formula'); formula.textContent=law.formula; card.appendChild(formula);
    var desc=mk('div','law-card-desc'); desc.textContent=law.desc.substring(0,100)+'…'; card.appendChild(desc);
    card.addEventListener('click',function(){ openLawModal(law.id); });
    grid.appendChild(card);
  });
}

function renderDashQuickLaws(){
  var grid=document.getElementById('dash-quick-laws');
  if(!grid) return;
  grid.innerHTML='';
  state.lawsData.slice(0,6).forEach(function(law){
    var card=mk('div','law-card');
    var head=mk('div','law-card-header');
    var icon=mk('div','law-card-icon'); icon.textContent=law.icon; head.appendChild(icon);
    var badge=mk('div','badge badge-navy'); badge.textContent=law.field; head.appendChild(badge);
    card.appendChild(head);
    var name=mk('div','law-card-name'); name.textContent=law.name; card.appendChild(name);
    var formula=mk('div','law-card-formula'); formula.textContent=law.formula; card.appendChild(formula);
    card.addEventListener('click',function(){ openLawModal(law.id); });
    grid.appendChild(card);
  });
}

function openLawModal(id){
  var law=state.lawsData.find(function(l){ return l.id===id; });
  if(!law) return;
  state.lawsViewed++;
  document.getElementById('modal-field').textContent = law.field + ' · ' + law.category.charAt(0).toUpperCase()+law.category.slice(1);
  document.getElementById('modal-title').textContent = law.name;
  document.getElementById('modal-formula').textContent = law.formula;
  document.getElementById('modal-desc').textContent = law.desc;
  document.getElementById('modal-vars').textContent = law.vars;
  var exWrap=document.getElementById('modal-examples');
  exWrap.innerHTML='';
  (law.examples||[]).forEach(function(ex){
    var div=mk('div','law-modal-example');
    div.innerHTML='<strong>Example:</strong> '+ex;
    exWrap.appendChild(div);
  });
  document.getElementById('lawModal').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeLawModal(){
  document.getElementById('lawModal').classList.remove('open');
  document.body.style.overflow='';
}

/* ════════════════════════════════════════════════════
   UTILITIES
════════════════════════════════════════════════════ */
function mk(tag,cls){
  var e=document.createElement(tag);
  if(cls) e.className=cls;
  return e;
}

/* ════════════════════════════════════════════════════
   EVENT LISTENERS
════════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('dictBtn').addEventListener('click',function(){ dictSearch(document.getElementById('dictInput').value); });
  document.getElementById('dictInput').addEventListener('keydown',function(e){ if(e.key==='Enter') dictSearch(document.getElementById('dictInput').value); });
  document.getElementById('login-pass').addEventListener('keydown',function(e){ if(e.key==='Enter') handleLogin(); });
  document.getElementById('signup-pass2').addEventListener('keydown',function(e){ if(e.key==='Enter') handleSignup(); });
  document.getElementById('lawModal').addEventListener('click',function(e){ if(e.target===this) closeLawModal(); });
  
  document.addEventListener('click',function(e){
    var menu = document.getElementById('mobileMenu');
    var hamburger = document.querySelector('.nav-hamburger');
    if(menu && menu.style.display === 'flex' && !menu.contains(e.target) && !hamburger.contains(e.target)){
      closeMobileMenu();
    }
  });
});