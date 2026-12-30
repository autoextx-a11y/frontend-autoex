// // Content sections of the car details page (left column).
// import { Fuel } from "lucide-react";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { Reveal } from "@/components/common/Reveal";
// import { Stars } from "@/components/common/Stars";
// import { Button } from "@/components/ui/button";
// import { LINKS } from "@/config/site";
// import type { Vehicle } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { SectionTitle, ShowMore } from "./Collapsible";

// export function VehicleInfo({ v }: { v: Vehicle }) {
//   const rows = [
//     { label: "Year", value: v.year },
//     { label: "Make", value: v.make },
//     { label: "Model", value: v.model },
//     { label: "Trim", value: v.trim },
//     { label: "Engine", value: v.engine },
//     { label: "Drive Train", value: v.drivetrain },
//     { label: "Transmission", value: v.transmission },
//     { label: "Stock", value: v.stock },
//     { label: "VIN", value: v.vin },
//     { label: "Fuel", value: v.fuel },
//     { label: "Exterior Color", value: v.exteriorColor },
//     { label: "Interior Color", value: v.interiorColor },
//     { label: "Body Style", value: v.bodyType },
//   ].filter((r) => r.value != null && String(r.value).trim() !== "");

//   return (
//     <Reveal>
//       <SectionTitle>Vehicle Info</SectionTitle>
//       <dl>
//         {rows.map((r, i) => (
//           <div
//             key={r.label}
//             className={cn(
//               "flex items-center justify-between gap-4 rounded-[4px] px-5 py-4 transition-colors hover:bg-accent",
//               i % 2 === 0 && "bg-panel",
//             )}
//           >
//             <dt>{r.label}</dt>
//             <dd className="text-right font-bold">{r.value}</dd>
//           </div>
//         ))}
//       </dl>
//     </Reveal>
//   );
// }

// export function Description({ v }: { v: Vehicle }) {
//   const paragraphs: string[][] = [[]];

//   for (const line of v.description) {
//     if (line === "") paragraphs.push([]);
//     else paragraphs[paragraphs.length - 1]?.push(line);
//   }

//   const content = paragraphs.filter((p) => p.length);

//   return (
//     <Reveal>
//       <SectionTitle>Description</SectionTitle>
//       {content.length > 0 && (
//         <ShowMore>
//           <div className="space-y-5 leading-relaxed">
//             {content.map((p, i) => (
//               <p key={i}>
//                 {p.map((l, j) => (
//                   <span key={j} className="block">
//                     {l}
//                   </span>
//                 ))}
//               </p>
//             ))}
//           </div>
//         </ShowMore>
//       )}
//     </Reveal>
//   );
// }

// export function Features({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-6">
//       <SectionTitle>Features</SectionTitle>
//       {v.features.length > 0 && (
//         <ShowMore>
//           {v.features.map((g) => (
//             <div key={g.title} className="mb-3">
//               <p className="font-bold">{g.title}</p>
//               <ul className="bullet-list space-y-2.5 pt-1">
//                 {g.items.map((it) => (
//                   <li key={it}>{it}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </ShowMore>
//       )}
//     </Reveal>
//   );
// }

// export function InfoStrip({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-4 grid grid-cols-1 items-center gap-6 border-t border-border py-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-border">
//       {v.mpg ? (
//         <div>
//           <p>Fuel Economy</p>
//           <div className="mt-1 flex items-center justify-center gap-8">
//             <div>
//               <p className="text-xs underline">City</p>
//               <p className="text-xl">{v.mpg.city}</p>
//             </div>
//             <Fuel className="size-9" />
//             <div>
//               <p className="text-xs underline">Hwy</p>
//               <p className="text-xl">{v.mpg.hwy}</p>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div />
//       )}

//       <div>
//         <p>Financing Available</p>
//         <Button asChild variant="brand" className="mt-1 h-11 px-12 text-base">
//           <a href={LINKS.loanApplication(v.id)}>Apply Now!</a>
//         </Button>
//       </div>

//       <div className="mx-auto w-[190px]">
//         <CarfaxBadge href={v.carfaxUrl} />
//       </div>
//     </Reveal>
//   );
// }

// function ThreeColList({ items }: { items: string[] }) {
//   return (
//     <ul className="bullet-list grid gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
//       {items.map((it, i) => (
//         <li key={`${it}-${i}`}>{it}</li>
//       ))}
//     </ul>
//   );
// }

