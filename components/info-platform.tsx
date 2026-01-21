"use client"

import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function InfoNexus({ children }: { children?: React.ReactNode }) {
    const currentYear = new Date().getFullYear();
    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] sm:max-w-125 p-0 overflow-hidden flex flex-col max-h-[85vh] gap-0 border-primary/20 shadow-2xl bg-background">

                <DialogHeader className="p-6 pb-4 border-b bg-muted/20 text-left">
                    <DialogTitle className="text-2xl font-black uppercase tracking-tighter">
                        Sobre o Nexus
                    </DialogTitle>
                    <DialogDescription className="text-[10px] uppercase font-bold text-primary tracking-widest">
                        Inteligência Independente & Vanguarda Técnica
                    </DialogDescription>
                </DialogHeader>

                <ScrollArea className="flex-1 px-6 py-4 overflow-y-auto">
                    <div className="space-y-6 pb-6 text-sm text-muted-foreground leading-relaxed">

                        <section className="space-y-2">
                            <h4 className="font-bold text-foreground uppercase text-[11px] tracking-widest flex items-center gap-2">
                                <span className="h-1 w-1 bg-primary rounded-full" />
                                Proposta
                            </h4>
                            <p>
                                O <strong>Nexus</strong> não é apenas mais um chat. É uma plataforma projetada para entregar funcionalidades avançadas que as IAs convencionais ainda não exploram, focando em liberdade técnica e fluxos de trabalho otimizados.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-foreground uppercase text-[11px] tracking-widest flex items-center gap-2">
                                <span className="h-1 w-1 bg-primary rounded-full" />
                                Diferenciais
                            </h4>
                            <p>
                                Implementamos recursos experimentais de automação e processamento que priorizam a agilidade. O Nexus opera como um acelerador de produtividade para usuários que buscam mais controle.
                            </p>
                        </section>

                        <section className="space-y-2">
                            <h4 className="font-bold text-foreground uppercase text-[11px] tracking-widest flex items-center gap-2">
                                <span className="h-1 w-1 bg-primary rounded-full" />
                                Stack & Performance
                            </h4>
                            <p>
                                Construído sobre <strong>Next.js 16</strong> e <strong>Tailwind CSS</strong>, garantindo que a experiência seja instantânea e responsiva em qualquer dispositivo.
                            </p>
                        </section>

                        <section className="space-y-2 text-xs opacity-80 border-l-2 border-primary/30 pl-4 italic bg-primary/5 py-2 pr-2">
                            Aviso: Esta é uma plataforma independente e não oficial. O foco aqui é a demonstração de novas possibilidades em interface e interação com modelos de linguagem.
                        </section>
                    </div>
                </ScrollArea>

                <div className="p-5 bg-muted/50 border-t mt-auto">
                    <DialogDescription className="text-sm m-auto">
                        © {currentYear} <span className="font-black">Nexus</span> • Desenvolvido por João Pedro Dala Dea Mello
                    </DialogDescription>
                </div>
            </DialogContent>
        </Dialog>
    );
}