import { useRefunds } from "@/api/http/useRefunds";
import { FilteringRefunds } from "@/components/filtering-refunds";
import { PaginationComponent } from "@/components/pagination";
import { Refund } from "@/components/refund";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useSearchParams } from "react-router";


export function RefundsPage() {
    const [searchParams, setSearchParams] = useSearchParams()

    const q = searchParams.get("q") || "";
    const page = searchParams.get("page") || undefined;

    const [filteringTitle, setFilteringTitle] = useState<string | undefined>(q ?? undefined)
    const [filteringPage, setFilteringPage] = useState<string | undefined>(page ?? undefined)

    const { data: refunds, isLoading, isError } = useRefunds(filteringTitle, filteringPage)

    function handleSetFilteringTitle(q: string) {
        setFilteringTitle(q)
        setFilteringPage('1')
        if (q) {
            setSearchParams({ q: q });
        } else {
            setSearchParams({});
        }
    }

    function handleSetFilteringPage(page: string) {
        setFilteringPage(page)
        if (page) {
            setSearchParams({ page: page });
        } else {
            setSearchParams({});
        }
    }

    if (isLoading) {
        return (<div>Carregando...</div>)
    }

    if (isError) {
        return (<div>Carregando...</div>)
    }
    return (
        <div className="bg-white rounded-lg shadow w-full space-y-2 p-6">
            <div className="space-y-2">
                <h2 className="text-lg font-bold">Solicitações</h2>
                <FilteringRefunds onSetFilteringTitle={handleSetFilteringTitle} filteringTitle={filteringTitle || ''} />
                <Separator className="bg-gray-200" />
            </div>

            <div className="space-y-0">
                {refunds?.refunds.data.map((refund) => (
                    <Refund key={refund.id} refund={refund} />
                ))}
            </div>

            {refunds && (
                <PaginationComponent
                    page={refunds?.refunds.meta.currentPage}
                    totalPages={refunds.refunds.meta.lastPage}
                    onSetFilteringPage={handleSetFilteringPage}
                />
            )}
        </div>
    )
}