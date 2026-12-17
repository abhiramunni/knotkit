const fs=require('fs');
const {JSDOM,VirtualConsole}=require('/home/hatch/workspace/goals/ship-one-helpful-web-app-every-day/hidden_files/qa-modules/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const errors=[];const vc=new VirtualConsole();
vc.on('jsdomError',e=>{const m=e.detail&&e.detail.stack?e.detail.stack.split('\n')[0]:e.message;if(/Could not load|getContext|Not implemented|scrollIntoView/.test(m))return;errors.push(m)});
vc.on('error',e=>errors.push(e&&e.message));
let pass=0,fail=0;const fails=[];
function ok(c,n){if(c)pass++;else{fail++;fails.push(n)}}
const dom=new JSDOM(html,{url:'https://abhiramunni.github.io/knotkit/',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc});
const w=dom.window,d=w.document,$=s=>d.querySelector(s),$$=s=>Array.from(d.querySelectorAll(s));
const click=el=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
const txt=s=>$(s).textContent;
const set=(s,v)=>{$(s).value=v;$(s).dispatchEvent(new w.Event('input',{bubbles:true}));$(s).dispatchEvent(new w.Event('change',{bubbles:true}))};
setTimeout(()=>{click($('#intro'));},100);
setTimeout(()=>{
 try{
  ok(txt('#introTitle')==='KnotKit','intro title');
  ok($('#intro').classList.contains('hide'),'intro tap-to-skip');
  ok($('.heroImg').getAttribute('src')==='knotkit-hero.webp','hero image');
  ok($('.flatImg').getAttribute('src')==='knotkit-flatlay.webp','flatlay image');
  ok($('#coach').classList.contains('show'),'coach shows first visit');
  ok(txt('#coachTitle').indexOf('job')>0,'coach step 1');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('step by step')>0,'coach step 2');
  click($('#coachNext'));ok(txt('#coachTitle').indexOf('strength')>0,'coach step 3');
  click($('#coachNext'));ok(!$('#coach').classList.contains('show'),'coach ends');
  ok($$('#grid .knot').length===12,'12 knot cards');
  ok(txt('#statLearned')==='0 / 12','learned starts zero');
  ok(txt('#statPracticed')==='0','practiced starts zero');
  // Finder: loop -> middle loop -> Alpine Butterfly
  ok($$('[data-job]').length===5,'finder has 5 jobs');
  click($$('[data-job]')[0]);
  ok(txt('#finderBody').indexOf('What will the loop do?')>=0,'finder question 2');
  click($$('[data-opt]')[2]);
  ok($('#finderResult').classList.contains('show'),'finder result shows');
  ok(txt('#finderResult').indexOf('Alpine Butterfly')>=0,'finder picks butterfly');
  click($('#finderAgain'));
  ok($$('[data-job]').length===5,'finder restarts');
  // Finder: adjust -> vehicle load -> Trucker's Hitch, open drawer from result
  click($$('[data-job]')[4]);click($$('[data-opt]')[1]);
  ok(txt('#finderResult').indexOf("Trucker's Hitch")>=0,'finder picks truckers hitch');
  click($('#finderOpen'));
  ok($('#drawer').classList.contains('show'),'drawer opens from finder');
  ok(txt('#drawerName')==="Trucker's Hitch",'drawer knot name');
  ok(txt('#stepNo')==='Step 1 of 4','drawer step 1');
  click($('#stepNext'));ok(txt('#stepNo')==='Step 2 of 4','drawer next step');
  click($('#stepNext'));click($('#stepNext'));
  ok(txt('#stepNext')==='Finish','drawer finish label');
  click($('#stepPrev'));ok(txt('#stepNo')==='Step 3 of 4','drawer back step');
  click($('#learnBtn'));
  ok(txt('#statLearned')==='1 / 12','learned count updates');
  ok(txt('#learnTxt')==='1 of 12 learned','log learned updates');
  click($('#practiceBtn'));click($('#practiceBtn'));
  ok(txt('#statPracticed')==='2','practice count updates');
  click($('#saveBtn'));
  ok(txt('#logSaved')==='1','saved count updates');
  const savedState=JSON.parse(w.localStorage.getItem('knotkit-v1'));
  ok(savedState.learned[0]==='truckers','learned persisted');
  ok(savedState.saved[0]==='truckers','saved persisted');
  ok(savedState.practiced===2,'practice persisted');
  click($('#drawerClose'));
  ok(!$('#drawer').classList.contains('show'),'drawer closes');
  // Filters
  const chip=f=>$$('#filterRow .chip').find(c=>c.getAttribute('data-f')===f);
  click(chip('Loop'));ok($$('#grid .knot').length===3,'loop filter = 3');
  click(chip('Hitch'));ok($$('#grid .knot').length===4,'hitch filter = 4');
  click(chip('Bend'));ok($$('#grid .knot').length===3,'bend filter = 3');
  click(chip('Stopper'));ok($$('#grid .knot').length===2,'stopper filter = 2');
  click(chip('Adjustable'));ok($$('#grid .knot').length===2,'adjustable filter = 2');
  click(chip('All'));ok($$('#grid .knot').length===12,'all filter restores 12');
  set('#search','tarp');ok($$('#grid .knot').length===1,'search tarp = 1: '+$$('#grid .knot').length);
  ok(txt('#grid').indexOf('Taut-Line Hitch')>=0,'search finds taut-line');
  set('#search','join');ok($$('#grid .knot').length===3,'search join = 3: '+$$('#grid .knot').length);
  set('#search','zzzz');ok(txt('#grid').indexOf('No knot matches')>=0,'empty search message');
  set('#search','');ok($$('#grid .knot').length===12,'search cleared');
  // Save toggle from card (Bowline is first)
  click($$('[data-save]')[0]);
  ok(txt('#logSaved')==='2','card save adds');
  click($$('[data-save]')[0]);
  ok(txt('#logSaved')==='1','card save removes');
  // Strength lab hand-checked defaults: polyester 10mm base 2400, bowline 65% -> 1560, safe 312
  ok(txt('#labBase')==='2,400 kg','lab base default: '+txt('#labBase'));
  ok(txt('#labKeep')==='65%','lab keep default');
  ok(txt('#labBreak')==='1,560 kg','lab break default: '+txt('#labBreak'));
  ok(txt('#labSafe')==='312 kg','lab safe default: '+txt('#labSafe'));
  set('#labDia','16');
  ok(txt('#labDiaOut')==='16 mm','lab diameter label');
  ok(txt('#labBase')==='6,144 kg','lab base 16mm: '+txt('#labBase'));
  ok(txt('#labSafe')==='799 kg','lab safe 16mm: '+txt('#labSafe'));
  set('#labRope','manila');set('#labDia','4');
  ok(txt('#labBase')==='144 kg','lab manila 4mm base: '+txt('#labBase'));
  ok(txt('#labSafe')==='19 kg','lab manila safe: '+txt('#labSafe'));
  ok(txt('#labVerdict').indexOf('Light-duty')===0,'lab light verdict');
  set('#labKnot','figure-eight-loop');set('#labRope','polyester');set('#labDia','10');
  ok(txt('#labKeep')==='75%','lab figure-eight keep');
  ok(txt('#labBreak')==='1,800 kg','lab figure-eight break: '+txt('#labBreak'));
  ok(txt('#labSafe')==='360 kg','lab figure-eight safe: '+txt('#labSafe'));
  // Quiz: answer all 8 correctly
  const answers=['taut-line','sheet-bend','figure-eight-stopper','round-turn','alpine-butterfly','truckers','double-fishermans','zeppelin'];
  ok(txt('#quizRound')==='Round 1 of 8','quiz starts round 1');
  answers.forEach((id,i)=>{
    const btn=$$('[data-answer]').find(b=>b.getAttribute('data-answer')===id);
    ok(!!btn,'quiz option present round '+(i+1));
    click(btn);
    ok(txt('#quizFeed').indexOf('Correct.')===0,'quiz correct round '+(i+1));
    click($('#quizNext'));
  });
  ok(txt('#quizScenario').indexOf('You scored 8 of 8')===0,'quiz perfect score: '+txt('#quizScenario'));
  ok(txt('#logBest')==='8 / 8','quiz best saved');
  click($('#quizNext'));
  ok(txt('#quizRound')==='Round 1 of 8','quiz play again resets');
  // Wrong answer path
  const wrong=$$('[data-answer]').find(b=>b.getAttribute('data-answer')!=='taut-line');
  click(wrong);
  ok(txt('#quizFeed').indexOf('Not quite')===0,'quiz wrong feedback');
  ok(txt('#quizStreak')==='0','quiz streak resets');
  // Guides
  ok($$('#guideGrid .guide').length===6,'6 guides');
  click($$('[data-guide]')[0]);
  ok($$('#guideGrid .guide')[0].classList.contains('open'),'guide opens');
  click($$('[data-guide]')[0]);
  ok(!$$('#guideGrid .guide')[0].classList.contains('open'),'guide closes');
  // Copy does not throw
  click($('#copyBtn'));ok(true,'copy button clicked');
  // Erase two-tap
  click($('#eraseBtn'));ok(txt('#eraseBtn').indexOf('Tap again')===0,'erase armed');
  click($('#eraseBtn'));
  ok(txt('#statLearned')==='0 / 12','erase clears learned');
  ok(txt('#statPracticed')==='0','erase clears practice');
  ok(txt('#logSaved')==='0','erase clears saved');
  ok(txt('#logBest')==='0 / 8','erase clears quiz best');
  ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html),'no pictographic emoji');
  ok(html.toLowerCase().indexOf('lorem')<0,'no lorem ipsum');
  ok(errors.length===0,'zero uncaught JS errors: '+errors.join(' | '));
 }catch(e){fail++;fails.push('EXCEPTION: '+e.message+' '+(e.stack||'').split('\n')[1]);}
 console.log('PASS '+pass+' FAIL '+fail);
 fails.forEach(f=>console.log('FAIL: '+f));
 process.exit(fail?1:0);
},900);
