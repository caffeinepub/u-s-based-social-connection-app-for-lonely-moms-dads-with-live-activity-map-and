import { useMemo } from 'react';
import { ActiveUser, UserProfile } from '../backend';
import { US_STATE_COORDINATES } from '../constants/usStateCoordinates';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';

interface ActivityMapProps {
  activeUsers: ActiveUser[];
  currentUserProfile: UserProfile | null | undefined;
}

interface MarkerPosition {
  x: number;
  y: number;
  user: ActiveUser;
}

export default function ActivityMap({ activeUsers, currentUserProfile }: ActivityMapProps) {
  const markers = useMemo(() => {
    const positions: MarkerPosition[] = [];

    activeUsers.forEach((user) => {
      const stateCode = user.profile.location.state;
      const coords = US_STATE_COORDINATES[stateCode];

      if (!coords) return;

      // Add jitter to avoid perfect overlap (±15px random offset)
      const jitterX = (Math.random() - 0.5) * 30;
      const jitterY = (Math.random() - 0.5) * 30;

      positions.push({
        x: coords.x + jitterX,
        y: coords.y + jitterY,
        user,
      });
    });

    return positions;
  }, [activeUsers]);

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'mom':
        return 'Mom';
      case 'dad':
        return 'Dad';
      case 'other':
        return 'Parent';
      default:
        return 'Parent';
    }
  };

  return (
    <div className="relative w-full rounded-lg overflow-hidden border bg-muted/30">
      {/* US Map Background */}
      <img
        src="/assets/generated/us-map-bg.dim_1600x1000.png"
        alt="United States Map"
        className="w-full h-auto opacity-60"
      />

      {/* Markers Overlay */}
      <TooltipProvider>
        <div className="absolute inset-0">
          {markers.map((marker, index) => {
            const isCurrentUser = currentUserProfile && 
              marker.user.profile.displayName === currentUserProfile.displayName &&
              marker.user.profile.location.state === currentUserProfile.location.state;

            return (
              <Tooltip key={index}>
                <TooltipTrigger asChild>
                  <div
                    className="absolute cursor-pointer"
                    style={{
                      left: `${marker.x}%`,
                      top: `${marker.y}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div
                      className={`h-4 w-4 rounded-full ${
                        isCurrentUser ? 'bg-chart-4' : 'bg-primary'
                      } animate-pulse shadow-lg ${
                        isCurrentUser ? 'shadow-chart-4/50' : 'shadow-primary/50'
                      }`}
                      style={{
                        animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                      }}
                    />
                    <div
                      className={`absolute inset-0 h-4 w-4 rounded-full ${
                        isCurrentUser ? 'bg-chart-4' : 'bg-primary'
                      } opacity-30 animate-ping`}
                    />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs">
                  <div className="space-y-1">
                    <p className="font-semibold">
                      {isCurrentUser ? `${marker.user.profile.displayName} (You)` : marker.user.profile.displayName}
                    </p>
                    <div className="flex items-center gap-2 text-xs">
                      <Badge variant="secondary" className="text-xs">
                        {getRoleLabel(marker.user.profile.parentRole)}
                      </Badge>
                      <span className="text-muted-foreground">
                        {marker.user.profile.location.city
                          ? `${marker.user.profile.location.city}, ${marker.user.profile.location.state}`
                          : marker.user.profile.location.state}
                      </span>
                    </div>
                  </div>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
}
