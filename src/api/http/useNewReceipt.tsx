import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export interface NewReceiptRequest {
    receiptFile: File
}

export interface Receipt {
    id: string
    originalFilename: string
    filename: string
    extname: string
    path: string
    createdAt: string
    updatedAt: string
}

export interface ReceiptResponse {
    receipt: Receipt
}

async function newReceipt(data: NewReceiptRequest) {
    try {
        const formData = new FormData()

        formData.append('receiptFile', data.receiptFile)

        const res = await fetch(`http://localhost:3333/receipts`, {
            method: 'POST',
            body: formData
        })

        if (!res.ok) {
            throw new Error('Erro ao enviar o recibo')
        }

        return await res.json() as ReceiptResponse

    } catch (error) {
        console.error(error)
    }
}

export function useNewReceipt() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ['new-receipt'],
        mutationFn: async (data: NewReceiptRequest) => await newReceipt(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['refunds'] });
            toast.success('Upload realizado com sucesso!', {
                position: 'top-center',
                style: {
                    background: '#10B981',
                    color: '#fff'
                }
            })
        },
        onError: (error) => {
            console.error("Erro ao criar solicitação de reembolso:", error);
            toast.error('Erro ao realizar upload!', {
                position: 'top-center',
                style: {
                    background: '#EF4444',
                    color: '#fff'
                }
            })
        },
    });
}