"use client"

import ReactMarkdown from "react-markdown";
import remarkGfm from 'remark-gfm';
import { Sparkles, User2, Copy } from "lucide-react";

interface ChatMessageProps {
    msg: any;
    onCopy: (code: string) => void;
}

export function ChatMessage({ msg, onCopy }: ChatMessageProps) {
    const isAi = msg.sender === "ai";

    return (
        <div className={`flex flex-col ${msg.sender === "user" ? "items-end animate-in slide-in-from-right-5" : "items-start animate-in slide-in-from-left-5"} duration-500`}>
            <div className={`flex gap-3 max-w-[92%] md:max-w-[93.5%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className={`mt-1 p-2 rounded-xl h-9 w-9 shrink-0 flex items-center justify-center shadow-sm ${isAi ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                    {isAi ? <Sparkles className="h-5 w-5" /> : <User2 className="h-5 w-5" />}
                </div>

                <div className={`flex flex-col gap-1.5 min-w-0 ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                    <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all overflow-hidden ${msg.sender === "user" ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-card border border-border text-foreground rounded-tl-none w-full"}`}>

                        <div className="wrap-break-word">
                            {isAi ? (
                                <div className="prose prose-sm dark:prose-invert max-w-none overflow-x-auto">
                                    <ReactMarkdown
                                        remarkPlugins={[remarkGfm]}
                                        components={{
                                            p: ({ children }) => <p className="mb-4 last:mb-0 leading-relaxed">{children}</p>,
                                            a: ({ href, children }) => (
                                                <a
                                                    href={href}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-muted-foreground underline underline-offset-2 hover:opacity-80"
                                                >
                                                    {children}
                                                </a>
                                            ),
                                            li: ({ children }) => <li className="mb-2 mt-2 leading-relaxed">{children}</li>,
                                            code: ({ inline, className, children, ...props }: any) => {
                                                const match = /language-(\w+)/.exec(className || '');
                                                const codeString = String(children).replace(/\n$/, '');
                                                return !inline ? (
                                                    <div className="my-4 overflow-hidden rounded-lg border border-border bg-background/50">
                                                        <div className="flex items-center justify-between bg-muted/50 px-4 py-1.5 border-b border-border">
                                                            <span className="text-[10px] font-mono text-muted-foreground uppercase">{match ? match[1] : 'code'}</span>
                                                            <button onClick={() => onCopy(codeString)} className="hover:text-primary transition-colors">
                                                                <Copy className="h-3.5 w-3.5" />
                                                            </button>
                                                        </div>
                                                        <pre className="overflow-x-auto p-4 font-mono text-xs text-foreground"><code>{children}</code></pre>
                                                    </div>
                                                ) : (
                                                    <code className="rounded bg-muted/80 px-1.5 py-0.5 font-mono text-[13px] font-medium" {...props}>{children}</code>
                                                );
                                            }
                                        }}
                                    >
                                        {msg.text}
                                    </ReactMarkdown>
                                </div>
                            ) : (
                                <p className="whitespace-pre-wrap">{msg.text}</p>
                            )}
                        </div>

                        {msg.imageUrl && (
                            <div className="mt-4 rounded-lg overflow-hidden border border-black/5 dark:border-white/10">
                                <img
                                    src={msg.imageUrl}
                                    className="max-h-80 w-auto object-contain mx-auto"
                                    alt="Conteúdo enviado"
                                />
                            </div>
                        )}
                    </div>

                    <span className="text-[10px] font-medium opacity-50 tracking-tighter uppercase px-1">
                        {msg.createdAt}
                    </span>
                </div>
            </div>
        </div >
    );
}