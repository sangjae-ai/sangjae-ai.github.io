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
