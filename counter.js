/* 방문자 세기 (모든 페이지 공통, GoatCounter)
   - 이 브라우저의 오늘(한국 날짜) 첫 방문일 때만 한 번 셉니다. 첫 화면·실험실·게임·자료실 어디로 들어와도 같아요.
   - GoatCounter는 '인터넷 주소 + 브라우저 종류'가 같으면 같은 사람으로 묶어서, 학교에서 같은 기종을 쓰면
     여러 학생이 한 명으로 세어졌어요. 그래서 브라우저마다 무작위 번호를 붙여 각각 따로 셉니다.
   - 방문은 '이벤트'(visit-날짜-번호)로 기록해서 GoatCounter 페이지 목록이 지저분해지지 않아요.
   - 여러 학생이 한꺼번에 열면 GoatCounter가 잠시 거절할 수 있어서, 조금씩 시간 차를 두고 실패하면 다시 보냅니다. */
(()=>{
  const CODE='dayoung';
  if(!/^[a-z0-9-]{2,50}$/.test(CODE)) return;
  const BASE=`https://${CODE}.goatcounter.com`;
  const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
  const day=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  if(ls.get('pl-gc-day')===day) return;
  let vid=ls.get('pl-vid');
  if(!vid||!/^[a-z0-9]{6,32}$/.test(vid)){
    vid=(crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).slice(2)+Date.now().toString(36)).replace(/[^a-z0-9]/gi,'').toLowerCase().slice(0,12);
    ls.set('pl-vid',vid);
  }
  const url=`${BASE}/count?e=true&p=${encodeURIComponent(`visit-${day}-${vid}`)}&t=${encodeURIComponent('방문 '+day)}`;
  const later=(fn)=>setTimeout(fn,5000+Math.random()*15000);
  const send=(tries)=>{
    if(ls.get('pl-gc-day')===day) return;
    fetch(url,{mode:'cors',cache:'no-store',keepalive:true})
      .then(r=>{ if(r.ok){ ls.set('pl-gc-day',day); window.dispatchEvent(new CustomEvent('pl-counted')); } else if(tries>0) later(()=>send(tries-1)); })
      .catch(()=>{ if(tries>0) later(()=>send(tries-1)); });
  };
  setTimeout(()=>send(3),300+Math.random()*6000);
})();
