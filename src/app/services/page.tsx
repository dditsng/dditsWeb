import { ServiceList } from "@/components/service-list";
import { services, type Service } from "@/lib/data";

type PlainService = Omit<Service, 'icon'>;

export default function ServicesPage() {
  const plainServices: PlainService[] = services.map(({ icon, ...rest }) => rest);

  return (
    <div className="container mx-auto px-4 py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline mb-4">Our Products & Services</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          We offer a comprehensive suite of IT solutions designed to meet the diverse needs of modern businesses.
        </p>
      </div>
      <ServiceList services={plainServices} />
    </div>
  );
}
