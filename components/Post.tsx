import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PostProps {
  id: string;
  username: string;
  userAvatar: string;
  postImage: string;
  caption: string;
  likes: number;
  timeAgo: string;
  isLiked?: boolean;
}

export function Post({ 
  id, 
  username, 
  userAvatar, 
  postImage, 
  caption, 
  likes, 
  timeAgo,
  isLiked = false 
}: PostProps) {
  const [liked, setLiked] = useState(isLiked);
  const [likeCount, setLikeCount] = useState(likes);
  const [saved, setSaved] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
    if (!liked) {
      setShowHearts(true);
      setTimeout(() => setShowHearts(false), 1000);
    }
  };

  const handleDoubleClick = () => {
    if (!liked) {
      handleLike();
    }
  };

  return (
    <motion.div 
      className="glass border border-white/30 rounded-3xl overflow-hidden card-shadow"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5">
        <motion.div 
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative">
            <Avatar className="h-10 w-10 ring-2 ring-white/50">
              <AvatarImage src={userAvatar} alt={username} />
              <AvatarFallback className="gradient-primary text-white">
                {username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div>
            <p className="font-semibold text-foreground">{username}</p>
            <p className="text-xs text-muted-foreground">Active now</p>
          </div>
        </motion.div>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <Button variant="ghost" size="sm" className="rounded-full hover:bg-white/20">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>

      {/* Image */}
      <div className="relative aspect-square group">
        <motion.div
          onDoubleClick={handleDoubleClick}
          className="cursor-pointer"
          whileTap={{ scale: 0.98 }}
        >
          <ImageWithFallback 
            src={postImage} 
            alt="Post image"
            className="w-full h-full object-cover"
          />
          
          {/* Floating Hearts Animation */}
          <AnimatePresence>
            {showHearts && (
              <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + (i % 2) * 20}%`,
                    }}
                    initial={{ scale: 0, opacity: 0, y: 0 }}
                    animate={{ 
                      scale: [0, 1.2, 0.8], 
                      opacity: [0, 1, 0], 
                      y: -100,
                      rotate: [0, 15, -15, 0]
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ 
                      duration: 1,
                      delay: i * 0.1,
                      ease: "easeOut"
                    }}
                  >
                    <Heart className="w-8 h-8 text-red-500 fill-red-500" />
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.div>
      </div>

      {/* Actions */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-5">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleLike}
                className="p-0 hover:bg-transparent"
              >
                <motion.div
                  animate={liked ? { scale: [1, 1.3, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Heart 
                    className={`h-7 w-7 transition-all duration-300 ${
                      liked ? 'fill-red-500 text-red-500 drop-shadow-lg' : 'text-foreground hover:text-red-500'
                    }`} 
                  />
                </motion.div>
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent">
                <MessageCircle className="h-7 w-7 hover:text-blue-500 transition-colors" />
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
              <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent">
                <Send className="h-7 w-7 hover:text-green-500 transition-colors" />
              </Button>
            </motion.div>
          </div>
          
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setSaved(!saved)}
              className="p-0 hover:bg-transparent"
            >
              <Bookmark 
                className={`h-7 w-7 transition-all duration-300 ${
                  saved ? 'fill-yellow-500 text-yellow-500 drop-shadow-lg' : 'text-foreground hover:text-yellow-500'
                }`} 
              />
            </Button>
          </motion.div>
        </div>

        {/* Likes */}
        <motion.p 
          className="font-semibold mb-3 flex items-center gap-2"
          animate={liked ? { scale: [1, 1.05, 1] } : {}}
        >
          <Sparkles className="w-4 h-4 text-yellow-500" />
          {likeCount.toLocaleString()} likes
        </motion.p>

        {/* Caption */}
        <div className="mb-3 space-y-1">
          <div className="flex flex-wrap items-start gap-2">
            <span className="font-semibold text-foreground">{username}</span>
            <span className="text-foreground leading-relaxed">{caption}</span>
          </div>
          <button className="text-muted-foreground hover:text-foreground transition-colors text-sm">
            View all comments
          </button>
        </div>

        {/* Time */}
        <p className="text-muted-foreground text-sm uppercase tracking-wide">{timeAgo}</p>
      </div>
    </motion.div>
  );
}