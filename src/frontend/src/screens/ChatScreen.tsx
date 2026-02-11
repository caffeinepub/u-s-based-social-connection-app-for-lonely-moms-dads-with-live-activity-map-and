import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle } from 'lucide-react';

export default function ChatScreen() {
  return (
    <div className="container max-w-4xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            In Need of a Friend
          </CardTitle>
          <CardDescription>
            Connect instantly with another parent for a judgment-free conversation
          </CardDescription>
        </CardHeader>
        <CardContent className="min-h-[500px] flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <MessageCircle className="h-16 w-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">Chat Feature Coming Soon</p>
            <p className="text-sm max-w-md">
              We're working on bringing you instant, private conversations with other parents. 
              Check back soon!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
