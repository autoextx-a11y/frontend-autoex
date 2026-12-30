// import { ChevronDown, ExternalLink } from "lucide-react";
// import { useEffect, useState } from "react";
// import { MapEmbed } from "@/components/common/MapEmbed";
// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { QuickMessageForm } from "@/components/forms/QuickMessageForm";
// import { BusinessHoursList } from "@/components/layout/BusinessHoursList";
// import { LINKS, MAP_LINK_URL, SITE } from "@/config/site";
// import { openStatus } from "@/lib/hours";
// import { vehicleName, type Vehicle } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { LoanCalculator } from "./LoanCalculator";

// import { Link } from "@tanstack/react-router";

// export function useOpenStatus() {
//   const [s, setS] = useState<ReturnType<typeof openStatus> | null>(null);
//   useEffect(() => setS(openStatus()), []);
//   return s;
// }

// export function OpenBadge() {
//   const s = useOpenStatus();
//   return (
//     <span className="inline-flex items-center gap-2 text-sm">
//       <span
//         className={cn(
//           "rounded-[2px] px-2.5 py-1 text-xs text-primary-foreground",
//           s?.isOpen ? "bg-primary" : "bg-primary-deep",
//         )}
//       >
//         {s ? (s.isOpen ? "Open Now" : "Closed") : "Hours"}
//       </span>
//       {s?.todayLabel === "Closed" ? "10:00 am - 7:00 pm" : (s?.todayLabel ?? "10:00 am - 7:00 pm")}
//     </span>
//   );
// }

// const btn =
//   "btn-shine block w-full bg-primary py-2.5 text-center font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-[var(--shadow-glow)]";

// export function VehicleSidebar({ v }: { v: Vehicle }) {
//   const name = vehicleName(v);
//   const [dialog, setDialog] = useState<null | "drop" | "offer" | "test">(null);
//   const [hoursOpen, setHoursOpen] = useState(false);
//   const titles = {
//     drop: "Request Price Drop Alert",
//     offer: "Make an Offer",
//     test: "Schedule Test Drive",
//   } as const;
//   const messages = {
//     drop: `Please let me know if the price drops on this ${name}.`,
//     offer: `I would like to make an offer on this ${name}.`,
//     test: `I would like to schedule a test drive for this ${name}.`,
//   } as const;

//   return (
//     <aside className="animate-slide-right">
//       <h2 className="section-heading font-sans text-[2rem]">Quick Connect</h2>
//       <div className="space-y-2 px-2">
//         {/* <a href={LINKS.loanApplication(v.id)} className={btn}>
//           Apply For Financing
//         </a> */}

//         <Link to="/loan-application" search={{ vehicleId: String(v.id) }} className={btn}>
//           Apply For Financing
//         </Link>

//         <a href={LINKS.valueYourTrade} className={btn}>
//           Free Trade In Quote
//         </a>
//         <button type="button" onClick={() => setDialog("drop")} className={btn}>
//           Request Price Drop Alert
//         </button>
//         <button type="button" onClick={() => setDialog("offer")} className={btn}>
//           Make an Offer
//         </button>
//       </div>

//       <div className="mt-6 rounded-[10px] border border-border bg-panel p-5">
//         <QuickMessageForm
//           vehicleId={v.id}
//           defaultMessage={`Could you provide more information about this ${name}?`}
//         />
//       </div>

//       <h2 className="section-heading mt-6 font-sans text-[2rem]">Dealership Info</h2>
//       <p className="font-bold">{SITE.name}</p>
//       <p>{SITE.address.street}</p>
//       <p>
//         {SITE.address.city} {SITE.address.state}, {SITE.address.zip}
//       </p>
//       <button
//         type="button"
//         onClick={() => setHoursOpen((o) => !o)}
//         aria-expanded={hoursOpen}
//         className="mt-3 flex items-center gap-1"
//       >
//         <OpenBadge />
//         <ChevronDown
//           className={cn("size-5 transition-transform duration-300", hoursOpen && "rotate-180")}
//         />
//       </button>
//       <div
//         className={cn(
//           "grid transition-all duration-500",
//           hoursOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
//         )}
//       >
//         <div className="min-h-0 overflow-hidden">
//           <div className="pt-3">
//             <BusinessHoursList tone="light" suffix="" />
//           </div>
//         </div>
//       </div>
//       <div className="relative mt-4">
//         <MapEmbed className="h-[200px] w-full" />
//         <a
//           href={MAP_LINK_URL}
//           target="_blank"
//           rel="noreferrer"
//           className="absolute left-2 top-2 inline-flex items-center gap-1 bg-background px-2 py-1 text-sm text-link shadow"
//         >
//           Open in Maps <ExternalLink className="size-3.5" />
//         </a>
//       </div>
//       <div className="mt-8 grid grid-cols-2 gap-2">
//         <a href={SITE.phoneHref} className={btn}>
//           {SITE.phone}
//         </a>
//         <button type="button" onClick={() => setDialog("test")} className={btn}>
//           Schedule Test Drive
//         </button>
//       </div>

