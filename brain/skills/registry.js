/*
 * VoxiMind Skills Registry v0.2
 * Author: M. Sordam
 * Component: VoxiGrowth Engine
 */

const VoxiSkills = {

    registry: null,

    async load() {
        try {
            const response = await fetch(
                "./brain/skills/registry.json"
            );

            if (!response.ok) {
                throw new Error(
                    "Registry could not be loaded"
                );
            }

            this.registry = await response.json();
            const savedSkills = localStorage.getItem("VoxiGrowthSkills");

if (savedSkills !== null) {
    try {
        const parsedSkills = JSON.parse(savedSkills);

        if (Array.isArray(parsedSkills)) {
            this.registry.skills = parsedSkills;
        }
    } catch (error) {
        console.error(
            "VoxiGrowth: Could not restore saved skills.",
            error
        );
    }
}

            console.log(
                "VoxiGrowth: Skills registry loaded."
            );

            return true;

        } catch (error) {

            console.error(
                "VoxiGrowth error:",
                error
            );

            return false;
        }
    },

    getSkills() {

        if (!this.registry) {
            return [];
        }

        return this.registry.skills;

    },

   getSkillCount() {
    return this.getSkills().length;
},
    addSkill(name, description = "") {

        if (!this.registry) {
            console.error("VoxiGrowth: Registry not loaded.");
            return false;
        }

        if (!name || typeof name !== "string") {
            console.error("VoxiGrowth: Invalid skill name.");
            return false;
        }

        const skill = {
            id: "skill_" + Date.now(),
            name: name,
            description: description,
            state: "DISCOVERED",
            created: new Date().toISOString()
        };

        this.registry.skills.push(skill);
        localStorage.setItem(
    "VoxiGrowthSkills",
    JSON.stringify(this.registry.skills)
);

        console.log(
            "VoxiGrowth: New skill discovered:",
            name
        );

        return skill;
    }
};
