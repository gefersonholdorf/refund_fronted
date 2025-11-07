import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "./ui/button"
import { useDeleteRefundById } from "@/api/http/useDeleteRefundById"
import { Loader2 } from "lucide-react"
import { useNavigate } from "react-router"

export interface ConfirmDeleteModalProps {
    openModal: boolean
    onSetOpenModal: () => void
    refundId: string
}

export function ConfirmDeleteModal({ openModal, onSetOpenModal, refundId }: ConfirmDeleteModalProps) {
    const { mutateAsync: deleteRefundById, isPending } = useDeleteRefundById()
    const navigate = useNavigate()

    async function handleDeteleRefundById() {
        console.log(refundId)
        await deleteRefundById(refundId)
        onSetOpenModal()
        navigate('/refunds')
    }

    return (
        <AlertDialog open={openModal}>
            <AlertDialogTrigger asChild className="w-full" onClick={() => onSetOpenModal()}>
                <Button className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer w-full">Excluir</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Excluir solicitação</AlertDialogTitle>
                    <AlertDialogDescription>
                        Tem certeza que deseja excluir essa solicitação? Essa ação é irreversível.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isPending} onClick={() => onSetOpenModal()}>Cancelar</AlertDialogCancel>
                    <AlertDialogAction
                        disabled={isPending}
                        className="bg-emerald-500 hover:bg-emerald-600 cursor-pointer"
                        onClick={() => handleDeteleRefundById()}
                    >
                        {isPending && (<Loader2 className="animate-spin" />)}
                        Confirmar
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
