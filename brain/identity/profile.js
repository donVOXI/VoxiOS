/* VoxiIdentity v0.1 | Author: Melvin Sordam
   Local, opt-in browser profile. No network, no automatic collection.
   Browser storage is not encrypted and is not a security boundary. */
(function(root){
'use strict';
const KEY='voxiIdentity.v1';
const clean=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
const safeRead=()=>{try{return root.localStorage.getItem(KEY)}catch(e){return null}};
const safeWrite=value=>{try{root.localStorage.setItem(KEY,value);return true}catch(e){return false}};
function validate(input){
 if(!input||typeof input!=='object'||Array.isArray(input))return null;
 const name=clean(input.name,60),language=clean(input.language,20)||'nl';
 const style=clean(input.style,30)||'friendly';
 const allowedStyles=['friendly','concise','detailed','technical'];
 const age=input.age===''||input.age==null?null:Number(input.age);
 if(age!==null&&(!Number.isInteger(age)||age<0||age>120))return null;
 const interests=Array.isArray(input.interests)?input.interests.slice(0,10).map(x=>clean(x,40)).filter(Boolean):[];
 return {schemaVersion:1,name,language,age,interests,style:allowedStyles.includes(style)?style:'friendly'};
}
function save(input){const profile=validate(input);return profile?safeWrite(JSON.stringify(profile)):false;}
function load(){const raw=safeRead();if(!raw)return null;try{return validate(JSON.parse(raw))}catch(e){return null}}
function remove(){try{root.localStorage.removeItem(KEY);return true}catch(e){return false}}
root.VoxiIdentity=Object.freeze({save,load,remove,validate,storageKey:KEY});
if(typeof module!=='undefined'&&module.exports)module.exports=root.VoxiIdentity;
})(typeof globalThis!=='undefined'?globalThis:this);
