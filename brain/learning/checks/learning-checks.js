/*
 * VoxiLearning Checks v0.2
 * Author: M. Sordam
 */

const VoxiLearningChecks = {

    intervalDays: 7,

    run() {
        if (typeof VoxiSkills === "undefined" ||
            !VoxiSkills.registry) {
            console.warn(
                "VoxiLearning: Skills registry unavailable."
            );
            return null;
        }

        const skills = VoxiSkills.getSkills();

        const report = {
            timestamp: new Date().toISOString(),
            totalSkills: skills.length,
            discovered: skills.filter(
                s => s.state === "DISCOVERED"
            ).length,
            learning: skills.filter(
                s => s.state === "LEARNING"
            ).length,
            testing: skills.filter(
                s => s.state === "TESTING"
            ).length,
            validated: skills.filter(
                s => s.state === "VALIDATED"
            ).length,
            active: skills.filter(
                s => s.state === "ACTIVE"
            ).length,
            failed: skills.filter(
                s => s.state === "FAILED"
            ).length
        };

        console.log(
            "VoxiLearning: Weekly learning report",
            report
        );

        return report;
    }
};
