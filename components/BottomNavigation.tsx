import { Home, Search, Plus, MessageCircle, User } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'add', icon: Plus, label: 'Add Post' },
    { id: 'messages', icon: MessageCircle, label: 'Messages' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <motion.div 
      className="fixed bottom-0 left-0 right-0 glass border-t border-white/30 px-4 py-3 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex justify-around items-center max-w-sm mx-auto">
        {tabs.map((tab, index) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isAddButton = tab.id === 'add';
          
          return (
            <motion.div
              key={tab.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onTabChange(tab.id)}
                className={`relative p-3 hover:bg-white/20 rounded-2xl transition-all duration-300 ${
                  isAddButton 
                    ? 'gradient-primary text-white shadow-lg hover:shadow-xl transform hover:scale-105' 
                    : ''
                }`}
              >
                {isActive && !isAddButton && (
                  <motion.div
                    className="absolute inset-0 gradient-primary rounded-2xl opacity-20"
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative z-10"
                >
                  <Icon 
                    className={`h-6 w-6 transition-all duration-300 ${
                      isActive && !isAddButton ? 'text-pink-500 drop-shadow-sm' : 
                      isAddButton ? 'text-white' :
                      'text-muted-foreground hover:text-foreground'
                    }`} 
                  />
                </motion.div>

                {isActive && !isAddButton && (
                  <motion.div
                    className="absolute -bottom-1 left-1/2 w-1 h-1 bg-pink-500 rounded-full"
                    initial={{ scale: 0, x: "-50%" }}
                    animate={{ scale: 1, x: "-50%" }}
                    transition={{ type: "spring", stiffness: 400 }}
                  />
                )}

                {isAddButton && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    animate={{ boxShadow: ["0 0 20px rgba(255,154,162,0.3)", "0 0 30px rgba(255,154,162,0.6)", "0 0 20px rgba(255,154,162,0.3)"] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </Button>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}