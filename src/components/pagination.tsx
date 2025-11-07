import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export interface PaginationComponentProps {
    page: number
    totalPages: number
}

export function PaginationComponent({ page, totalPages }: PaginationComponentProps) {
    return (
        <div className="flex justify-center items-center gap-2">
            <Button className="bg-emerald-500 hover:bg-emerald-600"><ArrowLeft className="text-white" /></Button>
            <p className="text-sm text-gray-600">{page}/{totalPages}</p>
            <Button className="bg-emerald-500 hover:bg-emerald-600"><ArrowRight className="text-white" /></Button>
        </div>
    )
}