// export function EngineSection({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-4">
//       <SectionTitle>Engine</SectionTitle>
//       {v.engine && <p>{v.engine}</p>}
//     </Reveal>
//   );
// }

// export function StandardSpecs({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-6">
//       {/* <SectionTitle>Standard Specifications</SectionTitle> */}
//       {v.standardSpecs.length > 0 && (
//         <ShowMore>
//           {v.standardSpecs.map((g) => (
//             <div key={g.title} className="mb-6">
//               <p className="mb-2 font-bold">{g.title}</p>
//               <ThreeColList items={g.items} />
//             </div>
//           ))}
//         </ShowMore>
//       )}
//     </Reveal>
//   );
// }

// export function CrashRatings({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-6">
//       {/* <SectionTitle>NHTSA Crash Test Ratings</SectionTitle> */}
//       {v.crashRatings.length > 0 && (
//         <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
//           {v.crashRatings.map((r) => (
//             <li key={r.label}>
//               <p>{r.label}</p>
//               <Stars count={r.stars} size={18} />
//             </li>
//           ))}
//         </ul>
//       )}
//     </Reveal>
//   );
// }

// export function Awards({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-10">
//       {/* <SectionTitle>Awards</SectionTitle> */}
//       {v.awards.length > 0 && (
//         <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
//           {v.awards.map((a, i) => (
//             <li key={`${a.name}-${i}`}>
//               <a
//                 href={a.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="font-bold text-primary transition-colors hover:text-primary-deep hover:underline"
//               >
//                 {a.name}
//               </a>
//             </li>
//           ))}
//         </ul>
//       )}
//     </Reveal>
//   );
// }

// export function SafetyEquipment({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-10">
//       {/* <SectionTitle>Safety Equipment</SectionTitle> */}
//       {v.safetyEquipment.length > 0 && <ThreeColList items={v.safetyEquipment} />}
//     </Reveal>
//   );
// }

// export function GreenScores({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-10">
//       {/* <SectionTitle>EPA Green Scores</SectionTitle> */}
//       {v.greenScores.length > 0 &&
//         v.greenScores.map((g, i) => (
//           <div key={`${g.title}-${i}`} className="mb-6">
//             <p className="mb-2 font-bold">{g.title}</p>
//             <ThreeColList items={g.items} />
//           </div>
//         ))}
//     </Reveal>
//   );
// }
//-------

// import { Fuel } from "lucide-react";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { Reveal } from "@/components/common/Reveal";
// import { Stars } from "@/components/common/Stars";
// import { Button } from "@/components/ui/button";
// import { LINKS } from "@/config/site";
// import type { Vehicle } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { SectionTitle, ShowMore } from "./Collapsible";

// export function VehicleInfo({ v }: { v: Vehicle }) {
//   const rows = [
//     { label: "Year", value: v.year },
//     { label: "Make", value: v.make },
//     { label: "Model", value: v.model },
//     { label: "Trim", value: v.trim },
//     { label: "Engine", value: v.engine },
//     { label: "Drive Train", value: v.drivetrain },
//     { label: "Transmission", value: v.transmission },
//     { label: "Stock", value: v.stock },
//     { label: "VIN", value: v.vin },
//     { label: "Fuel", value: v.fuel },
//     { label: "Exterior Color", value: v.exteriorColor },
//     { label: "Interior Color", value: v.interiorColor },
//     { label: "Body Style", value: v.bodyType },
//     // ].filter((r) => r.value != null && String(r.value).trim() !== "");
//   ];

//   return (
//     <Reveal>
//       <SectionTitle>Vehicle Info</SectionTitle>

//       <dl className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
//         {rows.map((r, i) => (
//           <div
//             key={r.label}
//             className={cn(
//               "flex min-w-0 items-center justify-between gap-4 rounded-[4px] px-5 py-4 transition-colors hover:bg-accent",
//               Math.floor(i / 2) % 2 === 0 && "bg-panel",
//             )}
//           >
//             <dt>{r.label}</dt>
//             {/* <dd className="text-right font-bold">{r.value}</dd> */}
//             <dd className="text-right font-bold">{r.value ?? ""}</dd>
//           </div>
//         ))}
//       </dl>
//     </Reveal>
//   );
// }

