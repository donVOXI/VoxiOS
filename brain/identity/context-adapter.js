/* VoxiIdentity v0.3 | Author: Melvin Sordam | Read-only context adapter */
(function(root){
  'use strict';
  function readContext(identity){
    try {
      if (!identity || typeof identity.load !== 'function') return null;
      const p = identity.load();
      if (!p || typeof p !== 'object' || Array.isArray(p)) return null;
      const text = (v,max) => typeof v === 'string' ? v.trim().slice(0,max) : '';
      const allowed = ['friendly','concise','detailed','technical'];
      const style = text(p.style,30);
      return Object.freeze({
        name: text(p.name,60),
        language: text(p.language,20) || 'nl',
        interests: Object.freeze(Array.isArray(p.interests) ? p.interests.slice(0,10).filter(x=>typeof x==='string').map(x=>text(x,40)).filter(Boolean) : []),
        style: allowed.includes(style) ? style : 'friendly'
      });
    } catch (_) { return null; }
  }
  root.VoxiIdentityContext = Object.freeze({
    read: function(){ return readContext(root.VoxiIdentity); },
    fromIdentity: readContext
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
