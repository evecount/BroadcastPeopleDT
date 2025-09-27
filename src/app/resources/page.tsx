
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

const articles = [
  // Pre-Production
  { title: 'The Role of the Producer: From Idea to Greenlight', stage: 'Pre-Production' },
  { title: 'Screenwriting 101: Crafting a Compelling Story', stage: 'Pre-Production' },
  { title: 'Breaking Down the Script: Budgets and Schedules', stage: 'Pre-Production' },
  { title: 'Casting: Finding the Perfect Actors for Your Story', stage: 'Pre-Production' },
  { title: 'Location Scouting: Finding the Right Backdrop', stage: 'Pre-Production' },
  { title: 'The Director\'s Vision: Creating a Lookbook and Storyboards', stage: 'Pre-Production' },
  { title: 'Building Your Crew: Key Roles in Pre-Production', stage: 'Pre-Production' },
  // Production
  { title: 'The Director on Set: Leading the Creative Vision', stage: 'Production' },
  { title: 'The Cinematographer\'s Craft: Capturing the Story', stage: 'Production' },
  { title: 'The Assistant Director (AD): Keeping the Production on Track', stage: 'Production' },
  { title: 'Production Sound: The Importance of Clean Audio', stage: 'Production' },
  { title: 'Production Design: Building the World of the Film', stage: 'Production' },
  { title: 'Gaffer & Grip: The Unsung Heroes of Lighting', stage: 'Production' },
  { title: 'The Role of the Script Supervisor: Ensuring Continuity', stage: 'Production' },
  // Post-Production
  { title: 'The Art of Editing: Shaping the Narrative', stage: 'Post-Production' },
  { title: 'Sound Design & Mixing: Creating the Auditory Landscape', stage: 'Post-Production' },
  { title: 'The Composer\'s Role: Scoring Your Film', stage: 'Post-Production' },
  { title: 'Color Grading: Setting the Mood and Tone', stage: 'Post-Production' },
  // Distribution & Marketing
  { title: 'Navigating the Film Festival Circuit', stage: 'Distribution' },
  { title: 'Marketing Your Film: Finding Your Audience', stage: 'Distribution' },
  // Key Roles
  { title: 'What is a Director?', stage: 'Key Roles' },
  { title: 'What is a Producer?', stage: 'Key Roles' },
  { title: 'What is a Director of Photography?', stage: 'Key Roles' },
  { title: 'What is a Production Designer?', stage: 'Key Roles' },
  { title: 'What is an Editor?', stage: 'Key Roles' },
  { title: 'What is a Screenwriter?', stage: 'Key Roles' },
  { title: 'What is a First Assistant Director (1st AD)?', stage: 'Key Roles' },
  { title: 'What is a Gaffer?', stage: 'Key Roles' },
  { title: 'What is a Key Grip?', stage: 'Key Roles' },
  { title: 'What is a Production Assistant (PA)?', stage: 'Key Roles' },
];


export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 font-headline">
          Filmmaking Resources
        </h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">
          A collection of guides to help you understand the various roles and stages involved in a standard film production.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <Card key={article.title} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-lg">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <CardTitle className="text-xl leading-tight font-headline">{article.title}</CardTitle>
                <CardDescription className="mt-1">{article.stage}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
