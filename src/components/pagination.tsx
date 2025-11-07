import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { useSearchParams } from "react-router";

export interface PaginationComponentProps {
    page: number
    totalPages: number
    onSetFilteringPage: (page: string) => void
}

export function PaginationComponent({ page, totalPages, onSetFilteringPage }: PaginationComponentProps) {
    const [_, setSearchParams] = useSearchParams()

    function handlePreviousPage() {
        setSearchParams({ page: `${page - 1}` });
        onSetFilteringPage(`${page - 1}`)
    }

    function handleNextPage() {
        setSearchParams({ page: `${page + 1}` });
        onSetFilteringPage(`${page + 1}`)
    }

    return (
        <div className="flex justify-center items-center gap-2">
            <Button
                className="bg-emerald-500 hover:bg-emerald-600"
                disabled={page <= 1}
                onClick={() => handlePreviousPage()}
            >
                <ArrowLeft className="text-white" />
            </Button>
            <p className="font-semibold text-gray-600">{page}/{totalPages}</p>
            <Button
                className="bg-emerald-500 hover:bg-emerald-600"
                disabled={page >= totalPages}
                onClick={() => handleNextPage()}
            >
                <ArrowRight className="text-white" />
            </Button>
        </div>
    )
}