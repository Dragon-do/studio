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
import { type Hackathon } from "@/ai/flows/scrape-hackathons";
import { collection, getDocs, writeBatch, doc } from "firebase/firestore";
import { useFirebase } from "@/firebase/provider";
import { scrapeAndStoreHackathons } from "@/ai/flows/scrape-hackathons";


// This is a client-side simulation of the scraping process.
// In a real application, a server-side cron job would populate Firestore,
// and this component would just read from Firestore.
async function runScraperAndPopulateFirestore(db: any) {
    console.log("Running scraper client-side for demo...");
    const scrapedHackathons = await scrapeAndStoreHackathons();

    if (!scrapedHackathons || scrapedHackathons.length === 0) {
        console.log("Scraper returned no hackathons.");
        return;
    }
    
    // In a real-world scenario, you'd check for existing hackathons
    // before adding new ones to prevent duplicates.
    const hackathonsRef = collection(db, "hackathons");
    const batch = writeBatch(db);

    const existingIds = new Set((await getDocs(hackathonsRef)).docs.map(doc => doc.id));

    let newHackathonsCount = 0;
    for (const hackathon of scrapedHackathons) {
        if (!existingIds.has(hackathon.id)) {
            const docRef = hackathon.id ? doc(hackathonsRef, hackathon.id) : doc(hackathonsRef);
            batch.set(docRef, { ...hackathon, scrapedAt: new Date() });
            newHackathonsCount++;
        }
    }

    if (newHackathonsCount > 0) {
      console.log(`Adding ${newHackathonsCount} new hackathons to Firestore...`);
      await batch.commit();
    } else {
      console.log("No new hackathons to add.");
    }
}


export default function HackathonsPage() {
  const [activeTab, setActiveTab] = useState("global");
  const [allHackathons, setAllHackathons] = useState<Hackathon[]>([]);
  const [filteredHackathons, setFilteredHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const { db } = useFirebase();

  useEffect(() => {
    async function fetchHackathons() {
      if (!db) {
        console.log("Firestore not available yet.");
        // We will be re-called once db is available.
        return;
      }
      setLoading(true);
      setError(null);
      
      try {
        const hackathonsRef = collection(db, "hackathons");
        let hackathonSnapshot = await getDocs(hackathonsRef);

        // If Firestore is empty, run the scraper to populate it for demo purposes.
        if (hackathonSnapshot.empty) {
          console.log("Firestore is empty, attempting to scrape...");
          await runScraperAndPopulateFirestore(db);
          hackathonSnapshot = await getDocs(hackathonsRef); // Re-fetch after scraping
        }

        const hackathonsList = hackathonSnapshot.docs.map(doc => ({ ...doc.data() } as Hackathon));
        
        // A simple sort to show newest/most relevant first is needed in a real app.
        // E.g., based on startDate.
        setAllHackathons(hackathonsList);
        setFilteredHackathons(hackathonsList);

      } catch (e) {
        console.error("Error fetching hackathons:", e);
        setError("Could not fetch hackathons. The backend might be offline or misconfigured.");
      } finally {
        setLoading(false);
      }
    }
    
    fetchHackathons();
  }, [db]);

  useEffect(() => {
    let currentHackathons = allHackathons;

    if (activeTab !== 'all' && activeTab !== 'global') {
      currentHackathons = currentHackathons.filter(h => h.category?.toLowerCase() === activeTab);
    }
    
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
