"use client"

import Header from "@/components/app/header";
import Main from "@/components/app/main";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next"

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut"
        }
    },
    exit: {
        opacity: 0,
        y: -20,
        transition: { duration: 0.3 }
    }
};

export default function Page() {
    const [refreshKey, setRefreshKey] = useState(0);

    const handleChatCleared = () => {
        setRefreshKey(prev => prev + 1);
    };

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="w-full min-h-dvh overflow-x-hidden pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] bg-background"
        >
            <motion.div variants={itemVariants} className="fixed top-0 left-0 right-0 z-50">
                <Header onChatCleared={handleChatCleared} />
            </motion.div>

            <motion.div
                variants={itemVariants}
                className="pt-16"
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={refreshKey}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                        <SpeedInsights />
                        <Main />
                    </motion.div>
                </AnimatePresence>
            </motion.div>
        </motion.div>
    );
}