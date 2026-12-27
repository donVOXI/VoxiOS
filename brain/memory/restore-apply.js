/*
 * VoxiMemory Restore Apply v0.3
 * Author: M. Sordam
 *
 * Adds only missing DISCOVERED skills.
 * Requires explicit confirmation.
 */

const VoxiMemoryRestoreApply = {

    apply(backup, confirmed = false) {

        if (!confirmed) {
            return {
                success: false,
                error: "User confirmation required"
            };
        }

        if (
            typeof VoxiMemoryRestore === "undefined" ||
            typeof VoxiSkills === "undefined"
        ) {
            return {
                success: false,
                error: "Required modules unavailable"
            };
        }

        const preview =
            VoxiMemoryRestore.preview(backup);

        if (!preview.success) {
            return preview;
        }

        const restored = [];
        const skipped = [];

        for (const skill of preview.newSkills) {

            if (skill.state !== "DISCOVERED") {
                skipped.push(skill.name);
                continue;
            }

            const existingNames = new Set(
                VoxiSkills.getSkills().map(item =>
                    item.name.trim().toLowerCase()
                )
            );

            if (
                existingNames.has(
                    skill.name.trim().toLowerCase()
                )
            ) {
                skipped.push(skill.name);
                continue;
            }

            const result = VoxiSkills.addSkill(
                skill.name,
                skill.description || ""
            );

            if (result) {
                restored.push(result.name);
            } else {
                skipped.push(skill.name);
            }
        }

        return {
            success: true,
            restoredCount: restored.length,
            skippedCount: skipped.length,
            restored,
            skipped
        };
    }
};
