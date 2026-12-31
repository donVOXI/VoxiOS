/* VoxiPhi v0.4 observation adapter | Author: Melvin Sordam
 * No automatic hooks. No changes to VoxiMind, storage, or voice.
 * Load AFTER integration.js in a browser.
 */
(function(root){
  'use strict';
  const allowed = ['Memory','Learning','Context','Reasoning'];
  function forward(moduleName, action){
    if (!allowed.includes(moduleName) || typeof action !== 'string' || !action.trim() || action.length > 120) return false;
    if (!root.VoxiPhi || typeof root.VoxiPhi.observe !== 'function') return false;
    return root.VoxiPhi.observe({module:moduleName, action:action});
  }
  const adapter = Object.freeze({
    forward,
    memory: action => forward('Memory',action),
    learning: action => forward('Learning',action),
    context: action => forward('Context',action),
    reasoning: action => forward('Reasoning',action)
  });
  root.VoxiPhiAdapter = adapter;
  if(typeof module !== 'undefined' && module.exports) module.exports=adapter;
})(typeof globalThis !== 'undefined' ? globalThis : this);
