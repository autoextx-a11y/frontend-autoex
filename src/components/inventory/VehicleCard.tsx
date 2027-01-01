// import { Link } from "@tanstack/react-router";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { Price } from "@/components/common/Price";
// import { Button } from "@/components/ui/button";
// import { LINKS, SITE } from "@/config/site";
// import { fmtNumber } from "@/lib/format";
// import { vehicleName, vehicleDetailsUrl, type VehicleSummary } from "@/lib/vehicle-types";
// import { CardGallery } from "./CardGallery";
// import { PriceBreakdown } from "./PriceBreakdown";

// export function VehicleCard({
//   v,
//   onMessage,
// }: {
//   v: VehicleSummary;
//   onMessage: (v: VehicleSummary) => void;
// }) {
//   const rows = [
//     ["Engine", v.engine],
//     ["Transmission", v.transmission],
//     ["Drivetrain", v.drivetrain],
//     ["Ext. Color", v.exteriorColor],
//   ] as const;

//   return (
//     <article className="group flex h-full flex-col border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
//       <CardGallery v={v} />

//       <div className="flex flex-1 flex-col px-4 pb-2 pt-2">
//         <Link to={vehicleDetailsUrl(v)} className="block text-center">
//           <h2 className="font-display text-[1.45rem] font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
//             {vehicleName(v)}
//           </h2>
//           <p className="min-h-6 text-lg text-muted-foreground">{v.trim}</p>
//         </Link>

//         <div className="mt-6 grid grid-cols-2 border border-border px-2 py-3 text-center">
//           <div className="border-r border-border">
//             <p className="text-xs font-bold uppercase">Price</p>
//             <Price value={v.price} className="text-2xl font-bold" />
//           </div>

//           <div>
//             <p className="text-xs">Mileage</p>
//             <p className="text-sm font-semibold">
//               {v.mileage == null ? "Coming Soon" : fmtNumber(v.mileage)}
//             </p>
//           </div>
//         </div>

//         <PriceBreakdown price={v.price} className="mt-5" />

//         <ul className="mt-3 flex-1 text-sm">
//           {rows.map(([k, val]) => (
//             <li key={k} className="flex justify-between gap-4 border-b border-border py-2.5">
//               <span>{k}:</span>
//               <span className="text-right font-bold">{val}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="flex items-center gap-2 px-4 pb-4 pt-3">
//         <div className="w-[82px] shrink-0">
//           <CarfaxBadge href={v.carfaxUrl} />
//         </div>

//         <div className="grid flex-1 grid-cols-3 gap-2">
//           <Button asChild variant="brand" className="h-11 px-1 text-xs">
//             <a href={SITE.phoneHref}>Call</a>
//           </Button>

//           <Button
//             type="button"
//             variant="brand"
//             className="h-11 px-1 text-xs"
//             onClick={() => onMessage(v)}
//           >
//             Message
//           </Button>

//           <Button asChild variant="brand" className="h-11 px-1 text-xs">
//             <a href={LINKS.loanApplication(v.id)}>Apply Now</a>
//           </Button>
//         </div>
//       </div>
//     </article>
//   );
// }
//------

// import { Link } from "@tanstack/react-router";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { Price } from "@/components/common/Price";
// import { Button } from "@/components/ui/button";
// import { LINKS, SITE } from "@/config/site";
// import { fmtNumber } from "@/lib/format";
// import { vehicleName, vehicleDetailsUrl, type VehicleSummary } from "@/lib/vehicle-types";
// import { CardGallery } from "./CardGallery";
// import { PriceBreakdown } from "./PriceBreakdown";

// export function VehicleCard({
//   v,
//   onMessage,
// }: {
//   v: VehicleSummary;
//   onMessage: (v: VehicleSummary) => void;
// }) {
//   const vin = (v.vin || "").trim();

//   const carfaxUrl = vin
//     ? `https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`
//     : null;

//   const rows = [
//     ["Engine", v.engine],
//     ["Transmission", v.transmission],
//     ["Drivetrain", v.drivetrain],
//     ["Ext. Color", v.exteriorColor],
//   ] as const;

//   return (
//     <article className="group flex h-full flex-col border border-border bg-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
//       <CardGallery v={v} />

//       <div className="flex flex-1 flex-col px-4 pb-2 pt-2">
//         <Link to={vehicleDetailsUrl(v)} className="block text-center">
//           <h2 className="font-display text-[1.45rem] font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
//             {vehicleName(v)}
//           </h2>
//           <p className="min-h-6 text-lg text-muted-foreground">{v.trim}</p>
//         </Link>