//       <LoanCalculator price={v.price} vehicleId={v.id} />

//       <MessageDialog
//         open={dialog != null}
//         onOpenChange={(o) => !o && setDialog(null)}
//         title={dialog ? titles[dialog] : ""}
//         vehicleId={v.id}
//         defaultMessage={dialog ? messages[dialog] : undefined}
//       />
//     </aside>
//   );
// }
//*-----

// import { ChevronDown, ExternalLink } from "lucide-react";
// import { useEffect, useState } from "react";
// import { MapEmbed } from "@/components/common/MapEmbed";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { QuickMessageForm } from "@/components/forms/QuickMessageForm";
// import { BusinessHoursList } from "@/components/layout/BusinessHoursList";
// import { LINKS, MAP_LINK_URL, SITE } from "@/config/site";
// import { openStatus } from "@/lib/hours";
// import { vehicleName, type Vehicle } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { LoanCalculator } from "./LoanCalculator";
// import { Link } from "@tanstack/react-router";

// export function useOpenStatus() {
//   const [s, setS] = useState<ReturnType<typeof openStatus> | null>(null);

//   useEffect(() => setS(openStatus()), []);

//   return s;
// }

// export function OpenBadge() {
//   const s = useOpenStatus();

//   return (
//     <span className="inline-flex items-center gap-2 text-sm">
//       <span
//         className={cn(
//           "rounded-[2px] px-2.5 py-1 text-xs text-primary-foreground",
//           s?.isOpen ? "bg-primary" : "bg-primary-deep",
//         )}
//       >
//         {s ? (s.isOpen ? "Open Now" : "Closed") : "Hours"}
//       </span>

//       {s?.todayLabel === "Closed" ? "10:00 am - 7:00 pm" : (s?.todayLabel ?? "10:00 am - 7:00 pm")}
//     </span>
//   );
// }

// const btn =
//   "btn-shine block w-full bg-primary py-2.5 text-center font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-[var(--shadow-glow)]";

// export function VehicleSidebar({ v }: { v: Vehicle }) {
//   const name = vehicleName(v);

//   const [dialog, setDialog] = useState<null | "drop" | "offer" | "test">(null);
//   const [hoursOpen, setHoursOpen] = useState(false);

//   const titles = {
//     drop: "Request Price Drop Alert",
//     offer: "Make an Offer",
//     test: "Schedule Test Drive",
//   } as const;

//   const messages = {
//     drop: `Please let me know if the price drops on this ${name}.`,
//     offer: `I would like to make an offer on this ${name}.`,
//     test: `I would like to schedule a test drive for this ${name}.`,
//   } as const;

//   return (
//     <aside className="animate-slide-right">
//       <h2 className="section-heading font-sans text-[2rem]">Quick Connect</h2>

//       <div className="space-y-2 px-2">
//         <Link to="/loan-application" search={{ vehicleId: String(v.id) }} className={btn}>
//           Apply For Financing
//         </Link>

//         <a href={LINKS.valueYourTrade} className={btn}>
//           Free Trade In Quote
//         </a>

//         <button type="button" onClick={() => setDialog("drop")} className={btn}>
//           Request Price Drop Alert
//         </button>

//         <button type="button" onClick={() => setDialog("offer")} className={btn}>
//           Make an Offer
//         </button>
//       </div>

//       {/* CARFAX badge between action buttons and contact form */}
//       <div className="my-4 flex justify-center">
//         <div className="w-[140px]">
//           <CarfaxBadge href={v.carfaxUrl} />
//         </div>
//       </div>

//       {/* Quick contact form */}
//       <div className="rounded-[10px] border border-border bg-panel p-5">
//         <QuickMessageForm
//           vehicleId={v.id}
//           defaultMessage={`Could you provide more information about this ${name}?`}
//         />
//       </div>

