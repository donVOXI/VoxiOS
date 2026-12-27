/*
 * VoxiMemory Restore v0.1
 * Author: M. Sordam
 *
 * Safe restore preview.
 * No memory modifications.
 */

const VoxiMemoryRestore = {

    preview(backup) {

        if (
            typeof VoxiMemoryImport === "undefined" ||
            typeof VoxiSkills === "undefined"
        ) {
            return {
                success: false,
                error: "Required modules unavailable"
            };
        }

        const validation =
            VoxiMemoryImport.validate(backup);

        if (!validation.valid) {
            return {
                success: false,
                error: validation.error
            };
        }

        const existing = VoxiSkills.getSkills();

        const existingNames = new Set(
            existing.map(skill =>
                skill.name.trim().toLowerCase()
            )
        );

        const newSkills = [];
        const duplicates = [];

        for (const skill of backup.skills) {

            const name =
                skill.name.trim().toLowerCase();

            if (existingNames.has(name)) {

                duplicates.push(skill.name);

            } else {

                newSkills.push(skill);
                existingNames.add(name);
            }
        }

        return {
            success: true,
            existingCount: existing.length,
            backupCount: backup.skills.length,
            newCount: newSkills.length,
            duplicateCount: duplicates.length,
            newSkills: newSkills,
            duplicates: duplicates
        };
    }
};
