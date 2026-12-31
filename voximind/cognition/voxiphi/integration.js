/*
 * VoxiPhi Integration Monitor v0.2
 * Author: Melvin Sordam
 *
 * Experimental functional integration monitoring.
 * Read-only. No consciousness claims.
 */

const VoxiPhi = (() => {

    const MODULES = [
        "Memory",
        "Learning",
        "Context",
        "Reasoning"
    ];

    const observations = [];

    function observe(event) {

        if (!event || typeof event !== "object") {
            return false;
        }

        if (
            !MODULES.includes(event.module) ||
            typeof event.action !== "string"
        ) {
            return false;
        }

        observations.push({
            module: event.module,
            action: event.action,
            timestamp: new Date().toISOString()
        });

        return true;
    }

    function getObservations() {
        return observations.map(item => ({ ...item }));
    }

    function getReport() {

        const counts = {};

        for (const module of MODULES) {
            counts[module] = 0;
        }

        for (const event of observations) {
            counts[event.module]++;
        }

        return {
            version: "0.2",
            metric: "Functional activity count",
            officialIITPhi: false,
            totalEvents: observations.length,
            modules: counts
        };
    }

    return Object.freeze({
        observe,
        getObservations,
        getReport
    });

})();
