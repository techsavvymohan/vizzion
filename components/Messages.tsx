import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Search, Edit } from "lucide-react";
import { Badge } from "./ui/badge";

const conversations = [
  {
    id: "1",
    name: "Alex Thompson",
    avatar: "https://images.unsplash.com/photo-1642546517813-5db91830157c?w=150",
    lastMessage: "Hey! How was your day?",
    time: "2m",
    unread: 2,
    isOnline: true,
  },
  {
    id: "2",
    name: "Sara Williams",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
    lastMessage: "Thanks for the coffee recommendation!",
    time: "1h",
    unread: 0,
    isOnline: true,
  },
  {
    id: "3",
    name: "Mike Johnson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    lastMessage: "The photos turned out amazing! 📸",
    time: "3h",
    unread: 1,
    isOnline: false,
  },
  {
    id: "4",
    name: "Emma Davis",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    lastMessage: "See you at the art gallery tomorrow",
    time: "1d",
    unread: 0,
    isOnline: false,
  },
  {
    id: "5",
    name: "John Wilson",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    lastMessage: "Just landed in Tokyo! ✈️",
    time: "2d",
    unread: 0,
    isOnline: false,
  },
];

export function Messages() {
  return (
    <div className="pb-20 pt-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 mb-4">
        <h2 className="text-xl font-bold">Messages</h2>
        <Button variant="ghost" size="sm">
          <Edit className="h-6 w-6" />
        </Button>
      </div>

      {/* Search */}
      <div className="px-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search messages"
            className="pl-10 bg-input-background border-none rounded-xl"
          />
        </div>
      </div>

      {/* Conversations */}
      <div>
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            className="flex items-center gap-3 px-4 py-3 hover:bg-muted/50 transition-colors"
          >
            <div className="relative">
              <Avatar className="h-12 w-12">
                <AvatarImage src={conversation.avatar} alt={conversation.name} />
                <AvatarFallback>{conversation.name[0]}</AvatarFallback>
              </Avatar>
              {conversation.isOnline && (
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-card rounded-full" />
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-medium truncate">{conversation.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{conversation.time}</span>
                  {conversation.unread > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                    >
                      {conversation.unread}
                    </Badge>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted-foreground truncate">
                {conversation.lastMessage}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}