import {canonical} from './approval1514.mjs';
export const learningContent=(id,personId,r,v)=>({id,personId,code:r.code,trainingCode:r.trainingCode,title:r.title,minimum:r.minimum,questions:r.questions,result:{name:v.name,answers:v.answers,result:v.result,evaluator:v.evaluator,date:v.date,started:v.started,durationSeconds:v.durationSeconds,operator:v.operator}});
export const learningCanonical=canonical;
