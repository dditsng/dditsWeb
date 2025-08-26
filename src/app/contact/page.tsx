import { EnquiryForm } from "@/components/enquiry-form";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Get in Touch</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          We're here to help. Whether you have a question about our services or want to start a project, feel free to reach out.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-card p-8 rounded-lg shadow-sm">
            <h2 className="text-2xl font-bold mb-6 font-headline">Send Us a Message</h2>
            <EnquiryForm />
        </div>
        <div className="space-y-8">
            <h2 className="text-2xl font-bold font-headline">Contact Information</h2>
            <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <h3 className="font-semibold">Our Office</h3>
                    <p className="text-muted-foreground">123 Tech Avenue, Silicon Valley, CA 94043</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <h3 className="font-semibold">Email Us</h3>
                    <p className="text-muted-foreground">contact@doubledigit.it</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-full flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <h3 className="font-semibold">Call Us</h3>
                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
