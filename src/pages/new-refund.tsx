import { SelectCategories } from "@/components/select-categories";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import z from 'zod/v4'
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod';
import { useNewRefund } from "@/api/http/useNewRefund";
import { Loader2 } from "lucide-react";
import { useNavigate } from "react-router";
import { FileInput } from "@/components/file-input";
import { useState } from "react";

const newRefundSchema = z.object({
    title: z.string().min(1, 'Campo obrigatório.'),
    category: z.enum(["food", "hosting", "transport", "services", "other"], 'Campo obrigatório.'),
    value: z.coerce.number()
})

type NewRefundSchema = z.infer<typeof newRefundSchema>

export function NewRefundPage() {
    const { register, handleSubmit, control, formState } = useForm({
        resolver: zodResolver(newRefundSchema),
        defaultValues: {
            title: '',
            value: 0.0,
        },
    })

    const [receiptId, setReceiptId] = useState<string | undefined>(undefined)
    const [receiptIdError, setReceiptIdError] = useState(false)

    const { mutateAsync: newRefund, isPending } = useNewRefund()

    const navigate = useNavigate()

    async function handleCreateRefund(data: NewRefundSchema) {
        if (!receiptId) {
            setReceiptIdError(true)
            return
        }

        await newRefund({ ...data, receipt: receiptId })

        navigate('/confirm-request')
    }

    function handleSetFile(receiptId: string) {
        setReceiptId(receiptId)
        setReceiptIdError(false)
    }

    return (
        <form onSubmit={handleSubmit(handleCreateRefund)}>
            <div className="bg-white rounded-lg shadow w-2/4 m-auto space-y-18 p-10">
                <div className="space-y-4">
                    <h2 className="text-lg font-bold">Nova Solicitação de reembolso</h2>
                    <p className="text-gray-400 text-sm">Dados da despesa para solicitar reembolso</p>
                </div>

                <div className="w-full space-y-4">
                    <div className="flex flex-col">
                        <span className="text-[.7rem] text-gray-400">NOME DA SOLICITAÇÃO</span>
                        <Input placeholder="Informe o nome da solicitação..." {...register('title')} />
                        {formState.errors.title && (<p className="text-[.8rem] text-red-500">{formState.errors.title.message}</p>)}
                    </div>
                    <div className="flex items-center justify-center gap-4">
                        <div className="w-full flex flex-col">
                            <span className="text-[.7rem] text-gray-400">CATEGORIA</span>
                            <Controller
                                control={control}
                                name="category"
                                render={({ field }) => (
                                    <SelectCategories
                                        value={field.value}
                                        onChange={field.onChange}
                                    />
                                )}
                            />
                            {formState.errors.category && (<p className="text-[.8rem] text-red-500">{formState.errors.category.message}</p>)}
                        </div>
                        <div className="w-full flex flex-col">
                            <span className="text-[.7rem] text-gray-400">VALOR EM CENTAVOS</span>
                            <Input type="number" {...register('value')} />
                            {formState.errors.value && (<p className="text-[.8rem] text-red-500">{formState.errors.value.message}</p>)}
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[.7rem] text-gray-400">COMPROVANTE</span>
                        <FileInput onSetFile={handleSetFile} />
                        {receiptIdError && (<p className="text-[.8rem] text-red-500">Campo obrigatório.</p>)}
                    </div>
                </div>

                <div className="w-full space-y-4">
                    <Button
                        disabled={isPending}
                        className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full"
                    >
                        {isPending && (<Loader2 className="animate-spin" />)}
                        Enviar
                    </Button>
                </div>
            </div>
        </form>
    )
}