//         <div className="mt-6 grid grid-cols-2 border border-border px-2 py-3 text-center">
//           <div className="border-r border-border">
//             <p className="text-xs font-bold uppercase">Price</p>
//             <Price value={v.price} className="text-2xl font-bold" />
//           </div>

//           <div>
//             <p className="text-xs">Mileage</p>
//             <p className="text-sm font-semibold">
//               {v.mileage == null ? "Coming Soon" : fmtNumber(v.mileage)}
//             </p>
//           </div>
//         </div>

//         <PriceBreakdown price={v.price} className="mt-5" />

//         <ul className="mt-3 flex-1 text-sm">
//           {rows.map(([k, val]) => (
//             <li key={k} className="flex justify-between gap-4 border-b border-border py-2.5">
//               <span>{k}:</span>
//               <span className="text-right font-bold">{val}</span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="flex items-center gap-2 px-4 pb-4 pt-3">
//         <div className="w-[82px] shrink-0">
//           <CarfaxBadge href={carfaxUrl} />
//         </div>

//         <div className="grid flex-1 grid-cols-3 gap-2">
//           <Button asChild variant="brand" className="h-11 px-1 text-xs">
//             <a href={SITE.phoneHref}>Call</a>
//           </Button>

//           <Button
//             type="button"
//             variant="brand"
//             className="h-11 px-1 text-xs"
//             onClick={() => onMessage(v)}
//           >
//             Message
//           </Button>

//           <Button asChild variant="brand" className="h-11 px-1 text-xs">
//             <a href={LINKS.loanApplication(v.id)}>Apply Now</a>
//           </Button>
//         </div>
//       </div>
//     </article>
//   );
// }
//----------------

// import { Link } from "@tanstack/react-router";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { Price } from "@/components/common/Price";
// import { Button } from "@/components/ui/button";
// import { LINKS, SITE } from "@/config/site";
// import { fmtNumber } from "@/lib/format";
// import { vehicleName, vehicleDetailsUrl, type VehicleSummary } from "@/lib/vehicle-types";
// import { CardGallery } from "./CardGallery";
// import { PriceBreakdown } from "./PriceBreakdown";

// export function VehicleCard({
//   v,
//   onMessage,
// }: {
//   v: VehicleSummary;
//   onMessage: (v: VehicleSummary) => void;
// }) {
//   const vin = (v.vin || "").trim();

//   const carfaxUrl = vin
//     ? `https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`
//     : null;

//   const rows = [
//     ["Engine", v.engine],
//     ["Transmission", v.transmission],
//     ["Drivetrain", v.drivetrain],
//     ["Ext. Color", v.exteriorColor],
//   ] as const;

//   return (
//     <article className="group flex h-full min-w-0 flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
//       <CardGallery v={v} />

//       <div className="flex flex-1 flex-col px-2 pb-2 pt-2">
//         {/* <Link to={vehicleDetailsUrl(v)} className="block text-center">
//           <h2 className="line-clamp-2 min-h-10 font-display text-base font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
//             {vehicleName(v)}
//           </h2>

//           <p className="line-clamp-2 min-h-8 text-xs text-muted-foreground">
//             {v.trim || "Coming Soon"}
//           </p>
//         </Link> */}
//         <Link to={vehicleDetailsUrl(v)} className="block text-center">
//           <h2 className="line-clamp-2 font-display text-base font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
//             {vehicleName(v)}
//           </h2>

//           <p className="mt-0.5 line-clamp-2 text-xs leading-tight text-muted-foreground">
//             {v.trim || "Coming Soon"}
//           </p>
//         </Link>

//         <div className="mt-2 grid grid-cols-2 border border-border px-1 py-1.5 text-center">
//           <div className="min-w-0 border-r border-border">
//             <p className="text-[10px] font-bold uppercase">Price</p>
//             <Price value={v.price} className="text-base font-bold" />
//           </div>

//           <div className="min-w-0">
//             <p className="text-[10px] uppercase">Mileage</p>
//             <p className="truncate text-xs font-semibold">
//               {v.mileage == null ? "Coming Soon" : fmtNumber(v.mileage)}
//             </p>
//           </div>
//         </div>
//         {/* main inventory page price breakdown uncomment this if needed */}
//         {/* <PriceBreakdown price={v.price} className="mt-2" /> */}

//         <ul className="mt-2 flex-1 text-xs">
//           {rows.map(([k, val]) => (
//             <li key={k} className="flex justify-between gap-1 border-b border-border py-1.5">
//               <span className="shrink-0">{k}:</span>
//               <span className="min-w-0 break-words text-right font-bold">
//                 {val || "Coming Soon"}
//               </span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
//         <div className="w-[62px] shrink-0">
//           <CarfaxBadge href={carfaxUrl} />
//         </div>

