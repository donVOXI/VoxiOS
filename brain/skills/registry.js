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

    }

};
