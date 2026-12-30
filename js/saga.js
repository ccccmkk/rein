// 30, 60, 100, 150층에 서 있는 사람 보스의 그림
const SAGA=(()=>{
  const HI_={h_gate:0,h_rec:1,h_me:2,h_deal:3,h_rein:4},past=()=>game.lr&&LOOKS.find(l=>l.id===game.lr.l),face=id=>`<i class="hb" style="--h:${HI_[id]}"></i>`;
  const foe=()=>{ const id=game.monster[0]; if(id==='h_me'&&past()) return `<span class="shade">${heroArt(game.lr.l,0,game.lr.w??-1)}</span>`; return HI_[id]===undefined?'':face(id); };
  return {foe,face};
})();
