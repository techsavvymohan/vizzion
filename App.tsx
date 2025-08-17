import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ThemeProvider } from "./components/ThemeProvider";
import { Header } from "./components/Header";
import { Feed } from "./components/Feed";
import { Search } from "./components/Search";
import { Profile } from "./components/Profile";
import { Messages } from "./components/Messages";
import { BottomNavigation } from "./components/BottomNavigation";
import { AddPost } from "./components/AddPost";

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const [activeTab, setActiveTab] = useState("home");
  const [showAddPost, setShowAddPost] = useState(false);

  const handleTabChange = (tab: string) => {
    if (tab === "add") {
      setShowAddPost(true);
    } else {
      setActiveTab(tab);
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -20 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4
  };

  const renderActiveTab = () => {
    const components = {
      home: <Feed />,
      search: <Search />,
      messages: <Messages />,
      profile: <Profile />
    };

    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
          className="min-h-screen"
        >
          {components[activeTab] || <Feed />}
        </motion.div>
      </AnimatePresence>
    );
  };

  return (
    <div className="min-h-screen">
      {/* Enhanced Background - Light Mode */}
      <div className="fixed inset-0 -z-10 dark:hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-50/50 via-purple-50/30 to-orange-50/50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-200/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-200/20 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Enhanced Background - Dark Mode */}
      <div className="fixed inset-0 -z-10 hidden dark:block">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-purple-900/30 to-pink-900/50" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-800/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-pink-800/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-800/10 to-cyan-800/10 rounded-full blur-3xl" />
      </div>

      {/* Fixed Header */}
      <Header />
      
      {/* Main Content */}
      <div className="pt-16 pb-20">
        {renderActiveTab()}
      </div>
      
      {/* Bottom Navigation */}
      <BottomNavigation 
        activeTab={activeTab} 
        onTabChange={handleTabChange} 
      />
      
      {/* Add Post Modal */}
      <AddPost 
        isOpen={showAddPost} 
        onClose={() => setShowAddPost(false)} 
      />
    </div>
  );
}