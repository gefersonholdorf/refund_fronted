import { useQuery } from "@tanstack/react-query";
import { api } from "../client-axios";

export interface RefundsResponse {
    refunds: {
        meta: Meta;
        data: Refund[];
    };
}

export interface Meta {
    total: number;
    perPage: number;
    currentPage: number;
    lastPage: number;
    firstPage: number;
    firstPageUrl: string;
    lastPageUrl: string;
    nextPageUrl: string | null;
    previousPageUrl: string | null;
}

export interface Refund {
    id: string;
    title: string;
    category: string;
    value: number;
    deletedAt: string | null;
    createdAt: string;
    updatedAt: string;
    receipt: Receipt | null;
}

export interface Receipt {
    id: string;
    originalFilename: string;
    filename: string;
    path: string;
    extname: string;
    refundId: string;
    createdAt: string;
    updatedAt: string;
}

async function fetchRefunds(filteringTitle?: string, page?: string) {
    try {
        const params: Record<string, string> = {};

        if (!page) {
            params.page = `1`;
        } else {
            params.page = `${page}`;
        }

        if (filteringTitle && filteringTitle.trim() !== '') {
            params.q = filteringTitle;
        }

        const res = await api.get('/refunds', { params });

        const response: RefundsResponse = await res.data

        return response
    } catch (error) {
        console.error(error)
    }
}

export function useRefunds(filteringTitle?: string, page?: string) {
    return useQuery({
        queryKey: ['refunds', filteringTitle, page],
        queryFn: async () => {
            const result = await fetchRefunds(filteringTitle, page)

            return result
        }
    })
}