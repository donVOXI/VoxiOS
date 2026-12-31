/* VoxiMath Foundation v1.0 | Author: Melvin Sordam
   Independent math engine. Does not touch existing VoxiOS memory or UI. */
(function(root){
'use strict';
const finite = x => typeof x === 'number' && Number.isFinite(x);
const operators = Object.freeze({'+':'plus','plus':'plus','-':'minus','minus':'minus','*':'times','×':'times','x':'times','times':'times','multiplied by':'times','/':'divided by','÷':'divided by','divided by':'divided by','^':'power','power':'power'});
function calculate(a,operation,b){
 if(!finite(a)||!finite(b)||typeof operation!=='string') return null;
 const op=operators[operation.trim().toLowerCase()];let value;
 switch(op){case 'plus':value=a+b;break;case 'minus':value=a-b;break;case 'times':value=a*b;break;case 'divided by':if(b===0)return null;value=a/b;break;case 'power':value=a**b;break;default:return null;}
 return Number.isFinite(value)?value:null;
}
function validate(a,operation,b,claimed,tolerance=1e-10){
 const actual=calculate(a,operation,b);
 if(actual===null||!finite(claimed)||!finite(tolerance)||tolerance<0)return {valid:false,actual,reason:'invalid input or undefined operation'};
 return {valid:Math.abs(actual-claimed)<=tolerance*Math.max(1,Math.abs(actual)),actual,reason:'calculated'};
}
function squareRoot(x){return finite(x)&&x>=0?Math.sqrt(x):null;}
function percentage(percent,of){return finite(percent)&&finite(of)?calculate(percent,'times',of)/100:null;}
function solveLinear(a,b,c){if(![a,b,c].every(finite)||a===0)return null;return (c-b)/a;}
function solveQuadratic(a,b,c){if(![a,b,c].every(finite)||a===0)return null;const d=b*b-4*a*c;if(d<0||!finite(d))return null;const s=Math.sqrt(d);return [(-b-s)/(2*a),(-b+s)/(2*a)];}
function pythagoras(a,b){if(!finite(a)||!finite(b)||a<0||b<0)return null;return Math.hypot(a,b);}
root.VoxiMathFoundation=Object.freeze({version:'1.0',author:'Melvin Sordam',constants:Object.freeze({pi:Math.PI,e:Math.E}),calculate,validate,squareRoot,percentage,solveLinear,solveQuadratic,pythagoras});
if(typeof module!=='undefined'&&module.exports)module.exports=root.VoxiMathFoundation;
})(typeof globalThis!=='undefined'?globalThis:this);
