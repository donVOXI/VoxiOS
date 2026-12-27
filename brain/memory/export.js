/*
 * VoxiMemory Export v0.1
 * Author: M. Sordam
 *
 * Exports the VoxiGrowth skills registry.
 * Does not modify existing memory.
 */

const VoxiMemoryExport = {

    exportSkills() {

        if (
            typeof VoxiSkills === "undefined" ||
            typeof VoxiSkills.getSkills !== "function"
        ) {
            console.error(
                "VoxiMemory: Skills registry unavailable."
            );
            return false;
        }

        const skills = VoxiSkills.getSkills();

        const backup = {
            format: "VoxiMemoryBackup",
            version: "0.1",
            created: new Date().toISOString(),
            skills: skills
        };

        const json = JSON.stringify(backup, null, 2);

        const blob = new Blob(
            [json],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download =
            "VoxiMemory-Skills-" +
            new Date().toISOString().slice(0, 10) +
            ".json";

        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

        console.log(
            "VoxiMemory: Skills backup downloaded."
        );

        return true;
    }
};
