import { motion } from "motion/react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun, Palette, Bell, Shield, Info } from "lucide-react";

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Settings({ isOpen, onClose }: SettingsProps) {
  const { theme, toggleTheme } = useTheme();

  const settingsItems = [
    {
      icon: theme === "dark" ? Moon : Sun,
      label: "Dark Mode",
      description: "Switch between light and dark themes",
      action: (
        <Switch
          checked={theme === "dark"}
          onCheckedChange={toggleTheme}
          className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-purple-500 data-[state=checked]:to-pink-500"
        />
      )
    },
    {
      icon: Bell,
      label: "Notifications",
      description: "Manage your notification preferences",
      action: <Switch defaultChecked />
    },
    {
      icon: Shield,
      label: "Privacy",
      description: "Control your privacy settings",
      action: <Switch defaultChecked />
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md glass border-white/30 rounded-3xl">
        <DialogHeader className="space-y-3">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="flex items-center justify-center"
          >
            <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center">
              <Palette className="w-8 h-8 text-white" />
            </div>
          </motion.div>
          
          <DialogTitle className="text-center text-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 bg-clip-text text-transparent">
            Settings
          </DialogTitle>
          
          <DialogDescription className="text-center text-muted-foreground">
            Customize your Bizzin experience with theme and privacy options
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <motion.div
                key={item.label}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center justify-between p-4 glass rounded-2xl border border-white/20 hover:border-white/40 transition-all duration-300">
                  <div className="flex items-center gap-4">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-10 h-10 gradient-accent rounded-xl flex items-center justify-center"
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </motion.div>
                    
                    <div>
                      <Label className="text-base font-semibold text-foreground">
                        {item.label}
                      </Label>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.action}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}

          <Separator className="my-6" />

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
            className="flex items-center justify-center gap-2 p-4 glass rounded-2xl border border-white/20"
          >
            <Info className="w-4 h-4 text-muted-foreground" />
            <p className="text-sm text-muted-foreground text-center">
              Made with ❤️ by the Bizzin Team
            </p>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}