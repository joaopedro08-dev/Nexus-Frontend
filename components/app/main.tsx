"use client"

import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import { Sparkles, RefreshCw, Code2, PencilIcon, Lamp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Spinner } from "@/components/ui/spinner";
import { sendMessage } from "@/services/send-message";
import { getMessages } from "@/services/get-messages";

import { OfflineAlert } from "@/components/chat/offline-alert";
import { ChatMessage } from "@/components/chat/chat-message";
import { CameraDialog } from "@/components/chat/camera-dialog";
import { ChatInput } from "@/components/chat/chat-input";

const suggestions = [
    { title: "Código", text: "Refatorar componente React", icon: <Code2 className="w-4 h-4" />, color: "text-green-500", bgColor: "bg-green-500/10" },
    { title: "Escrita", text: "Revisar e-mail profissional", icon: <PencilIcon className="w-4 h-4" />, color: "text-blue-500", bgColor: "bg-blue-500/10" },
    { title: "Ideias", text: "Posts para Instagram sobre IA", icon: <Lamp className="w-4 h-4" />, color: "text-yellow-500", bgColor: "bg-yellow-500/10" },
    { title: "Chat", text: "Praticar conversação em Inglês", icon: <Sparkles className="w-4 h-4" />, color: "text-purple-500", bgColor: "bg-purple-500/10" }
];

export default function Main() {
    const [inputValue, setInputValue] = useState("");
    const [loading, setLoading] = useState(false);
    const [isLoadingHistory, setIsLoadingHistory] = useState(true);
    const [messages, setMessages] = useState<any[]>([]);
    const [hasMessage, setHasMessage] = useState(false);
    const [files, setFiles] = useState<{ file: File | Blob; url: string }[]>([]);
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    const scrollRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        async function load() {
            try {
                setIsLoadingHistory(true);
                const data = await getMessages();
                if (data && data.length > 0) {
                    setMessages(data);
                    setHasMessage(true);
                }
            } catch (err) {
                toast.error("Erro ao carregar histórico.");
            } finally {
                setIsLoadingHistory(false);
            }
        }
        load();
    }, []);

    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFiles = Array.from(e.target.files || []);
        const newFiles = selectedFiles.map(file => ({ file, url: URL.createObjectURL(file) }));
        setFiles(prev => [...prev, ...newFiles]);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const removeFile = (index: number) => {
        setFiles(prev => {
            const newFiles = [...prev];
            URL.revokeObjectURL(newFiles[index].url);
            newFiles.splice(index, 1);
            return newFiles;
        });
    };

    const handleSubmit = async () => {
        if ((!inputValue.trim() && files.length === 0) || loading) return;
        const textToSend = inputValue;
        const filesToSend = [...files];
        setLoading(true);
        setHasMessage(true);
        setInputValue("");
        setFiles([]);

        try {
            let base64String = undefined;
            if (filesToSend.length > 0) {
                const reader = new FileReader();
                base64String = await new Promise((res) => {
                    reader.readAsDataURL(filesToSend[0].file);
                    reader.onload = () => res(reader.result as string);
                });
            }
            await sendMessage(textToSend, base64String as string);
            const updated = await getMessages();
            setMessages(updated);
            filesToSend.forEach(f => URL.revokeObjectURL(f.url));
        } catch (error) {
            toast.error("Erro ao enviar.");
        } finally {
            setLoading(false);
        }
    };

    if (isLoadingHistory) {
        return (
            <div className="flex h-[80vh] w-full items-center justify-center">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-4"
                >
                    <Spinner className="h-10 w-10 text-primary" />
                    <p className="text-sm font-medium text-muted-foreground animate-pulse">Sincronizando com Nexus...</p>
                </motion.div>
            </div>
        );
    }

    return (
        <main className={`flex flex-col items-center px-4 md:px-6 py-10 transition-all duration-700 ease-in-out ${hasMessage ? "justify-start min-h-screen" : "justify-center min-h-[85vh]"}`}>
            <OfflineAlert />
            <CameraDialog isOpen={isCameraOpen} onOpenChange={setIsCameraOpen} onCapture={(file, url) => setFiles(prev => [...prev, { file, url }])} />

            <AnimatePresence>
                {!hasMessage && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center space-y-4 mb-12"
                    >
                        <div className="inline-flex p-3 rounded-full bg-primary/10 text-primary mb-2">
                            <Sparkles className="w-6 h-6 animate-pulse" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-foreground">Como posso ajudar hoje?</h2>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className={`w-full max-w-3xl flex flex-col gap-8 ${hasMessage ? "grow pb-40" : ""}`}>
                {hasMessage && (
                    <div className="flex flex-col gap-6 w-full">
                        <AnimatePresence initial={false}>
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={msg.id || idx}
                                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChatMessage msg={msg} onCopy={(code) => { navigator.clipboard.writeText(code); toast.success("Copiado!"); }} />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        
                        {loading && (
                            <motion.div 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex gap-3 items-center"
                            >
                                <div className="p-2 rounded-xl bg-primary/10 text-primary">
                                    <RefreshCw className="h-4 w-4 animate-spin" />
                                </div>
                                <span className="text-xs font-medium text-muted-foreground">Nexus está pensando...</span>
                            </motion.div>
                        )}
                        <div ref={scrollRef} />
                    </div>
                )}

                <motion.div 
                    layout
                    className={`${hasMessage ? "fixed bottom-8 left-0 right-0 px-4 md:px-6 max-w-3xl mx-auto w-full z-50" : "w-full"}`}
                >
                    <ChatInput 
                        inputValue={inputValue}
                        setInputValue={setInputValue}
                        loading={loading}
                        files={files}
                        onRemoveFile={removeFile}
                        onFileClick={() => fileInputRef.current?.click()}
                        onCameraClick={() => setIsCameraOpen(true)}
                        onSubmit={handleSubmit}
                        onFileChange={handleFileChange}
                        fileInputRef={fileInputRef}
                    />

                    {!hasMessage && (
                        <motion.div 
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0 },
                                visible: {
                                    opacity: 1,
                                    transition: { staggerChildren: 0.05 }
                                }
                            }}
                            className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-6"
                        >
                            {suggestions.map((item, index) => (
                                <motion.button 
                                    key={index}
                                    variants={{
                                        hidden: { opacity: 0, y: 10 },
                                        visible: { opacity: 1, y: 0 }
                                    }}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    disabled={loading} 
                                    onClick={() => setInputValue(item.text)} 
                                    className="flex items-center gap-2 p-3 rounded-2xl border border-border bg-card/50 hover:bg-muted/50 transition-all text-left"
                                >
                                    <div className={`p-2 rounded-xl shrink-0 ${item.bgColor} ${item.color}`}>{item.icon}</div>
                                    <span className="text-xs text-muted-foreground truncate font-medium">{item.text}</span>
                                </motion.button>
                            ))}
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </main>
    );
}