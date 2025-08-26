"use client";

import { useState, useMemo, createElement } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/lib/data";
import { Search } from "lucide-react";
import * as LucideIcons from "lucide-react";

type PlainService = Omit<Service, 'icon'>;

interface ServiceListProps {
  services: PlainService[];
}

export function ServiceList({ services }: ServiceListProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredServices = useMemo(() => {
    return services.filter(service =>
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [services, searchTerm]);

  return (
    <div className="space-y-8">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search for services..."
          className="w-full max-w-lg pl-10"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map(service => {
            const IconComponent = (LucideIcons as any)[service.iconName] || LucideIcons.HelpCircle;
            return (
            <Card key={service.id} className="flex flex-col transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-sm hover:shadow-lg">
              <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      {createElement(IconComponent, { className: "h-8 w-8 text-primary" })}
                    </div>
                    <CardTitle className="text-xl font-headline">{service.title}</CardTitle>
                  </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <div className="flex flex-wrap gap-2">
                    {service.specifics.map((spec, index) => (
                        <Badge key={index} variant="secondary">{spec}</Badge>
                    ))}
                </div>
              </CardFooter>
            </Card>
          )})}
        </div>
      ) : (
        <div className="text-center py-16">
            <p className="text-lg text-muted-foreground">No services found matching your search.</p>
        </div>
      )}
    </div>
  );
}