// /**
//  * Converts DealerCenter HTML descriptions into readable plain text.
//  * Paragraphs and list items are preserved without displaying HTML tags.
//  */
// function htmlToPlainText(value: string): string {
//   return value
//     .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
//     .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
//     .replace(/<!--[\s\S]*?-->/g, "")
//     .replace(/<br\s*\/?>/gi, "\n")
//     .replace(/<li\b[^>]*>/gi, "• ")
//     .replace(/<\/li\s*>/gi, "\n")
//     .replace(/<\/(p|div|h[1-6]|ul|ol)\s*>/gi, "\n\n")
//     .replace(/<[^>]*>/g, "")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/&lt;/gi, "<")
//     .replace(/&gt;/gi, ">")
//     .replace(/&quot;/gi, '"')
//     .replace(/&#39;|&apos;/gi, "'")
//     .replace(/&ndash;/gi, "–")
//     .replace(/&mdash;/gi, "—")
//     .replace(/&rsquo;/gi, "’")
//     .replace(/&lsquo;/gi, "‘")
//     .replace(/&rdquo;/gi, "”")
//     .replace(/&ldquo;/gi, "“")
//     .replace(/&#(\d+);/g, (_, code: string) => {
//       const number = Number(code);

//       return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : "";
//     })
//     .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => {
//       const number = parseInt(code, 16);

//       return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : "";
//     })
//     .replace(/[ \t]+\n/g, "\n")
//     .replace(/\n{3,}/g, "\n\n")
//     .trim();
// }

// export function Description({ v }: { v: Vehicle }) {
//   const plainDescription = htmlToPlainText(v.description.join("\n"));

//   return (
//     <Reveal>
//       <SectionTitle>Description</SectionTitle>

//       {plainDescription && (
//         <ShowMore>
//           <div className="whitespace-pre-line leading-relaxed">{plainDescription}</div>
//         </ShowMore>
//       )}
//     </Reveal>
//   );
// }
//--------old code
// import { Fuel } from "lucide-react";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { Reveal } from "@/components/common/Reveal";
// import { Stars } from "@/components/common/Stars";
// import { Button } from "@/components/ui/button";
// import { LINKS } from "@/config/site";
// import type { Vehicle } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { SectionTitle, ShowMore } from "./Collapsible";

// export function VehicleInfo({ v }: { v: Vehicle }) {
//   const rows = [
//     { label: "Condition", value: v.condition },
//     { label: "Year", value: v.year },
//     { label: "Make", value: v.make },
//     { label: "Model", value: v.model },
//     { label: "Trim", value: v.trim },
//     { label: "Odometer", value: v.mileage?.toLocaleString() + " miles" },
//     { label: "Engine", value: v.engine },
//     { label: "Drive Train", value: v.drivetrain },
//     { label: "Transmission", value: v.transmission },
//     { label: "Stock", value: v.stock },
//     { label: "VIN", value: v.vin },
//     { label: "Fuel", value: v.fuel },
//     { label: "Exterior Color", value: v.exteriorColor },
//     { label: "Interior Color", value: v.interiorColor },
//     { label: "Body Style", value: v.bodyType },
//   ];

//   return (
//     <Reveal>
//       <SectionTitle className="text-base">Vehicle Info</SectionTitle>

//       <dl className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
//         {rows.map((r, i) => (
//           <div
//             key={r.label}
//             className={cn(
//               "flex min-w-0 items-center justify-between gap-3 rounded-[4px] px-3 py-2.5 text-xs transition-colors hover:bg-accent",
//               Math.floor(i / 2) % 2 === 0 && "bg-panel",
//             )}
//           >
//             <dt className="text-muted-foreground">{r.label}</dt>
//             <dd className="break-words text-right text-xs font-semibold">{r.value ?? ""}</dd>
//           </div>
//         ))}
//       </dl>
//     </Reveal>
//   );
// }

// /**
//  * Converts DealerCenter HTML descriptions into readable plain text.
//  * Paragraphs and list items are preserved without displaying HTML tags.
//  */
// function htmlToPlainText(value: string): string {
//   return value
//     .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
//     .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
//     .replace(/<!--[\s\S]*?-->/g, "")
//     .replace(/<br\s*\/?>/gi, "\n")
//     .replace(/<li\b[^>]*>/gi, "• ")
//     .replace(/<\/li\s*>/gi, "\n")
//     .replace(/<\/(p|div|h[1-6]|ul|ol)\s*>/gi, "\n\n")
//     .replace(/<[^>]*>/g, "")
//     .replace(/&nbsp;/gi, " ")
//     .replace(/&amp;/gi, "&")
//     .replace(/&lt;/gi, "<")
//     .replace(/&gt;/gi, ">")
//     .replace(/&quot;/gi, '"')
//     .replace(/&#39;|&apos;/gi, "'")
//     .replace(/&ndash;/gi, "–")
//     .replace(/&mdash;/gi, "—")
//     .replace(/&rsquo;/gi, "’")
//     .replace(/&lsquo;/gi, "‘")
//     .replace(/&rdquo;/gi, "”")
//     .replace(/&ldquo;/gi, "“")
//     .replace(/&#(\d+);/g, (_, code: string) => {
//       const number = Number(code);

