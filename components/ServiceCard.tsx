"use client";

import { Service } from "@/src/data/services";
import {
  SprayIcon,
  DropletIcon,
  PaintBucketIcon,
  ShieldIcon,
  LeafIcon,
} from "./icons";

interface ServiceCardProps {
  service: Service;
  onClick: () => void;
}

function getServiceIcon(slug: string) {
  switch (slug) {
    case "sandblaesning":
      return <SprayIcon />;
    case "hojtryksvask":
      return <DropletIcon />;
    case "lakering":
      return <PaintBucketIcon />;
    case "impraegnering":
      return <ShieldIcon />;
    case "algebehandling":
      return <LeafIcon />;
    default:
      return <SprayIcon />;
  }
}

export function ServiceCard({ service, onClick }: ServiceCardProps) {
  return (
    <button
      type="button"
      className="service-card"
      onClick={onClick}
    >
      {/* Slot 1: Header (badge + icon) */}
      <div className="service-card__header">
        {service.popular && (
          <span className="service-card__badge">Populær</span>
        )}
        <div className="service-card__icon">
          {getServiceIcon(service.slug)}
        </div>
      </div>

      {/* Slot 2: Text (title + subtitle) */}
      <div className="service-card__text">
        <span className="service-card__title">{service.title}</span>
        <span className="service-card__subtitle">{service.subtitle}</span>
      </div>

      {/* Slot 3: Teasers (bullets) */}
      <ul className="service-card__teasers">
        <li>{service.teaserBullets[0]}</li>
        <li>{service.teaserBullets[1]}</li>
        <li className="service-card__teaser--desktop">{service.teaserBullets[2]}</li>
      </ul>

      {/* Slot 4: Microcopy (bottom-anchored) */}
      <div className="service-card__footer">
        <span className="service-card__microcopy">Klik for tilbud</span>
      </div>
    </button>
  );
}

export default ServiceCard;
