"use client"

import { getAdminClientEnv } from "./env.client"

export function AdminEnvBadge() {
    const env = getAdminClientEnv()

    return (
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span className="rounded-full border border-border px-3 py-1">
                admin {JSON.stringify(env, null, 2)}
            </span>
        </div>
    )
}