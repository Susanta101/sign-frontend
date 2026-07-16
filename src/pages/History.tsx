import { useEffect, useState } from "react";
import { Trash2, Volume2 } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { loadHistory, removeSentence, type SavedSentence } from "@/lib/history";
import { toast } from "@/hooks/use-toast";

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });

const HistoryPage = () => {
  const [items, setItems] = useState<SavedSentence[]>([]);

  useEffect(() => {
    setItems(loadHistory());
  }, []);

  const speak = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  };

  const remove = (id: string) => {
    const next = removeSentence(id);
    setItems(next);
    toast({ title: "Sentence deleted" });
  };

  return (
    <Layout>
      <section className="container py-8 md:py-12">
        <header className="mb-6">
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-4xl">History</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            All sentences you've saved from the detection dashboard.
          </p>
        </header>

        <div className="surface-card overflow-hidden">
          {items.length === 0 ? (
            <div className="p-10 text-center text-sm text-muted-foreground">
              No saved sentences yet. Head to the dashboard to build and save your first one.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50%]">Sentence</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="font-medium">{s.text}</TableCell>
                    <TableCell className="text-muted-foreground">{formatDate(s.createdAt)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => speak(s.text)}
                          aria-label={`Speak sentence: ${s.text}`}
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => remove(s.id)}
                          aria-label={`Delete sentence: ${s.text}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default HistoryPage;
