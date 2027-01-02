/*
 * VoxiMemory ImportAll v0.3
 * Author: M. Sordam
 *
 * Reads a backup made by VoxiMemoryExportAll and brings it back, safely.
 *
 * Rules:
 *  - validate() and plan() only READ. They show what would change.
 *  - apply() MERGES. Existing entries are kept unless overwrite is asked for.
 *  - Before apply() writes anything, it saves a safety copy (voxiPreImportBackup).
 *  - undo() puts everything back exactly as it was before the last apply().
 *  - Facts are matched on spelling variants (colour/color, favourite/favorite),
 *    the same way Voxi's memory does, so a variant never becomes a duplicate.
 *  - Nothing is ever deleted by apply(). The profile is never touched
 *    unless you ask for it and the backup contains it.
 */

const VoxiMemoryImportAll = {

    version: "0.3",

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
    SAFETY_KEY: "voxiPreImportBackup",

    _isPlain(v) {
        return v !== null && typeof v === "object" && !Array.isArray(v);
    },

    // Same spelling rule as Voxi's fact memory (voxiSpellingKey in index.html).
    _spell(text) {
        return String(text).toLowerCase()
            .replace(/colour/g, "color")
            .replace(/favourite/g, "favorite")
            .replace(/neighbour/g, "neighbor")
            .replace(/grey/g, "gray")
            .replace(/centre/g, "center");
    },

    // Name of an existing entry that means the same as `name`, or null.
    // Exact name first. Spelling variants only for the facts (voxiMemory).
    _match(existing, name, key) {
        if (Object.prototype.hasOwnProperty.call(existing, name)) return name;
        if (key !== "voxiMemory") return null;
        const wanted = this._spell(name);
        const names = Object.keys(existing);
        for (let i = 0; i < names.length; i++) {
            if (this._spell(names[i]) === wanted) return names[i];
        }
        return null;
    },

    _read(store, key) {
        const raw = store.getItem(key);
        if (raw === null || raw === undefined) return { exists: false, value: null, raw: null };
        try {
            return { exists: true, value: JSON.parse(raw), raw: raw };
        } catch (e) {
            return { exists: true, value: raw, raw: raw, broken: true };
        }
    },

    validate(backup) {
        const errors = [];
        if (!backup || typeof backup !== "object") {
            errors.push("This is not a backup file.");
        } else {
            if (backup.format !== "VoxiMemoryBackup") errors.push("The format is not VoxiMemoryBackup.");
            if (typeof backup.version !== "string") errors.push("The backup has no version.");
            if (!this._isPlain(backup.data)) errors.push("The backup has no data section.");
        }
        return { ok: errors.length === 0, errors: errors };
    },

    plan(backup, storage, options) {
        const opts = options || {};
        const store = storage || window.localStorage;
        const check = this.validate(backup);
        if (!check.ok) return { ok: false, errors: check.errors, items: [], ignored: [] };

        const wanted = this.KEYS.slice();
        const wantsIdentity = opts.includeIdentity === true && backup.includesIdentity === true;
        if (wantsIdentity) wanted.push(this.IDENTITY_KEY);

        const items = [];
        const ignored = [];
        Object.keys(backup.data).forEach(function (k) {
            if (wanted.indexOf(k) < 0) ignored.push(k);
        });

        wanted.forEach((key) => {
            if (!Object.prototype.hasOwnProperty.call(backup.data, key)) return;
            const incoming = backup.data[key];
            const current = this._read(store, key);

            if (!current.exists) {
                items.push({ key: key, action: "add", added: this._isPlain(incoming) ? Object.keys(incoming).length : 1, same: 0, conflicts: [] });
                return;
            }
            if (this._isPlain(incoming) && this._isPlain(current.value) && !current.broken) {
                let added = 0, same = 0;
                const conflicts = [];
                Object.keys(incoming).forEach((name) => {
                    const found = this._match(current.value, name, key);
                    if (found === null) added++;
                    else if (JSON.stringify(current.value[found]) === JSON.stringify(incoming[name])) same++;
                    else conflicts.push(name);
                });
                items.push({ key: key, action: "merge", added: added, same: same, conflicts: conflicts });
                return;
            }
            if (JSON.stringify(current.value) === JSON.stringify(incoming)) {
                items.push({ key: key, action: "merge", added: 0, same: 1, conflicts: [] });
            } else {
                items.push({ key: key, action: "merge", added: 0, same: 0, conflicts: ["(whole value)"] });
            }
        });

        return { ok: true, errors: [], items: items, ignored: ignored };
    },

    apply(backup, storage, options) {
        const opts = options || {};
        const store = storage || window.localStorage;
        const p = this.plan(backup, store, opts);
        if (!p.ok) return { ok: false, errors: p.errors, applied: [], skipped: [] };

        // 1. work out what would be written, without writing anything yet
        const writes = [];
        const skipped = [];
        p.items.forEach((item) => {
            const key = item.key;
            const incoming = backup.data[key];
            const current = this._read(store, key);
            let result;

            if (!current.exists) {
                result = incoming;
            } else if (this._isPlain(incoming) && this._isPlain(current.value) && !current.broken) {
                result = Object.assign({}, current.value);
                Object.keys(incoming).forEach((name) => {
                    const found = this._match(result, name, key);
                    if (found === null) result[name] = incoming[name];
                    else if (opts.overwrite === true) result[found] = incoming[name];
                });
            } else {
                result = (opts.overwrite === true) ? incoming : null;
            }

            if (result === null || result === undefined) { skipped.push(key); return; }
            const text = (typeof result === "string" && current.broken) ? result : JSON.stringify(result);
            if (text === current.raw) { skipped.push(key); return; }
            writes.push({ key: key, text: text });
        });

        // 2. nothing to change: do not touch anything, keep the old safety copy
        if (writes.length === 0) {
            return { ok: true, errors: [], applied: [], skipped: skipped, safetyKey: null };
        }

        // 3. safety copy of everything we might touch, then write
        const snapshot = { created: new Date().toISOString(), values: {} };
        this.KEYS.concat([this.IDENTITY_KEY]).forEach((k) => {
            const raw = store.getItem(k);
            snapshot.values[k] = (raw === undefined) ? null : raw;
        });
        store.setItem(this.SAFETY_KEY, JSON.stringify(snapshot));

        const applied = [];
        writes.forEach(function (w) {
            store.setItem(w.key, w.text);
            applied.push(w.key);
        });

        return { ok: true, errors: [], applied: applied, skipped: skipped, safetyKey: this.SAFETY_KEY };
    },

    undo(storage) {
        const store = storage || window.localStorage;
        const raw = store.getItem(this.SAFETY_KEY);
        if (raw === null || raw === undefined) return { ok: false, restored: [], error: "No safety copy found." };
        let snap;
        try { snap = JSON.parse(raw); } catch (e) { return { ok: false, restored: [], error: "The safety copy is broken." }; }
        const restored = [];
        Object.keys(snap.values).forEach(function (k) {
            const before = snap.values[k];
            const now = store.getItem(k);
            if (before === null) {
                if (now !== null && now !== undefined) { store.removeItem(k); restored.push(k); }
            } else if (now !== before) {
                store.setItem(k, before);
                restored.push(k);
            }
        });
        return { ok: true, restored: restored };
    }
};
