import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "../client-axios";
import { toast } from "sonner";

async function deleteRefundById(id: string) {
    try {
        const res = await api.delete(`/refunds/${id}`)

        if (res.status !== 200) {
            throw new Error("Falha ao excluir reembolso.");
        }
    } catch (error) {
        console.error(error)
    }
}

export function useDeleteRefundById() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ['delete-refund'],
        mutationFn: async (id: string) => await deleteRefundById(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['refunds'] });
            toast.success('Reembolso excluído com sucesso!', {
                position: 'top-center',
                style: {
                    background: '#10B981',
                    color: '#fff'
                }
            })
        },
        onError: (error) => {
            console.error("Erro ao excluir reembolso:", error);
            toast.error('Erro ao tentar remover reembolso!', {
                position: 'top-center',
                style: {
                    background: '#EF4444',
                    color: '#fff'
                }
            })
        },
    });
}