//       return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : "";
//     })
//     .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => {
//       const number = parseInt(code, 16);

//       return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : "";
//     })
//     .replace(/[ \t]+\n/g, "\n")
//     .replace(/\n{3,}/g, "\n\n")
//     .trim();
// }

// export function Description({ v }: { v: Vehicle }) {
//   const plainDescription = htmlToPlainText(v.description.join("\n"));

//   return (
//     <Reveal>
//       <SectionTitle>Description</SectionTitle>

//       {plainDescription && (
//         <ShowMore>
//           <div className="whitespace-pre-line text-sm leading-relaxed">{plainDescription}</div>
//         </ShowMore>
//       )}
//     </Reveal>
//   );
// }
//-----------------------

import { Fuel } from "lucide-react";
import { CarfaxBadge } from "@/components/common/CarfaxBadge";
import { Reveal } from "@/components/common/Reveal";
import { Stars } from "@/components/common/Stars";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/config/site";
import type { Vehicle } from "@/lib/vehicle-types";
import { cn } from "@/lib/utils";
import { SectionTitle, ShowMore } from "./Collapsible";

export function VehicleInfo({ v }: { v: Vehicle }) {
  const rows = [
    { label: "Condition", value: v.condition },
    { label: "Year", value: v.year },
    { label: "Make", value: v.make },
    { label: "Model", value: v.model },
    { label: "Trim", value: v.trim },
    {
      label: "Odometer",
      value: v.mileage == null ? "" : `${v.mileage.toLocaleString()} miles`,
    },
    { label: "Engine", value: v.engine },
    { label: "Drive Train", value: v.drivetrain },
    { label: "Transmission", value: v.transmission },
    { label: "Stock", value: v.stock },
    { label: "VIN", value: v.vin },
    { label: "Fuel", value: v.fuel },
    { label: "Exterior Color", value: v.exteriorColor },
    { label: "Interior Color", value: v.interiorColor },
    { label: "Body Style", value: v.bodyType },
  ];

  return (
    <Reveal>
      <SectionTitle className="text-base">Vehicle Info</SectionTitle>

      <dl className="grid min-w-0 w-full max-w-full grid-cols-1 gap-x-3 sm:grid-cols-2">
        {rows.map((r, i) => (
          <div
            key={r.label}
            className={cn(
              "flex min-w-0 w-full items-start justify-between gap-3 rounded-[4px] px-3 py-2.5 text-xs transition-colors hover:bg-accent",
              Math.floor(i / 2) % 2 === 0 && "bg-panel",
            )}
          >
            <dt className="w-[35%] min-w-0 shrink-0 text-muted-foreground">{r.label}</dt>

            <dd className="min-w-0 flex-1 text-right text-xs font-semibold [overflow-wrap:anywhere]">
              {r.value ?? ""}
            </dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/**
 * Converts DealerCenter HTML descriptions into readable plain text.
 * Paragraphs and list items are preserved without displaying HTML tags.
 */
function htmlToPlainText(value: string): string {
  return value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<li\b[^>]*>/gi, "• ")
    .replace(/<\/li\s*>/gi, "\n")
    .replace(/<\/(p|div|h[1-6]|ul|ol)\s*>/gi, "\n\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&rsquo;/gi, "’")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rdquo;/gi, "”")
    .replace(/&ldquo;/gi, "“")
    .replace(/&#(\d+);/g, (_, code: string) => {
      const number = Number(code);

      return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : "";
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) => {
      const number = parseInt(code, 16);

      return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : "";
    })
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function Description({ v }: { v: Vehicle }) {
  const plainDescription = htmlToPlainText(v.description.join("\n"));

  return (
    <Reveal>
      <SectionTitle>Description</SectionTitle>

      {plainDescription && (
        <ShowMore>
          <div className="min-w-0 w-full max-w-full whitespace-pre-line text-sm leading-relaxed [overflow-wrap:anywhere]">
            {plainDescription}
          </div>
        </ShowMore>
      )}
    </Reveal>
  );
}

// export function Features({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-6">
//       <SectionTitle>Features</SectionTitle>

//       {v.features.length > 0 && (
//         <ShowMore>
//           {v.features.map((g) => (
//             <div key={g.title} className="mb-3">
//               <p className="font-bold">{g.title}</p>

//               <ul className="bullet-list space-y-2.5 pt-1">
//                 {g.items.map((it) => (
//                   <li key={it}>{it}</li>
//                 ))}
//               </ul>
//             </div>
//           ))}
//         </ShowMore>
//       )}
//     </Reveal>
//   );
// }

// export function InfoStrip({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-4 grid grid-cols-1 items-center gap-6 border-t border-border py-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-border">
//       {v.mpg ? (
//         <div>
//           <p>Fuel Economy</p>

//           <div className="mt-1 flex items-center justify-center gap-8">
//             <div>
//               <p className="text-xs underline">City</p>
//               <p className="text-xl">{v.mpg.city}</p>
//             </div>

//             <Fuel className="size-9" />

//             <div>
//               <p className="text-xs underline">Hwy</p>
//               <p className="text-xl">{v.mpg.hwy}</p>
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div />
//       )}

//       <div>
//         <p>Financing Available</p>

//         <Button asChild variant="brand" className="mt-1 h-11 px-12 text-base">
//           <a href={LINKS.loanApplication(v.id)}>Apply Now!</a>
//         </Button>
//       </div>

//       <div className="mx-auto w-[190px]">
//         <CarfaxBadge href={v.carfaxUrl} />
//       </div>
//     </Reveal>
//   );
// }

// function ThreeColList({ items }: { items: string[] }) {
//   return (
//     <ul className="bullet-list grid gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
//       {items.map((it, i) => (
//         <li key={`${it}-${i}`}>{it}</li>
//       ))}
//     </ul>
//   );
// }

// export function EngineSection({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-4">
//       <SectionTitle>Engine</SectionTitle>
//       {v.engine && <p>{v.engine}</p>}
//     </Reveal>
//   );
// }

// export function StandardSpecs({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-6">
//       {/* <SectionTitle>Standard Specifications</SectionTitle> */}

//       {v.standardSpecs.length > 0 && (
//         <ShowMore>
//           {v.standardSpecs.map((g) => (
//             <div key={g.title} className="mb-6">
//               <p className="mb-2 font-bold">{g.title}</p>
//               <ThreeColList items={g.items} />
//             </div>
//           ))}
//         </ShowMore>
//       )}
//     </Reveal>
//   );
// }

// export function CrashRatings({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-6">
//       {/* <SectionTitle>NHTSA Crash Test Ratings</SectionTitle> */}

//       {v.crashRatings.length > 0 && (
//         <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
//           {v.crashRatings.map((r) => (
//             <li key={r.label}>
//               <p>{r.label}</p>
//               <Stars count={r.stars} size={18} />
//             </li>
//           ))}
//         </ul>
//       )}
//     </Reveal>
//   );
// }

// export function Awards({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-10">
//       {/* <SectionTitle>Awards</SectionTitle> */}

//       {v.awards.length > 0 && (
//         <ul className="grid gap-x-6 gap-y-4 sm:grid-cols-2 md:grid-cols-3">
//           {v.awards.map((a, i) => (
//             <li key={`${a.name}-${i}`}>
//               <a
//                 href={a.url}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="font-bold text-primary transition-colors hover:text-primary-deep hover:underline"
//               >
//                 {a.name}
//               </a>
//             </li>
//           ))}
//         </ul>
//       )}
//     </Reveal>
//   );
// }

// export function SafetyEquipment({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-10">
//       {/* <SectionTitle>Safety Equipment</SectionTitle> */}

//       {v.safetyEquipment.length > 0 && (
//         <ThreeColList items={v.safetyEquipment} />
//       )}
//     </Reveal>
//   );
// }

// export function GreenScores({ v }: { v: Vehicle }) {
//   return (
//     <Reveal className="mt-10">
//       {/* <SectionTitle>EPA Green Scores</SectionTitle> */}

//       {v.greenScores.length > 0 &&
//         v.greenScores.map((g, i) => (
//           <div key={`${g.title}-${i}`} className="mb-6">
//             <p className="mb-2 font-bold">{g.title}</p>
//             <ThreeColList items={g.items} />
//           </div>
//         ))}
//     </Reveal>
//   );
// }
