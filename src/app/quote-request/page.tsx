import { QuoteForm } from "@/components/quote-form";

export default function QuoteRequestPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Request a Quote</h1>
          <p className="text-lg text-muted-foreground">
            Fill out the form below to receive a custom quote for your IT needs. Our team will get back to you shortly.
          </p>
        </div>
        <div className="bg-card p-8 rounded-lg shadow-sm">
            <QuoteForm />
        </div>
      </div>
    </div>
  );
}
