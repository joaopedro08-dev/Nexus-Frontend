"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FlipHorizontal, RefreshCw, Check } from "lucide-react";
import Webcam from "react-webcam";
import { useRef, useState, useCallback } from "react";

interface CameraDialogProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    onCapture: (blob: Blob, url: string) => void;
}

export function CameraDialog({ isOpen, onOpenChange, onCapture }: CameraDialogProps) {
    const webcamRef = useRef<Webcam>(null);
    const [capturedImg, setCapturedImg] = useState<string | null>(null);
    const [facingMode, setFacingMode] = useState<"user" | "environment">("user");

    const capture = useCallback(() => {
        const imageSrc = webcamRef.current?.getScreenshot();
        if (imageSrc) setCapturedImg(imageSrc);
    }, [webcamRef]);

    const confirmPhoto = async () => {
        if (capturedImg) {
            const res = await fetch(capturedImg);
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            onCapture(blob, url);
            setCapturedImg(null);
            onOpenChange(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg p-0 overflow-hidden border-none gap-0 bg-background">
                <DialogHeader className="p-4 border-b bg-card">
                    <DialogTitle className="text-xs uppercase tracking-widest font-medium">Capturar Imagem</DialogTitle>
                </DialogHeader>
                <div className="relative aspect-video bg-muted flex items-center justify-center">
                    {capturedImg ? (
                        <img src={capturedImg} className="w-full h-full object-contain" alt="Captura" />
                    ) : (
                        <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="w-full h-full object-cover" videoConstraints={{ facingMode }} mirrored={facingMode === "user"} />
                    )}
                    {!capturedImg && (
                        <Button variant="secondary" size="icon" onClick={() => setFacingMode(prev => prev === "user" ? "environment" : "user")} className="absolute top-4 right-4 rounded-full bg-background/20 backdrop-blur-md text-foreground">
                            <FlipHorizontal className="h-5 w-5" />
                        </Button>
                    )}
                </div>
                <div className="p-6 bg-card flex justify-center items-center gap-4">
                    {capturedImg ? (
                        <>
                            <Button variant="outline" onClick={() => setCapturedImg(null)} className="rounded-full gap-2"><RefreshCw className="h-4 w-4" /> Repetir</Button>
                            <Button onClick={confirmPhoto} className="rounded-full gap-2"><Check className="h-4 w-4" /> Usar Foto</Button>
                        </>
                    ) : (
                        <button onClick={capture} className="h-16 w-16 rounded-full border-4 border-primary/30 p-1 hover:scale-105 transition-all">
                            <div className="w-full h-full rounded-full bg-primary flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full border-2 border-primary-foreground/20" />
                            </div>
                        </button>
                    )}
                </div>
            </DialogContent>
        </Dialog>
    );
}