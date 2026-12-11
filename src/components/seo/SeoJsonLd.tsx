import React from "react";

interface SeoJsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function SeoJsonLd({ data }: SeoJsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function SeoHiddenH1({ title }: { title: string }) {
  return <h1 className="sr-only">{title}</h1>;
}
