'use client';
import { useState } from 'react';
import type { Comment } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Share2, MessageCircle, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AnimatePresence, motion } from 'framer-motion';

type CommentSectionProps = {
  filmId: string;
  initialComments: Comment[];
};

export default function CommentSection({ filmId, initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() === '') return;

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      const comment: Comment = {
        id: `c${Date.now()}`,
        filmId,
        author: 'Guest', // In a real app, this would be the logged-in user
        text: newComment,
        timestamp: new Date().toISOString(),
      };
      setComments([comment, ...comments]);
      setNewComment('');
      setIsSubmitting(false);
    }, 500);
  };
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: document.title,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link Copied!",
        description: "The film's link has been copied to your clipboard.",
      });
    }
  }

  return (
    <Card className="mt-8 bg-card/50">
      <CardHeader className="flex-row items-center justify-between">
        <div className="flex items-center gap-2">
            <MessageCircle className="w-6 h-6" />
            <CardTitle>Discussion ({comments.length})</CardTitle>
        </div>
        <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="mr-2 h-4 w-4" />
            Share
        </Button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="mb-6">
          <div className="grid w-full gap-2">
            <Textarea
              placeholder="Leave a public message for the filmmaker..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
            />
            <Button type="submit" disabled={isSubmitting} className="justify-self-end w-32">
              {isSubmitting ? 'Posting...' : <>Post <Send className="ml-2 h-4 w-4" /></>}
            </Button>
          </div>
        </form>
        <Separator className="my-6" />
        <div className="space-y-6">
          <AnimatePresence>
          {comments.length > 0 ? (
            comments.map((comment, i) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-4"
              >
                <Avatar>
                  <AvatarFallback>{comment.author.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{comment.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(comment.timestamp).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <p className="text-sm mt-1 text-foreground/90">{comment.text}</p>
                </div>
              </motion.div>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-4">
              Be the first to leave a comment!
            </p>
          )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
