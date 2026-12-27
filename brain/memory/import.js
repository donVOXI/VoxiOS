/*
 * VoxiMemory Import v0.1
 * Author: M. Sordam
 *
 * Safe backup validation.
 * Does not overwrite existing memory.
 */

const VoxiMemoryImport = {

    validate(backup) {

        if (
            !backup ||
            typeof backup !== "object"
        ) {
            return {
                valid: false,
                error: "Invalid backup object"
            };
        }

        if (
            backup.format !== "VoxiMemoryBackup"
        ) {
            return {
                valid: false,
                error: "Unknown backup format"
            };
        }

        if (!Array.isArray(backup.skills)) {
            return {
                valid: false,
                error: "Skills list missing"
            };
        }

        for (const skill of backup.skills) {

            if (
                !skill ||
                typeof skill.name !== "string" ||
                typeof skill.state !== "string"
            ) {
                return {
                    valid: false,
                    error: "Invalid skill entry"
                };
            }
        }

        return {
            valid: true,
            skillCount: backup.skills.length,
            message: "Backup validation successful"
        };
    },

    async readFile(file) {

        if (!file) {
            return {
                valid: false,
                error: "No file selected"
            };
        }

        try {

            const text = await file.text();
            const backup = JSON.parse(text);

            return this.validate(backup);

        } catch (error) {

            return {
                valid: false,
                error: "Unable to read backup"
            };
        }
    }
};
