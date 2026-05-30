import type { ApiResponse, PingResponse } from "@repo/contracts";
import { http } from "../../http";

export function postClientPing(data: { name: string }) {
    return http.post<PingResponse>('/system/ping', {
        init: {
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        },
    }) as Promise<ApiResponse<PingResponse>>
}