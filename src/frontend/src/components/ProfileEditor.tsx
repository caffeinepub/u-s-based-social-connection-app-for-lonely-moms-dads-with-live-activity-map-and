import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { US_STATES } from '../constants/usStates';
import { ParentRole } from '../backend';
import { toast } from 'sonner';

interface ProfileEditorProps {
  onClose: () => void;
}

export default function ProfileEditor({ onClose }: ProfileEditorProps) {
  const { data: userProfile } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();

  const [displayName, setDisplayName] = useState('');
  const [parentRole, setParentRole] = useState<ParentRole>(ParentRole.mom);
  const [state, setState] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName);
      setParentRole(userProfile.parentRole);
      setState(userProfile.location.state);
      setCity(userProfile.location.city || '');
    }
  }, [userProfile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!displayName.trim()) {
      toast.error('Please enter your name');
      return;
    }

    if (!state) {
      toast.error('Please select your state');
      return;
    }

    try {
      await saveProfile.mutateAsync({
        displayName: displayName.trim(),
        parentRole,
        location: {
          state,
          city: city.trim() || undefined,
        },
        available: userProfile?.available || false,
      });
      toast.success('Profile updated successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to update profile. Please try again.');
      console.error('Profile update error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="edit-displayName">Your Name</Label>
        <Input
          id="edit-displayName"
          placeholder="What should we call you?"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label>I am a</Label>
        <RadioGroup value={parentRole} onValueChange={(v) => setParentRole(v as ParentRole)}>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value={ParentRole.mom} id="edit-mom" />
            <Label htmlFor="edit-mom" className="font-normal cursor-pointer">Mom</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value={ParentRole.dad} id="edit-dad" />
            <Label htmlFor="edit-dad" className="font-normal cursor-pointer">Dad</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value={ParentRole.other} id="edit-other" />
            <Label htmlFor="edit-other" className="font-normal cursor-pointer">Parent/Guardian</Label>
          </div>
        </RadioGroup>
      </div>

      <div className="space-y-2">
        <Label htmlFor="edit-state">State</Label>
        <Select value={state} onValueChange={setState} required>
          <SelectTrigger id="edit-state">
            <SelectValue placeholder="Select your state" />
          </SelectTrigger>
          <SelectContent>
            {US_STATES.map((s) => (
              <SelectItem key={s.code} value={s.code}>
                {s.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="edit-city">City (optional)</Label>
        <Input
          id="edit-city"
          placeholder="e.g., Austin"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1" disabled={saveProfile.isPending}>
          {saveProfile.isPending ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Saving...
            </>
          ) : (
            'Save Changes'
          )}
        </Button>
      </div>
    </form>
  );
}
