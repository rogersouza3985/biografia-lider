"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const names = [
  "gabriel more***",
  "lucas silv***",
  "maria fern***",
  "joão pedr***",
  "ana clar***",
  "carlos edu***",
  "rafael cost***",
  "juliana alm***",
  "fernando lim***",
  "rodrigo alv***"
];

export function PurchaseNotification() {
  const [notification, setNotification] = useState<{ name: string; time: number } | null>(null);

  useEffect(() => {
    // Show a new notification every 7 seconds
    const interval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomTime = Math.floor(Math.random() * 10) + 1; // 1 to 10 minutes
      
      setNotification({ name: randomName, time: randomTime });

      // Hide after 4 seconds
      setTimeout(() => {
        setNotification(null);
      }, 4000);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-4 left-4 z-50 pointer-events-none">
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="bg-zinc-900/90 border border-primary/20 backdrop-blur-md rounded-2xl p-4 shadow-2xl flex items-center gap-4 text-white pointer-events-auto"
          >
            <div className="bg-primary/20 p-2 rounded-full">
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">
                <span className="text-primary">{notification.name}</span> comprou o livro!
              </span>
              <span className="text-xs text-zinc-400">
                Há {notification.time} minuto{notification.time > 1 ? "s" : ""}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
