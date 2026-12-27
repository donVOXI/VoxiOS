/*
 * VoxiMemory Safe Restore v0.2
 * Author: M. Sordam
 *
 * Read-only restoration preparation.
 */

const VoxiMemorySafeRestore = {

    prepare(backup) {

        if (
            typeof VoxiMemoryRestore === "undefined"
        ) {
            return {
                ready: false,
                error: "Restore module unavailable"
            };
        }

        const preview =
            VoxiMemoryRestore.preview(backup);

        if (!preview.success) {
            return {
                ready: false,
                error: preview.error
            };
        }

        return {
            ready: true,
            mode: "PREVIEW_ONLY",
            existingSkills: preview.existingCount,
            newSkills: preview.newSkills,
            duplicates: preview.duplicates,
            requiresApproval: true
        };
    }
};
