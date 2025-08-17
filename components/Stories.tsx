import { motion } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Plus, Sparkles } from "lucide-react";

interface Story {
  id: string;
  username: string;
  avatar: string;
  hasNewStory: boolean;
}

const stories: Story[] = [
  { id: "your-story", username: "Your Story", avatar: "", hasNewStory: false },
  { id: "1", username: "alex_dev", avatar: "https://images.unsplash.com/photo-1642546517813-5db91830157c?w=150", hasNewStory: true },
  { id: "2", username: "sara_design", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150", hasNewStory: true },
  { id: "3", username: "mike_photo", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150", hasNewStory: false },
  { id: "4", username: "emma_art", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", hasNewStory: true },
  { id: "5", username: "john_travel", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", hasNewStory: false },
  { id: "6", username: "lisa_food", avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150", hasNewStory: true },
];

export function Stories() {
  return (
    <motion.div 
      className="glass border-b border-white/30 px-4 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
        {stories.map((story, index) => (
          <motion.div 
            key={story.id} 
            className="flex flex-col items-center gap-2 min-w-fit cursor-pointer"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 300 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="relative">
              {story.hasNewStory && (
                <motion.div
                  className="absolute inset-0 gradient-primary rounded-full p-1"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                />
              )}
              
              <div className={`relative ${
                story.hasNewStory 
                  ? 'bg-white p-1 rounded-full' 
                  : ''
              }`}>
                <Avatar className="h-16 w-16 ring-2 ring-white/50">
                  {story.id === "your-story" ? (
                    <motion.div 
                      className="w-full h-full bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center border-2 border-dashed border-pink-300"
                      whileHover={{ borderColor: "#ec4899" }}
                    >
                      <motion.div
                        whileHover={{ rotate: 90 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        <Plus className="h-7 w-7 text-pink-500" />
                      </motion.div>
                    </motion.div>
                  ) : (
                    <>
                      <AvatarImage src={story.avatar} alt={story.username} />
                      <AvatarFallback className="gradient-accent text-white">
                        {story.username[0].toUpperCase()}
                      </AvatarFallback>
                    </>
                  )}
                </Avatar>

                {story.hasNewStory && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-3 h-3 text-white" />
                  </motion.div>
                )}
              </div>
            </div>
            
            <motion.span 
              className="text-xs text-center max-w-[65px] truncate font-medium"
              whileHover={{ color: "#ec4899" }}
            >
              {story.id === "your-story" ? "Your Story" : story.username}
            </motion.span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}