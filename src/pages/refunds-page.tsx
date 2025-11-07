import { PaginationComponent } from "@/components/pagination";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Search } from "lucide-react";

export function RefundsPage() {
    return (
        <div className="bg-white rounded-lg shadow w-full p-6">
            <div className="space-y-4">
                <h2 className="text-lg font-bold">Solicitações</h2>

                <div className="flex items-center justify-center gap-4">
                    <Input
                        className="border border-gray-200 p-4"
                        placeholder="Pesquisar pelo nome..."
                    />
                    <Button className="bg-emerald-500 hover:bg-emerald-600"><Search className="text-white" /></Button>
                </div>

                <Separator className="bg-gray-200" />
            </div>

            <PaginationComponent page={1} totalPages={4} />
        </div>
    )
}