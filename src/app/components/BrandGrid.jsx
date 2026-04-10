"use client";

import React from "react";
import Image from "next/image";

const brands = [
  { name: "ENGEL", file: "engel.png" },
  { name: "JSW", file: "jsw.png" },
  { name: "ARBURG", file: "arburg.png" },
  { name: "NEGRI BOSSI", file: "negribossi.png" },
  { name: "TOSHIBA", file: "toshiba.png" },
  { name: "Sumitomo", file: "sumitomo.png" },
  { name: "BOYE", file: "boye.png" },
  { name: "Cincinnati", file: "cincinnati.png" },
  { name: "WMG", file: "wmg.png" },
  { name: "electronica", file: "electronica.png" },
  { name: "NIGATA", file: "nigata.png" },
  { name: "REMO", file: "remo.png" },
  // { name: "HMT", file: "hmt.png" },
  { name: "NISSEI", file: "nissei.png" },
  { name: "PASL", file: "PASL.jpeg" },
  { name: "FERROMATIC", file: "Ferromatic.jpeg" },
  { name: "TEDRICK", file: "Tedrick.jpeg" },
  { name: "RANASONS", file: "Ranasons.jpeg" },
  { name: "JAGMOHAN", file: "Jagmohan.jpeg" },
  { name: "CMP", file: "CMP.jpeg" },
  { name: "LTDEMAG", file: "LTDemag.jpeg" }
];

export default function BrandGrid({ className = "" }) {
  return (
    <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 ${className}`}>
      {brands.map((b, idx) => (
        <div
          key={b.name + idx}
          className="rounded-xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center hover:shadow-md transition-shadow"
        >
          <Image
            src={`/images/product-main/brands/${b.file}`}
            alt={`${b.name} logo`}
            width={180}
            height={90}
            className="w-auto h-10 md:h-12 object-contain"
          />
        </div>
      ))}
    </div>
  );
}
