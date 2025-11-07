import { Outlet } from "react-router";
import { Button } from "./components/ui/button";
import { CornerUpRight } from 'lucide-react'

export function Layout() {
    return (
        <div className="bg-green-50 h-screen w-full flex flex-col items-center pt-10">
            <div className="flex justify-between items-center lg:w-4/5">
                <div className="flex items-center justify-center gap-2 text-emerald-700">
                    <CornerUpRight />
                    <h1 className="font-bold text-lg">refund</h1>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <Button variant="link" className="text-emerald-700 hover:text-emerald-800 cursor-pointer">Solicitações de reembolso</Button>
                    <Button className="bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer">Nova Solicitação</Button>
                </div>
            </div>
            <div className="py-8 lg:w-4/5">
                <Outlet />
            </div>
        </div>
    )
}