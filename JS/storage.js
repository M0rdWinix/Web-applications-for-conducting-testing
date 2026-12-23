const PREFIX = "quiz:v1:"

export const storage = {
    get(key, fallback = null) {
        try {
            const raw = localStorage.getItem(PREFIX + key)
            return raw ? JSON.parse(raw) : fallback
        } catch {
            return fallback
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(PREFIX + key, JSON.stringify(value))
        } catch {
        }
    },

    remove(key) {
        try {
            localStorage.removeItem(PREFIX + key)
        } catch {
        }
    },
}