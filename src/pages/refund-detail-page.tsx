import { useRefundById } from "@/api/http/useRefundById"
import { SelectCategories } from "@/components/select-categories"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dock } from "lucide-react"
import { useParams } from "react-router"

export function RefundDetailPage() {
    const { id } = useParams()
    const { data, isLoading, isError } = useRefundById(id!)

    if (isLoading) {
        return (<div>Carregando...</div>)
    }

    if (isError) {
        return (<div>Carregando...</div>)
    }

    return (
        <div className="bg-white rounded-lg shadow w-2/4 m-auto space-y-12 p-6">
            <div className="space-y-4">
                <h2 className="text-lg font-bold">Solicitação de reembolso</h2>
                <p className="text-gray-400 text-sm">Dados da despesa para solicitar reembolso</p>
            </div>

            <div className="w-full space-y-4">
                <div className="flex flex-col">
                    <span className="text-[.7rem] text-gray-400">NOME DA SOLICITAÇÃO</span>
                    <Input disabled value={data?.refund.title} />
                </div>
                <div className="flex items-center justify-center gap-4">
                    <div className="w-full flex flex-col">
                        <span className="text-[.7rem] text-gray-400">CATEGORIA</span>
                        <SelectCategories disabled value={data?.refund.category} onValueChange={() => { }} />

                    </div>
                    <div className="w-full flex flex-col">
                        <span className="text-[.7rem] text-gray-400">VALOR</span>
                        <Input disabled type="number" value={data?.refund.value} />
                    </div>
                </div>
            </div>

            <div className="w-full space-y-4">
                <Button variant="link" className="w-full text-emerald-700 hover:text-emerald-800 cursor-pointer"><Dock />Abrir Comprovante</Button>
                <Button className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full">Excluir</Button>
            </div>
        </div>
    )
}