import { Heart, MessageCircle, Sparkles, Settings as SettingsIcon } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Settings } from "./Settings";

export function Header() {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 right-0 glass border-b border-white/30 px-4 py-4 z-40"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex items-center justify-between max-w-sm mx-auto">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="relative">
              <motion.div 
                className="w-10 h-10 gradient-primary rounded-2xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <Sparkles className="w-5 h-5 text-white" />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <motion.h1 
                className="text-xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 bg-clip-text text-transparent"
                animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Bizzin
              </motion.h1>
              <motion.p 
                className="text-xs text-muted-foreground -mt-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Be Social, Be You
              </motion.p>
            </div>
          </motion.div>
          
          <div className="flex items-center gap-1">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="sm" className="relative p-2 hover:bg-white/20 rounded-xl">
                <Heart className="h-5 w-5" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs gradient-primary animate-pulse"
                >
                  3
                </Badge>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button variant="ghost" size="sm" className="relative p-2 hover:bg-white/20 rounded-xl">
                <MessageCircle className="h-5 w-5" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs gradient-accent animate-bounce"
                >
                  2
                </Badge>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="ghost" 
                size="sm" 
                className="p-2 hover:bg-white/20 rounded-xl"
                onClick={() => setShowSettings(true)}
              >
                <motion.div
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.3 }}
                >
                  <SettingsIcon className="h-5 w-5" />
                </motion.div>
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <Settings isOpen={showSettings} onClose={() => setShowSettings(false)} />
    </>
  );
}