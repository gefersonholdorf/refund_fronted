import { Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState, type ComponentProps } from "react";

export interface FilteringRefundsProps extends ComponentProps<'input'> {
    filteringTitle: string
    onSetFilteringTitle: (q: string) => void
}

export function FilteringRefunds({ filteringTitle, onSetFilteringTitle, ...props }: FilteringRefundsProps) {
    const [input, setInput] = useState(filteringTitle)
    return (
        <div className="flex items-center justify-center gap-4">
            <Input
                {...props}
                className="border border-gray-200 p-4"
                placeholder="Pesquisar pelo nome..."
                onChange={(e) => setInput(e.target.value)}
                value={input}
            />
            <Button
                className="bg-emerald-500 hover:bg-emerald-600"
                onClick={() => onSetFilteringTitle(input)}
            >
                <Search className="text-white" />
            </Button>
        </div>
    )
}