//       <h2 className="section-heading mt-6 font-sans text-[2rem]">Dealership Info</h2>

//       <p className="font-bold">{SITE.name}</p>
//       <p>{SITE.address.street}</p>

//       <p>
//         {SITE.address.city} {SITE.address.state}, {SITE.address.zip}
//       </p>

//       <button
//         type="button"
//         onClick={() => setHoursOpen((o) => !o)}
//         aria-expanded={hoursOpen}
//         className="mt-3 flex items-center gap-1"
//       >
//         <OpenBadge />

//         <ChevronDown
//           className={cn("size-5 transition-transform duration-300", hoursOpen && "rotate-180")}
//         />
//       </button>

//       <div
//         className={cn(
//           "grid transition-all duration-500",
//           hoursOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
//         )}
//       >
//         <div className="min-h-0 overflow-hidden">
//           <div className="pt-3">
//             <BusinessHoursList tone="light" suffix="" />
//           </div>
//         </div>
//       </div>

//       <div className="relative mt-4">
//         <MapEmbed className="h-[200px] w-full" />

//         <a
//           href={MAP_LINK_URL}
//           target="_blank"
//           rel="noreferrer"
//           className="absolute left-2 top-2 inline-flex items-center gap-1 bg-background px-2 py-1 text-sm text-link shadow"
//         >
//           Open in Maps
//           <ExternalLink className="size-3.5" />
//         </a>
//       </div>

//       <div className="mt-8 grid grid-cols-2 gap-2">
//         <a href={SITE.phoneHref} className={btn}>
//           {SITE.phone}
//         </a>

//         <button type="button" onClick={() => setDialog("test")} className={btn}>
//           Schedule Test Drive
//         </button>
//       </div>

//       <LoanCalculator price={v.price} vehicleId={v.id} />

//       <MessageDialog
//         open={dialog != null}
//         onOpenChange={(o) => !o && setDialog(null)}
//         title={dialog ? titles[dialog] : ""}
//         vehicleId={v.id}
//         defaultMessage={dialog ? messages[dialog] : undefined}
//       />
//     </aside>
//   );
// }
//--------------

// import { ChevronDown, ExternalLink } from "lucide-react";
// import { useEffect, useState } from "react";
// import { MapEmbed } from "@/components/common/MapEmbed";
// import { CarfaxBadge } from "@/components/common/CarfaxBadge";
// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { QuickMessageForm } from "@/components/forms/QuickMessageForm";
// import { BusinessHoursList } from "@/components/layout/BusinessHoursList";
// import { LINKS, MAP_LINK_URL, SITE } from "@/config/site";
// import { openStatus } from "@/lib/hours";
// import { vehicleName, type Vehicle } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { LoanCalculator } from "./LoanCalculator";
// import { Link } from "@tanstack/react-router";

// export function useOpenStatus() {
//   const [s, setS] = useState<ReturnType<typeof openStatus> | null>(null);

//   useEffect(() => setS(openStatus()), []);

//   return s;
// }

// export function OpenBadge() {
//   const s = useOpenStatus();

//   return (
//     <span className="inline-flex items-center gap-2 text-sm">
//       <span
//         className={cn(
//           "rounded-[2px] px-2.5 py-1 text-xs text-primary-foreground",
//           s?.isOpen ? "bg-primary" : "bg-primary-deep",
//         )}
//       >
//         {s ? (s.isOpen ? "Open Now" : "Closed") : "Hours"}
//       </span>

//       {s?.todayLabel === "Closed" ? "10:00 am - 7:00 pm" : (s?.todayLabel ?? "10:00 am - 7:00 pm")}
//     </span>
//   );
// }

// const btn =
//   "btn-shine block w-full bg-primary py-2.5 text-center font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-[var(--shadow-glow)]";

// export function VehicleSidebar({ v }: { v: Vehicle }) {
//   const name = vehicleName(v);

//   const [dialog, setDialog] = useState<null | "drop" | "offer" | "test">(null);
//   const [hoursOpen, setHoursOpen] = useState(false);

//   const vin = (v.vin || "").trim();

//   const carfaxUrl = vin
//     ? `https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`
//     : null;

//   const titles = {
//     drop: "Request Price Drop Alert",
//     offer: "Make an Offer",
//     test: "Schedule Test Drive",
//   } as const;

//   const messages = {
//     drop: `Please let me know if the price drops on this ${name}.`,
//     offer: `I would like to make an offer on this ${name}.`,
//     test: `I would like to schedule a test drive for this ${name}.`,
//   } as const;

