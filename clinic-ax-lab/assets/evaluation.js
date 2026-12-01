(function(root){
  'use strict';
  function evaluateReadiness(values){
    const keys=['documented','owner','baseline','review','sensitive','clinical'];
    if(!values||keys.some(key=>typeof values[key]!=='boolean')) return {stage:'incomplete',title:'모든 항목에 답해 주세요',message:'누락된 답변을 확인해야 업무의 다음 단계를 제안할 수 있습니다.'};
    if(values.sensitive||values.clinical) return {stage:'review',title:'데이터·업무 범위를 먼저 검토하세요',message:'환자정보나 의료 판단이 포함된 업무는 별도 보안·법무·의료 검토가 필요합니다. 공개 자료 또는 합성 데이터만으로 범위를 다시 설계하세요.'};
    if(keys.slice(0,4).some(key=>!values[key])) return {stage:'prepare',title:'업무 기준을 먼저 준비하세요',message:'업무 절차, 책임자, 현재 처리시간, 사람의 검수 절차를 정리한 뒤 작은 파일럿을 시작하세요.'};
    return {stage:'pilot',title:'작은 파일럿의 후보입니다',message:'비민감 업무 하나를 골라 합성 데이터로 시험하고, 오류와 검수시간까지 측정하세요. 이 결과는 인증이나 도입 적합성의 확정 판단이 아닙니다.'};
  }
  function estimateCapacity(values){
    for(const key of ['tasks','before','after','review']) if(typeof values[key]!=='number'||!Number.isFinite(values[key])||values[key]<0) throw new Error('0 이상의 유한한 숫자를 입력하세요.');
    const minutes=values.tasks*(values.before-values.after-values.review);
    if(!Number.isFinite(minutes)) throw new Error('계산 범위를 초과했습니다.');
    return {minutes:Math.round(minutes*100)/100,hours:Math.round(minutes/60*100)/100};
  }
  const api={evaluateReadiness,estimateCapacity};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;else root.ClinicEvaluation=api;
})(typeof globalThis!=='undefined'?globalThis:this);
