import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import type { ComponentProps } from "react"

export interface SelectCategoriesProps extends ComponentProps<typeof Select> { }

export function SelectCategories({ ...props }: SelectCategoriesProps) {
    return (
        <Select {...props}>
            <SelectTrigger className="w-full">
                <SelectValue className="disabled:text-gray-900 disabled:font-medium" placeholder="Selecione a Categoria" />
            </SelectTrigger>
            <SelectContent className="disabled:text-gray-900 disabled:font-medium">
                <SelectGroup>
                    <SelectLabel>Categorias</SelectLabel>
                    <SelectItem value="food">Alimentação</SelectItem>
                    <SelectItem value="hosting">Hospedagem</SelectItem>
                    <SelectItem value="transport">Transporte</SelectItem>
                    <SelectItem value="services">Serviços</SelectItem>
                    <SelectItem value="other">Outros</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
