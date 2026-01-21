"use client"

import { InputGroupTextarea } from "@/components/ui/input-group";
import { Button } from "@/components/ui/button";
import { ArrowUpIcon, ImagePlus, Camera, Sparkles, X, ImageIcon, FileType, FileText } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useRef } from "react";

interface ChatInputProps {
    inputValue: string;
    setInputValue: (val: string) => void;
    loading: boolean;
    files: { file: File | Blob; url: string }[];
    onRemoveFile: (index: number) => void;
    onFileClick: () => void;
    onCameraClick: () => void;
    onSubmit: () => void;
    onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    fileInputRef: React.RefObject<HTMLInputElement | null>;
}

export function ChatInput({
    inputValue,
    setInputValue,
    loading,
    files,
    onRemoveFile,
    onFileClick,
    onCameraClick,
    onSubmit,
    onFileChange,
    fileInputRef
}: ChatInputProps) {
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSubmit();
        }
    };

    return (
        <div className="bg-card/80 backdrop-blur-xl border border-border p-2 rounded-3xl shadow-2xl transition-all focus-within:ring-2 focus-within:ring-primary/20">
            {files.length > 0 && (
                <div className="w-full flex justify-start flex-wrap gap-2 px-3 pt-2">
                    {files.map((fileObj, index) => (
                        <div key={index} className="relative w-14 h-14 group shrink-0">
                            <img src={fileObj.url} className="w-full h-full object-cover rounded-xl border border-muted shadow-sm" alt="Preview" />
                            <button onClick={() => onRemoveFile(index)} className="absolute -top-1.5 -right-1.5 bg-destructive text-destructive-foreground rounded-full p-0.5 hover:scale-110 transition-transform">
                                <X className="h-3 w-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <InputGroupTextarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Mande sua ideia..."
                className="min-h-12.5 max-h-60 w-full resize-none border-0 bg-transparent p-4 focus-visible:ring-0 text-base text-foreground"
                onKeyDown={handleKeyDown}
            />

            <div className="flex items-center justify-between px-2 pt-1 pb-1">
                <div className="flex items-center gap-1">
                    <input type="file" className="hidden" ref={fileInputRef} onChange={onFileChange} accept="image/*" />
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-muted" onClick={onFileClick}>
                        <ImagePlus className="h-5 w-5 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-muted" onClick={onCameraClick}>
                        <Camera className="h-5 w-5 text-muted-foreground" />
                    </Button>
                    <div className="h-4 w-px bg-border mx-1" />
                    <DropdownMenu modal={false}>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="rounded-full gap-2 text-xs font-semibold h-9 px-4 hover:bg-primary/5 text-foreground">
                                <Sparkles className="h-4 w-4 text-yellow-500" /> Criar
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start" className="w-48 bg-card border-border">
                            <DropdownMenuLabel className="text-foreground">Ações de IA</DropdownMenuLabel>
                            <DropdownMenuGroup>
                                <DropdownMenuItem onClick={() => setInputValue("Crie uma imagem sobre: ")} className="gap-2 cursor-pointer">
                                    <ImageIcon className="h-4 w-4 text-muted-foreground" /> Imagem
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setInputValue("Gere um PDF de: ")} className="gap-2 cursor-pointer">
                                    <FileType className="h-4 w-4 text-muted-foreground" /> PDF
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setInputValue("Escreva um documento sobre: ")} className="gap-2 cursor-pointer">
                                    <FileText className="h-4 w-4 text-muted-foreground" /> Documentos
                                </DropdownMenuItem>
                            </DropdownMenuGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
                <Button 
                    onClick={onSubmit} 
                    disabled={(!inputValue.trim() && files.length === 0) || loading} 
                    size="icon" 
                    className={`h-10 w-10 rounded-full transition-all duration-300 ${(inputValue.trim() || files.length > 0) ? "scale-105 shadow-lg shadow-primary/20 bg-primary text-primary-foreground" : "opacity-40 bg-muted text-muted-foreground"}`}
                >
                    {loading ? <Spinner className="h-4 w-4" /> : <ArrowUpIcon className="h-5 w-5" />}
                </Button>
            </div>
        </div>
    );
}