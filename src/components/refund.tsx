import type { Refund } from "@/api/http/useRefunds"
import { BedSingle, CardSim, CarFront, Utensils, Videotape } from "lucide-react"
import { useNavigate } from "react-router"

interface RefundProps {
    refund: Refund
}

export function Refund({ refund }: RefundProps) {
    const navigate = useNavigate()
    return (
        <div className="flex items-center justify-between py-2 px-1 hover:bg-gray-100 cursor-pointer rounded-lg" onClick={() => navigate(`/refunds/${refund.id}`)}>
            <div className="flex items-center justify-center gap-2">
                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-emerald-600">
                    {refund.category === 'food' && (<Utensils />)}
                    {refund.category === 'hosting' && (<BedSingle />)}
                    {refund.category === 'transport' && (<CarFront />)}
                    {refund.category === 'services' && (<CardSim />)}
                    {refund.category === 'other' && (<Videotape />)}
                </div>
                <div className="flex flex-col items-start justify-center">
                    <p className="font-bold text-gray-800">{refund.title}</p>
                    <span className="text-[.8rem] text-gray-500">
                        {refund.category === 'food' && 'Alimentação'}
                        {refund.category === 'hosting' && 'Hospedagem'}
                        {refund.category === 'transport' && 'Transporte'}
                        {refund.category === 'services' && 'Serviços'}
                        {refund.category === 'other' && 'Outros'}
                    </span>
                </div>
            </div>
            <div className="flex items-end justify-center gap-1">
                <span className="text-[.8rem] text-gray-500">R$</span>
                <p className="font-bold text-gray-800">{refund.value}</p>
            </div>
        </div>
    )
}