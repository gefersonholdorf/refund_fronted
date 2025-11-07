import { Button } from "@/components/ui/button";
import { CircleCheck } from "lucide-react";
import { useNavigate } from "react-router";

export function ConfirmRequestPage() {
    const navigate = useNavigate()
    return (
        <div className="bg-white rounded-lg shadow w-2/4 m-auto space-y-10 p-10 flex flex-col justify-center items-center">
            <h3 className="text-3xl font-bold text-emerald-700">Solicitação enviada!</h3>
            <p className="text-sm text-gray-500">Agora é apenas aguardar! Sua solicitação será analisada e, em breve, o setor financeiro irá entrar em contato com você.</p>
            <CircleCheck className="size-40 text-emerald-500" />
            <Button
                className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full"
                onClick={() => navigate('/new-refund')}
            >
                Nova solicitação
            </Button>
        </div>
    )
}