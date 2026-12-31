/* VoxiPhi v0.3 | Author: Melvin Sordam
 * Standalone browser module. No dependencies, no writes to VoxiMind state.
 * Functional event monitoring, NOT IIT Phi or a consciousness measure.
 */
(function (root) {
  'use strict';
  const MODULES = Object.freeze(['Memory', 'Learning', 'Context', 'Reasoning']);
  const MAX_EVENTS = 500;
  const events = [];
  const validModule = name => MODULES.includes(name);
  const validAction = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 120;
  function observe(input) {
    if (!input || typeof input !== 'object' || !validModule(input.module) || !validAction(input.action)) return false;
    events.push(Object.freeze({ module: input.module, action: input.action.trim(), timestamp: new Date().toISOString() }));
    if (events.length > MAX_EVENTS) events.shift();
    return true;
  }
  function getObservations() { return events.map(event => ({ ...event })); }
  function getReport() {
    const counts = Object.fromEntries(MODULES.map(name => [name, 0]));
    for (const event of events) counts[event.module] += 1;
    return { version: '0.3', metric: 'Functional event count', officialIITPhi: false,
      totalEvents: events.length, modules: counts };
  }
  // Controlled, read-only diagnostic: compares provided outputs, never invokes VoxiMind.
  function compareOutputs(full, partitioned) {
    if (typeof full !== 'string' || typeof partitioned !== 'string') return null;
    return Object.freeze({ changed: full !== partitioned, same: full === partitioned,
      metric: 'Exact output difference (boolean)', officialIITPhi: false });
  }
  function createMonitor() {
    const local = [];
    return Object.freeze({
      observe(input) {
        if (!input || typeof input !== 'object' || !validModule(input.module) || !validAction(input.action)) return false;
        local.push({ module: input.module, action: input.action.trim() });
        return true;
      },
      getReport() {
        const counts = Object.fromEntries(MODULES.map(name => [name, 0]));
        for (const event of local) counts[event.module]++;
        return { totalEvents: local.length, modules: counts, officialIITPhi: false };
      }
    });
  }
  const api = Object.freeze({ observe, getObservations, getReport, compareOutputs, createMonitor });
  root.VoxiPhi = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);