//   return (
//     <aside className="animate-slide-right">
//       <h2 className="section-heading font-sans text-[2rem]">Quick Connect</h2>

//       <div className="space-y-2 px-2">
//         <Link to="/loan-application" search={{ vehicleId: String(v.id) }} className={btn}>
//           Apply For Financing
//         </Link>

//         <a href={LINKS.valueYourTrade} className={btn}>
//           Free Trade In Quote
//         </a>

//         <button type="button" onClick={() => setDialog("drop")} className={btn}>
//           Request Price Drop Alert
//         </button>

//         <button type="button" onClick={() => setDialog("offer")} className={btn}>
//           Make an Offer
//         </button>
//       </div>

//       {/* CARFAX badge */}
//       <div className="my-4 flex justify-center">
//         <div className="w-[140px]">
//           <CarfaxBadge href={carfaxUrl} />
//         </div>
//       </div>

//       {/* Quick contact form */}
//       <div className="rounded-[10px] border border-border bg-panel p-5">
//         <QuickMessageForm
//           vehicleId={v.id}
//           defaultMessage={`Could you provide more information about this ${name}?`}
//         />
//       </div>

//       <h2 className="section-heading mt-6 font-sans text-[2rem]">Dealership Info</h2>

//       <p className="font-bold">{SITE.name}</p>
//       <p>{SITE.address.street}</p>

//       <p>
//         {SITE.address.city} {SITE.address.state}, {SITE.address.zip}
//       </p>

//       <button
//         type="button"
//         onClick={() => setHoursOpen((o) => !o)}
//         aria-expanded={hoursOpen}
//         className="mt-3 flex items-center gap-1"
//       >
//         <OpenBadge />

//         <ChevronDown
//           className={cn("size-5 transition-transform duration-300", hoursOpen && "rotate-180")}
//         />
//       </button>

//       <div
//         className={cn(
//           "grid transition-all duration-500",
//           hoursOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
//         )}
//       >
//         <div className="min-h-0 overflow-hidden">
//           <div className="pt-3">
//             <BusinessHoursList tone="light" suffix="" />
//           </div>
//         </div>
//       </div>

//       <div className="relative mt-4">
//         <MapEmbed className="h-[200px] w-full" />

//         <a
//           href={MAP_LINK_URL}
//           target="_blank"
//           rel="noreferrer"
//           className="absolute left-2 top-2 inline-flex items-center gap-1 bg-background px-2 py-1 text-sm text-link shadow"
//         >
//           Open in Maps
//           <ExternalLink className="size-3.5" />
//         </a>
//       </div>

//       <div className="mt-8 grid grid-cols-2 gap-2">
//         <a href={SITE.phoneHref} className={btn}>
//           {SITE.phone}
//         </a>

//         <button type="button" onClick={() => setDialog("test")} className={btn}>
//           Schedule Test Drive
//         </button>
//       </div>

//       <LoanCalculator price={v.price} vehicleId={v.id} />

//       <MessageDialog
//         open={dialog != null}
//         onOpenChange={(o) => !o && setDialog(null)}
//         title={dialog ? titles[dialog] : ""}
//         vehicleId={v.id}
//         defaultMessage={dialog ? messages[dialog] : undefined}
//       />
//     </aside>
//   );
// }
//-------------

