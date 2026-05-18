"use client"

import { getWebClientEnv } from "./env.client"

export function WebEnvBadge() {
    const env = getWebClientEnv()

    return (
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span className="rounded-full border border-border px-3 py-1">
                client {JSON.stringify(env, null, 2)}
            </span>
        </div>
    )
}