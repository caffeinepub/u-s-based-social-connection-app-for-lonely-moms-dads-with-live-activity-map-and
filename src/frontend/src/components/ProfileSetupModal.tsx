import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useSaveCallerUserProfile } from '../hooks/useQueries';
import { US_STATES } from '../constants/usStates';
import { ParentRole } from '../backend';
import { toast } from 'sonner';

interface ProfileSetupModalProps {
  open: boolean;
}

export default function ProfileSetupModal({ open }: ProfileSetupModalProps) {
  const [displayName, setDisplayName] = useState('');
  const [parentRole, setParentRole] = useState<ParentRole>(ParentRole.mom);
  const [state, setState] = useState('');
  const [city, setCity] = useState('');

  const saveProfile = useSaveCallerUserProfile();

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
        available: false,
      });
      toast.success('Profile created successfully!');
    } catch (error) {
      toast.error('Failed to create profile. Please try again.');
      console.error('Profile creation error:', error);
    }
  };

  return (
    <Dialog open={open}>
      <DialogContent className="sm:max-w-md" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Welcome! Let's set up your profile</DialogTitle>
          <DialogDescription>
            Tell us a bit about yourself to get started. This helps other parents connect with you.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="displayName">Your Name *</Label>
            <Input
              id="displayName"
              placeholder="What should we call you?"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>I am a *</Label>
            <RadioGroup value={parentRole} onValueChange={(v) => setParentRole(v as ParentRole)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={ParentRole.mom} id="mom" />
                <Label htmlFor="mom" className="font-normal cursor-pointer">Mom</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={ParentRole.dad} id="dad" />
                <Label htmlFor="dad" className="font-normal cursor-pointer">Dad</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value={ParentRole.other} id="other" />
                <Label htmlFor="other" className="font-normal cursor-pointer">Parent/Guardian</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="state">State *</Label>
            <Select value={state} onValueChange={setState} required>
              <SelectTrigger id="state">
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
            <Label htmlFor="city">City (optional)</Label>
            <Input
              id="city"
              placeholder="e.g., Austin"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" disabled={saveProfile.isPending}>
            {saveProfile.isPending ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Creating Profile...
              </>
            ) : (
              'Continue'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
