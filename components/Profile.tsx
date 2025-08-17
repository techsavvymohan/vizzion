import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { Settings, UserPlus } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const userPosts = [
  "https://images.unsplash.com/photo-1683429661196-ef8576636cae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBuYXR1cmUlMjBsYW5kc2NhcGV8ZW58MXx8fHwxNzU1MzUzMzcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1632234341225-d519182894ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBhZXN0aGV0aWMlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc1NTM1OTA2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1621002478072-085fefaa529f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5zZXQlMjBvY2VhbiUyMHdhdmVzfGVufDF8fHx8MTc1NTM1OTEyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTUzMjE5NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1648135637145-e9bdedc6aa56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXJzJTIwc3ByaW5nJTIwY29sb3JmdWx8ZW58MXx8fHwxNzU1MzU5MTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  "https://images.unsplash.com/photo-1642546517813-5db91830157c?w=1080",
];

export function Profile() {
  return (
    <div className="pb-20 pt-4">
      {/* Header */}
      <div className="flex items-center justify-between px-4 mb-6">
        <h2 className="text-xl font-bold">your_username</h2>
        <Button variant="ghost" size="sm">
          <Settings className="h-6 w-6" />
        </Button>
      </div>

      {/* Profile Info */}
      <div className="px-4 mb-6">
        <div className="flex items-center gap-6 mb-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src="https://images.unsplash.com/photo-1642546517813-5db91830157c?w=150" />
            <AvatarFallback>You</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex justify-around mb-3">
              <div className="text-center">
                <div className="font-bold">127</div>
                <div className="text-sm text-muted-foreground">Posts</div>
              </div>
              <div className="text-center">
                <div className="font-bold">1.2K</div>
                <div className="text-sm text-muted-foreground">Followers</div>
              </div>
              <div className="text-center">
                <div className="font-bold">843</div>
                <div className="text-sm text-muted-foreground">Following</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div className="mb-4">
          <div className="font-medium mb-1">Your Name</div>
          <p className="text-sm">
            ✨ Living life one moment at a time<br/>
            📸 Photographer & Designer<br/>
            🌍 Traveling the world
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1 rounded-xl">
            Edit Profile
          </Button>
          <Button variant="secondary" className="flex-1 rounded-xl">
            Share Profile
          </Button>
          <Button variant="secondary" size="sm" className="rounded-xl">
            <UserPlus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="px-1">
        <div className="grid grid-cols-3 gap-1">
          {userPosts.concat(userPosts).slice(0, 12).map((image, index) => (
            <div key={index} className="aspect-square relative overflow-hidden">
              <ImageWithFallback
                src={image}
                alt={`Post ${index}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}