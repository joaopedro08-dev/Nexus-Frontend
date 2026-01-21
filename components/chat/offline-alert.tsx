"use client"
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogAction } from "@/components/ui/alert-dialog";
import { WifiOff, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

export function OfflineAlert() {
    const [isOffline, setIsOffline] = useState(false);

    useEffect(() => {
        const updateStatus = () => setIsOffline(!navigator.onLine);
        window.addEventListener("online", updateStatus);
        window.addEventListener("offline", updateStatus);
        updateStatus();
        return () => {
            window.removeEventListener("online", updateStatus);
            window.removeEventListener("offline", updateStatus);
        };
    }, []);

    return (
        <AlertDialog open={isOffline}>
            <AlertDialogContent className="border-destructive/50">
                <AlertDialogHeader className="flex flex-col items-center gap-2">
                    <div className="p-3 rounded-full bg-destructive/10 text-destructive">
                        <WifiOff className="h-6 w-6" />
                    </div>
                    <AlertDialogTitle>Sem conexão</AlertDialogTitle>
                    <AlertDialogDescription className="text-center">
                        Sua conexão com a internet caiu. O Nexus não poderá processar mensagens até que você esteja online novamente.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction className="w-full bg-destructive hover:bg-destructive/90" onClick={() => window.location.reload()}>
                        <RefreshCw className="mr-2 h-4 w-4" /> Tentar Reconectar
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}