/**
 * In-memory store for pricing plans.
 *
 * Why no TTL?
 * Pricing plans change rarely (new model added, price updated).
 * Instead of expiring on a timer, we invalidate exactly when a
 * create / update / delete happens — so the cache is always in sync.
 *
 * The /calculate hot path reads from here synchronously — no DB, no await.
 */

let _plans = [];      // full list loaded from MongoDB on startup
let _loaded = false;  // becomes true after warmUp()

// ── Read ──────────────────────────────────────────────────────────────────────

export const isLoaded = () => _loaded;
export const getAll   = () => _plans;

// Used by /calculate — pure synchronous lookup, zero I/O
export const findActive = (provider, model) => {
    const now    = Date.now();
    const pLower = provider.toLowerCase();
    const mLower = model.toLowerCase();

    return _plans.find((plan) =>
        plan.provider.toLowerCase() === pLower &&
        plan.model.toLowerCase()    === mLower &&
        (plan.effectiveTo == null || new Date(plan.effectiveTo).getTime() > now)
    ) ?? null;
};

// ── Write (called after every DB mutation) ────────────────────────────────────

export const setAll = (plans) => {
    _plans  = plans;
    _loaded = true;
};

export const add = (plan) => {
    _plans.push(plan);
};

export const update = (id, updatedPlan) => {
    const idx = _plans.findIndex((p) => p._id.toString() === id.toString());
    if (idx !== -1) _plans[idx] = updatedPlan;
};

export const remove = (id) => {
    _plans = _plans.filter((p) => p._id.toString() !== id.toString());
};
