import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { UserProfile } from '../backend';
import { useEffect } from 'react';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      queryClient.invalidateQueries({ queryKey: ['activeUsers'] });
    },
  });
}

export function useActiveUsers() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['activeUsers'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getActiveUsers();
    },
    enabled: !!actor && !actorFetching,
    refetchInterval: 30000, // Poll every 30 seconds
    retry: 2,
  });
}

export function useUpdateAvailability() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (isAvailable: boolean) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateAvailability(isAvailable);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      queryClient.invalidateQueries({ queryKey: ['activeUsers'] });
    },
  });
}

export function useHeartbeat() {
  const { actor } = useActor();
  const { data: userProfile } = useGetCallerUserProfile();

  useEffect(() => {
    if (!actor || !userProfile) return;

    // Send initial heartbeat
    actor.heartbeat().catch((err) => console.error('Heartbeat error:', err));

    // Send heartbeat every 2 minutes
    const interval = setInterval(() => {
      actor.heartbeat().catch((err) => console.error('Heartbeat error:', err));
    }, 120000);

    return () => clearInterval(interval);
  }, [actor, userProfile]);
}
