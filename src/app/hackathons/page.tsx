'use client';
import { AppLayout } from "@/components/app-layout";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ListFilter, Search, Loader2, ServerCrash } from "lucide-react";
import { HackathonCard } from "@/components/hackathon-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState, useEffect } from "react";
import { type Hackathon } from "@/lib/types";
import { hackathons as placeholderHackathons } from "@/lib/placeholder-data";


export default function HackathonsPage() {
  const [activeTab, setActiveTab] = useState("global");
  const [allHackathons, setAllHackathons] = useState<Hackathon[]>([]);
  const [filteredHackathons, setFilteredHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchHackathons() {
      setLoading(true);
      setError(null);
      try {
        // Using placeholder data for now.
        // In a real app, this would fetch from Firestore.
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
        const hackathonsList = placeholderHackathons as Hackathon[];
        
        setAllHackathons(hackathonsList);

      } catch (e) {
        console.error("Error setting up hackathons:", e);
        setError("Could not load hackathons.");
      } finally {
        setLoading(false);
      }
    }
    
    fetchHackathons();
  }, []);

  useEffect(() => {
    let currentHackathons = allHackathons;
    
    // Filter by tab
    if (activeTab === 'india') {
      currentHackathons = allHackathons.filter(h => h.category?.toLowerCase() === 'india');
    } else if (activeTab === 'local') {
        currentHackathons = allHackathons.filter(h => h.category?.toLowerCase() === 'local');
    } else if (activeTab === 'global') {
        currentHackathons = allHackathons.filter(h => h.category?.toLowerCase() === 'global');
    }

    // Filter by search query
    if (searchQuery) {
        currentHackathons = currentHackathons.filter(h => h.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    setFilteredHackathons(currentHackathons);
  }, [activeTab, allHackathons, searchQuery]);
  

  return (
    <AppLayout>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <PageHeader
          title="Hackathon Explorer"
          description="Find your next challenge from opportunities around the world."
        />
        <div className="w-full md:w-auto flex-shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name..."
                className="w-full md:w-64 lg:w-80 pl-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
      </div>
      
      <div className="flex items-center justify-between mt-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="global">Global</TabsTrigger>
            <TabsTrigger value="india">India</TabsTrigger>
            <TabsTrigger value="local">Local</TabsTrigger>
          </TabsList>
        </Tabs>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 gap-1">
              <ListFilter className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Filter
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Filter by</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked>
              Beginner Friendly
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem>High Prize Pool</DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="mt-8">
        {loading ? (
            <div className="flex flex-col items-center justify-center gap-4 text-center h-64">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
                <p className="text-muted-foreground">Fetching hackathons...</p>
            </div>
        ) : error ? (
            <div className="flex flex-col items-center justify-center gap-4 text-center h-64 text-destructive">
                <ServerCrash className="w-12 h-12" />
                <p className="font-semibold">Something went wrong</p>
                <p className="text-sm">{error}</p>
            </div>
        ) : filteredHackathons.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredHackathons.map((hackathon) => (
              <HackathonCard key={hackathon.id} hackathon={hackathon} />
            ))}
          </div>
        ) : (
            <div className="flex flex-col items-center justify-center gap-4 text-center h-64">
                <p className="text-lg font-semibold">No Hackathons Found</p>
                <p className="text-muted-foreground">Try adjusting your search or filters.</p>
            </div>
        )}
      </div>
    </AppLayout>
  );
}
