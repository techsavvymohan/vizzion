import { motion } from "motion/react";
import { Stories } from "./Stories";
import { Post } from "./Post";

const mockPosts = [
  {
    id: "1",
    username: "alex_dev",
    userAvatar: "https://images.unsplash.com/photo-1642546517813-5db91830157c?w=150",
    postImage: "https://images.unsplash.com/photo-1683429661196-ef8576636cae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU1MzUzMzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Beautiful morning hike in the mountains! The view was absolutely breathtaking 🏔️",
    likes: 1247,
    timeAgo: "2 hours ago",
    isLiked: false,
  },
  {
    id: "2",
    username: "sara_design",
    userAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
    postImage: "https://images.unsplash.com/photo-1632234341225-d519182894ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBhZXN0aGV0aWMlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc1NTM1OTA2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    caption: "Perfect afternoon coffee break ☕ Working on some new designs today!",
    likes: 823,
    timeAgo: "4 hours ago",
    isLiked: true,
  },
  {
    id: "3",
    username: "mike_photo",
    userAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    postImage: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150",
    caption: "Golden hour vibes ✨ Sometimes you just need to stop and appreciate the simple moments.",
    likes: 2156,
    timeAgo: "6 hours ago",
    isLiked: false,
  },
];

export function Feed() {
  return (
    <motion.div 
      className="pb-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Stories />
      <div className="px-4 pt-4 space-y-6">
        {mockPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ 
              delay: index * 0.2,
              type: "spring",
              stiffness: 300,
              damping: 30
            }}
          >
            <Post {...post} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}