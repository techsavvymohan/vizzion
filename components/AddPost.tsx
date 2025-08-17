import { useState } from "react";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Textarea } from "./ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Camera, Image as ImageIcon, X } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AddPostProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AddPost({ isOpen, onClose }: AddPostProps) {
  const [caption, setCaption] = useState("");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleImageSelect = () => {
    // Mock image selection - in a real app, this would open file picker
    const mockImages = [
      "https://images.unsplash.com/photo-1683429661196-ef8576636cae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU1MzUzMzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1632234341225-d519182894ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBhZXN0aGV0aWMlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc1NTM1OTA2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    ];
    setSelectedImage(mockImages[Math.floor(Math.random() * mockImages.length)]);
  };

  const handlePost = () => {
    // Mock post creation
    console.log("Creating post with caption:", caption);
    console.log("Image:", selectedImage);
    
    // Reset form
    setCaption("");
    setSelectedImage(null);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Create New Post</DialogTitle>
          <DialogDescription className="text-center">
            Share your thoughts and photos with your followers
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* User Info */}
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://images.unsplash.com/photo-1642546517813-5db91830157c?w=150" />
              <AvatarFallback>You</AvatarFallback>
            </Avatar>
            <span className="font-medium">your_username</span>
          </div>

          {/* Image Selection */}
          {selectedImage ? (
            <div className="relative">
              <ImageWithFallback
                src={selectedImage}
                alt="Selected post image"
                className="w-full aspect-square object-cover rounded-lg"
              />
              <Button
                variant="destructive"
                size="sm"
                className="absolute top-2 right-2 h-8 w-8 rounded-full p-0"
                onClick={() => setSelectedImage(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="border-2 border-dashed border-border rounded-lg p-8">
              <div className="text-center">
                <div className="flex justify-center gap-4 mb-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleImageSelect}
                    className="gap-2"
                  >
                    <Camera className="h-4 w-4" />
                    Camera
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleImageSelect}
                    className="gap-2"
                  >
                    <ImageIcon className="h-4 w-4" />
                    Gallery
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Select a photo to share
                </p>
              </div>
            </div>
          )}

          {/* Caption */}
          <div>
            <Textarea
              placeholder="Write a caption..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="min-h-[100px] resize-none border-none bg-transparent"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handlePost} 
              disabled={!selectedImage}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              Share
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}