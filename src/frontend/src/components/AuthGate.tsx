import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Heart, MapPin, MessageCircle, Shield } from 'lucide-react';

export default function AuthGate() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <img 
            src="/assets/generated/app-logo.dim_512x512.png" 
            alt="ParentConnect" 
            className="h-24 w-24 mx-auto mb-4 rounded-full shadow-lg"
          />
          <h1 className="text-4xl font-bold tracking-tight mb-2">ParentConnect</h1>
          <p className="text-xl text-muted-foreground">You're not alone in this journey</p>
        </div>

        <Card className="border-2 shadow-xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl">Welcome to Your Support Network</CardTitle>
            <CardDescription className="text-base">
              A safe, judgment-free space for moms and dads across the U.S. to connect, share, and support each other.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50">
                <MapPin className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold mb-1">See Who's Active</h3>
                <p className="text-sm text-muted-foreground">View parents online near you on our live activity map</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50">
                <MessageCircle className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold mb-1">Instant Connection</h3>
                <p className="text-sm text-muted-foreground">Start a judgment-free chat when you need a friend</p>
              </div>
              <div className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50">
                <Shield className="h-8 w-8 mb-2 text-primary" />
                <h3 className="font-semibold mb-1">Safe & Private</h3>
                <p className="text-sm text-muted-foreground">Your conversations are private and secure</p>
              </div>
            </div>

            <div className="pt-4">
              <Button
                onClick={login}
                disabled={isLoggingIn}
                size="lg"
                className="w-full text-lg h-12"
              >
                {isLoggingIn ? (
                  <>
                    <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Heart className="mr-2 h-5 w-5" />
                    Get Started
                  </>
                )}
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-3">
                Secure login powered by Internet Identity
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-6 max-w-2xl mx-auto">
          Parenting can feel isolating. Whether you need advice, a listening ear, or just someone who understands, 
          ParentConnect is here to help you find the support you deserve.
        </p>
      </div>
    </div>
  );
}
