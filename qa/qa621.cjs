const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const sources = ['project/android-codice/assets','web-source/dist'];
for (const root of sources) {
  const text = fs.readFileSync(root+'/rules.js','utf8');
  const module = text.slice(text.indexOf('// 6.21 — Defense Fighting Style'));
  assert(module.startsWith('// 6.21'));
  assert(fs.readFileSync(root+'/index.html','utf8').includes('initializeDefense621();finishEquipmentStartup614()'));
  // Minimal DOM implementation to verify the generated label, attributes and placement.
  class Element {
    constructor(tag) { this.tag=tag; this.children=[]; this.attrs={}; this.textContent=''; }
    set innerHTML(value) { this.html=value; this.anchor=new Element('label'); this.anchor.after=(child)=>this.children.push(child); }
    get innerHTML() { return this.html || ''; }
    append(...children) { this.children.push(...children); }
    setAttribute(k,v) { this.attrs[k]=v; }
    querySelector(s) { return s==='.shield-magic512'?this.anchor:null; }
    querySelectorAll() { return []; }
  }
  const made=[];
  let current;
  const sandbox = {
    ARMOR_GROUP54:{padded:'light',leather:'light',studded:'light',hide:'medium',chainshirt:'medium',scale:'medium',breastplate:'medium',halfplate:'medium',ring:'heavy',chain:'heavy',splint:'heavy',plate:'heavy',shield:'shield'},
    recalc(x){if(x.calc.acMode!=='manual')x.ac=({plate:18,padded:11,breastplate:14,none:10,monk:12,tortle:17,shield:10})[x.calc.acMode]+(x.calc.shield?2:0)+Number(x.calc.acBonus||0);},
    defenseBody510(){return '<label class="shield-magic512"></label>';},
    c:()=>current,
    text554:(pt,en)=>en,
    document:{createElement(tag){const el=new Element(tag);made.push(el);return el;}}
  };
  vm.createContext(sandbox);
  vm.runInContext(module+'\ninitializeDefense621();',sandbox);
  const x={classes:[{name:'Guerreiro',level:1}],bookChoices:{feats:[]},calc:{acMode:'plate',acBonus:0,shield:false},ac:18};
  current=x;
  sandbox.recalc(x);
  assert.equal(x.ac,18);
  assert.equal(x.calc.defenseStyle621,false);
  x.bookChoices.feats=['445']; sandbox.recalc(x);
  assert.equal(x.ac,19); assert.equal(x.calc.defenseStyle621,true);
  sandbox.recalc(x); assert.equal(x.ac,19,'No cumulative AC bonus');
  x.calc.shield=true; x.calc.acBonus=2; sandbox.recalc(x); assert.equal(x.ac,23);
  x.calc.defenseStyle621=false; sandbox.recalc(x); assert.equal(x.ac,22);
  const reload=JSON.parse(JSON.stringify(x)); sandbox.recalc(reload);
  assert.equal(reload.calc.defenseStyle621,false);
  assert.equal(reload.ac,22);
  x.bookChoices.feats=[]; sandbox.recalc(x);
  x.bookChoices.feats=['445']; sandbox.recalc(x);
  assert.equal(x.ac,23,'New selection re-enables toggle');
  for (const mode of ['padded','breastplate']) {
    x.calc.acMode=mode; sandbox.recalc(x); assert.equal(x.ac,(mode==='padded'?11:14)+2+2+1);
  }
  for (const mode of ['none','monk','tortle','shield']) {
    x.calc.acMode=mode; sandbox.recalc(x); assert.equal(x.ac,({none:10,monk:12,tortle:17,shield:10})[mode]+4);
    assert.equal(x.calc.defenseStyle621,true);
  }
  x.calc.acMode='manual'; x.ac=25; sandbox.recalc(x); assert.equal(x.ac,25);
  sandbox.recalc(x); assert.equal(x.ac,25);
  x.ac='25'; sandbox.recalc(x); assert.equal(x.ac,'25','Manual AC is untouched');
  x.calc.acMode='plate'; x.bookChoices.feats=['445']; sandbox.recalc(x);
  sandbox.defenseBody510();
  const input=made.find(el=>el.tag==='input');
  assert.equal(input.id,'defense-style621'); assert.equal(input.attrs.checked,'');
  assert.equal(input.attrs.onchange,"calcSet('defenseStyle621',this.checked)");
  assert(made.find(el=>el.tag==='label').children.includes(' Defense Fighting Style (+1 AC)'));
  x.bookChoices.feats=[]; sandbox.recalc(x); assert.equal(x.calc.defenseStyle621,false);
  x.calc.defenseStyle621=true; sandbox.recalc(x); assert.equal(x.ac,23,'Manual activation without recorded feat');
  const legacy={classes:[{name:'Guerreiro',level:1}],creationWizard:{extra:{fighting:'Defesa'}},bookChoices:{feats:[]},calc:{acMode:'plate',shield:false}};
  sandbox.recalc(legacy); assert.equal(legacy.ac,19); assert.equal(legacy.calc.defenseStyle621,true);
  legacy.creator554={}; sandbox.recalc(legacy); assert.equal(legacy.ac,18,'Modern creator must not read stale legacy choice');
  console.log(root+': Defense ownership, toggle, persistence, armor, manual AC, and markup passed');
}
