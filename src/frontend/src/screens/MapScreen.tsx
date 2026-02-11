import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { RefreshCw, Users, MapPin } from 'lucide-react';
import { useGetCallerUserProfile, useActiveUsers, useUpdateAvailability, useHeartbeat } from '../hooks/useQueries';
import ActivityMap from '../components/ActivityMap';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

export default function MapScreen() {
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: activeUsers, isLoading, error, refetch, isFetching } = useActiveUsers();
  const updateAvailability = useUpdateAvailability();

  // Send heartbeat to maintain active status
  useHeartbeat();

  const handleToggleAvailability = async () => {
    if (!userProfile) return;
    try {
      await updateAvailability.mutateAsync(!userProfile.available);
    } catch (error) {
      console.error('Failed to update availability:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="container max-w-6xl mx-auto p-4 space-y-4">
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-96" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-[500px] w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container max-w-6xl mx-auto p-4">
        <Alert variant="destructive">
          <AlertDescription className="flex items-center justify-between">
            <span>Failed to load active users. Please try again.</span>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const activeCount = activeUsers?.length || 0;

  return (
    <div className="container max-w-6xl mx-auto p-4 space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Live Activity Map
              </CardTitle>
              <CardDescription>
                See parents who are online and available to connect right now
              </CardDescription>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isFetching ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label htmlFor="availability-toggle" className="text-base font-medium cursor-pointer">
                  Show me on the map
                </Label>
                <p className="text-sm text-muted-foreground">
                  Let others see you're available to connect
                </p>
              </div>
            </div>
            <Switch
              id="availability-toggle"
              checked={userProfile?.available || false}
              onCheckedChange={handleToggleAvailability}
              disabled={updateAvailability.isPending}
            />
          </div>

          <div className="relative">
            <ActivityMap activeUsers={activeUsers || []} currentUserProfile={userProfile} />
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary animate-pulse shadow-lg shadow-primary/50" />
              <span>{activeCount} {activeCount === 1 ? 'parent' : 'parents'} online now</span>
            </div>
            <span className="text-xs">Updates every 30 seconds</span>
          </div>

          {activeCount === 0 && (
            <Alert>
              <AlertDescription>
                No other parents are currently online. Turn on "Show me on the map" and check back soon!
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
