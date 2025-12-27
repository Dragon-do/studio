import Link from "next/link";
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { hackathons, users } from "@/lib/placeholder-data";
import { HackathonCard } from "@/components/hackathon-card";
import { UserCard } from "@/components/user-card";

export default function Dashboard() {
  return (
    <AppLayout>
      <PageHeader
        title="Welcome back, Alex!"
        description="Here's your personal hub for innovation and collaboration."
      />
      
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold font-headline">Recommended for You</h2>
          <Button variant="ghost" asChild>
            <Link href="/hackathons">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {hackathons.slice(0, 3).map((hackathon) => (
            <HackathonCard key={hackathon.id} hackathon={hackathon} />
          ))}
        </div>
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold font-headline">Find Teammates</h2>
           <Button variant="ghost" asChild>
            <Link href="/users">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
