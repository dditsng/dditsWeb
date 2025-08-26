import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-2xl mx-auto text-center bg-card p-10 rounded-lg shadow-sm">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl md:text-4xl font-bold font-headline mb-4">Thank You!</h1>
        <p className="text-lg text-muted-foreground mb-8">
          Your enquiry has been successfully submitted. Our team will review your message and get back to you as soon as possible.
        </p>
        <Button asChild size="lg">
          <Link href="/">Return to Homepage</Link>
        </Button>
      </div>
    </div>
  );
}
