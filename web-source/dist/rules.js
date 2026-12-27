// Regras numéricas 2024: sem concessão automática de talentos ou características.
const HIT_DIE={'Bárbaro':12,'Bardo':8,'Bruxo':8,'Clérigo':8,'Druida':8,'Feiticeiro':6,'Guerreiro':10,'Ladino':8,'Mago':6,'Monge':8,'Paladino':10,'Patrulheiro':10};
const CAST_ATTR={'Bardo':5,'Bruxo':5,'Clérigo':4,'Druida':4,'Feiticeiro':5,'Mago':3,'Paladino':5,'Patrulheiro':4};
// Saved Artificers can render before the supplemental progression modules load.
CLASSES.push('Artífice');
HIT_DIE['Artífice']=8;
CAST_ATTR['Artífice']=3;
const SLOT_TABLE=[[],[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
function initRules(x,newChar=false){if(!Array.isArray(x.classes)||!x.classes.length)x.classes=[{name:x.cls,level:x.level,third:false}];if(!x.calc)x.calc={hp:newChar,slots:newChar,hpBonus:0,perLevel:0,tough:false,acMode:'manual',shield:false,acBonus:0,initBonus:0,spellBonus:0,dcBonus:0};x.calc={hpBonus:0,perLevel:0,tough:false,acMode:'manual',shield:false,acBonus:0,initBonus:0,spellBonus:0,dcBonus:0,...x.calc};if(x.calc.dwarfHP===undefined){x.calc.dwarfHP=/anão|dwarf/i.test(x.species||'');const legacy=Number(x.bookChoices?.appliedSpeciesPV||0);if(legacy){x.calc.perLevel=Number(x.calc.perLevel||0)-legacy;x.bookChoices.appliedSpeciesPV=0;}}if(x.calc.draconicHP===undefined)x.calc.draconicHP=/draconic|dracônic|draconic/i.test(x.subclass||'');x.hitDiceUsed=x.hitDiceUsed||{};x.pactUsed=x.pactUsed||0;x.pact=x.pact||{count:0,level:0};}
function hpValue(x){let con=mod(x.attrs[2]),first=x.classes[0],hp=Math.max(1,HIT_DIE[first.name]+con);for(let i=0;i<x.classes.length;i++){let p=x.classes[i],n=p.level-(i===0?1:0);hp+=n*Math.max(1,HIT_DIE[p.name]/2+1+con);}return Math.max(1,hp+Number(x.calc.hpBonus||0)+x.level*(Number(x.calc.perLevel||0)+(x.calc.tough?2:0)+(x.calc.dwarfHP?1:0))+((x.sorcererRules557==='2014'&&x.bookChoices?.subclasses?.Feiticeiro==='subclass-draconic2014-557'||x.calc.draconicHP&&((x.classes.find(p=>p.name==='Feiticeiro')?.level||0)>=3))?(x.classes.find(p=>p.name==='Feiticeiro')?.level||0):0));}
function casterInfo(x){let casters=x.classes.filter(p=>['Bardo','Clérigo','Druida','Feiticeiro','Mago','Paladino','Patrulheiro','Artífice'].includes(p.name)||(p.third&&p.level>=3));let n=0;for(let p of casters){if(['Paladino','Patrulheiro','Artífice'].includes(p.name))n+=Math.ceil(p.level/2);else if(p.third)n+=casters.length===1?Math.ceil(p.level/3):Math.floor(p.level/3);else n+=p.level;}let war=x.classes.find(p=>p.name==='Bruxo')?.level||0;return{caster:Math.min(20,n),slots:Array.from({length:9},(_,i)=>SLOT_TABLE[Math.min(20,n)]?.[i]||0),pact:{count:war===0?0:war===1?1:war<11?2:war<17?3:4,level:war===0?0:Math.min(5,Math.ceil(war/2))}};}
function recalc(x){initRules(x);x.level=x.classes.reduce((n,p)=>n+p.level,0);x.cls=x.classes.map(p=>p.name).join(' / ');for(let p of x.classes)x.hitDiceUsed[p.name]=Math.min(x.hitDiceUsed[p.name]||0,p.level);let old=x.maxhp;if(x.calc.hp){x.maxhp=hpValue(x);if(x.maxhp!==old||x.applyCalculatedHP){x.hp=x.maxhp;x.applyCalculatedHP=false;}else{x.hp=Math.max(0,Math.min(x.maxhp,x.hp));}}if(x.calc.slots){let t=casterInfo(x);x.slots=t.slots;x.pact=t.pact;x.used=x.used.map((n,i)=>Math.min(n,x.slots[i]));x.pactUsed=Math.min(x.pactUsed,x.pact.count);}if(x.calc.acMode!=='manual'){let d=mod(x.attrs[1]),bases={none:10+d,leather:11+d,studded:12+d,hide:12+Math.min(2,d),chainshirt:13+Math.min(2,d),scale:14+Math.min(2,d),halfplate:15+Math.min(2,d),ring:14,chain:16,splint:17,plate:18,barbarian:10+d+mod(x.attrs[2]),monk:10+d+mod(x.attrs[4])};x.ac=(bases[x.calc.acMode]??10)+(x.calc.shield&&x.calc.acMode!=='monk'?2:0)+Number(x.calc.acBonus||0);}}
const oldFresh=fresh;fresh=function(...args){let x=oldFresh(...args);initRules(x,true);x.hpCounterV12=true;x.spellAttr=CAST_ATTR[x.classes[0].name]??3;recalc(x);x.hp=x.maxhp;return x;};
function changeClass(i,key,value){let x=c();if(key==='level')value=Math.max(1,Math.min(20,Math.floor(Number(value)||1)));let total=x.classes.reduce((n,p,j)=>n+(j===i&&key==='level'?value:p.level),0);if(total>20)return toast('O nível total não pode ultrapassar 20.');if(key==='name'&&x.classes.some((p,j)=>j!==i&&p.name===value))return toast('A classe já está na ficha.');x.classes[i][key]=value;if(key==='name'&&!['Guerreiro','Ladino'].includes(value))x.classes[i].third=false;recalc(x);save();render();}
function addClass(){let x=c();if(x.level>=20)return toast('Nível total máximo: 20.');x.classes.push({name:CLASSES.find(n=>!x.classes.some(p=>p.name===n)),level:1,third:false});recalc(x);save();render();}
function calcSet(k,v){if(k==='hp'&&v)c().applyCalculatedHP=true;c().calc[k]=v;recalc(c());save();render();}
function autoPanel(){let x=c();return `<section class="card"><h3>Progressão e cálculos · 2024</h3><p class="muted">A primeira linha é sua classe inicial. PV usam o valor fixo do dado após o primeiro nível; mudanças de Constituição valem para todos os níveis. Pré-requisitos de multiclasse e escolhas de características devem ser conferidos na mesa.</p>${x.classes.map((p,i)=>`<div class="row"><select aria-label="Classe ${i+1}" onchange="changeClass(${i},'name',this.value)">${CLASSES.map(n=>`<option ${p.name===n?'selected':''}>${n}</option>`).join('')}</select><input aria-label="Níveis na classe ${i+1}" type="number" min="1" max="20" value="${p.level}" onchange="changeClass(${i},'level',this.value)">${i?`<button onclick="c().classes.splice(${i},1);recalc(c());save();render()">Remover</button>`:''}</div>${['Guerreiro','Ladino'].includes(p.name)?`<label><input type="checkbox" ${p.third?'checked':''} onchange="changeClass(${i},'third',this.checked)"> Subclasse conjuradora de 1/3 (Cavaleiro Arcano / Trapaceiro Arcano)</label>`:''}`).join('')}<button onclick="addClass()">＋ Multiclasse</button><div class="calc-toggles"><label class="calc-option"><input type="checkbox" ${x.calc.hp?'checked':''} onchange="calcSet('hp',this.checked)"><span>PV máximos automáticos</span></label><label class="calc-option"><input type="checkbox" ${x.calc.slots?'checked':''} onchange="calcSet('slots',this.checked)"><span>Espaços automáticos</span></label></div><p class="muted">O cálculo de PV preenche diretamente o contador. Alterações no máximo deixam os PV atuais cheios. Dano e cura continuam manuais durante o jogo; espaços gastos são preservados.</p><div class="row"><label>Ajuste total de PV<input type="number" value="${x.calc.hpBonus}" onchange="calcSet('hpBonus',Number(this.value))"></label><label>PV extras por nível<input type="number" value="${x.calc.perLevel}" onchange="calcSet('perLevel',Number(this.value))"></label></div><label class="calc-option"><input type="checkbox" ${x.calc.tough?'checked':''} onchange="calcSet('tough',this.checked)"><span>Talento Robusto / Tough <small>+2 PV por nível</small></span></label><label class="calc-option"><input type="checkbox" ${x.calc.dwarfHP?'checked':''} onchange="calcSet('dwarfHP',this.checked)"><span>Tenacidade Anã <small>+1 PV por nível total de personagem</small></span></label><label class="calc-option"><input type="checkbox" ${x.calc.draconicHP?'checked':''} onchange="calcSet('draconicHP',this.checked)"><span>Resiliência Dracônica <small>+3 PV no 3º nível de Feiticeiro; +1 a cada nível seguinte dessa classe</small></span></label><p class="muted">PV calculados: ${hpValue(x)} · total de níveis: ${x.level}. Use o ajuste total para substituir o valor fixo por seus resultados rolados.</p></section>`;}
const oldOverview=overview;overview=function(){let s=oldOverview(),x=c();s=s.replace(/<label>Classe<select[\s\S]*?<p class="muted">Escolhas e progressão de classe são manuais\.[\s\S]*?<\/p>/,`${field('Subclasse','subclass')}${field('Espécie','species')}${field('Antecedente','background')}<p class="muted">Edite classe e níveis no painel de progressão acima.</p>`);if(x.calc.hp)s=s.replace(field('PV máximos','maxhp','number'),`<p class="muted">Máximo automático: ${x.maxhp} PV</p><button onclick="c().applyCalculatedHP=true;recalc(c());save();render()">Aplicar cálculo ao contador</button>`);s=s.replace(signed(mod(x.attrs[1]))+'</b></div>',signed(mod(x.attrs[1])+Number(x.calc.initBonus||0))+'</b></div>');return autoPanel()+s;};
const oldMagic=magic;magic=function(){let x=c(),s=oldMagic();s=s.replace('Defina seus espaços máximos. Marque os espaços gastos. Magia de Pacto deve ser anotada separadamente.',x.calc.slots?'Espaços calculados pelas classes de 2024. Marque os gastos; Magia de Pacto tem controle separado abaixo.':'Modo manual. Marque os espaços gastos.');if(x.calc.slots)s=s.replace(/(<input aria-label="Espaços máximos[^>]+)(>)/g,'$1 disabled$2');s=s.replace(8+pb()+mod(x.attrs[x.spellAttr])+'</b>',(8+pb()+mod(x.attrs[x.spellAttr])+Number(x.calc.dcBonus||0))+'</b>');s=s.replace(signed(pb()+mod(x.attrs[x.spellAttr]))+'</b>',signed(pb()+mod(x.attrs[x.spellAttr])+Number(x.calc.spellBonus||0))+'</b>');s=s.replace('Bônus de itens e efeitos devem ser anotados abaixo.','Bônus extras configurados acima já estão incluídos.');let classes=x.classes.filter(p=>CAST_ATTR[p.name]!==undefined||p.third);return `<section class="card"><h3>Conjuração por classe</h3>${classes.map(p=>`<button onclick="set('spellAttr',${p.third?3:CAST_ATTR[p.name]})">${esc(p.name)} · ${ATTR[p.third?3:CAST_ATTR[p.name]]}</button>`).join(' ')}<div class="row"><label>Bônus extra de ataque mágico<input type="number" value="${x.calc.spellBonus}" onchange="calcSet('spellBonus',Number(this.value))"></label><label>Bônus extra na CD<input type="number" value="${x.calc.dcBonus}" onchange="calcSet('dcBonus',Number(this.value))"></label></div>${x.pact.count?`<h3>Magia de Pacto · ${x.pact.level}º círculo</h3><p>${x.pact.count-x.pactUsed} de ${x.pact.count} disponíveis · recuperados no descanso curto</p><div class="slot">${Array.from({length:x.pact.count},(_,i)=>`<input type="checkbox" aria-label="Espaço de pacto ${i+1}" ${x.pactUsed>i?'checked':''} onchange="set('pactUsed',this.checked?${i+1}:${i})">`).join('')}</div>`:''}<button onclick="shortRest()">Descanso curto</button><p class="muted">Arcanos Místicos e recuperações especiais são anotados no grimório. Conhecer/preparar magias continua manual.</p></section>`+s;};
function dicePanel(){let x=c();return `<section class="card"><h3>Dados de Vida e descanso curto</h3>${x.classes.map(p=>{let used=x.hitDiceUsed[p.name]||0;return `<div class="row"><span>${esc(p.name)}: ${p.level-used}/${p.level} d${HIT_DIE[p.name]}</span><button onclick="spendDie('${p.name}')">Gastar e curar</button></div>`}).join('')}<p class="muted">Cada uso rola o dado da classe e soma Constituição (mínimo 0 de cura). Descanso longo recupera todos os Dados de Vida em 2024.</p><button onclick="shortRest()">Concluir descanso curto</button></section>`;}
function spendDie(n){let x=c(),p=x.classes.find(p=>p.name===n);if((x.hitDiceUsed[n]||0)>=p.level)return toast('Nenhum dado restante nessa classe.');let a=new Uint32Array(1);crypto.getRandomValues(a);let die=a[0]%HIT_DIE[n]+1,heal=Math.max(0,die+mod(x.attrs[2]));x.hitDiceUsed[n]=(x.hitDiceUsed[n]||0)+1;x.hp=Math.min(x.maxhp,x.hp+heal);save();render();toast(`Dado: ${die} ${signed(mod(x.attrs[2]))} · cura ${heal} PV`);}
function shortRest(){c().pactUsed=0;save();render();toast('Descanso curto: espaços de Pacto recuperados. Demais recursos são manuais.');}
const oldCombat=combat;combat=function(){let x=c();return `<section class="card"><h3>Defesa automática</h3><label>Armadura / fórmula<select onchange="calcSet('acMode',this.value)">${Object.entries({manual:'CA manual',none:'Sem armadura',leather:'Couro',studded:'Couro batido',hide:'Gibão de peles',chainshirt:'Camisão de malha',scale:'Brunea',halfplate:'Meia armadura',ring:'Cota de anéis',chain:'Cota de malha',splint:'Armadura de talas',plate:'Placas',barbarian:'Defesa sem Armadura — Bárbaro',monk:'Defesa sem Armadura — Monge'}).map(([k,v])=>`<option value="${k}" ${x.calc.acMode===k?'selected':''}>${v}</option>`).join('')}</select></label><label><input type="checkbox" ${x.calc.shield?'checked':''} onchange="calcSet('shield',this.checked)"> Escudo (+2; incompatível com defesa de Monge)</label><div class="row"><label>Bônus extra na CA<input type="number" value="${x.calc.acBonus}" onchange="calcSet('acBonus',Number(this.value))"></label><label>Bônus extra de iniciativa<input type="number" value="${x.calc.initBonus}" onchange="calcSet('initBonus',Number(this.value))"></label></div><p class="muted">Treinamento em armaduras, requisitos de Força, estilos e efeitos especiais precisam ser conferidos por você.</p></section>`+dicePanel()+oldCombat().replace(field('Classe de Armadura','ac','number'),x.calc.acMode==='manual'?field('Classe de Armadura','ac','number'):'<p>Classe de Armadura calculada: <b>'+x.ac+'</b></p>').replace('Restaura PV, espaços marcados e zera salvaguardas contra a morte. Outros recursos são manuais.','Recupera PV, espaços, Magia de Pacto e todos os Dados de Vida. Zera as salvaguardas contra a morte. Outros recursos são manuais.');};
const oldRest=rest;rest=function(){c().hitDiceUsed={};c().pactUsed=0;oldRest();};
const baseRender=render;render=function(){if(c()){recalc(c());save();}baseRender();};
for(let x of db.chars){initRules(x,false);if(!x.hpCounterV12){x.calc.hp=true;x.applyCalculatedHP=true;x.hpCounterV12=true;}}
render();

// Artificer class and rules from Eberron: Forge of the Artificer.
function initializeArtificer604(){
  const cls = 'Artífice';
  const source = 'Eberron: Forge of the Artificer';
  const prepared = [0,2,3,4,5,6,6,7,7,9,9,10,10,11,11,12,12,14,14,15,15];
  const plans = [[],[],[
    'Alchemy Jug','Bag of Holding','Cap of Water Breathing','Common magic item (except potions, scrolls and cursed items)','Goggles of Night','Manifold Tool','Repeating Shot','Returning Weapon','Rope of Climbing','Sending Stones','Shield, +1','Wand of Magic Detection','Wand of Secrets','Wand of the War Mage, +1','Weapon, +1','Wraps of Unarmed Power, +1'
  ],[],[],[],[
    'Armor, +1','Boots of Elvenkind','Boots of the Winding Path','Cloak of Elvenkind','Cloak of the Manta Ray','Dazzling Weapon','Eyes of Charming','Eyes of Minute Seeing','Gloves of Thievery','Helm of Awareness','Lantern of Revealing','Mind Sharpener','Necklace of Adaptation','Pipes of Haunting','Repulsion Shield','Ring of Swimming','Ring of Water Walking','Sentinel Shield','Spell-Refueling Ring','Wand of Magic Missiles','Wand of Web','Weapon of Warning'
  ],[],[],[],[
    'Armor of Resistance','Dagger of Venom','Elven Chain','Ring of Feather Falling','Ring of Jumping','Ring of Mind Shielding','Shield, +2','Uncommon Wondrous Item (except cursed items)','Wand of the War Mage, +2','Weapon, +2','Wraps of Unarmed Power, +2'
  ],[],[],[],[
    'Armor, +2','Arrow-Catching Shield','Flame Tongue','Rare Wondrous Item (except cursed items)','Ring of Free Action','Ring of Protection','Ring of the Ram'
  ]];
  const appendix = {
    'Boots of the Winding Path':['Uncommon',true,'As a bonus action, teleport up to 15 feet to a visible unoccupied space you occupied earlier in this turn.'],
    'Dazzling Weapon':['Rare',true,'A simple or martial weapon with +1 to attack and damage. Toggle light as a bonus action (30 feet bright plus 30 feet dim). Four charges. After being hit, react and spend one charge: attacker makes a DC 15 Constitution save or is blinded through its next turn. Regain 1d4 charges at dawn.'],
    'Helm of Awareness':['Uncommon',false,'While wearing the helm, make initiative rolls with advantage.'],
    'Manifold Tool':['Common',true,'As a Magic action, change this item into any type of artisan’s tools. You are proficient with it regardless of form.'],
    'Mind Sharpener':['Uncommon',true,'Four charges. When you fail a Constitution save to maintain concentration, react and spend a charge to succeed instead. Recover 1d4 charges at dawn.'],
    'Repeating Shot':['Uncommon',true,'An ammunition weapon with +1 to ranged attack and damage. Ignore Loading. If unloaded, it creates ammunition for the attack that vanishes after the roll resolves.'],
    'Repulsion Shield':['Uncommon',true,'The shield grants an extra +1 AC and has four charges. After a Large or smaller creature within 5 feet hits you in melee, react and spend one charge to push it straight away up to 15 feet. Recover 1d4 charges at dawn.'],
    'Returning Weapon':['Uncommon',false,'A simple or martial weapon with Thrown. Gain +1 to attack and damage; it returns to your hand immediately after a ranged attack roll.'],
    'Spell-Refueling Ring':['Uncommon',true,'Attunement by a spellcaster. As a bonus action recover one expended slot of level 3 or lower. The ring recharges at dawn.'],
  };
  const spellLists = [
    'Acid Splash|Dancing Lights|Elementalism|Fire Bolt|Guidance|Light|Mage Hand|Message|Poison Spray|Prestidigitation|Ray of Frost|Resistance|Shocking Grasp|Spare the Dying|Thorn Whip|Thunderclap|True Strike',
    'Alarm|Cure Wounds|Detect Magic|Disguise Self|Expeditious Retreat|Faerie Fire|False Life|Feather Fall|Grease|Identify|Jump|Longstrider|Purify Food and Drink|Sanctuary',
    'Aid|Alter Self|Arcane Lock|Arcane Vigor|Blur|Continual Flame|Darkvision|Dragon\'s Breath|Enhance Ability|Enlarge/Reduce|Heat Metal|Homunculus Servant|Invisibility|Lesser Restoration|Levitate|Magic Mouth|Magic Weapon|Protection from Poison|Rope Trick|See Invisibility|Spider Climb|Web',
    'Blink|Create Food and Water|Dispel Magic|Elemental Weapon|Fly|Glyph of Warding|Haste|Protection from Energy|Revivify|Water Breathing|Water Walk',
    'Arcane Eye|Fabricate|Freedom of Movement|Leomund\'s Secret Chest|Mordenkainen\'s Faithful Hound|Mordenkainen\'s Private Sanctum|Otiluke\'s Resilient Sphere|Stone Shape|Stoneskin|Summon Construct',
    'Animate Objects|Bigby\'s Hand|Circle of Power|Creation|Greater Restoration|Wall of Stone',
  ];
  const rarityOf = plan => appendix[plan]?.[0] ||
    (/^Common magic item/.test(plan)?'Common':/^Rare Wondrous/.test(plan)?'Rare':
      ['Armor, +1','Armor, +2','Armor of Resistance','Dagger of Venom','Elven Chain','Ring of Free Action','Ring of Protection','Ring of the Ram','Shield, +2','Arrow-Catching Shield','Flame Tongue','Wand of the War Mage, +2','Weapon, +2','Wraps of Unarmed Power, +2'].includes(plan)?'Rare':'Uncommon');
  const attunement = new Set([
    'Wand of the War Mage, +1','Wand of the War Mage, +2','Boots of the Winding Path','Cloak of Elvenkind','Cloak of the Manta Ray',
    'Eyes of Charming','Necklace of Adaptation','Wand of Web','Weapon of Warning','Armor of Resistance','Ring of Feather Falling',
    'Ring of Jumping','Ring of Mind Shielding','Arrow-Catching Shield','Flame Tongue','Ring of Free Action','Ring of Protection','Ring of the Ram',
  ]);
  const needsAttunement = plan => appendix[plan]?.[1] ?? (attunement.has(plan) || /magic item|Wondrous Item/.test(plan));
  const normalize = name => normBook(name).replace(/[^a-z0-9]/g, '');
  const findSpell = name => wentries('Magias').find(e => normalize(e.name) === normalize(name));
  if (!findSpell('Homunculus Servant')) {
    BOOK.entries.push({
      id:'spell-homunculus-servant-eberron', kind:'Magias', name:'Homunculus Servant', level:2,
      school:'Conjuration', classes:[], page:0,
      text:'Casting Time: 1 hour or Ritual\nRange: 10 feet\nComponents: V, S, M (gem worth at least 100 GP)\nDuration: Instantaneous\n Summon one Tiny Construct, replacing your previous servant from this spell. AC 13; HP 5 + 5 × slot level; Speed 20 ft., Fly 30 ft.; darkvision 60 ft.; telepathy with you out to 1 mile. Shares your initiative and acts directly after you. It follows commands without an action from you, otherwise it Dodges and avoids danger. Add the slot level to its checks and saves. Evasion applies unless it is incapacitated. Force Strike: your spell attack modifier, melee 5 ft. or ranged 30 ft., 1d6 + slot level Force damage. Its reaction can deliver your touch spell when within 120 ft. of you.',
    });
  }
  for (const [level, names] of spellLists.entries()) {
    for (const name of names.split('|')) {
      const spell = findSpell(name);
      if (spell?.level === level && !spell.classes.includes(cls)) spell.classes.push(cls);
    }
  }

  const base = [
    [1,'Spellcasting','Conjuração','Intelligence determines spell attacks and saving throws. Hold thieves’ tools, tinker’s tools or proficient artisan’s tools as the focus. Change the prepared list on a long rest and replace one cantrip.'],
    [1,'Tinker’s Magic','Magia de Funileiro','Mending is granted. With tinker’s tools, use a Magic action to create gear in a free space within 5 feet. The gear vanishes at your next long rest. Uses per long rest: your Intelligence modifier, minimum one.'],
    [2,'Replicate Magic Item','Replicar Item Mágico','Choose distinct plans from the unlocked tiers. On a long rest with tinker’s tools, produce items from distinct known plans, with immediate attunement available. Oldest items vanish when the limit is exceeded. Changing a plan destroys its item. Your created weapons and wands can be spellcasting focuses. When you die, the items vanish after 1d4 days.'],
    [3,'Artificer Subclass','Subclasse de Artífice','Choose Alchemist, Armorer, Artillerist, Battle Smith or Cartographer. Subclass features unlock at levels 3, 5, 9 and 15.'],
    [4,'Ability Score Improvement','Aumento no Valor de Atributo','Choose Ability Score Improvement or another eligible feat.'],
    [6,'Magic Item Tinker','Ajuste de Itens Mágicos','Within 5 feet of a replicated item, use a bonus action to spend a spell slot and restore that many charges, or drain the item to gain a level 1 slot (Common) or level 2 slot (Uncommon or Rare). A Magic action can transmute a replicated item into another known plan. Drain and transmute each recharge on a long rest. A slot gained from draining expires on a long rest.'],
    [7,'Flash of Genius','Lampejo de Genialidade','React after you or a visible creature within 30 feet fails a check or save. Add Intelligence modifier (minimum +1). Uses equal the Intelligence modifier, minimum one, per long rest.'],
    [8,'Ability Score Improvement','Aumento no Valor de Atributo','Choose Ability Score Improvement or another eligible feat.'],
    [10,'Magic Item Adept','Adepto de Itens Mágicos','You can attune to four magic items at the same time.'],
    [11,'Spell-Storing Item','Item Armazenador de Magia','After a long rest, store an eligible level 1–3 Artificer spell in a weapon or spellcasting focus. It must have an action casting time and use no consumed component. A holder casts it as a Magic action using your spellcasting modifier and their concentration. The item refreshes for use at the start of that creature’s next turn and holds twice your Intelligence modifier in uses, minimum two. Storing a new spell ends the old effect.'],
    [12,'Ability Score Improvement','Aumento no Valor de Atributo','Choose Ability Score Improvement or another eligible feat.'],
    [14,'Advanced Artifice','Artifício Avançado','You can attune to five magic items and recover one use of Flash of Genius after a short rest.'],
    [16,'Ability Score Improvement','Aumento no Valor de Atributo','Choose Ability Score Improvement or another eligible feat.'],
    [18,'Magic Item Master','Mestre de Itens Mágicos','You can attune to six magic items at the same time.'],
    [19,'Epic Boon','Dádiva Épica','Choose an Epic Boon or another eligible feat.'],
    [20,'Soul of Artifice','Alma de Artifício','When reduced to 0 HP without instant death, destroy any number of your Uncommon or Rare replicated items to set your HP to 20 per item. With at least one attuned item, a short rest restores all Flash of Genius uses.'],
  ];

  const extraAttack = [5,'Extra Attack','Ataque Extra','Make two attacks when taking the Attack action on your turn.'];
  const subclasses = [
    ['alchemist','Alchemist','Alquimista',[
      'Healing Word|Ray of Sickness','Flaming Sphere|Melf’s Acid Arrow','Gaseous Form|Mass Healing Word','Death Ward|Vitriolic Sphere','Cloudkill|Raise Dead',
    ],[
      [3,'Tools of the Trade','Ferramentas do Ofício','Gain proficiency with alchemist’s supplies and the herbalism kit. Replace duplicate proficiencies with choices of artisan’s tools. Potion crafting takes half as long.'],
      [3,'Experimental Elixir','Elixir Experimental','After a long rest, roll a d6 for each of two elixirs (three at level 5, four at 9, five at 15). With supplies in hand, use a Magic action and a spell slot for a chosen effect. Elixirs expire after a long rest. A creature drinks or administers one as a bonus action. 1: heal 2d8 + INT (3d8 at 9, 4d8 at 15). 2: walking speed +10 ft. for 1 hour (+15 at 9, +20 at 15). 3: AC +1 for 10 minutes (1 hour at 9, 8 hours at 15). 4: +1d4 to attacks and saves for 1 minute (10 minutes at 9, 1 hour at 15). 5: Fly Speed 10 ft. for 10 minutes (20 ft. at 9, 30 ft. at 15). 6: choose one of those effects.'],
      [5,'Alchemical Savant','Especialista Alquímico','When casting through alchemist’s supplies, add Intelligence modifier (minimum +1) to one healing roll or one Acid, Fire or Poison damage roll.'],
      [9,'Restorative Reagents','Reagentes Restauradores','Use alchemist’s supplies to cast Lesser Restoration unprepared and without a slot. Uses per long rest equal Intelligence modifier, minimum one.'],
      [15,'Chemical Mastery','Maestria Química','Once on your turn, add 2d8 Force damage to a target of an Artificer spell that deals Acid, Fire or Poison damage. Resist Acid and Poison damage and ignore the Poisoned condition. Cast Tasha’s Bubbling Cauldron with supplies once per long rest without preparation, slot or material components.'],
    ]],
    ['armorer','Armorer','Armeiro',[
      'Magic Missile|Thunderwave','Mirror Image|Shatter','Hypnotic Pattern|Lightning Bolt','Fire Shield|Greater Invisibility','Passwall|Wall of Force',
    ],[
      [3,'Tools of the Trade','Ferramentas do Ofício','Gain heavy armor training and smith’s tools proficiency. Choose a different artisan’s tool if already proficient. Crafting armor takes half the usual time.'],
      [3,'Arcane Armor','Armadura Arcana','While wearing armor, use a Magic action with smith’s tools to make it Arcane Armor. It ignores its Strength requirement for you, serves as a spellcasting focus, and remains arcane until you don a different suit or die. Don or doff it with a Utilize action. It cannot be removed against your will.'],
      [3,'Armor Model','Modelo de Armadura','Select a model when you make the armor or after a short or long rest with smith’s tools. Its special weapon may use Intelligence. Dreadnaught: 1d10 Force melee weapon with Reach and forced movement, plus Giant Stature as a bonus action (INT uses, minimum one, per long rest). Guardian: 1d8 Thunder melee weapon imposes disadvantage on attacks against other targets, plus temporary HP equal to your Artificer level as a bonus action while Bloodied. These temporary HP are lost when removing the armor. Infiltrator: Lightning Launcher 90/300 ft., 1d6 Lightning plus 1d6 once per turn, +5 ft. speed and advantage on Stealth.'],
      extraAttack,
      [9,'Improved Armorer','Armeiro Aprimorado','Learn one extra Armor plan and create one extra replicated Armor item. Your armor model weapon gains +1 to attack and damage rolls.'],
      [15,'Perfected Armor','Armadura Aperfeiçoada','Dreadnaught: 2d6 Force; Giant Stature grants +10 ft. reach, Large or Huge size and advantage on Strength checks and saves. Guardian: 1d10 Thunder; react to pull a visible Huge or smaller creature within 30 ft. up to 25 ft. toward you (Strength save), then make a melee attack if it ends within 5 ft. Infiltrator: 2d6 Lightning, causing the target to glow and attack you with disadvantage until your next turn. As a bonus action, fly at twice your speed until the end of the turn. The limited actions use Intelligence modifier (minimum one) per long rest.'],
    ]],
    ['artillerist','Artillerist','Artilheiro',[
      'Shield|Thunderwave','Scorching Ray|Shatter','Fireball|Wind Wall','Ice Storm|Wall of Fire','Cone of Cold|Wall of Force',
    ],[
      [3,'Tools of the Trade','Ferramentas do Ofício','Gain proficiency with martial ranged weapons and woodcarver’s tools (or another artisan’s tool if already proficient). Crafting a magic wand takes half the usual time.'],
      [3,'Eldritch Cannon','Canhão Sobrenatural','With smith’s or woodcarver’s tools, create a Small or Tiny cannon as a Magic action within 5 ft. It lasts 1 hour or until destroyed or dismissed. AC 18, HP five times class level, immune to Poison and Psychic damage. Mending heals 2d6. One free creation per long rest, further creations cost a slot. While within 60 ft., activate it as a bonus action and move it up to 15 ft.: Flamethrower (15-ft. cone, Dexterity save, 2d8 Fire or half), Force Ballista (120 ft., ranged spell attack, 2d8 Force and push 5 ft.), or Protector (chosen creatures within 10 ft. gain 1d8 + INT temporary HP).'],
      [5,'Arcane Firearm','Arma de Fogo Arcana','After a long rest, mark a rod, staff, wand or martial ranged weapon with woodcarver’s tools. It serves as your Artificer focus and adds 1d8 to one damage roll per Artificer spell cast through it.'],
      [9,'Explosive Cannon','Canhão Explosivo','Increase cannon damage and Protector temporary HP by 1d8. When a cannon within 60 ft. takes damage, react to destroy it and deal 3d10 Force in a 20-ft. radius (Dexterity save for half).'],
      [15,'Fortified Position','Posição Fortificada','Maintain up to two cannons, create both with one Magic action and activate both with one bonus action. If the first costs a spell slot the second also costs a slot. Allies within 10 ft. of a cannon have half cover.'],
    ]],
    ['battle-smith','Battle Smith','Ferreiro de Batalha',[
      'Heroism|Shield','Shining Smite|Warding Bond','Aura of Vitality|Conjure Barrage','Aura of Purity|Fire Shield','Banishing Smite|Mass Cure Wounds',
    ],[
      [3,'Tools of the Trade','Ferramentas do Ofício','Gain smith’s tools proficiency, or another artisan’s tool if already proficient. Crafting a magic weapon takes half the usual time.'],
      [3,'Battle Ready','Prontidão para a Batalha','Gain martial weapon proficiency. You may use Intelligence for attacks and damage with magic weapons. A weapon you are proficient with serves as an Artificer focus.'],
      [3,'Steel Defender','Defensor de Aço','Medium Construct with AC 12 + INT, HP 5 + five times your Artificer level, d8 Hit Dice, speed 40 ft. It acts on your turn, Dodging unless commanded with a bonus action. Its Force attack uses your spell attack modifier and deals 1d8 + 2 + INT. Repair (3/day) restores 2d8 + INT to itself, a Construct, or an object within 5 ft. It can react to impose disadvantage when a creature within 5 ft. attacks another target. Mending restores 2d6 HP. You can restore it one minute after touching it with a Magic action and spending a slot within one hour of death. Make a replacement with smith’s tools after a long rest. It is immune to Poison damage and the Charmed, Exhaustion and Poisoned conditions, and adds your proficiency bonus to checks and saves.'],
      [5,'Extra Attack','Ataque Extra','Attack twice with the Attack action, or give up one attack to command the defender to use Force-Empowered Rend.'],
      [9,'Arcane Jolt','Surto Arcano','On a magic-weapon hit or a hit by the defender, apply 2d6 extra Force damage, or heal a visible creature or object within 30 ft. of the target for 2d6. Once per turn, INT modifier uses (minimum one) per long rest.'],
      [15,'Improved Defender','Defensor Aprimorado','Arcane Jolt increases to 4d6, and Deflect Attack deals 1d4 + INT Force damage to the attacker.'],
    ]],
    ['cartographer','Cartographer','Cartógrafo',[
      'Faerie Fire|Guiding Bolt|Healing Word','Locate Object|Mind Spike','Call Lightning|Clairvoyance','Banishment|Locate Creature','Scrying|Teleportation Circle',
    ],[
      [3,'Tools of the Trade','Ferramentas do Ofício','Gain calligrapher’s supplies and cartographer’s tools proficiency, substituting other artisan’s tools for duplicates. Scribing a spell scroll takes half as long.'],
      [3,'Adventurer’s Atlas','Atlas do Aventureiro','With cartographer’s tools after a long rest, give maps to 2 to 1 + INT creatures (minimum maximum of 2). The maps give +1d4 initiative and locate other holders on the same plane. Effects that require sight can target another holder through cover or without sight if in range. Maps expire on death or replacement.'],
      [3,'Mapping Magic','Magia Cartográfica','Cast Faerie Fire without a slot INT times (minimum one) per long rest. Spend half your speed, rounded down, to teleport to a visible open space within 10 ft. of yourself or 5 ft. of a map holder within 30 ft. You need a nonzero speed.'],
      [5,'Guided Precision','Precisão Guiada','Once per turn add INT to one damage roll for a Cartographer spell, or to an attack that hits a creature affected by your Faerie Fire. Damage cannot break your concentration on Faerie Fire.'],
      [9,'Ingenious Movement','Movimento Engenhoso','When you use Flash of Genius, you or a visible willing creature within 30 ft. can also teleport up to 30 ft. to a visible open space.'],
      [15,'Superior Atlas','Atlas Superior','A map holder reduced to 0 HP without instant death can destroy its map to set HP to twice your Artificer level and teleport within 5 ft. of you or another holder. With a map, you can cast Find the Path without preparation, slots or components once per long rest.'],
    ]],
  ];

  function features(rows, subclass = null) {
    return rows.map(([level,name,pt,text], index) => {
      const id = [subclass || cls,level,index].join(':');
      FEATURE_PT435[id] = {original:name,name:pt,text};
      return {id, name, level, text, cls, subclass};
    });
  }
  PROGRESSION47[cls] = {base:features(base), subclasses:{}};
  for (const [slug,name,pt,spells,rows] of subclasses) {
    const id = 'subclass-artificer-' + slug;
    const spellMap = Object.fromEntries(spells.map((group,i) => [
      [3,5,9,13,17][i], group.split('|').map(findSpell).filter(Boolean).map(e=>e.id),
    ]));
    const entry = {id, name, cls, classes:[cls], parent:cls, kind:'Subclasses', page:0, text:rows.map(r=>r[1]+'\n'+r[3]).join('\n\n'), source};
    BOOK.entries.push(entry);
    BOOK_PT444[id] = {name:pt,text:entry.text};
    PROGRESSION47[cls].subclasses[id] = {id,name,spells:spellMap,features:features(rows,id),tables:[]};
  }
  BOOK.entries.push({id:'class-artificer-eberron',kind:'Classes',name:cls,page:0,source,text:base.map(r=>r[1]+'\n'+r[3]).join('\n\n')});

  CLASS_CORE537[cls]={primary:'Inteligência',weapons:'Armas simples',
    armor:'Armaduras leves, médias e escudos',
    tools:'Ferramentas de ladrão, de funileiro e um tipo de ferramenta de artesão'};
  const multiclassSummary = libMulticlass537;
  libMulticlass537 = function (name) {
    return name===cls ? text554(
      'Dado de Vida d8, ferramentas de funileiro, uma perícia de Artífice, armaduras leves e médias e escudos.',
      'd8 Hit Die, tinker’s tools, one Artificer skill, light and medium armor, and shields.'
    ) : multiclassSummary(name);
  };
  const libraryProgression = libSpellProgression537;
  libSpellProgression537 = function (name, sub) {
    if (name!==cls) return libraryProgression(name,sub);
    const rows=prepared.slice(1).map((count,i)=>{
      const n=i+1, slots=SLOT_TABLE[Math.ceil(n/2)];
      return '<tr><th scope="row">'+n+'</th><td>'+cantripCount451(cls,n)+'</td><td>'+count+'</td>'+
        Array.from({length:5},(_,rank)=>'<td>'+(slots[rank]||'—')+'</td>').join('')+'</tr>';
    });
    const title=text554('Progressão de magia','Spell progression');
    return libBar537(title,text554('Inteligência · espaços por círculo','Intelligence · slots by level'),
      '<button onclick="libOpenSpells537()">'+text554('Consultar magias desta classe','View class spell list')+'</button>'+
      '<div class="lib-table-scroll537"><table class="lib-spell-table537"><thead><tr><th>'+
      text554('Nível','Level')+'</th><th>'+text554('Truques','Cantrips')+'</th><th>'+
      text554('Preparadas','Prepared')+'</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody>'+
      rows.join('')+'</tbody></table></div>');
  };

  classNames548[cls] = 'Artificer';
  CLASS_REQ[cls] = [3];
  DAILY451.add(cls);
  const defaults = avatarDefaults571;
  avatarDefaults571 = function (x) {
    const options = defaults(x);
    if (options.clothes === cls) options.clothes = 'Guerreiro';
    return options;
  };
  const previousApply = wapply;
  wapply = function () {
    const result = previousApply.apply(this, arguments);
    if (c()?.classes?.[0]?.name === cls) {
      const tool = wd().extra.artificerTool604;
      if (CRAFT_TOOLS47.includes(tool)) {
        const p = playState();
        p.artificerTool604 = tool;
      }
    } else if (c()?.play) delete c().play.artificerTool604;
    return result;
  };
  const wizardError = werror;
  werror = function (step) {
    const error = wizardError.apply(this,arguments);
    if (error || step !== 6 || !c()?.creator554) return error;
    const row=c().classes.find(item=>item.name===cls);
    if (!row) return '';
    const preparedCount=spellEntries().filter(e=>e.class451===cls && e.level>0 && !e.always && isPrepared451(e)).length;
    return preparedCount<prepared[row.level]
      ? text554('Artífice: conclua a seleção de magias preparadas.','Artificer: finish selecting prepared spells.') : '';
  };

  const classCaster = casterClass451;
  casterClass451 = (row, x=c()) => row.name === cls || classCaster(row,x);
  const spellMax = classSpellMax429;
  classSpellMax429 = row => row.name === cls
    ? SLOT_TABLE[Math.ceil(row.level/2)].length : spellMax(row);
  const cantrips = cantripCount451;
  cantripCount451 = (name, level) => name === cls
    ? (level >= 1 ? 2 + Number(level >= 10) + Number(level >= 14) : 0) : cantrips(name,level);
  const preparationLimit = preparationLimit453;
  preparationLimit453 = row => row.name === cls ? (prepared[row.level] || 0) : preparationLimit(row);
  const caster = casterInfo;
  casterInfo = function (x) {
    const artificer = x.classes.find(row => row.name === cls);
    if (!artificer) return caster(x);
    const result=caster(x);
    const rank=x.artificer604?.drainedRank;
    if (artificer.level>=6 && (rank===1 || rank===2)) result.slots[rank-1]++;
    return result;
  };

  const armor = armorTraining54;
  armorTraining54 = function (x) {
    const result = armor(x);
    if (x.classes?.some(row=>row.name===cls)) {
      for (const category of ['light','medium','shield']) result.add(category);
      if (x.bookChoices?.subclasses?.[cls] === 'subclass-artificer-armorer') result.add('heavy');
    }
    return result;
  };
  const weapon = weaponProf;
  weaponProf = function (x,w) {
    const sub = x.bookChoices?.subclasses?.[cls];
    if (sub === 'subclass-artificer-battle-smith') return true;
    if (sub === 'subclass-artificer-artillerist' && w.props.includes('ranged')) return true;
    return weapon(x,w);
  };

  const weaponStats = weaponNumbers;
  weaponNumbers = function (x, entry) {
    if (entry?.ability==='auto' && Number(entry.magic)>0 &&
        x.classes.some(row=>row.name===cls && row.level>=3) &&
        x.bookChoices?.subclasses?.[cls]==='subclass-artificer-battle-smith') {
      const standard=weaponStats(x,entry);
      return standard?.ability!==3 && x.attrs[3]>x.attrs[standard?.ability]
        ? weaponStats(x,{...entry,ability:3}) : standard;
    }
    return weaponStats(x,entry);
  };

  const entries = spellEntries;
  spellEntries = function (x=c()) {
    const result = entries(x);
    const row = x?.classes?.find(item=>item.name===cls);
    if (!row) return result;
    const mending = findSpell('Mending');
    if (mending && !result.some(e=>e.id===mending.id && e.class451===cls)) {
      result.unshift({...mending,key:'class451:'+cls+':'+mending.id, class451:cls,
        source:cls, always:true, canPrepare451:false, attr:3});
    }
    return result;
  };

  const gear = [
    'Ball Bearings','Basket','Bedroll','Bell','Blanket','Block and Tackle','Bottle, Glass','Bucket','Caltrops','Candle','Crowbar',
    'Flask','Grappling Hook','Hunting Trap','Jug','Lamp','Manacles','Net','Oil','Paper','Parchment','Pole',
    'Pouch','Rope','Sack','Shovel','Spikes, Iron','String','Tinderbox','Torch','Vial',
  ];
  const priorGrants = grantsFor45;
  grantsFor45 = function (name, level, subclass, feat, multiclass) {
    const tasks = priorGrants.apply(this, arguments);
    if (name !== cls) return tasks;
    if (level === 1) {
      if (multiclass) tasks.unshift({name:'Perícia de multiclasse · Artífice',mode:'prof',count:1,options:W_CLASS[cls].skills});
      tasks.unshift({name:'Ferramentas de Artífice',mode:'fixed',count:0,options:[],
        tools:multiclass ? ['Ferramentas de funileiro'] : ['Ferramentas de ladrão','Ferramentas de funileiro']});
    }
    if (level === 3) {
      const tools = {
        Alchemist:['Ferramentas de alquimista','Kit de herbalismo'],
        Armorer:['Ferramentas de ferreiro'],
        Artillerist:['Ferramentas de entalhador'],
        'Battle Smith':['Ferramentas de ferreiro'],
        Cartographer:['Suprimentos de calígrafo','Ferramentas de cartógrafo'],
      }[subclass];
      if (tools) tasks.push({name:'Ferramentas do Ofício',mode:'fixed',count:0,options:[],tools});
    }
    return tasks;
  };
  const priorExtras = wextras;
  wextras = function () {
    const choices = priorExtras();
    if (wd().cls === cls) choices.push({key:'artificerTool604',label:'Artífice · ferramenta de artesão',
      options:CRAFT_TOOLS47.filter(tool=>tool!=='Ferramentas de funileiro')});
    return choices;
  };

  const levelOf = x => x?.classes?.find(row=>row.name===cls)?.level || 0;
  const intelligence = x => Math.max(1, mod(x.attrs[3]));
  const state = x => x.artificer604 ??= {plans:[], replicas:[], used:{}, gear:[]};
  const limit = level => (level<2?0:level<6?2:level<10?3:level<14?4:level<18?5:6);
  function syncArtificerInventory(x) {
    const data=state(x), inventory=playInit(x).inventory;
    const desired=new Map();
    for (const name of data.replicas) desired.set('replica|'+name,{name,quantity:1});
    for (const name of data.gear) {
      const key='gear|'+name;
      desired.set(key,{name,quantity:(desired.get(key)?.quantity||0)+1});
    }
    for (let i=inventory.length-1;i>=0;i--) {
      const tag=inventory[i].artificer604;
      if (!tag) continue;
      const item=desired.get(tag);
      if (!item) inventory.splice(i,1);
      else {
        inventory[i].quantity=item.quantity;
        desired.delete(tag);
      }
    }
    for (const [key,item] of desired) {
      inventory.push({...item,id:crypto.randomUUID(),weight:0,equipped:false,artificer604:key});
    }
  }
  const levelSpell = (x, slot) => {
    const index=Number(slot)-1;
    if (!Number.isInteger(index) || index<0 || index>=x.slots.length || x.used[index]>=x.slots[index]) return false;
    x.used[index]++;
    return true;
  };
  const availableSlots = x => x.slots.flatMap((count,i)=>count>(x.used[i]||0)?[String(i+1)]:[]);
  const die = sides => {
    const value=new Uint32Array(1);
    crypto.getRandomValues(value);
    return value[0]%sides+1;
  };
  const roll = (number,sides) => Array.from({length:number},()=>die(sides)).reduce((sum,value)=>sum+value,0);
  const resourceSummary=libResource537;
  libResource537 = function (name, level) {
    if (name!==cls) return resourceSummary(name,level);
    const count=limit(level);
    return count ? text554('Planos','Plans')+' '+(count+2)+' · '+text554('Itens','Items')+' '+count : '—';
  };
  const option = value => '<option value="'+esc(value)+'">'+esc(value)+'</option>';
  function openWorkbench() {
    const x=c(), level=levelOf(x);
    if (!level) return;
    const data=state(x), count=limit(level), choices=plans.slice(0,level+1).flatMap(group=>group||[]);
    const int=intelligence(x), modInt=mod(x.attrs[3]);
    const sub=x.bookChoices?.subclasses?.[cls];
    const alchemist=sub==='subclass-artificer-alchemist';
    const armorer=sub==='subclass-artificer-armorer';
    const artillerist=sub==='subclass-artificer-artillerist';
    const smith=sub==='subclass-artificer-battle-smith';
    const cartographer=sub==='subclass-artificer-cartographer';
    const armorPlan = plan => /^(Armor,|Armor of Resistance|Elven Chain)/.test(plan);
    const hasExtraArmor = armorer && level>=9;
    const elixirNames = ['Healing','Swiftness','Resilience','Boldness','Flight','Choose effect'];
    const cannonModes = ['Flamethrower','Force Ballista','Protector'];
    const storedOptions = wentries('Magias').filter(spell=>spell.level>=1 && spell.level<=3 &&
      spell.classes.includes(cls) && /Casting Time:\s*(?:1\s+)?Action\b/i.test(spell.text) &&
      !/M[^\n]{0,130}consumes?/i.test(spell.text.split(/Duration:/i)[0]||''));
    data.cannons??=[];
    data.elixirs??=[];
    data.atlas??=[];
    data.replications??=0;
    data.charges??={};
    data.attuned??=[];
    data.armorReplication??=false;
    const maxAttunement=3+Number(level>=10)+Number(level>=14)+Number(level>=18);
    const knownPlans=hasExtraArmor && data.extraArmor ? [...data.plans,data.extraArmor] : data.plans;
    const ui=(pt,en)=>text554(pt,en);
    const button=(text,action)=>'<button type="button" data-artificer-action="'+action+'">'+esc(text)+'</button>';
    const select=(text,values,key)=>'<label>'+esc(text)+'<select data-artificer-select="'+key+'">'+values.map(option).join('')+'</select></label>';
    const counter=(label,key,max)=>'<p>'+esc(label)+' · '+Math.min(data.used[key]||0,max)+' / '+max+' '+button(ui('Usar','Use'),key)+'</p>';
    let html=select(ui('Objeto de funileiro','Tinkered gear'),gear,'gear')+button(ui('Criar objeto','Create gear'),'gear')+
      '<p>'+esc(data.gear.join(', '))+' · '+(data.used.gear||0)+' / '+int+'</p>';
    if (count) html+='<h3>'+ui('Replicar Item Mágico','Replicate Magic Item')+'</h3>'+
      select(ui('Plano elegível','Eligible plan'),choices.filter(v=>!data.plans.includes(v)),'learn')+button(ui('Aprender plano','Learn plan'),'learn')+
      select(ui('Plano conhecido','Known plan'),knownPlans,'replicate')+button(ui('Replicar','Replicate'),'replicate')+' '+button(ui('Esquecer plano','Forget plan'),'forget')+
      '<p>'+esc(data.plans.join(', '))+' · '+data.plans.length+' / '+(count+2)+'</p><p>'+esc(data.replicas.join(', '))+' · '+data.replicas.length+' / '+count+'</p>';
    if (count) html+='<details><summary>'+ui('Itens do apêndice','Appendix items')+'</summary>'+
      choices.filter(name=>appendix[name]).map(name=>'<h4>'+esc(name)+'</h4><p>'+esc(appendix[name][2])+'</p>').join('')+'</details>';
    if (level>=7) html+=counter(ui('Lampejo de Genialidade','Flash of Genius'),'flash',int);
    if (sub==='subclass-artificer-alchemist' && level>=9) html+=counter('Lesser Restoration','restoration',int);
    if (sub==='subclass-artificer-alchemist' && level>=15) html+=counter('Tasha’s Bubbling Cauldron','cauldron',1);
    if (sub==='subclass-artificer-cartographer') html+=counter('Faerie Fire','faerie',int);
    if (sub==='subclass-artificer-cartographer' && level>=15) html+=counter('Find the Path','path',1);
    if (sub==='subclass-artificer-battle-smith' && level>=9) html+=counter(ui('Surto Arcano','Arcane Jolt'),'jolt',int);
    if (sub==='subclass-artificer-armorer') html+=select(ui('Modelo de armadura','Armor model'),['Dreadnaught','Guardian','Infiltrator'],'armor')+button(ui('Salvar modelo','Save model'),'armor')+'<p>'+esc(data.armor||'')+'</p>';
    if (level>=6 || alchemist || artillerist || smith) html=select(ui('Círculo a gastar','Slot level to expend'),availableSlots(x),'slot')+html;
    const input=(label,key,value='',type='text')=>'<label>'+esc(label)+'<input type="'+type+'" data-artificer-input="'+key+'" value="'+esc(value)+'"></label>';
    if (hasExtraArmor) html+='<h3>'+ui('Plano adicional de armadura','Bonus armor plan')+'</h3>'+
      select(ui('Armadura','Armor'),choices.filter(armorPlan).filter(name=>!data.plans.includes(name)),'extraArmor')+
      button(ui('Selecionar plano','Select plan'),'extraArmor')+'<p>'+esc(data.extraArmor||'')+'</p>';
    const attunable=data.replicas.filter(needsAttunement);
    if (attunable.length) html+=select(ui('Réplica que requer sintonização','Replica requiring attunement'),attunable,'attune')+
      button(ui('Alternar sintonização','Toggle attunement'),'attune')+
      '<p>'+esc(data.attuned.join(', '))+' · '+data.attuned.length+' / '+maxAttunement+'</p>';
    const soulOptions=data.replicas.filter(name=>rarityOf(name)!=='Common');
    if (level>=20 && x.hp===0 && soulOptions.length) html+='<fieldset><legend>'+
      ui('Réplicas incomuns ou raras a desintegrar','Uncommon or Rare replicas to disintegrate')+'</legend>'+
      soulOptions.map(name=>'<label><input type="checkbox" data-artificer-sacrifice value="'+esc(name)+'">'+esc(name)+'</label>').join('')+'</fieldset>'+
      button(ui('Desintegrar para recuperar PV','Disintegrate to restore HP'),'soul');
    if (count) html+='<p>'+ui('Criações restantes após descanso longo','Creations remaining after long rest')+': '+Math.max(0,count-data.replications)+'</p>';
    if (level>=6 && data.replicas.length) html+='<h3>'+ui('Ajuste de Itens Mágicos','Magic Item Tinker')+'</h3>'+
      select(ui('Réplica','Replica'),data.replicas,'adjust')+button(ui('Adicionar cargas','Add charges'),'charge')+
      button(ui('Drenar','Drain'),'drain')+
      select(ui('Novo plano','New plan'),data.plans.filter(v=>!data.replicas.includes(v)),'transmute')+button(ui('Transmutar','Transmute'),'transmute')+
      '<p>'+esc(Object.entries(data.charges).map(([name,value])=>name+': +'+value).join(' · '))+'</p>';
    if (level>=11) html+='<h3>'+ui('Item Armazenador de Magia','Spell-Storing Item')+'</h3>'+
      select(ui('Magia a armazenar','Spell to store'),storedOptions.map(spell=>spell.name),'store')+
      button(ui('Armazenar após descanso','Store after rest'),'store')+
      (data.stored?'<p>'+esc(data.stored.name)+' · '+data.stored.remaining+' '+ui('usos restantes','uses remaining')+' '+button(ui('Usar','Use'),'useStored')+'</p>':'');
    if (alchemist) html+='<h3>'+ui('Elixires experimentais','Experimental elixirs')+'</h3>'+
      select(ui('Efeito escolhido','Chosen effect'),elixirNames.slice(0,5),'elixir')+button(ui('Criar com espaço','Create with slot'),'elixir')+
      data.elixirs.map((name,i)=>'<p>'+esc(name)+' '+button(ui('Consumir','Consume'),'drink:'+i)+'</p>').join('');
    if (armorer && data.armor==='Guardian' && x.hp*2<=x.maxhp) html+=button(ui('Campo Defensivo','Defensive Field'),'field');
    if (armorer && data.armor==='Dreadnaught') html+=counter(ui('Estatura Gigante','Giant Stature'),'giant',int);
    if (armorer && data.armor==='Guardian' && level>=15) html+=counter(ui('Atração do Guardião','Guardian pull'),'pull',int);
    if (armorer && data.armor==='Infiltrator' && level>=15) html+=counter(ui('Voo do Infiltrador','Infiltrator flight'),'flight',int);
    if (artillerist) html+='<h3>'+ui('Canhão Sobrenatural','Eldritch Cannon')+'</h3>'+
      button(ui('Criar canhão','Create cannon'),'cannon')+select(ui('Modo de ativação','Activation mode'),cannonModes,'cannonMode')+
      data.cannons.map((hp,i)=>'<p>CA 18 · '+hp+' / '+5*level+' PV '+button(ui('Ativar','Activate'),'fire:'+i)+
        button('Mending','mend:'+i)+input(ui('PV atuais','Current HP'),'hp'+i,hp,'number')+
        button(ui('Registrar PV','Set HP'),'cannonHP:'+i)+button(ui('Dispensar','Dismiss'),'dismiss:'+i)+
        (level>=9?button(ui('Detonar','Detonate'),'detonate:'+i):'')+'</p>').join('');
    if (smith) {
      const maximum=5+5*level;
      const hp=data.defenderHP??maximum;
      html+='<h3>'+ui('Defensor de Aço','Steel Defender')+'</h3><p>CA '+(12+modInt)+' · '+hp+' / '+maximum+' PV · '+ui('Deslocamento 40 pés','Speed 40 ft.')+'</p>'+
        input(ui('PV atuais','Current HP'),'defenderHP',hp,'number')+button(ui('Registrar PV','Set HP'),'defenderHP')+
        button('Mending','mendDefender')+button(ui('Reparar','Repair'),'repairDefender')+
        button(ui('Rolar ataque','Roll attack'),'strikeDefender')+
        (hp===0?button(ui('Restaurar com espaço','Restore with slot'),'reviveDefender'):'');
    }
    if (cartographer) html+='<h3>'+ui('Atlas do Aventureiro','Adventurer’s Atlas')+'</h3>'+
      input(ui('Portador do mapa','Map holder'),'map')+button(ui('Adicionar mapa','Add map'),'map')+
      '<p>'+esc(data.atlas.join(', '))+' · '+data.atlas.length+' / '+Math.max(2,1+modInt)+'</p>'+
      (level>=15?select(ui('Portador','Map holder'),data.atlas,'haven')+button(ui('Refúgio seguro','Safe Haven'),'haven'):'');
    openPlayDialog(ui('Oficina do Artífice','Artificer’s workshop'),'<div id="artificer-workshop604">'+html+'</div>');
    const root=document.getElementById('artificer-workshop604');
    root.onclick = event => {
      const action=event.target.closest('[data-artificer-action]')?.dataset.artificerAction;
      if (!action || c()!==x) return;
      const selected=key=>root.querySelector('[data-artificer-select="'+key+'"]')?.value;
      const entered=key=>root.querySelector('[data-artificer-input="'+key+'"]')?.value;
      const index=Number(action.split(':')[1]);
      const kind=action.split(':')[0];
      const adjust=selected('adjust');
      const spend=(key,maximum)=>{
        const used=data.used[key]||0;
        if (used>=maximum) return false;
        data.used[key]=used+1;
        return true;
      };
      if (action==='gear' && gear.includes(selected('gear')) && spend('gear',int)) data.gear.push(selected('gear'));
      if (action==='learn' && data.plans.length<count+2 && choices.includes(selected('learn')) && !data.plans.includes(selected('learn'))) data.plans.push(selected('learn'));
      if (action==='forget' && data.planReplacementLevel!==level && data.plans.includes(selected('replicate'))) {
        data.planReplacementLevel=level;
        data.plans=data.plans.filter(p=>p!==selected('replicate'));
        data.replicas=data.replicas.filter(p=>p!==selected('replicate'));
      }
      if (action==='replicate' && data.rested && knownPlans.includes(selected('replicate')) && !data.replicas.includes(selected('replicate'))) {
        const plan=selected('replicate');
        const bonus=hasExtraArmor && armorPlan(plan) && !data.armorReplication;
        if (bonus || data.replications<count) {
          data.replicas.push(plan);
          data.replicas=data.replicas.slice(-(count+Number(hasExtraArmor)));
          if (bonus) data.armorReplication=true;
          else data.replications++;
        }
      }
      if (hasExtraArmor && action==='extraArmor' && armorPlan(selected('extraArmor')||'') && choices.includes(selected('extraArmor'))) {
        if (!data.extraArmor || data.planReplacementLevel!==level) {
          if (data.extraArmor) {
            data.replicas=data.replicas.filter(name=>name!==data.extraArmor);
            data.planReplacementLevel=level;
          }
          data.extraArmor=selected('extraArmor');
        }
      }
      if (action==='attune' && attunable.includes(selected('attune'))) {
        const plan=selected('attune');
        if (data.attuned.includes(plan)) data.attuned=data.attuned.filter(name=>name!==plan);
        else if (data.attuned.length<maxAttunement) data.attuned.push(plan);
      }
      if (level>=20 && action==='soul' && x.hp===0) {
        const sacrifice=new Set([...root.querySelectorAll('[data-artificer-sacrifice]:checked')].map(el=>el.value));
        const before=data.replicas.length;
        data.replicas=data.replicas.filter(name=>!sacrifice.has(name)||!soulOptions.includes(name));
        x.hp=Math.min(x.maxhp,20*(before-data.replicas.length));
      }
      if (level>=6 && data.replicas.includes(adjust)) {
        if (action==='charge' && levelSpell(x,selected('slot'))) data.charges[adjust]=(data.charges[adjust]||0)+Number(selected('slot'));
        if (action==='drain' && spend('drain',1)) {
          const rank=rarityOf(adjust)==='Common'?1:2;
          data.replicas=data.replicas.filter(p=>p!==adjust);
          delete data.charges[adjust];
          data.drainedRank=rank;
          recalc(x);
        }
        if (action==='transmute' && data.plans.includes(selected('transmute')) && !data.replicas.includes(selected('transmute')) && spend('transmute',1)) {
          data.replicas=data.replicas.map(p=>p===adjust?selected('transmute'):p);
          delete data.charges[adjust];
        }
      }
      if (level>=11 && action==='store' && storedOptions.some(spell=>spell.name===selected('store')) && !data.used.store && data.rested) {
        spend('store',1);
        data.stored={name:selected('store'),remaining:2*int};
      }
      if (level>=11 && action==='useStored' && data.stored?.remaining>0) {
        data.stored.remaining--;
        toast(data.stored.name);
      }
      if (alchemist && action==='elixir' && elixirNames.slice(0,5).includes(selected('elixir')) && levelSpell(x,selected('slot'))) data.elixirs.push(selected('elixir'));
      if (alchemist && kind==='drink' && data.elixirs[index]) toast(data.elixirs.splice(index,1)[0]);
      if (armorer && action==='field' && data.armor==='Guardian' && x.hp*2<=x.maxhp) x.temp=Math.max(x.temp||0,level);
      if (armorer && ['giant','pull','flight'].includes(action)) spend(action,int);
      if (artillerist && kind==='cannon' && data.cannons.length<(level>=15?2:1) &&
          (spend('cannon',1) || levelSpell(x,selected('slot')))) data.cannons.push(level*5);
      if (artillerist && Number.isInteger(index) && data.cannons[index]!==undefined) {
        if (kind==='dismiss' || kind==='detonate' && level>=9) {
          if (kind==='detonate') toast('Force: '+roll(3,10));
          data.cannons.splice(index,1);
        }
        if (kind==='mend') data.cannons[index]=Math.min(level*5,data.cannons[index]+roll(2,6));
        if (kind==='cannonHP' && entered('hp'+index)!=='') {
          data.cannons[index]=Math.min(level*5,Math.max(0,Number(entered('hp'+index))));
          if (!data.cannons[index]) data.cannons.splice(index,1);
        }
        if (kind==='fire') {
          const mode=selected('cannonMode');
          const extra=Number(level>=9);
          if (mode==='Flamethrower') toast('Fire: '+roll(2+extra,8));
          if (mode==='Force Ballista') toast(ui('Ataque','Attack')+' '+(die(20)+pb()+modInt)+' · Force: '+roll(2+extra,8));
          if (mode==='Protector') toast(ui('PV temporários','Temporary HP')+' '+Math.max(1,roll(1+extra,8)+modInt));
        }
      }
      if (smith) {
        const maximum=5+5*level, hp=data.defenderHP??maximum;
        if (action==='defenderHP' && entered('defenderHP')!=='') data.defenderHP=Math.min(maximum,Math.max(0,Number(entered('defenderHP'))));
        if (hp>0 && action==='mendDefender') data.defenderHP=Math.min(maximum,hp+roll(2,6));
        if (hp>0 && action==='repairDefender' && spend('repairDefender',3)) data.defenderHP=Math.min(maximum,hp+Math.max(0,roll(2,8)+modInt));
        if (hp>0 && action==='strikeDefender') toast(ui('Ataque','Attack')+' '+(die(20)+pb()+modInt)+' · Force: '+Math.max(0,die(8)+2+modInt));
        if (hp===0 && action==='reviveDefender' && levelSpell(x,selected('slot'))) data.defenderHP=maximum;
      }
      if (cartographer && action==='map' && data.rested && data.atlas.length<Math.max(2,1+modInt)) {
        const name=entered('map')?.trim().slice(0,80);
        if (name && !data.atlas.includes(name)) data.atlas.push(name);
      }
      if (cartographer && level>=15 && action==='haven' && data.atlas.includes(selected('haven'))) {
        data.atlas=data.atlas.filter(name=>name!==selected('haven'));
        toast(ui('PV restaurados','HP restored')+' '+level*2);
      }
      if (armorer && action==='armor' && (!data.armor || data.modelChange)) {
        data.armor=selected('armor');
        data.modelChange=false;
      }
      if (['flash','restoration','faerie','jolt'].includes(action)) spend(action,int);
      if (['cauldron','path'].includes(action)) spend(action,1);
      data.attuned=data.attuned.filter(name=>data.replicas.includes(name));
      data.charges=Object.fromEntries(Object.entries(data.charges).filter(([name])=>data.replicas.includes(name)));
      syncArtificerInventory(x);
      save();
      openWorkbench();
    };
  }
  const longRest = rest;
  rest = function () {
    const x=c();
    if (levelOf(x)) {
      const data=state(x);
      data.used={};
      data.gear=[];
      data.replications=0;
      data.armorReplication=false;
      data.modelChange=true;
      delete data.drainedRank;
      data.rested=true;
      data.atlas=[];
      data.cannons=[];
      data.defenderHP=undefined;
      const level=levelOf(x);
      const subclass=x.bookChoices?.subclasses?.[cls];
      data.elixirs=subclass==='subclass-artificer-alchemist'
        ? Array.from({length:2+Number(level>=5)+Number(level>=9)+Number(level>=15)},()=>
          ['Healing','Swiftness','Resilience','Boldness','Flight','Choose effect'][die(6)-1]) : [];
      syncArtificerInventory(x);

    }
    return longRest.apply(this,arguments);
  };
  const recover = shortRest;
  shortRest = function () {
    const x=c(), level=levelOf(x);
    if (level && x.bookChoices?.subclasses?.[cls]==='subclass-artificer-armorer') state(x).modelChange=true;
    if (level>=14) {
      const data=state(x);
      data.used.flash=level>=20 && data.attuned?.length ? 0 : Math.max(0,(data.used.flash||0)-1);
    }
    return recover.apply(this,arguments);
  };

  const showFeature = openCharacterFeature47;
  openCharacterFeature47 = function (index) {
    const feature=progressionRows47()[index];
    const result=showFeature(index);
    if (feature?.cls===cls) {
      const button=document.createElement('button');
      button.type='button';
      button.textContent=text554('Oficina do Artífice','Artificer’s workshop');
      button.onclick=openWorkbench;
      document.getElementById('play-body')?.append(button);
    }
    return result;
  };
}

function initializeCodex606() {
  const art = 'Artífice';
  hapticsEnabled562 = () => SETTINGS48.haptics562 === true;

  const settings = openSettings48;
  openSettings48 = function () {
    const result = settings.apply(this, arguments);
    const status = document.getElementById('update-status595');
    const panel = status?.closest('fieldset');
    if (panel) {
      panel.classList.add('software-updates606');
      const title = text554('Atualizações de software','Software Updates');
      const group = panel.closest('details');
      const legend = panel.querySelector('legend');
      if (group) {
        group.classList.add('software-updates-group606');
        group.querySelector(':scope > summary').textContent = title;
        legend.hidden = true;
      } else legend.textContent = title;
      const actions = document.createElement('div');
      actions.className = 'software-update-actions606';
      actions.append(panel.querySelector('#check-update595'),panel.querySelector('#rollback-update595'));
      panel.append(actions);
    }
    if (c()) {
      const summary = document.createElement('button');
      summary.type = 'button';
      summary.textContent = text554('Sumário de Magias','Spell Summary');
      summary.onclick = openSpellSummary613;
      document.getElementById('play-body').prepend(summary);
    }
    const version = document.querySelector('.release-version569');
    if (version) version.textContent = text554('Versão','Version')+' '+window.CODICE_APP_VERSION595;
    return result;
  };

  const seaId = 'species-sea-elf';
  const bookName = libName537;
  libName537 = e => e?.id === seaId ? text554('Elfo do Mar','Sea Elf') : bookName(e);
  const translate = phrase550;
  phrase550 = function (text, en = true) {
    const source = en
      ? String(text).replace(/\b(?:Elfo|Elf) do Mar\b/gi,'Sea Elf') : text;
    return translate(source,en);
  };

  const key = id => 'class451:'+art+':'+id;
  const subclassSpells = (character, level) => {
    const subclass = PROGRESSION47[art].subclasses[character.bookChoices?.subclasses?.[art]];
    return new Set(Object.entries(subclass?.spells || {}).flatMap(([n,ids]) => Number(n)<=level ? ids : []));
  };
  const rebuild = rebuildSpells554;
  rebuildSpells554 = function () {
    const x=c();
    const row=x.classes.find(item=>item.name===art);
    const pool=x.creator554?.spells?.[art];
    if (row && pool) {
      const free=subclassSpells(x,row.level);
      for (const [id,record] of Object.entries(pool)) {
        if (free.has(id)) record.prepared=false;
      }
    }
    return rebuild.apply(this,arguments);
  };
  const list = row => wentries('Magias').filter(e => e.level>0 && e.level<=classMax451(row) && e.classes?.includes(art));
  const previousEntries = spellEntries;
  spellEntries = function (x = c()) {
    const rows = previousEntries(x);
    const artificer = x?.classes?.find(row => row.name === art);
    if (!artificer) return rows;
    const existing = new Set(rows.filter(e => e.class451===art).map(e => e.id));
    const always = subclassSpells(x,artificer.level);
    for (const e of list(artificer)) {
      if (!existing.has(e.id)) rows.push({...e,key:key(e.id),class451:art,canPrepare451:true,
        always:always.has(e.id),learnedOrigin451:always.has(e.id)?'subclass':undefined,source:art,attr:3});
    }
    return rows;
  };

  const candidates = batchCandidates564;
  batchCandidates564 = function (cls) {
    const spells = candidates(cls);
    return cls === art ? spells.filter(e => e.level === 0) : spells;
  };
  const openBatch = openSpellBatch564;
  openSpellBatch564 = function (cls) {
    const result = openBatch(cls);
    if (cls === art) {
      document.getElementById('play-title').textContent = text554('Selecionar truques','Select cantrips');
      const dialog = document.getElementById('play-dialog');
      const level = dialog.querySelector('#batch-level564');
      if (level) level.closest('label').hidden = true;
      const intro = dialog.querySelector('.spell-batch564 > p');
      if (intro) intro.textContent = text554('Escolha os truques que o Artífice conhece.','Choose the cantrips your Artificer knows.');
    }
    return result;
  };
  const filterBatch = filterSpellBatch564;
  filterSpellBatch564 = function () {
    const result = filterBatch();
    if (spellBatch564?.cls === art) {
      const counter = document.getElementById('batch-count564');
      if (counter) counter.textContent = spellBatch564.selected.size+' / '+batchRemaining564(true)+' '+text554('truques selecionados','cantrips selected');
    }
    return result;
  };

  const editor = spellEditor554;
  spellEditor554 = function () {
    const row = c().classes.find(item => item.name===art);
    if (!row) return editor();
    const box = document.createElement('div');
    box.innerHTML = editor();
    const article = Array.from(box.querySelectorAll('.creator-class554')).find(card =>
      card.querySelector('.batch-open564')?.getAttribute('onclick')?.includes(JSON.stringify(art)));
    if (!article) return box.innerHTML;

    const rows = spellEntries().filter(e=>e.class451===art);
    const prepared = rows.filter(e=>e.level>0 && !e.always && isPrepared451(e)).length;
    const limit = preparationLimit453(row);
    const learned = playState().learnedSpells451[art] || [];
    const cantrips = rows.filter(e=>!e.level && (e.always || learned.includes(e.id)));
    const cantripCount = cantrips.filter(e=>!e.always).length;
    const cantripLimit = cantripCount451(art,row.level);
    const label = e => esc(spellName558(e));
    const alwaysLabel = text554('Sempre preparada','Always prepared');
    const cantripSelection = cantrips.map(e=>'<li><span>'+label(e)+'</span>'+
      (e.always ? '<small>'+text554('Concedido pela classe','Granted by class')+'</small>' :
        '<button type="button" onclick="'+esc('setSpell554('+JSON.stringify(art)+','+JSON.stringify(e.id)+',"remove")')+'">'+text554('Remover','Remove')+'</button>')+'</li>').join('');
    const groups = [];
    for (let level=1; level<=classMax451(row); level++) {
      const spells=rows.filter(e=>e.level===level).sort(spellCompare558);
      if (!spells.length) continue;
      groups.push('<fieldset class="artificer-spell-level606"><legend>'+text554('Círculo ','Level ')+level+'</legend>'+
        spells.map(e=>{
          const checked = isPrepared451(e);
          const disabled = e.always || (!checked && prepared>=limit);
          return '<label class="artificer-prep-choice606"><input type="checkbox" data-artificer-prep606="'+esc(e.id)+'" '+
            (checked?'checked ':'')+(disabled?'disabled ':'')+'onchange="setArtificerPrepared606(this)"><span>'+label(e)+
            (e.always?' <small>'+alwaysLabel+'</small>':'')+'</span></label>';
        }).join('')+'</fieldset>');
    }
    article.innerHTML = '<h4>'+esc(classLabel548(art))+' '+row.level+'</h4>'+
      '<p>'+text554('Truques escolhidos','Chosen cantrips')+' '+cantripCount+' / '+cantripLimit+'</p>'+
      (cantripCount<cantripLimit ? '<button class="batch-open564" type="button" onclick="openSpellBatch564(\'Artífice\')">'+text554('Selecionar truques','Select cantrips')+'</button>':'')+
      '<ul class="creator-spell-list554">'+cantripSelection+'</ul>'+
      '<h4>'+text554('Magias preparadas','Prepared spells')+' · '+prepared+' / '+limit+'</h4>'+
      '<p>'+text554('As magias dos círculos disponíveis já estão na ficha. Marque quais deseja preparar.','Spells of the available levels are already on your sheet. Select which ones to prepare.')+'</p>'+
      groups.join('');
    return box.innerHTML;
  };

  window.setArtificerPrepared606 = function (input) {
    const row = c()?.classes?.find(r => r.name===art);
    const e = row && spellEntries().find(v => v.class451===art && v.id===input.dataset.artificerPrep606);
    if (!e?.level || e.always) return;
    if (input.checked && !isPrepared451(e) && preparedClassCount519(art)>=preparationLimit453(row)) {
      input.checked=false;
      return;
    }
    const pool = ensureCreator554().spells[art] ||= {};
    const minimum = Array.from({length:row.level},(_,i)=>i+1).find(level => classMax451({...row,level})>=e.level);
    if (!minimum) return;
    pool[e.id] = {...pool[e.id],at:minimum,removed:false,prepared:input.checked};
    const scroll = document.getElementById('wizard-body').scrollTop;
    changedCreator554();
    const body = document.getElementById('wizard-body');
    body.scrollTop = scroll;
    Array.from(body.querySelectorAll('[data-artificer-prep606]')).find(field=>field.dataset.artificerPrep606===e.id)?.focus({preventScroll:true});
  };
}

function initializeCodex607() {
  const ordered = orderedFeatures566;
  orderedFeatures566 = function () {
    const items = ordered();
    const background = items.find(item => item.row.type === 'background');
    const origin = items.find(item => item.row.grant?.originRole554 === 'background') ||
      items.find(item => item.row.type === 'feat' && item.row.grant?.originRole554 !== 'species' && source57(item.row) === 'Antecedente');
    if (!background || !origin) return items;
    const reordered = items.filter(item => item !== origin);
    reordered.splice(reordered.indexOf(background) + 1, 0, origin);
    return reordered;
  };

  const previousText = featureText47;
  featureText47 = function (feature) {
    if (feature?.cls === 'Artífice' && feature.text) {
      const translated = FEATURE_PT435[feature.id];
      return (SETTINGS48.language === 'en' ? translated?.source : translated?.text) || feature.text;
    }
    return previousText(feature);
  };

  // Legacy sheet decoration runs after the spell panel has been inserted.
  if (typeof decorate519 === 'function') {
    const decorateStats = decorate519;
    decorate519 = function () {
      const result = decorateStats.apply(this, arguments);
      document.querySelectorAll('.spell-summary-grid429 > .preparation-summary453 svg')
        .forEach(icon => icon.remove());
      return result;
    };
  }

  const previousMagic = magic;
  magic = function () {
    const box = document.createElement('div');
    box.innerHTML = previousMagic();
    const prepared = box.querySelector('.spell-summary-grid429 > .preparation-summary453');
    if (prepared) {
      prepared.classList.add('spell-stat510','spell-stat-prepared607','preparation-art519');
      prepared.querySelectorAll('svg').forEach(icon => icon.remove());
    }
    const entries = new Map(spellEntries().map(spell => [spell.key, spell]));
    for (const row of box.querySelectorAll('[data-spell-key431]')) {
      const spell = entries.get(row.dataset.spellKey431);
      if (!spell?.level || !spell.canPrepare451 || spell.always) continue;
      row.dataset.holdPrepare541 = 'true';
      row.classList.toggle('prepared541', isPrepared451(spell));
      const button = row.querySelector('.spell-name429');
      button?.setAttribute('aria-keyshortcuts', 'Shift+Enter');
      button?.setAttribute('aria-description', text554(
        'Segure para alternar a preparação. No teclado, use Shift+Enter.',
        'Hold to toggle preparation. On the keyboard, use Shift+Enter.'
      ));
    }
    return box.innerHTML;
  };

  const decorateLists = decorateLists589;
  decorateLists589 = function () {
    const result = decorateLists.apply(this, arguments);
    const rows = document.querySelectorAll('#view [data-spell-key431]');
    if (!c() || !rows.length) return result;
    const eligible = new Set(spellEntries().filter(spell => spell.level && spell.canPrepare451 && !spell.always)
      .map(spell => spell.key));
    // On eligible spells, reserve the existing long-press gesture for preparation instead of dragging.
    for (const row of rows) {
      if (!eligible.has(row.dataset.spellKey431)) continue;
      delete row.dataset.listDrag589;
      row.dataset.holdPrepare541 = 'true';
    }
    return result;
  };

  const previousPrepare = prepareSpell451;
  prepareSpell451 = function (key, checked) {
    const x = c();
    const before = Boolean(x?.play?.spellPrepared?.[key]);
    const result = previousPrepare.apply(this, arguments);
    const after = Boolean(x?.play?.spellPrepared?.[key]);
    if (!x?.creator554 || before === after) return result;
    const spell = spellEntries(x).find(item => item.key === key);
    const row = x.classes.find(item => item.name === spell?.class451);
    if (!row || !spell?.canPrepare451 || !spell.level || spell.always) return result;
    const pool = x.creator554.spells[row.name] ||= {};
    const minimum = Array.from({length:row.level}, (_,i) => i+1)
      .find(level => classMax451({...row,level}) >= spell.level);
    pool[spell.id] = {...pool[spell.id],at:pool[spell.id]?.at || minimum || row.level,prepared:after,removed:false};
    save();
    return result;
  };

  const portentInfo = x => {
    const wizard = x?.classes?.find(row => row.name === 'Mago');
    if (!wizard || wizard.level < 3) return null;
    const selected = x.bookChoices?.subclasses?.Mago;
    const diviner = selected ? String(selected) === '584'
      : /\b(diviner|divination|adivinhação|adivinhador)\b/iu.test(x.subclass || '');
    if (!diviner) return null;
    return {count: wizard.level >= 14 ? 3 : 2};
  };
  const resources = resourceRows;
  function orderedResources616() {
    const character = c();
    const rows = resources();
    if (!character || !rows.length) return rows;
    const spells = new Map(spellEntries(character).map(spell => [spell.key, spell]));
    const grants = liveFeatGrants47();
    const history = [...(character.play?.levelHistory || []), character];
    const groups = new Map();
    for (const row of rows) {
      const spell = spells.get(row.spellKey453);
      const grant = grants.find(g => (g.uid && spell?.key.startsWith('feat:' + g.uid + ':')) ||
        (g.featId && (row.feat538 === g.featId || spell?.key.startsWith('feat538:' + g.featId + ':'))));
      const level = grant?.level || resourceLevel519(row, resourceOrigin517(row), spell);
      const owner = grant?.cls || character.classes.find(cls => cls.name === spell?.class451 ||
        row.key.startsWith(cls.name + ':') || row.source?.split(' · ')[0] === cls.name)?.name;
      const acquired = history.find(sheet => sheet.classes?.some(cls => cls.name === owner && cls.level === level));
      const at = acquired?.classes.reduce((sum, cls) => sum + cls.level, 0) || level;
      const source = grant?.uid || row.feature538?.id || row.feature551?.id || row.source || row.key;
      const key = JSON.stringify([at, source]);
      if (!groups.has(key)) groups.set(key, {at, items:[]});
      groups.get(key).items.push({row, circle:spell?.level ?? -1});
    }
    return [...groups.values()].sort((a,b) => a.at - b.at)
      .flatMap(group => group.items.sort((a,b) => a.circle - b.circle).map(item => item.row));
  }
  resourceRows = function () {
    return orderedResources616().filter(row => row.feature538?.name !== 'Portent');
  };
  const essentials = essentialsView;
  essentialsView = function () {
    const html = essentials.apply(this, arguments);
    const info = portentInfo(c());
    if (!info) return html;
    const box = document.createElement('div');
    box.innerHTML = html;
    const grid = box.querySelector('.essential-resources') || box.querySelector('.essentials-card');
    if (!grid) return html;
    const state = playState().portent607;
    const dice = (state?.dice || []).slice(0,info.count);
    const spent = state?.spent || [];
    const title = text554(info.count===3?'Prodígio Maior':'Prodígio',info.count===3?'Greater Portent':'Portent');
    const art = '<svg viewBox="0 0 36 39" aria-hidden="true"><path d="M18 2 33 10v18l-15 9L3 28V10Zm0 0L8 26h20L18 2Zm0 35L8 26 3 10m15 27 10-11 5-16M3 10l15 3 15-3"/></svg>';
    const exhausted = dice.length > 0 && dice.every((_,i) => spent.includes(i));
    const controls = dice.length && !exhausted ? dice.map((value,index) => {
      const used = spent.includes(index);
      return '<button class="portent-die607" type="button" onclick="usePortent607('+index+')" '+
        'aria-label="'+esc(text554(used?'Resultado usado ':'Usar resultado ',used?'Result used ':'Use result ')+value)+'" '+
        (used?'disabled':'')+'>'+art+'<b>'+value+'</b></button>';
    }).join('') : '<button type="button" class="portent-roll607" onclick="rollPortent607()">'+
      text554('Rolar ','Roll ')+info.count+'d20</button>';
    grid.insertAdjacentHTML('beforeend','<section class="portent-resource607"><h4>'+title+'</h4><div class="portent-results607">'+controls+'</div></section>');
    const order = orderedResources616();
    const index = order.findIndex(row => row.feature538?.name === 'Portent');
    if (index >= 0) {
      const later = order.slice(index+1).map(row => row.key);
      const next = [...grid.querySelectorAll('.resource-row')].find(node => {
        const action = node.querySelector('button[onclick*="spendResource"]')?.getAttribute('onclick') || '';
        return later.some(key => action.includes(JSON.stringify(key)) || action.includes("'"+key+"'"));
      });
      if (next) next.before(grid.querySelector('.portent-resource607'));
    }
    return box.innerHTML;
  };
  window.rollPortent607 = function () {
    const info = portentInfo(c());
    const previous = playState().portent607;
    if (!info || previous?.dice?.slice(0,info.count).some((_,i) => !previous.spent?.includes(i))) return;
    playState().portent607 = {dice:Array.from({length:info.count},()=>playRollDie(20)),spent:[]};
    save();
    render();
  };
  window.usePortent607 = function (index) {
    const info = portentInfo(c());
    const state = info && playState().portent607;
    if (!state?.dice?.[index] || !Number.isInteger(index) || index<0 || index>=info.count || state.spent.includes(index)) return;
    state.spent.push(index);
    save();
    render();
  };
  const longRest = rest;
  rest = function () {
    if (c()?.play?.portent607) delete c().play.portent607;
    return longRest.apply(this,arguments);
  };

  if (c()) render();
}

function initializeCodex610() {
  const previousWizardRender = wrender;
  wrender = function () {
    const result = previousWizardRender.apply(this, arguments);
    if (wizardIndex !== 7 || pendingNew440 || !c()) return result;
    const root = document.getElementById('wizard-body');
    if (root.querySelector('#review-portrait619')) return result;
    const label = document.createElement('label');
    label.id = 'review-portrait619';
    label.textContent = text554('Enviar imagem do personagem', 'Upload character portrait');
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    const status = document.createElement('small');
    status.setAttribute('role', 'status');
    input.onchange = async event => {
      if (!input.files?.length) return;
      await uploadPortrait(event);
      if (!document.getElementById('crop-dialog').open) {
        status.textContent = document.getElementById('portrait-upload-status').textContent;
        return;
      }
      document.getElementById('crop-dialog').addEventListener('close', () => {
        if (root.isConnected && wizardIndex === 7 && document.getElementById('creation-wizard').open) wrender();
      }, {once:true});
    };
    label.append(input, status);
    if (c().portraitUpload?.data) {
      const preview = document.createElement('img');
      preview.src = c().portraitUpload.data;
      preview.alt = text554('Retrato atual', 'Current portrait');
      preview.width = 72;
      label.append(preview);
    }
    root.append(label);
    return result;
  };
  let levelBatch = null;
  const dialog = document.getElementById('play-dialog');
  const title = task => text554(classLabel548(task.cls)+' Nível '+task.level, 'Level '+task.level+' '+classLabel548(task.cls));
  const candidates = batchCandidates564;
  const remaining = batchRemaining564;
  const commit = commitSpellBatch564;
  const cancel = cancelSpellBatch564;
  const next = nextSpellChoice451;
  const replace = beginSpellReplacement451;
  const openBatch = openSpellBatch564;

  function activeBatch() {
    return levelBatch && levelBatch.character===c()?.id && spellBatch564?.cls===levelBatch.cls &&
      spellBatch564.character===levelBatch.character && spellState451().levelSpellTasks451?.[0]===levelBatch.tasks[0]
      ? levelBatch : null;
  }
  batchCandidates564 = function (cls) {
    const draft=activeBatch();
    if (!draft || draft.cls!==cls) return candidates(cls);
    return [...new Map(draft.tasks.flatMap(task=>spellChoiceOptions451(task).map(e=>[e.id,e]))).values()].sort(spellCompare558);
  };
  batchRemaining564 = function (cantrip) {
    const draft=activeBatch();
    if (!draft) return remaining(cantrip);
    return draft.tasks.filter(task=>Boolean(task.cantrip)===cantrip).reduce((sum,task)=>sum+task.remaining,0);
  };
  cancelSpellBatch564 = function () {
    levelBatch=null;
    return cancel();
  };
  commitSpellBatch564 = function () {
    const draft=activeBatch();
    if (!draft) return commit();
    const chosen=[...spellBatch564.selected], available=new Map(batchCandidates564(draft.cls).map(e=>[e.id,e]));
    if (!chosen.length || chosen.some(id=>!available.has(id))) return;
    const allocations=draft.tasks.map(task=>({task,eligible:new Set(spellChoiceOptions451(task).map(e=>e.id)),ids:[]}));
    for (const id of chosen) {
      const slot=allocations.find(entry=>entry.ids.length<entry.task.remaining && entry.eligible.has(id));
      if (!slot) return;
      slot.ids.push(id);
    }
    for (const {task,ids} of allocations) {
      for (const id of ids) {
        if (task.arcanum) (spellState451().arcanum451[task.cls]??={})[id]=true;
        else learnSpell451(task.cls,id,Boolean(task.school));
      }
      task.remaining-=ids.length;
    }
    const state=spellState451();
    state.levelSpellTasks451=state.levelSpellTasks451.filter(task=>!draft.tasks.includes(task)||task.remaining>0);
    levelBatch=null;
    spellBatch564=null;
    save();
    render();
    nextSpellChoice451();
  };
  nextSpellChoice451 = function () {
    const queue=spellState451().levelSpellTasks451 || [];
    const task=queue[0];
    if (!task) {
      levelBatch=null;
      spellBatch564=null;
      return next();
    }
    if (task.type!=='learn' || !spellChoiceOptions451(task).length) {
      levelBatch=null;
      const result=next();
      if (spellState451().levelSpellTasks451?.[0]!==task) return result;
      document.getElementById('play-title').textContent=title(task);
      const intro=document.querySelector('#play-body > .feature-dialog-ribbon + p');
      if (intro && task.type==='replace' && spellChoiceOptions451(task).length) intro.textContent=task.cantrip
        ? text554('Escolha um novo truque.','Choose a new cantrip.') : text554('Escolha uma nova magia.','Choose a new spell.');
      return result;
    }
    const tasks=[task];
    if (!task.school && !task.arcanum) {
      for (const other of queue.slice(1)) {
        if (other.type!=='learn' || other.cls!==task.cls || other.level!==task.level || other.school || other.arcanum ||
            tasks.some(entry=>Boolean(entry.cantrip)===Boolean(other.cantrip))) break;
        tasks.push(other);
      }
    }
    levelBatch={cls:task.cls,character:c().id,tasks};
    openBatch(task.cls);
    dialog.dataset.spellChoice451='true';
    dialog.dataset.spellCharacter451=c().id;
    document.getElementById('play-title').textContent=title(task);
    const intro=dialog.querySelector('.spell-batch564 > p');
    if (intro) intro.textContent=task.arcanum
      ? text554('Escolha a magia do seu Arcano Místico.','Choose your Mystic Arcanum spell.')
      : task.school ? text554('Selecione as magias da escola indicada.','Select spells from the indicated school.')
      : text554('Selecione as magias e os truques que deseja aprender.','Select the spells and cantrips you want to learn.');
  };
  beginSpellReplacement451 = function () {
    const task=spellState451().levelSpellTasks451?.[0];
    const result=replace();
    if (task && document.getElementById('replace-old451')) document.getElementById('play-title').textContent=title(task);
    return result;
  };
  dialog.addEventListener('close',()=>{
    if (dialog.open || !levelBatch) return;
    levelBatch=null;
    spellBatch564=null;
  });

  const spellSettings=openSpellSettings445;
  openSpellSettings445=function () {
    const result=spellSettings.apply(this,arguments);
    document.getElementById('spell-separate548')?.closest('label')?.remove();
    const button = document.createElement('button');
    button.textContent = text554('Sumário de Magias','Spell Summary');
    button.onclick = openSpellSummary613;
    const body = document.getElementById('play-body');
    body.prepend(button);
    if (c()?.classes.some(row => row.name === 'Mago')) {
      const copy = document.createElement('button');
      copy.textContent = text554('Copiar para o grimório','Copy to spellbook');
      copy.onclick = openWizardCopy617;
      button.after(copy);
    }
    return result;
  };
  const spellsView=magic;
  magic=function () {
    if (c()?.classes?.length<2) return spellsView();
    const state=playState(), separate=state.separate548;
    state.separate548=false;
    try { return spellsView(); }
    finally { if (separate===undefined) delete state.separate548; else state.separate548=separate; }
  };

  const previousFilter = filterSpell540;
  filterSpell540 = function (spell) {
    if (!previousFilter(spell)) return false;
    return !spellFilters540().preparedOrRitual || isPrepared451(spell) ||
      (spell.class451 === 'Mago' && ritual580(spell));
  };
  const previousFiltersDialog = openSpellFilters540;
  openSpellFilters540 = function () {
    previousFiltersDialog();
    const only = document.querySelector('#play-body input[onchange*="prepared"]');
    if (!only) return;
    const label = only.closest('label');
    const other = label.cloneNode(true);
    const input = other.querySelector('input');
    input.removeAttribute('onchange');
    input.checked = Boolean(spellFilters540().preparedOrRitual);
    other.querySelector('span').textContent = text554(
      'Magias preparadas e magias de Ritual no Grimório adquiridas pela classe Mago',
      'Prepared spells and Wizard spellbook rituals');
    function change(rituals, prepared) {
      playState().spellFilters540 = {...spellFilters540(), preparedOrRitual: rituals, prepared};
      only.checked = prepared;
      input.checked = rituals;
      save();
      render();
    }
    only.onchange = () => change(false, only.checked);
    input.onchange = () => change(input.checked, false);
    label.after(other);
  };
  togglePreparation541 = function (key) {
    const spell = spellEntries(c()).find(item => item.key === key);
    if (!spell?.level || !spell.canPrepare451 || spell.always) return;
    const before = isPrepared451(spell);
    prepareSpell451(key, !before);
    if (isPrepared451(spell) === before) return;
    toast(spellTitle445(spell) + (before ? text554(' não está mais preparada.', ' is no longer prepared.') :
      text554(' preparada.', ' prepared.')));
    if (typeof hpTouchFeedback === 'function') hpTouchFeedback();
  };

  const orderedFeatures = orderedFeatures566;
  orderedFeatures566 = function () {
    const items = orderedFeatures();
    const classes = c()?.classes || [];

    const order = new Map(classes.map(({name}, index) => [name, index]));
    const classItems = items.filter(item => order.has(item.row.cls) && !item.row.grant?.origin);
    if (classes.length > 1) classItems.sort((a, b) => order.get(a.row.cls) - order.get(b.row.cls) ||
      (a.row.level ?? Infinity) - (b.row.level ?? Infinity));
    for (const header of classItems.filter(item => item.row.type === 'subclass')) {
      const first = classItems.findIndex(item => item.row.cls === header.row.cls &&
        item.row.subId && item.row.subId === header.row.subId);
      const current = classItems.indexOf(header);
      if (first >= 0 && first < current) {
        classItems.splice(current, 1);
        classItems.splice(first, 0, header);
      }
    }
    let index = 0;
    return items.map(item => order.has(item.row.cls) && !item.row.grant?.origin ? classItems[index++] : item);
  };

  const paint = paintSort590;
  paintSort590 = function () {
    const x = c();
    if (!x) return;
    const result = paint();

    const entries = new Map(spellEntries(x).map(spell => [spell.key, spell]));
    const order = new Map(x.classes.map(({name}, index) => [name, index]));
    const ritualGroup = 2 + order.size;
    function group(spell) {
      if (!spell) return Infinity;
      const origin = alwaysOrigin543(spell, x);
      if (origin === 'species') return 0;
      if (origin === 'feat' || origin === 'background') return 1;
      const index = order.get(spell.class451);
      if (index === undefined) return Infinity;
      if (spell.always || !spell.level || isPrepared451(spell)) return 2 + index;
      if (spell.class451 === 'Mago' && ritual580(spell)) return ritualGroup;
      return ritualGroup + 1 + index;
    }
    for (const body of document.querySelectorAll('#view .class-table451 tbody,#view .spell-table431 tbody')) {
      const rows = [...body.querySelectorAll(':scope > [data-spell-key431]')].map(row => ({
        row, group: group(entries.get(row.dataset.spellKey431)),
        subclass: entries.has(row.dataset.spellKey431) && alwaysOrigin543(entries.get(row.dataset.spellKey431), x) === 'subclass',
      }));
      rows.sort((a, b) => a.group - b.group || Number(b.subclass) - Number(a.subclass));
      let previous;
      for (const {row, group} of rows) {
        row.toggleAttribute('data-spell-ritual611', group === ritualGroup);
        row.toggleAttribute('data-spell-class-line610', !row.hidden &&
          previous >= 2 && group < ritualGroup && previous !== group);
        if (!row.hidden) previous = group;
        body.append(row);
      }
    }
    return result;
  };
  if (c()) paintSort590();
}

function wizardCopyOptions617(character) {
  const wizard = character.classes.find(row => row.name === 'Mago');
  if (!wizard) return [];
  const known = new Set(spellEntries(character).filter(e => e.class451 === 'Mago').map(wizardSpellIdentity454));
  const max = classMax451(wizard);
  return wentries('Magias').filter(e => e.level > 0 && e.level <= max &&
    e.classes?.includes('Mago') && !known.has(wizardSpellIdentity454(e))).sort(spellCompare558);
}

function openWizardCopy617() {
  const owner = c();
  const options = wizardCopyOptions617(owner);
  const title = text554('Copiar para o grimório','Copy to spellbook');
  openPlayDialog(title, '');
  const body = document.getElementById('play-body');
  if (!options.length) {
    body.textContent = text554('Todas as magias disponíveis já estão no grimório.', 'All available spells are already in the spellbook.');
    return;
  }
  const form = document.createElement('form');
  const select = document.createElement('select');
  select.setAttribute('aria-label', text554('Magia de Mago','Wizard spell'));
  for (const e of options) select.add(new Option(e.level + ' · ' + spellTitle445(e), e.id));
  const copy = document.createElement('button');
  copy.type = 'submit';
  copy.textContent = title;
  form.append(select, copy);
  body.append(form);
  form.onsubmit = event => {
    event.preventDefault();
    if (c() !== owner) return;
    const spell = wizardCopyOptions617(owner).find(e => String(e.id) === select.value);
    if (!spell) return;
    playState().spellPrepared['class451:Mago:' + spell.id] = false;
    learnSpell451('Mago', spell.id);
    save();
    render();
    openWizardCopy617();
    toast(text554('Magia copiada para o grimório.', 'Spell copied to your spellbook.'));
  };
}

function openSpellSummary613() {
  const character = c();
  if (!character) return;
  const classes = character.classes;
  const wizard = classes.some(row => row.name === 'Mago');
  const title = text554('Sumário de Magias', 'Spell Summary');
  const groups = new Map();
  const seen = new Set();
  for (const spell of spellEntries(character)) {
    const prepared = isPrepared451(spell);
    if (!prepared && !(wizard && spell.class451 === 'Mago' && ritual580(spell))) continue;
    const key = JSON.stringify([spell.class451, spell.id || spell.key]);
    if (seen.has(key)) continue;
    seen.add(key);
    if (!groups.has(spell.level)) groups.set(spell.level, []);
    groups.get(spell.level).push({spell, prepared});
  }
  const dialog = document.createElement('dialog');
  dialog.id = 'spell-summary613';
  dialog.setAttribute('aria-label', title);
  function add(parent, tag, value) {
    const el = document.createElement(tag);
    el.textContent = value;
    parent.append(el);
    return el;
  }
  add(dialog, 'h2', character.name + ' · ' + title);
  const multi = classes.length > 1;
  add(dialog, 'p', classes.map((row,i) => (multi ? (i+1)+' · ' : '') +
    classLabel548(row.name)+' '+row.level).join(' / '));
  const table = document.createElement('table');
  table.setAttribute('aria-label', title);
  dialog.append(table);
  const body = table.createTBody();
  const levels = [...groups.keys()].sort((a,b) => a-b);
  function section(cell, level, wide) {
    const ordinal = ['','1st','2nd','3rd'][level] || level+'th';
    add(cell,'h3',level ? text554(level+'º círculo',ordinal+' Level') : text554('Truques','Cantrips'));
    const list = document.createElement('div');
    list.className = wide ? 'summary-wide617' : '';
    cell.append(list);
    const entries = groups.get(level).sort((a,b) => compareSpellNames434(a.spell,b.spell));
    for (const {spell,prepared} of entries) {
      const line = document.createElement('div');
      add(line,prepared ? 'strong' : 'span',spellTitle445(spell));
      if (ritual580(spell)) add(line,'strong',' (R)');
      const index = classes.findIndex(row => row.name === spell.class451);
      if (multi && index >= 0) add(line,'sup',String(index+1));
      list.append(line);
    }
  }
  for (let i=0; i<levels.length; i++) {
    const level = levels[i], next = levels[i+1];
    const pair = level >= 2 && next !== undefined && groups.get(level).length <= 6 && groups.get(next).length <= 6;
    const row = body.insertRow(), cell = row.insertCell();
    cell.colSpan = pair ? 1 : 2;
    section(cell,level,!pair);
    if (pair) section(row.insertCell(),levels[++i],false);
  }
  if (!levels.length) body.insertRow().insertCell().textContent = text554('Nenhuma magia.','No spells.');
  const actions = document.createElement('footer');
  if (typeof window.print === 'function') add(actions,'button',text554('Imprimir','Print')).onclick = () => window.print();
  add(actions,'button',text554('Fechar','Close')).onclick = () => dialog.close();
  dialog.append(actions);
  document.body.append(dialog);
  dialog.showModal();
  function fit() {
    for (let size=15; size>=11; size--) {
      table.style.fontSize = size+'px';
      if (dialog.scrollHeight <= dialog.clientHeight) break;
    }
  }
  fit();
  window.addEventListener('resize',fit);
  dialog.addEventListener('close',() => { window.removeEventListener('resize',fit); dialog.remove(); },{once:true});
}

function initializeCreator620() {
  const indexedBook = getBook;
  getBook = function (id) {
    return id === CUSTOM_BG_ID ? customBackgroundEntry620() : indexedBook(id);
  };

  const english = {
    'Mochila':'Backpack', 'Saco de dormir':'Bedroll', 'Óleo (frasco)':'Oil (flask)',
    'Rações (1 dia)':'Rations (1 day)', 'Corda (50 pés)':'Rope (50 ft.)',
    'Caixa para fogo':'Tinderbox', 'Tocha':'Torch', 'Cantil cheio':'Full Waterskin',
    'Estrepes (saco)':'Caltrops (bag)', 'Pé de cabra':'Crowbar',
    'Esferas de metal (saco)':'Ball Bearings (bag)', 'Sino':'Bell', 'Vela':'Candle',
    'Lanterna coberta':'Hooded Lantern', 'Lanterna foca-facho':'Bullseye Lantern',
    'Roupas de fantasia':'Costume', 'Espelho':'Mirror', 'Livro':'Book', 'Tinta':'Ink',
    'Caneta tinteiro':'Ink Pen', 'Lâmpada':'Lamp', 'Pergaminho (folha)':'Parchment (sheet)',
    'Cobertor':'Blanket', 'Água benta':'Holy Water', 'Túnica':'Robe', 'Baú':'Chest',
    'Roupas finas':'Fine Clothes', 'Estojo de mapa ou pergaminho':'Map or Scroll Case',
    'Papel (folha)':'Paper (sheet)', 'Perfume':'Perfume'
  };
  const packNames = {
    explorer:"Explorer's Pack", dungeon:"Dungeoneer's Pack", burglar:"Burglar's Pack",
    entertainer:"Entertainer's Pack", scholar:"Scholar's Pack", priest:"Priest's Pack",
    diplomat:"Diplomat's Pack"
  };
  for (const [alias, pack] of Object.entries(PACK_ALIASES533)) {
    if (packNames[pack]) toEN550.set(alias, packNames[pack]);
  }
  const previousItemName = startingItemName552;
  startingItemName552 = function (item) {
    if (SETTINGS48.language !== 'en') return previousItemName(item);
    if (english[item.name]) return english[item.name];
    const entry = inventoryCatalog526(item);
    if (entry?.en && normBook(entry.name) === normBook(item.name)) return entry.en;
    return previousItemName(item);
  };
}

// 6.21 — Defense Fighting Style: per-character toggle and automatic feat selection.
function hasDefenseStyle621(character) {
  // Defense is the canonical Fighting Style feat (book ID 445), independent of UI language.
  if ((character.bookChoices?.feats || []).some(id => String(id) === '445')) return true;
  // Older sheets stored this choice directly in the initial creator.
  if (!character.creator554 && /^(defense|defesa|defensivo)$/i.test(character.creationWizard?.extra?.fighting || '')) {
    return (character.classes || []).some(row => row.name === 'Guerreiro' && row.level >= 1 ||
      ['Paladino', 'Patrulheiro'].includes(row.name) && row.level >= 2);
  }
  return false;
}

function syncDefenseStyle621(character) {
  const settings = character.calc;
  const selected = hasDefenseStyle621(character);
  // A newly selected or removed feat changes the toggle; unrelated recalculations
  // preserve an intentional manual change, even after reloading the character.
  if (typeof settings.defenseStyle621 !== 'boolean' || settings.defenseStyleOwned621 !== selected) {
    settings.defenseStyle621 = selected;
    settings.defenseStyleOwned621 = selected;
  }
  return settings.defenseStyle621;
}

function defenseStyleBonus621(character) {
  const enabled = syncDefenseStyle621(character);
  const armorGroup = ARMOR_GROUP54[character.calc.acMode];
  // Manual AC is a final value. Shields alone and unarmored formulas do not qualify.
  return enabled && ['light', 'medium', 'heavy'].includes(armorGroup) ? 1 : 0;
}

function initializeDefense621() {
  const previousRecalc = recalc;
  recalc = function (character) {
    const result = previousRecalc.apply(this, arguments);
    if (defenseStyleBonus621(character)) character.ac += 1;
    return result;
  };

  const previousDefenseBody = defenseBody510;
  defenseBody510 = function () {
    const box = document.createElement('div');
    box.innerHTML = previousDefenseBody.apply(this, arguments);
    const character = c();
    if (!character) return box.innerHTML;
    const label = document.createElement('label');
    label.className = 'defense-style621';
    const toggle = document.createElement('input');
    toggle.type = 'checkbox';
    toggle.id = 'defense-style621';
    if (syncDefenseStyle621(character)) toggle.setAttribute('checked', '');
    toggle.setAttribute('onchange', "calcSet('defenseStyle621',this.checked)");
    label.append(toggle, text554(' Estilo de Luta: Defesa (+1 CA)', ' Defense Fighting Style (+1 AC)'));
    const note = document.createElement('small');
    note.textContent = text554(
      'Aplica-se à CA automática ao usar armadura leve, média ou pesada. A CA manual permanece como valor final.',
      'Applies to calculated AC while wearing light, medium, or heavy armor. Manual AC remains the final value.'
    );
    label.append(note);
    const anchor = box.querySelector('.shield-magic512') ||
      Array.from(box.querySelectorAll('input[type="checkbox"]')).find(input =>
        input.getAttribute('onchange')?.includes("calcSet('shield'"))?.closest('label');
    if (anchor) anchor.after(label);
    else box.append(label);
    return box.innerHTML;
  };
}
