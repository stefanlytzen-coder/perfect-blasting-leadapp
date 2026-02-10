export interface UtmParams {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  source: string;
}

export function getUtmParams(): UtmParams {
  if (typeof window === "undefined") {
    return { source: "direct" };
  }

  const params = new URLSearchParams(window.location.search);

  const utm_source = params.get("utm_source") || undefined;
  const utm_medium = params.get("utm_medium") || undefined;
  const utm_campaign = params.get("utm_campaign") || undefined;
  const utm_content = params.get("utm_content") || undefined;
  const utm_term = params.get("utm_term") || undefined;

  const source = utm_source || "direct";

  return {
    utm_source,
    utm_medium,
    utm_campaign,
    utm_content,
    utm_term,
    source,
  };
}
