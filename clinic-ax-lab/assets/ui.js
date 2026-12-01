'use strict';
const readiness=document.querySelector('#readiness-form');
if(readiness) readiness.addEventListener('submit',event=>{
  event.preventDefault(); const data=new FormData(readiness);const values={};
  for(const key of ['documented','owner','baseline','review','sensitive','clinical']) values[key]=data.has(key)?data.get(key)==='yes':null;
  const result=ClinicEvaluation.evaluateReadiness(values);const output=document.querySelector('#readiness-result');
  output.querySelector('h2').textContent=result.title;output.querySelector('p').textContent=result.message;output.hidden=false;output.focus();
});
const capacity=document.querySelector('#capacity-form');
if(capacity) capacity.addEventListener('submit',event=>{
  event.preventDefault();const data=new FormData(capacity);const output=document.querySelector('#capacity-result');
  try{const values={};for(const key of ['tasks','before','after','review']){const raw=data.get(key);if(raw===null||raw.trim()==='')throw new Error('모든 숫자를 입력하세요.');values[key]=Number(raw);}const result=ClinicEvaluation.estimateCapacity(values);output.textContent=`가정에 따른 순수 시간 차이: 주 ${result.minutes.toLocaleString('ko-KR')}분 (${result.hours.toLocaleString('ko-KR')}시간). 도입비·운영비·교육시간을 제외한 시나리오이며 실제 성과가 아닙니다.`;}catch(error){output.textContent=error.message;}
});
const download=document.querySelector('#download-brief');
if(download) download.addEventListener('click',()=>{
 const text='병의원 AX 파일럿 준비 메모\n\n업무명:\n현재 처리 절차:\n주간 처리 건수:\n건당 현재 시간:\n자동화 후 처리·검수 시간:\n사용 데이터(공개/합성 우선):\n책임자/검수자:\n성공 기준/중단 기준:\n\n환자 개인정보·진료 기록을 이 파일에 넣지 마세요.\n';
 const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='clinic-ax-pilot-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