//         <div className="grid min-w-0 flex-1 grid-cols-3 gap-1">
//           <Button asChild variant="brand" className="h-8 min-w-0 px-0.5 text-[10px]">
//             <a href={SITE.phoneHref}>Call</a>
//           </Button>

//           <Button
//             type="button"
//             variant="brand"
//             className="h-8 min-w-0 px-0.5 text-[10px]"
//             onClick={() => onMessage(v)}
//           >
//             Message
//           </Button>

//           <Button asChild variant="brand" className="h-8 min-w-0 px-0.5 text-[10px]">
//             <a href={LINKS.loanApplication(v.id)}>Apply</a>
//           </Button>
//         </div>
//       </div>
//     </article>
//   );
// }
//-------------

// import { Link } from "@tanstack/react-router";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { Price } from "@/components/common/Price";
// import { Button } from "@/components/ui/button";
// import { LINKS, SITE } from "@/config/site";
// import { fmtNumber } from "@/lib/format";
// import {
//   vehicleName,
//   vehicleDetailsUrl,
//   type VehicleSummary,
// } from "@/lib/vehicle-types";
// import { CardGallery } from "./CardGallery";

// export function VehicleCard({
//   v,
//   onMessage,
// }: {
//   v: VehicleSummary;
//   onMessage: (v: VehicleSummary) => void;
// }) {
//   const vin = (v.vin || "").trim();

//   const carfaxUrl = vin
//     ? `https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`
//     : null;

//   const transmissionText = /manual|stick|standard/i.test(v.transmission || "")
//     ? "Manual"
//     : "Automatic";

//   const rows = [
//     ["Stock No.", v.stock],
//     ["Engine", v.engine],
//     ["Transmission", transmissionText],
//     ["Drivetrain", v.drivetrain],
//     ["Ext. Color", v.exteriorColor],
//   ] as const;

//   return (
//     <article className="group flex h-full min-w-0 flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
//       <CardGallery v={v} />

//       <div className="flex flex-1 flex-col px-2 pb-2 pt-2">
//         <Link
//           to={vehicleDetailsUrl(v)}
//           className="block min-w-0 text-center"
//           title={vehicleName(v)}
//         >
//           <h2 className="overflow-hidden text-ellipsis whitespace-nowrap font-display text-[clamp(9px,1.05vw,16px)] font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
//             {vehicleName(v)}
//           </h2>

//           <p className="mt-0.5 truncate text-xs leading-tight text-muted-foreground">
//             {v.trim || "Coming Soon"}
//           </p>
//         </Link>

//         {/* PRICE AND MILEAGE */}
//         <div className="mt-2 grid grid-cols-2 overflow-hidden bg-primary text-center text-primary-foreground">
//           <div className="min-w-0 border-r border-white/60 px-1 py-1.5">
//             <p className="text-[10px] font-semibold">Price</p>
//             <Price
//               value={v.price}
//               className="block truncate text-sm font-bold text-white sm:text-base"
//             />
//           </div>

//           <div className="min-w-0 px-1 py-1.5">
//             <p className="text-[10px] font-semibold">Mileage</p>
//             <p className="truncate text-xs font-bold sm:text-sm">
//               {v.mileage == null ? "Coming Soon" : fmtNumber(v.mileage)}
//             </p>
//           </div>
//         </div>

//         {/* VEHICLE DETAILS */}
//         <ul className="mt-2 flex-1 text-xs">
//           {rows.map(([label, value]) => (
//             <li
//               key={label}
//               className="flex min-w-0 items-center justify-between gap-2 border-b border-border py-1.5"
//             >
//               <span className="shrink-0">{label}:</span>

//               <span
//                 title={value || "Coming Soon"}
//                 className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-right font-bold ${
//                   label === "Engine"
//                     ? "text-[clamp(8px,0.85vw,12px)]"
//                     : ""
//                 }`}
//               >
//                 {value || "Coming Soon"}
//               </span>
//             </li>
//           ))}
//         </ul>
//       </div>

//       {/* ACTION BUTTONS */}
//       <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
//         <div className="w-[62px] shrink-0">
//           <CarfaxBadge href={carfaxUrl} />
//         </div>

//         <div className="grid min-w-0 flex-1 grid-cols-3 gap-1">
//           <Button
//             asChild
//             variant="brand"
//             className="h-8 min-w-0 px-0.5 text-[10px]"
//           >
//             <a href={SITE.phoneHref}>Call</a>
//           </Button>

