"use client"

import { Button } from "@/components/ui/button";
import { AlertCircleIcon, FlowerIcon } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import DeleteAllMessage from "../delete-all-message";
import InfoPlatform from "../info-platform";
import { deleteAllMessages } from "@/services/delete-message";
import { toast } from "sonner";
import { motion, Variants } from "framer-motion";

interface HeaderProps {
    onChatCleared: () => void;
}

const logoVariants: Variants = {
    initial: { opacity: 0, x: -20 },
    animate: { 
        opacity: 1, 
        x: 0,
        transition: { duration: 0.5, ease: "easeOut" }
    }
};

const actionsVariants: Variants = {
    initial: { opacity: 0, x: 20 },
    animate: { 
        opacity: 1, 
        x: 0,
        transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.1 }
    }
};

const iconHover: Variants = {
    hover: { scale: 1.1, rotate: 5 },
    tap: { scale: 0.9 }
};

export default function Header({ onChatCleared }: HeaderProps) {
    const handleConfirmDelete = async () => {
        const success = await deleteAllMessages();
        if (success) {
            onChatCleared();
            toast.success(success);
        } else {
            toast.error("Erro ao limpar o histórico.");
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 h-16 flex items-center justify-between px-6 border-b border-border/50 bg-background/80 backdrop-blur-xl z-100 transition-all">
            <motion.div 
                className="flex items-center gap-1"
                initial="initial"
                animate="animate"
                variants={logoVariants}
            >
                <DeleteAllMessage onConfirm={handleConfirmDelete}>
                    <motion.div variants={iconHover} whileHover="hover" whileTap="tap">
                        <Button variant="ghost" size="icon" className="hover:bg-primary/5">
                            <FlowerIcon className="text-foreground h-5 w-5" />
                        </Button>
                    </motion.div>
                </DeleteAllMessage>
                <h1 className="text-xl font-medium tracking-tight text-foreground select-none">
                    Nexus
                </h1>
            </motion.div>

            <motion.div 
                className="flex items-center gap-1"
                initial="initial"
                animate="animate"
                variants={actionsVariants}
            >
                <motion.div variants={iconHover} whileHover="hover" whileTap="tap">
                    <ModeToggle />
                </motion.div>
                
                <InfoPlatform>
                    <motion.div variants={iconHover} whileHover="hover" whileTap="tap">
                        <Button variant="ghost" size="icon">
                            <AlertCircleIcon className="w-5 h-5 text-muted-foreground" />
                            <span className="sr-only">Informações</span>
                        </Button>
                    </motion.div>
                </InfoPlatform>
            </motion.div>
        </header>
    );
}