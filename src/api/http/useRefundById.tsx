import { useQuery } from "@tanstack/react-query";
import { api } from "../client-axios";
import type { Refund } from "./useRefunds";

export interface RefundByIdResponse {
    refund: Refund
}

async function getRefundById(id: string) {
    try {
        const res = await api.get(`/refunds/${id}`);

        const response: RefundByIdResponse = await res.data

        return response
    } catch (error) {
        console.error(error)
    }
}

export function useRefundById(id: string) {
    return useQuery({
        queryKey: ['refund', id],
        queryFn: async () => {
            const result = await getRefundById(id)

            return result
        }
    })
}