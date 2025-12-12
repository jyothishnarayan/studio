import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { specialists } from '@/lib/mock-data';
import { ArrowLeft, User, Building, MapPin, Phone } from 'lucide-react';

export default function SpecialistsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Suggested Specialists</h1>
          <p className="text-muted-foreground mt-2">
            Based on common conditions, here are some specialists you can consult.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {specialists.map((specialist) => (
          <Card key={specialist.id} className="flex flex-col">
            <CardHeader className="flex flex-row items-center gap-4">
               <Avatar className="h-12 w-12">
                  <AvatarImage src={specialist.avatarUrl} />
                  <AvatarFallback><User /></AvatarFallback>
                </Avatar>
              <div>
                <CardTitle>{specialist.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{specialist.designation}</p>
              </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <Building className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                <span>{specialist.organization}</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                <span>{specialist.location}</span>
              </div>
               <div className="flex items-start gap-3 text-sm">
                <Phone className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                <span>{specialist.contact}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