import { ChevronDown, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";
import { MapEmbed } from "@/components/common/MapEmbed";
import { CarfaxBadge } from "@/components/common/CarfaxBadge";
import { MessageDialog } from "@/components/forms/MessageDialog";
import { QuickMessageForm } from "@/components/forms/QuickMessageForm";
import { BusinessHoursList } from "@/components/layout/BusinessHoursList";
import { LINKS, MAP_LINK_URL, SITE } from "@/config/site";
import { openStatus } from "@/lib/hours";
import { vehicleName, type Vehicle } from "@/lib/vehicle-types";
import { cn } from "@/lib/utils";
import { LoanCalculator } from "./LoanCalculator";
import { Link } from "@tanstack/react-router";

export function useOpenStatus() {
  const [s, setS] = useState<ReturnType<typeof openStatus> | null>(null);

  useEffect(() => setS(openStatus()), []);

  return s;
}

export function OpenBadge() {
  const s = useOpenStatus();

  return (
    <span className="inline-flex items-center gap-2 text-xs">
      <span
        className={cn(
          "rounded-[2px] px-2 py-1 text-[10px] text-primary-foreground",
          s?.isOpen ? "bg-primary" : "bg-primary-deep",
        )}
      >
        {s ? (s.isOpen ? "Open Now" : "Closed") : "Hours"}
      </span>

      {s?.todayLabel === "Closed" ? "10:00 am - 7:00 pm" : (s?.todayLabel ?? "10:00 am - 7:00 pm")}
    </span>
  );
}

const btn =
  "btn-shine block w-full bg-primary px-2 py-2 text-center text-xs font-bold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-deep hover:shadow-[var(--shadow-glow)]";

export function VehicleSidebar({ v }: { v: Vehicle }) {
  const name = vehicleName(v);

  const [dialog, setDialog] = useState<null | "drop" | "offer" | "test">(null);
  const [hoursOpen, setHoursOpen] = useState(false);

  const vin = (v.vin || "").trim();

  const carfaxUrl = vin
    ? `https://www.carfax.com/VehicleHistory/p/Report.cfx?partner=DVW_1&vin=${encodeURIComponent(vin)}`
    : null;

  const titles = {
    drop: "Request Price Drop Alert",
    offer: "Make an Offer",
    test: "Schedule Test Drive",
  } as const;

  const messages = {
    drop: `Please let me know if the price drops on this ${name}.`,
    offer: `I would like to make an offer on this ${name}.`,
    test: `I would like to schedule a test drive for this ${name}.`,
  } as const;

  return (
    <aside className="animate-slide-right text-sm">
      <h2 className="section-heading font-sans text-xl">Quick Connect</h2>

      <div className="space-y-1.5 px-2">
        {/* <Link to="/loan-application" search={{ vehicleId: String(v.id) }} className={btn}>
          Apply For Financing
        </Link> */}
        <Link to="/apply-online" className={btn}>
          Apply For Financing
        </Link>

        <a href={LINKS.valueYourTrade} className={btn}>
          Free Trade In Quote
        </a>

        <button type="button" onClick={() => setDialog("drop")} className={btn}>
          Request Price Drop Alert
        </button>

        <button type="button" onClick={() => setDialog("offer")} className={btn}>
          Make an Offer
        </button>
      </div>

      {/* CARFAX badge */}
      <div className="my-3 flex justify-center">
        <div className="w-[125px]">
          <CarfaxBadge href={carfaxUrl} />
        </div>
      </div>

      {/* Quick contact form */}
      <div className="rounded-[10px] border border-border bg-panel p-3">
        <QuickMessageForm
          vehicleId={v.id}
          defaultMessage={`Could you provide more information about this ${name}?`}
        />
      </div>

      <h2 className="section-heading mt-5 font-sans text-xl">Dealership Info</h2>

      <p className="text-xs font-bold">{SITE.name}</p>
      <p className="text-xs">{SITE.address.street}</p>

      <p className="text-xs">
        {SITE.address.city} {SITE.address.state}, {SITE.address.zip}
      </p>

      <button
        type="button"
        onClick={() => setHoursOpen((o) => !o)}
        aria-expanded={hoursOpen}
        className="mt-3 flex items-center gap-1 text-xs"
      >
        <OpenBadge />

        <ChevronDown
          className={cn("size-4 transition-transform duration-300", hoursOpen && "rotate-180")}
        />
      </button>

      <div
        className={cn(
          "grid transition-all duration-500",
          hoursOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pt-3 text-xs">
            <BusinessHoursList tone="light" suffix="" />
          </div>
        </div>
      </div>

      <div className="relative mt-3">
        <MapEmbed className="h-[180px] w-full" />

        <a
          href={MAP_LINK_URL}
          target="_blank"
          rel="noreferrer"
          className="absolute left-2 top-2 inline-flex items-center gap-1 bg-background px-2 py-1 text-xs text-link shadow"
        >
          Open in Maps
          <ExternalLink className="size-3" />
        </a>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2">
        <a href={SITE.phoneHref} className={btn}>
          {SITE.phone}
        </a>

        <button type="button" onClick={() => setDialog("test")} className={btn}>
          Schedule Test Drive
        </button>
      </div>

      <LoanCalculator price={v.price} vehicleId={v.id} />

      <MessageDialog
        open={dialog != null}
        onOpenChange={(o) => !o && setDialog(null)}
        title={dialog ? titles[dialog] : ""}
        vehicleId={v.id}
        defaultMessage={dialog ? messages[dialog] : undefined}
      />
    </aside>
  );
}
