// 밸런스 시뮬레이션: node tools/sim.js
const fs=require('fs'),path=require('path');
const G=new Function(fs.readFileSync(path.join(__dirname,'../js/slot.js'),'utf8')+';return {SlotGame,ALL_SYMBOLS,UPGRADES,PERMANENT_ITEMS,GRID_ITEMS,upgradePrice,SYM,floorBet}')();
const {SlotGame,ALL_SYMBOLS,UPGRADES,PERMANENT_ITEMS,GRID_ITEMS,upgradePrice,SYM,floorBet}=G;
function rtp(setup,N=60000){
  const g=new SlotGame();setup(g);g._rebuildPool();let win=0,hit=0;
  for(let i=0;i<N;i++){g.balance=1e6;g.freeSpin=false;g.floorSpins=5;g.bet=100;g.spin();const t=g.resolve().total;win+=t;if(t)hit++;}
  return (win/N).toFixed(1)+'% / 당첨 '+(hit/N*100).toFixed(0)+'%';
}
const all=g=>ALL_SYMBOLS.forEach(s=>g.unlockedSymIds.add(s.id));

// 적당히 하는 사람: 남은 목표에 맞춰 베팅하고, 여유 있으면 산다
function run(meta,hero,cap=400){
  const g=new SlotGame();g.meta=meta;g._startBonus();if(hero)g.setHero(hero);
  const pick=()=>{const c=g.getMilestoneChoices();g.choosePerk(c[Math.floor(Math.random()*c.length)].id);};
  if(g.pendingMilestone) pick();
  let est=1;
  while(!g.broke&&g.floor<cap){
    const need=(g.target-g.floorWin)/Math.max(1,g.spinsLeft)/est,o=g.betOptions();
    g.bet=o.find(b=>b>=need&&b<=Math.max(o[0],g.balance/6))||o.filter(b=>b<=Math.max(o[0],g.balance/8)).pop();
    if(g.skillReady&&g.floorWin<g.target*.7)g.useSkill();
    g.spin();const t=g.resolve();est=est*.96+.04*t.total/t.bet;
    if(g.floorState==='clear'){ g.nextFloor();pick();
      const keep=floorBet(g.floor)*25; let again=true,k=0;
      while(again&&k++<60){ again=false;
        for(const p of PERMANENT_ITEMS)if(g.balance-p.price>keep&&g.unlockSymbol(p.id))again=true;
        for(const u of UPGRADES)if(g.balance-upgradePrice(u,g.upgradeLevels[u.id]||0)>keep&&g.buyUpgrade(u.id))again=true;
        if(!g.bingoPurchased&&g.balance-1800>keep&&g.buyBingo('bingo_basic'))again=true;
        const ids=[...g.unlockedSymIds].filter(i=>!SYM[i].special).sort((a,b)=>g.symPrice(a)-g.symPrice(b));
        if(ids.length&&g.balance-g.symPrice(ids[0])>keep&&g.levelSym(ids[0]))again=true; }
    } else if(g.floorState==='fail') break;
  }
  return {f:g.floor,s:g.runSpins,rw:g.runReward(),b:g.broke?1:0,max:g.runMax};
}
for(const hero of ['rose','luna','mint']) for(const [name,meta] of [['첫 판',{}],['3판쯤',{m_luck:4,m_start:2}],['20판쯤',{m_start:8,m_luck:15,m_bell:1,m_wild:1,m_perk:1}],['끝까지 키움',{m_start:30,m_luck:120,m_bell:1,m_wild:1,m_perk:1}]]){
  const r=Array.from({length:240},()=>run(meta,hero)),q=(k,p)=>r.map(x=>x[k]).sort((a,b)=>a-b)[Math.floor(p*240)];
  console.log(hero,name,'도달 층 10/50/90%',q('f',.1),q('f',.5),q('f',.9),'| 스핀',q('s',.5),'| 파산',r.reduce((a,x)=>a+x.b,0)/2.4+'%','| 별조각',q('rw',.5),'| 최고코인',q('max',.5).toExponential(1));
}
