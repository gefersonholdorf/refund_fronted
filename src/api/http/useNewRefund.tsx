import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../client-axios";
import { toast } from "sonner";

export interface NewRefundRequest {
    title: string
    category: string
    value: number
    receipt: string
}

async function newRefund(data: NewRefundRequest) {
    try {
        const res = await api.post(`/refunds`, data)

        if (res.status !== 200) {
            throw new Error("Falha ao excluir reembolso.");
        }
    } catch (error) {
        console.error(error)
    }
}

export function useNewRefund() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ['new-refund'],
        mutationFn: async (data: NewRefundRequest) => await newRefund(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['refunds'] });
            toast.success('Solicitação de reembolso criado com sucesso!', {
                position: 'top-center',
                style: {
                    background: '#10B981',
                    color: '#fff'
                }
            })
        },
        onError: (error) => {
            console.error("Erro ao criar solicitação de reembolso:", error);
            toast.error('Erro ao criar solicitação de reembolso!', {
                position: 'top-center',
                style: {
                    background: '#EF4444',
                    color: '#fff'
                }
            })
        },
    });
}