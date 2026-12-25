/*
 * VoxiLearning Check Scheduler v0.3
 * Author: M. Sordam
 */

const VoxiCheckScheduler = {

    intervalDays: 7,
    storageKey: "VoxiLearningLastCheck",

    isDue() {
        const lastCheck = localStorage.getItem(this.storageKey);

        if (!lastCheck) {
            return true;
        }

        const lastDate = new Date(lastCheck);

        if (isNaN(lastDate.getTime())) {
            return true;
        }

        const daysPassed =
            (Date.now() - lastDate.getTime()) /
            (1000 * 60 * 60 * 24);

        return daysPassed >= this.intervalDays;
    },

    runIfDue() {

        if (!this.isDue()) {
            console.log(
                "VoxiLearning: Weekly check not due yet."
            );
            return null;
        }

        if (typeof VoxiLearningChecks === "undefined") {
            console.warn(
                "VoxiLearning: Check engine unavailable."
            );
            return null;
        }

        const report = VoxiLearningChecks.run();

        if (report) {
            localStorage.setItem(
                this.storageKey,
                new Date().toISOString()
            );
        }

        return report;
    }
};
