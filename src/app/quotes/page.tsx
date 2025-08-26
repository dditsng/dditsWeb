"use client";

import { useContext } from "react";
import { QuoteContext } from "@/context/quote-provider";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, PlusCircle } from "lucide-react";

export default function QuotesPage() {
  const { quotes } = useContext(QuoteContext);

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">My Quote Requests</h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
            Here are the quote requests you've submitted during this session.
            </p>
        </div>
        <Button asChild>
            <Link href="/quote-request">
                <PlusCircle className="mr-2 h-5 w-5" />
                New Quote Request
            </Link>
        </Button>
      </div>

      {quotes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quotes.map((quote, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <FileText className="h-6 w-6 text-primary" />
                    <span>{quote.service}</span>
                </CardTitle>
                <CardDescription>Requested by {quote.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                    <h4 className="font-semibold text-sm">Email</h4>
                    <p className="text-muted-foreground text-sm">{quote.email}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-sm">Phone</h4>
                    <p className="text-muted-foreground text-sm">{quote.phone}</p>
                </div>
                <div>
                    <h4 className="font-semibold text-sm">Message</h4>
                    <p className="text-muted-foreground text-sm italic">"{quote.message}"</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed rounded-lg">
          <h2 className="text-2xl font-semibold mb-2">No quote requests yet.</h2>
          <p className="text-muted-foreground mb-6">Submit a request to see it appear here.</p>
          <Button asChild>
            <Link href="/quote-request">Request Your First Quote</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
