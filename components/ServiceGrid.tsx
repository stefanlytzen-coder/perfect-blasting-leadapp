"use client";

import { Service } from "@/src/data/services";
import { ServiceCard } from "./ServiceCard";

interface ServiceGridProps {
  services: Service[];
  onSelectService: (service: Service) => void;
}

export function ServiceGrid({ services, onSelectService }: ServiceGridProps) {
  const popularServices = services.filter((s) => s.popular);
  const allServices = services.filter((s) => !s.popular);

  return (
    <div>
      {popularServices.length > 0 && (
        <section className="services-section">
          <div className="section-header">
            <h2 className="section-title">Populære</h2>
          </div>
          <div className="service-grid">
            {popularServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onClick={() => onSelectService(service)}
              />
            ))}
          </div>
        </section>
      )}

      {allServices.length > 0 && (
        <section className="services-section">
          <div className="section-header">
            <h2 className="section-title">Alle services</h2>
          </div>
          <div className="service-grid">
            {allServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onClick={() => onSelectService(service)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ServiceGrid;