//           <Button
//             type="button"
//             variant="brand"
//             className="h-8 min-w-0 px-0.5 text-[10px]"
//             onClick={() => onMessage(v)}
//           >
//             Message
//           </Button>

//           <Button
//             asChild
//             variant="brand"
//             className="h-8 min-w-0 px-0.5 text-[10px]"
//           >
//             <a href={LINKS.loanApplication(v.id)}>Apply</a>
//           </Button>
//         </div>
//       </div>
//     </article>
//   );
// }
//-----------

import { Link } from "@tanstack/react-router";
import { CarfaxBadge } from "@/components/common/CarfaxBadge";
import { Price } from "@/components/common/Price";
import { Button } from "@/components/ui/button";
import { LINKS, SITE } from "@/config/site";
import { fmtNumber } from "@/lib/format";
import { vehicleName, vehicleDetailsUrl, type VehicleSummary } from "@/lib/vehicle-types";
import { CardGallery } from "./CardGallery";

export function VehicleCard({
  v,
  onMessage,
}: {
  v: VehicleSummary;
  onMessage: (v: VehicleSummary) => void;
}) {
  const vin = (v.vin || "").trim();

  const carfaxUrl = vin
    ? `https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`
    : null;

  const title = vehicleName(v);

  // Automatically reduce title font size for longer vehicle names.
  const titleSize =
    title.length > 35
      ? "text-[10px]"
      : title.length > 28
        ? "text-[11px]"
        : title.length > 22
          ? "text-[12px]"
          : "text-[16px]";

  const transmissionText = /manual|stick|standard/i.test(v.transmission || "")
    ? "Manual"
    : "Automatic";

  const rows = [
    ["Stock No.", v.stock],
    ["Engine", v.engine],
    ["Transmission", transmissionText],
    ["Drivetrain", v.drivetrain],
    ["Ext. Color", v.exteriorColor],
  ] as const;

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <CardGallery v={v} />

      <div className="flex flex-1 flex-col px-2 pb-2 pt-2">
        {/* VEHICLE TITLE */}
        <Link to={vehicleDetailsUrl(v)} className="block min-w-0 text-center" title={title}>
          <div className="flex h-7 items-center justify-center overflow-hidden">
            <h2
              className={`line-clamp-2 w-full font-display font-semibold leading-tight tracking-tight text-ink transition-colors group-hover:text-primary ${
                title.length > 32 ? "text-[11px]" : title.length > 25 ? "text-xs" : "text-sm"
              }`}
            >
              {title}
            </h2>
          </div>

          <p className="mt-0.3 h-4 truncate text-xs leading-4 text-muted-foreground">
            {v.trim || "Coming Soon"}
          </p>
        </Link>

        {/* PRICE AND MILEAGE */}
        <div className="mt-2 grid grid-cols-2 overflow-hidden rounded-sm bg-primary text-center text-primary-foreground">
          <div className="min-w-0 border-r border-white/60 px-1 py-1.5">
            <p className="text-[10px]">Price</p>
            <Price value={v.price} className="text-base font-bold" />
          </div>
          <div className="min-w-0 px-1 py-1.5">
            <p className="text-[10px]">Mileage</p>
            <p className="text-base font-bold">
              {v.mileage == null ? "Coming Soon" : fmtNumber(v.mileage)}
            </p>
          </div>
        </div>

        {/* VEHICLE DETAILS */}
        <ul className="mt-2 flex-1 text-xs">
          {rows.map(([label, value]) => (
            <li
              key={label}
              className="flex min-w-0 items-center justify-between gap-2 border-b border-border py-1.5"
            >
              <span className="shrink-0">{label}:</span>

              <span
                title={value || "Coming Soon"}
                className={`min-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-right font-bold ${
                  label === "Engine" ? "text-[clamp(8px,0.85vw,12px)]" : ""
                }`}
              >
                {value || "Coming Soon"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex items-center gap-1.5 px-2 pb-2 pt-1">
        <div className="w-[70px] shrink-0">
          <CarfaxBadge href={carfaxUrl} />
        </div>

        <div className="grid min-w-0 flex-1 grid-cols-3 gap-1">
          <Button asChild variant="brand" className="h-7 min-w-0 px-0.5 text-[9px]">
            <a href={SITE.phoneHref}>Call</a>
          </Button>

          <Button
            type="button"
            variant="brand"
            className="h-7 min-w-0 px-0.5 text-[9px]"
            onClick={() => onMessage(v)}
          >
            Message
          </Button>

          <Button asChild variant="brand" className="h-7 min-w-0 px-0.5 text-[9px]">
            <a href={LINKS.loanApplication(v.id)}>Apply</a>
          </Button>
        </div>
      </div>
    </article>
  );
}
