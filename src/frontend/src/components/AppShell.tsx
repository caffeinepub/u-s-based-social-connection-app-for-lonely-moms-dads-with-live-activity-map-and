import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MapPin, MessageCircle, User, Heart } from 'lucide-react';
import MapScreen from '../screens/MapScreen';
import ChatScreen from '../screens/ChatScreen';
import SignedInStatus from './SignedInStatus';
import ProfileEditor from './ProfileEditor';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

export default function AppShell() {
  const [activeTab, setActiveTab] = useState<'map' | 'chat'>('map');
  const [showProfileEditor, setShowProfileEditor] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/app-logo.dim_512x512.png" 
              alt="ParentConnect" 
              className="h-10 w-10 rounded-full"
            />
            <div>
              <h1 className="text-lg font-semibold tracking-tight">ParentConnect</h1>
              <p className="text-xs text-muted-foreground">Find friendship, share support</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowProfileEditor(true)}
              className="rounded-full"
            >
              <User className="h-5 w-5" />
            </Button>
            <SignedInStatus />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'map' | 'chat')} className="h-full">
          <div className="border-b border-border/40 bg-muted/30">
            <div className="container px-4">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 bg-transparent">
                <TabsTrigger 
                  value="map" 
                  className="data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2"
                >
                  <MapPin className="h-4 w-4" />
                  Activity Map
                </TabsTrigger>
                <TabsTrigger 
                  value="chat"
                  className="data-[state=active]:bg-background data-[state=active]:shadow-sm gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  Find a Friend
                </TabsTrigger>
              </TabsList>
            </div>
          </div>

          <TabsContent value="map" className="mt-0 h-full">
            <MapScreen />
          </TabsContent>

          <TabsContent value="chat" className="mt-0 h-full">
            <ChatScreen />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/30 py-6">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1.5">
            Built with <Heart className="h-4 w-4 fill-rose-500 text-rose-500" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline underline-offset-4 hover:text-foreground transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="mt-2 text-xs">© {new Date().getFullYear()} ParentConnect. A safe space for parents.</p>
        </div>
      </footer>

      {/* Profile Editor Dialog */}
      <Dialog open={showProfileEditor} onOpenChange={setShowProfileEditor}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Edit Profile</DialogTitle>
          </DialogHeader>
          <ProfileEditor onClose={() => setShowProfileEditor(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
