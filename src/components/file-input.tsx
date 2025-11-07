import { useState } from "react"
import { Loader2, Upload } from "lucide-react"
import { useNewReceipt } from "@/api/http/useNewReceipt"

interface FileInputProps {
    onSetFile: (receiptId: string) => void
}

export function FileInput({ onSetFile }: FileInputProps) {
    const [fileName, setFileName] = useState<string | null>(null)

    const { mutateAsync, isPending } = useNewReceipt()

    async function handleOnChangeFile(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]
        if (file) {
            setFileName(file.name)
            const result = await mutateAsync({ receiptFile: file })
            if (result?.receipt) {
                onSetFile(result?.receipt.id)
            }
        }
    }

    return (
        <div className="flex flex-col gap-2">
            <label
                htmlFor="file-upload"
                className="flex items-center gap-2 cursor-pointer rounded-lg border border-gray-200 p-3 hover:bg-gray-50 transition-colors"
            >
                <Upload className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700 text-[.9rem]">
                    {fileName ? `Arquivo: ${fileName}` : (
                        <>
                            {isPending ? (<><Loader2 className="animate-ping" /> Carregando...</>) : "Selecionar um arquivo"}

                        </>
                    )}
                </span>
            </label>

            <input
                id="file-upload"
                type="file"
                onChange={handleOnChangeFile}
                className="hidden"
            />
        </div>
    )
}
