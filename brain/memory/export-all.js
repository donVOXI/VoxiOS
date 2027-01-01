/*
 * VoxiMemory ExportAll v0.2
 * Author: M. Sordam
 *
 * Builds one backup object with everything Voxi remembers in this browser:
 * facts, people, math examples, dates, the math network, corrected sentences,
 * the chosen voice, and the skills registry.
 *
 * Rules:
 *  - READ ONLY. It never writes to, changes or removes anything in storage.
 *  - The profile (voxiIdentity.v1) is NOT included unless you ask for it.
 *  - Keys that do not exist yet are listed as missing, not treated as errors.
 *  - Broken data is kept as text and listed as invalid, never thrown away.
 */

const VoxiMemoryExportAll = {

    version: "0.2",

    KEYS: [
        "voxiMemory",
        "voxiPeople",
        "voxiMath",
        "voxiDates",
        "voxiNet",
        "voxiIntentExamples",
        "voxiVoiceName"
    ],

    IDENTITY_KEY: "voxiIdentity.v1",

    build(options, storage) {
        const opts = options || {};
        const store = storage || window.localStorage;

        const data = {};
        const missing = [];
        const invalid = [];

        const keys = this.KEYS.slice();
        if (opts.includeIdentity === true) {
            keys.push(this.IDENTITY_KEY);
        }

        keys.forEach(function (key) {
            const raw = store.getItem(key);
            if (raw === null || raw === undefined) {
                missing.push(key);
                return;
            }
            try {
                data[key] = JSON.parse(raw);
            } catch (e) {
                data[key] = raw;
                invalid.push(key);
            }
        });

        let skills = null;
        if (
            typeof VoxiSkills !== "undefined" &&
            VoxiSkills &&
            typeof VoxiSkills.getSkills === "function"
        ) {
            skills = VoxiSkills.getSkills();
        }

        return {
            format: "VoxiMemoryBackup",
            version: this.version,
            created: new Date().toISOString(),
            includesIdentity: opts.includeIdentity === true,
            data: data,
            skills: skills,
            missing: missing,
            invalid: invalid
        };
    },

    summary(backup) {
        const count = function (value) {
            if (value === null || value === undefined) return 0;
            if (Array.isArray(value)) return value.length;
            if (typeof value === "object") return Object.keys(value).length;
            return 1;
        };
        const d = (backup && backup.data) || {};
        return {
            facts: count(d.voxiMemory),
            people: count(d.voxiPeople),
            mathExamples: count(d.voxiMath),
            dates: count(d.voxiDates),
            correctedSentences: count(d.voxiIntentExamples),
            skills: count(backup && backup.skills),
            missing: (backup && backup.missing ? backup.missing.length : 0),
            invalid: (backup && backup.invalid ? backup.invalid.length : 0)
        };
    },

    download(options) {
        const backup = this.build(options);
        const json = JSON.stringify(backup, null, 2);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download =
            "VoxiMemory-All-" + new Date().toISOString().slice(0, 10) + ".json";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        return backup;
    }
};
