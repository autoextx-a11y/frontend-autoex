// import { ChevronDown } from "lucide-react";
// import { useMemo, useState, type ReactNode } from "react";
// import { countBy, filterVehicles, type InventorySearch } from "@/lib/inventory-filter";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { RangeFilter } from "./RangeFilter";

// export type SearchPatch = Partial<InventorySearch>;

// const BODY_ORDER = [
//   "Convertible",
//   "Coupe",
//   "Hatchback",
//   "Minivan",
//   "Pickup",
//   "SUV",
//   "Sedan",
//   "Wagon",
// ];

// function Section({
//   title,
//   children,
//   defaultOpen = true,
// }: {
//   title: string;
//   children: ReactNode;
//   defaultOpen?: boolean;
// }) {
//   const [open, setOpen] = useState(defaultOpen);
//   return (
//     <div className="border-b border-border">
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         aria-expanded={open}
//         className="flex w-full items-center justify-between px-5 py-4 text-left text-sm transition-colors hover:text-primary"
//       >
//         {title}
//         <ChevronDown
//           className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
//         />
//       </button>
//       <div
//         className={cn(
//           "grid transition-all duration-500",
//           open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
//         )}
//       >
//         <div className="min-h-0 overflow-hidden">
//           <div className="px-5 pb-4">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Check({
//   label,
//   count,
//   checked,
//   onChange,
//   swatch,
// }: {
//   label: string;
//   count?: number;
//   checked: boolean;
//   onChange: (c: boolean) => void;
//   swatch?: string;
// }) {
//   return (
//     <label className="group flex cursor-pointer items-center gap-2.5 py-1 text-sm">
//       {/* <input
//         type="checkbox"
//         checked={checked}
//         onChange={(e) => onChange(e.target.checked)}
//         className="size-4 cursor-pointer accent-primary"
//       /> */}
//       <input
//         type="checkbox"
//         checked={checked}
//         onChange={(e) => onChange(e.target.checked)}
//         className="h-4 w-4 min-w-4 shrink-0 cursor-pointer
//     appearance-none rounded-[2px]
//     border border-solid border-gray-400
//     bg-white
//     checked:border-primary checked:bg-primary
//     checked:accent-primary"
//       />
//       {swatch && (
//         <span
//           className="size-3.5 shrink-0 border border-border"
//           style={{ background: `var(--swatch-${swatch})` }}
//         />
//       )}
//       <span className="transition-colors group-hover:text-primary">
//         {label}
//         {count != null && <span className="text-muted-foreground"> ({count})</span>}
//       </span>
//     </label>
//   );
// }

// function toggle(list: string[] | undefined, value: string, on: boolean) {
//   const set = new Set(list ?? []);
//   if (on) set.add(value);
//   else set.delete(value);
//   const out = [...set];
//   return out.length ? out : undefined;
// }

// function sortedEntries(map: Map<string, number>, order?: string[]) {
//   return [...map.entries()].sort((a, b) =>
//     order
//       ? order.indexOf(a[0]) - order.indexOf(b[0]) || a[0].localeCompare(b[0])
//       : b[1] - a[1] || a[0].localeCompare(b[0]),
//   );
// }

// export function FilterSidebar({
//   vehicles,
//   search,
//   onChange,
//   onClear,
// }: {
//   vehicles: VehicleSummary[];
//   search: InventorySearch;
//   onChange: (patch: SearchPatch) => void;
//   onClear: () => void;
// }) {
//   const facets = useMemo(() => {
//     const by = (skip: Parameters<typeof filterVehicles>[2]) =>
//       filterVehicles(vehicles, search, skip);
//     const makeBase = by("make");
//     const modelBase = by("model");
//     return {
//       condition: countBy(by("condition"), (v) => v.condition),
//       make: countBy(makeBase, (v) => v.make),
//       allMakes: [...new Set(vehicles.map((v) => v.make))].sort(),
//       model: countBy(modelBase, (v) => `${v.make}|${v.model}`),
//       body: countBy(by("body"), (v) => v.bodyType),
//       ext: countBy(by("ext"), (v) => v.exteriorColor),
//       int: countBy(by("int"), (v) => v.interiorColor),
//       prices: by("minPrice")
//         .filter((v) => v.price != null)
//         .map((v) => v.price as number),
//       miles: by("minMiles").map((v) => v.mileage ?? 0),
//       years: by("minYear").map((v) => v.year),
//     };
//   }, [vehicles, search]);

//   const bounds = useMemo(() => {
//     const p = vehicles.map((v) => v.price ?? 0);
//     const m = vehicles.map((v) => v.mileage ?? 0);
//     const y = vehicles.map((v) => v.year);
//     const roundDown = (n: number, s: number) => Math.floor(n / s) * s;
//     const roundUp = (n: number, s: number) => Math.ceil(n / s) * s;
//     return {
//       price: [roundDown(Math.min(...p), 1000), roundUp(Math.max(...p), 1000)] as const,
//       miles: [0, roundUp(Math.max(...m), 5000)] as const,
//       year: [Math.min(...y), Math.max(...y)] as const,
//     };
//   }, [vehicles]);

//   const selectedMakes = search.make ?? [];
//   const modelsForMakes = sortedEntries(facets.model, undefined)
//     .filter(([k]) => selectedMakes.length === 0 || selectedMakes.includes(k.split("|")[0] ?? ""))
//     .sort((a, b) => a[0].localeCompare(b[0]));

//   return (
//     <aside className="overflow-hidden border border-border bg-card">
//       <div className="flex items-center justify-between bg-primary-deep px-4 py-5 text-primary-foreground">
//         <h2 className="font-sans text-lg font-bold">Filter Inventory</h2>
//         <button
//           type="button"
//           onClick={onClear}
//           className="font-bold underline underline-offset-2 transition-opacity hover:opacity-80"
//         >
//           Clear
//         </button>
//       </div>

//       <Section title="Condition">
//         {sortedEntries(facets.condition).map(([k, n]) => (
//           <Check
//             key={k}
//             label={k}
//             count={n}
//             checked={search.condition?.includes(k) ?? false}
//             onChange={(c) => onChange({ condition: toggle(search.condition, k, c) })}
//           />
//         ))}
//       </Section>

//       <Section title="Make, Model & Trim">
//         <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">Make</p>
//         <div className="max-h-56 overflow-y-auto pr-1">
//           {facets.allMakes.map((m) => (
//             <Check
//               key={m}
//               label={m}
//               count={facets.make.get(m) ?? 0}
//               checked={selectedMakes.includes(m)}
//               onChange={(c) => {
//                 const make = toggle(search.make, m, c);
//                 // drop models of makes that were unselected
//                 const model = search.model?.filter((x) =>
//                   (make ?? []).includes(x.split("|")[0] ?? ""),
//                 );
//                 onChange({ make, model: model?.length ? model : undefined });
//               }}
//             />
//           ))}
//         </div>
//         <p className="mb-2 mt-4 text-xs font-semibold uppercase text-muted-foreground">Model</p>
//         <div className="max-h-56 overflow-y-auto pr-1">
//           {modelsForMakes.map(([k, n]) => (
//             <Check
//               key={k}
//               label={k.split("|")[1] ?? k}
//               count={n}
//               checked={search.model?.includes(k) ?? false}
//               onChange={(c) => onChange({ model: toggle(search.model, k, c) })}
//             />
//           ))}
//         </div>
//       </Section>

//       <RangeFilter
//         label="Price"
//         prefix="$"
//         min={bounds.price[0]}
//         max={bounds.price[1]}
//         step={500}
//         values={facets.prices}
//         low={search.minPrice}
//         high={search.maxPrice}
//         onCommit={(minPrice, maxPrice) => onChange({ minPrice, maxPrice })}
//       />
//       <RangeFilter
//         label="Mileage"
//         min={bounds.miles[0]}
//         max={bounds.miles[1]}
//         step={1000}
//         values={facets.miles}
//         low={search.minMiles}
//         high={search.maxMiles}
//         onCommit={(minMiles, maxMiles) => onChange({ minMiles, maxMiles })}
//       />
//       <YearRange bounds={bounds.year} search={search} onChange={onChange} values={facets.years} />

//       <Section title="Body Style">
//         {sortedEntries(facets.body, BODY_ORDER).map(([k, n]) => (
//           <Check
//             key={k}
//             label={k}
//             count={n}
//             checked={search.body?.includes(k) ?? false}
//             onChange={(c) => onChange({ body: toggle(search.body, k, c) })}
//           />
//         ))}
//       </Section>

//       <Section title="Style">
//         <p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">Exterior Color</p>
//         <div className="grid grid-cols-2 gap-x-2">
//           {sortedEntries(facets.ext).map(([k, n]) => (
//             <Check
//               key={k}
//               label={k}
//               count={n}
//               swatch={k.toLowerCase()}
//               checked={search.ext?.includes(k) ?? false}
//               onChange={(c) => onChange({ ext: toggle(search.ext, k, c) })}
//             />
//           ))}
//         </div>
//         <p className="mb-1 mt-4 text-xs font-semibold uppercase text-muted-foreground">
//           Interior Color
//         </p>
//         <div className="grid grid-cols-2 gap-x-2">
//           {sortedEntries(facets.int).map(([k, n]) => (
//             <Check
//               key={k}
//               label={k}
//               count={n}
//               swatch={k.toLowerCase()}
//               checked={search.int?.includes(k) ?? false}
//               onChange={(c) => onChange({ int: toggle(search.int, k, c) })}
//             />
//           ))}
//         </div>
//       </Section>
//     </aside>
//   );
// }

// function YearRange({
//   bounds,
//   search,
//   onChange,
//   values,
// }: {
//   bounds: readonly [number, number];
//   search: InventorySearch;
//   onChange: (p: SearchPatch) => void;
//   values: number[];
// }) {
//   return (
//     <RangeFilter
//       label="Year"
//       plain
//       min={bounds[0]}
//       max={bounds[1]}
//       step={1}
//       values={values}
//       low={search.minYear}
//       high={search.maxYear}
//       onCommit={(minYear, maxYear) => onChange({ minYear, maxYear })}
//     />
//   );
// }
//------------

// import { ChevronDown } from "lucide-react";
// import { useMemo, useState, type ReactNode } from "react";
// import { countBy, filterVehicles, type InventorySearch } from "@/lib/inventory-filter";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { RangeFilter } from "./RangeFilter";

// export type SearchPatch = Partial<InventorySearch>;

// const BODY_ORDER = [
//   "Convertible",
//   "Coupe",
//   "Hatchback",
//   "Minivan",
//   "Pickup",
//   "SUV",
//   "Sedan",
//   "Wagon",
// ];

// function Section({
//   title,
//   children,
//   defaultOpen = true,
// }: {
//   title: string;
//   children: ReactNode;
//   defaultOpen?: boolean;
// }) {
//   const [open, setOpen] = useState(defaultOpen);

//   return (
//     <div className="border-b border-border">
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         aria-expanded={open}
//         className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-semibold transition-colors hover:text-primary"
//       >
//         {title}
//         <ChevronDown
//           className={cn(
//             "size-3.5 shrink-0 transition-transform duration-300",
//             open && "rotate-180",
//           )}
//         />
//       </button>

//       <div
//         className={cn(
//           "grid transition-all duration-300",
//           open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
//         )}
//       >
//         <div className="min-h-0 overflow-hidden">
//           <div className="px-3 pb-2.5">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Check({
//   label,
//   count,
//   checked,
//   onChange,
//   swatch,
// }: {
//   label: string;
//   count?: number;
//   checked: boolean;
//   onChange: (c: boolean) => void;
//   swatch?: string;
// }) {
//   return (
//     <label className="group flex cursor-pointer items-center gap-2 py-0.5 text-xs leading-tight">
//       <input
//         type="checkbox"
//         checked={checked}
//         onChange={(e) => onChange(e.target.checked)}
//         className="h-3.5 w-3.5 min-w-3.5 shrink-0 cursor-pointer appearance-none rounded-[2px] border border-solid border-gray-400 bg-white checked:border-primary checked:bg-primary checked:accent-primary"
//       />

//       {swatch && (
//         <span
//           className="size-3 shrink-0 border border-border"
//           style={{ background: `var(--swatch-${swatch})` }}
//         />
//       )}

//       <span className="transition-colors group-hover:text-primary">
//         {label}
//         {count != null && <span className="text-muted-foreground"> ({count})</span>}
//       </span>
//     </label>
//   );
// }

// function toggle(list: string[] | undefined, value: string, on: boolean) {
//   const set = new Set(list ?? []);
//   if (on) set.add(value);
//   else set.delete(value);
//   const out = [...set];
//   return out.length ? out : undefined;
// }

// function sortedEntries(map: Map<string, number>, order?: string[]) {
//   return [...map.entries()].sort((a, b) =>
//     order
//       ? order.indexOf(a[0]) - order.indexOf(b[0]) || a[0].localeCompare(b[0])
//       : b[1] - a[1] || a[0].localeCompare(b[0]),
//   );
// }

// export function FilterSidebar({
//   vehicles,
//   search,
//   onChange,
//   onClear,
// }: {
//   vehicles: VehicleSummary[];
//   search: InventorySearch;
//   onChange: (patch: SearchPatch) => void;
//   onClear: () => void;
// }) {
//   const facets = useMemo(() => {
//     const by = (skip: Parameters<typeof filterVehicles>[2]) =>
//       filterVehicles(vehicles, search, skip);

//     const makeBase = by("make");
//     const modelBase = by("model");

//     return {
//       condition: countBy(by("condition"), (v) => v.condition),
//       make: countBy(makeBase, (v) => v.make),
//       allMakes: [...new Set(vehicles.map((v) => v.make))].sort(),
//       model: countBy(modelBase, (v) => `${v.make}|${v.model}`),
//       body: countBy(by("body"), (v) => v.bodyType),
//       ext: countBy(by("ext"), (v) => v.exteriorColor),
//       int: countBy(by("int"), (v) => v.interiorColor),
//       prices: by("minPrice")
//         .filter((v) => v.price != null)
//         .map((v) => v.price as number),
//       miles: by("minMiles").map((v) => v.mileage ?? 0),
//       years: by("minYear").map((v) => v.year),
//     };
//   }, [vehicles, search]);

//   const bounds = useMemo(() => {
//     const p = vehicles.map((v) => v.price ?? 0);
//     const m = vehicles.map((v) => v.mileage ?? 0);
//     const y = vehicles.map((v) => v.year);

//     const roundDown = (n: number, s: number) => Math.floor(n / s) * s;
//     const roundUp = (n: number, s: number) => Math.ceil(n / s) * s;

//     return {
//       price: [roundDown(Math.min(...p), 1000), roundUp(Math.max(...p), 1000)] as const,
//       miles: [0, roundUp(Math.max(...m), 5000)] as const,
//       year: [Math.min(...y), Math.max(...y)] as const,
//     };
//   }, [vehicles]);

//   const selectedMakes = search.make ?? [];

//   const modelsForMakes = sortedEntries(facets.model, undefined)
//     .filter(([k]) => selectedMakes.length === 0 || selectedMakes.includes(k.split("|")[0] ?? ""))
//     .sort((a, b) => a[0].localeCompare(b[0]));

//   return (
//     <aside className="overflow-hidden border border-border bg-card">
//       <div className="flex items-center justify-between gap-2 bg-primary-deep px-3 py-3 text-primary-foreground">
//         <h2 className="font-sans text-sm font-bold">Filter Inventory</h2>

//         <button
//           type="button"
//           onClick={onClear}
//           className="text-xs font-bold underline underline-offset-2 transition-opacity hover:opacity-80"
//         >
//           Clear
//         </button>
//       </div>

//       <Section title="Condition">
//         {sortedEntries(facets.condition).map(([k, n]) => (
//           <Check
//             key={k}
//             label={k}
//             count={n}
//             checked={search.condition?.includes(k) ?? false}
//             onChange={(c) => onChange({ condition: toggle(search.condition, k, c) })}
//           />
//         ))}
//       </Section>

//       <Section title="Make, Model & Trim">
//         <p className="mb-1.5 text-[10px] font-bold uppercase text-muted-foreground">Make</p>

//         <div className="max-h-44 overflow-y-auto pr-1">
//           {facets.allMakes.map((m) => (
//             <Check
//               key={m}
//               label={m}
//               count={facets.make.get(m) ?? 0}
//               checked={selectedMakes.includes(m)}
//               onChange={(c) => {
//                 const make = toggle(search.make, m, c);
//                 const model = search.model?.filter((x) =>
//                   (make ?? []).includes(x.split("|")[0] ?? ""),
//                 );
//                 onChange({ make, model: model?.length ? model : undefined });
//               }}
//             />
//           ))}
//         </div>

//         <p className="mb-1.5 mt-3 text-[10px] font-bold uppercase text-muted-foreground">Model</p>

//         <div className="max-h-44 overflow-y-auto pr-1">
//           {modelsForMakes.map(([k, n]) => (
//             <Check
//               key={k}
//               label={k.split("|")[1] ?? k}
//               count={n}
//               checked={search.model?.includes(k) ?? false}
//               onChange={(c) => onChange({ model: toggle(search.model, k, c) })}
//             />
//           ))}
//         </div>
//       </Section>

//       <RangeFilter
//         label="Price"
//         prefix="$"
//         min={bounds.price[0]}
//         max={bounds.price[1]}
//         step={500}
//         values={facets.prices}
//         low={search.minPrice}
//         high={search.maxPrice}
//         onCommit={(minPrice, maxPrice) => onChange({ minPrice, maxPrice })}
//       />

//       <RangeFilter
//         label="Mileage"
//         min={bounds.miles[0]}
//         max={bounds.miles[1]}
//         step={1000}
//         values={facets.miles}
//         low={search.minMiles}
//         high={search.maxMiles}
//         onCommit={(minMiles, maxMiles) => onChange({ minMiles, maxMiles })}
//       />

//       <YearRange bounds={bounds.year} search={search} onChange={onChange} values={facets.years} />

//       <Section title="Body Style">
//         {sortedEntries(facets.body, BODY_ORDER).map(([k, n]) => (
//           <Check
//             key={k}
//             label={k}
//             count={n}
//             checked={search.body?.includes(k) ?? false}
//             onChange={(c) => onChange({ body: toggle(search.body, k, c) })}
//           />
//         ))}
//       </Section>

//       <Section title="Style">
//         <p className="mb-1 text-[10px] font-bold uppercase text-muted-foreground">Exterior Color</p>

//         <div className="grid grid-cols-2 gap-x-1">
//           {sortedEntries(facets.ext).map(([k, n]) => (
//             <Check
//               key={k}
//               label={k}
//               count={n}
//               swatch={k.toLowerCase()}
//               checked={search.ext?.includes(k) ?? false}
//               onChange={(c) => onChange({ ext: toggle(search.ext, k, c) })}
//             />
//           ))}
//         </div>

//         <p className="mb-1 mt-3 text-[10px] font-bold uppercase text-muted-foreground">
//           Interior Color
//         </p>

//         <div className="grid grid-cols-2 gap-x-1">
//           {sortedEntries(facets.int).map(([k, n]) => (
//             <Check
//               key={k}
//               label={k}
//               count={n}
//               swatch={k.toLowerCase()}
//               checked={search.int?.includes(k) ?? false}
//               onChange={(c) => onChange({ int: toggle(search.int, k, c) })}
//             />
//           ))}
//         </div>
//       </Section>
//     </aside>
//   );
// }

// function YearRange({
//   bounds,
//   search,
//   onChange,
//   values,
// }: {
//   bounds: readonly [number, number];
//   search: InventorySearch;
//   onChange: (p: SearchPatch) => void;
//   values: number[];
// }) {
//   return (
//     <RangeFilter
//       label="Year"
//       plain
//       min={bounds[0]}
//       max={bounds[1]}
//       step={1}
//       values={values}
//       low={search.minYear}
//       high={search.maxYear}
//       onCommit={(minYear, maxYear) => onChange({ minYear, maxYear })}
//     />
//   );
// }
//---------------
//corrected  code
// import { ChevronDown, X } from "lucide-react";
// import { useMemo, useState, type ReactNode } from "react";
// import { countBy, filterVehicles, type InventorySearch } from "@/lib/inventory-filter";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { RangeFilter } from "./RangeFilter";

// export type SearchPatch = Partial<InventorySearch>;

// const BODY_ORDER = [
//   "Convertible",
//   "Coupe",
//   "Hatchback",
//   "Minivan",
//   "Pickup",
//   "SUV",
//   "Sedan",
//   "Wagon",
// ];

// type SelectOption = {
//   value: string;
//   label: string;
//   count?: number;
// };

// function Section({
//   title,
//   children,
//   defaultOpen = true,
// }: {
//   title: string;
//   children: ReactNode;
//   defaultOpen?: boolean;
// }) {
//   const [open, setOpen] = useState(defaultOpen);

//   return (
//     <div className="relative border-b border-border">
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         aria-expanded={open}
//         className="flex w-full items-center justify-between gap-2 px-3 py-3 text-left text-sm font-medium transition-colors hover:text-primary"
//       >
//         {title}
//         <ChevronDown
//           className={cn(
//             "size-4 shrink-0 transition-transform duration-300",
//             open && "rotate-180",
//           )}
//         />
//       </button>

//       <div
//         className={cn(
//           "grid transition-all duration-300",
//           open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
//         )}
//       >
//         <div className={cn("min-h-0", open ? "overflow-visible" : "overflow-hidden")}>
//           <div className="px-4 pb-4">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Check({
//   label,
//   count,
//   checked,
//   onChange,
//   swatch,
// }: {
//   label: string;
//   count?: number;
//   checked: boolean;
//   onChange: (c: boolean) => void;
//   swatch?: string;
// }) {
//   return (
//     <label className="group flex cursor-pointer items-center gap-2 py-1 text-sm leading-tight">
//       <input
//         type="checkbox"
//         checked={checked}
//         onChange={(e) => onChange(e.target.checked)}
//         className="size-4 shrink-0 cursor-pointer accent-primary"
//       />

//       {swatch && (
//         <span
//           className="size-3 shrink-0 border border-border"
//           style={{ background: `var(--swatch-${swatch})` }}
//         />
//       )}

//       <span className="transition-colors group-hover:text-primary">
//         {label}
//         {count != null && <span className="text-muted-foreground"> ({count})</span>}
//       </span>
//     </label>
//   );
// }

// function MultiSelectDropdown({
//   placeholder,
//   options,
//   value,
//   onChange,
//   disabled = false,
// }: {
//   placeholder: string;
//   options: SelectOption[];
//   value: string[];
//   onChange: (value: string[]) => void;
//   disabled?: boolean;
// }) {
//   const [open, setOpen] = useState(false);

//   const toggleValue = (option: string) => {
//     const next = value.includes(option)
//       ? value.filter((item) => item !== option)
//       : [...value, option];

//     onChange(next);
//   };

//   return (
//     <div className={cn("relative", open && "z-30")}>
//       <div
//         className={cn(
//           "flex min-h-12 w-full items-center gap-2 border border-border bg-card px-2 py-2",
//           disabled
//             ? "cursor-not-allowed bg-muted/40 opacity-60"
//             : "focus-within:border-primary",
//         )}
//       >
//         <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
//           {value.map((selected) => (
//             <span
//               key={selected}
//               className="inline-flex max-w-full items-center gap-1 border border-border bg-muted px-2 py-1 text-xs"
//             >
//               <span className="truncate">{selected}</span>
//               <button
//                 type="button"
//                 disabled={disabled}
//                 aria-label={`Remove ${selected}`}
//                 onClick={() => toggleValue(selected)}
//                 className="shrink-0 rounded-full text-muted-foreground hover:text-foreground"
//               >
//                 <X className="size-3.5" />
//               </button>
//             </span>
//           ))}

//           {value.length === 0 && (
//             <button
//               type="button"
//               disabled={disabled}
//               onClick={() => setOpen((current) => !current)}
//               className="min-h-7 flex-1 text-left text-sm text-muted-foreground disabled:cursor-not-allowed"
//             >
//               {placeholder}
//             </button>
//           )}
//         </div>

//         <button
//           type="button"
//           disabled={disabled}
//           aria-label={`Open ${placeholder} options`}
//           aria-expanded={open}
//           onClick={() => setOpen((current) => !current)}
//           className="shrink-0 p-1 text-muted-foreground hover:text-foreground disabled:cursor-not-allowed"
//         >
//           <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
//         </button>
//       </div>

//       {open && !disabled && (
//         <>
//           <button
//             type="button"
//             aria-label="Close dropdown"
//             className="fixed inset-0 z-10 cursor-default"
//             onClick={() => setOpen(false)}
//           />

//           <div className="absolute left-0 top-full z-20 mt-1 max-h-52 w-full overflow-y-auto border border-border bg-card p-2 shadow-lg">
//             {options.length > 0 ? (
//               options.map((option) => (
//                 <label
//                   key={option.value}
//                   className="flex cursor-pointer items-center gap-2 px-1 py-2 text-sm hover:bg-muted"
//                 >
//                   <input
//                     type="checkbox"
//                     checked={value.includes(option.value)}
//                     onChange={() => toggleValue(option.value)}
//                     className="size-4 shrink-0 accent-primary"
//                   />

//                   <span className="min-w-0 flex-1">{option.label}</span>

//                   {option.count != null && (
//                     <span className="text-xs text-muted-foreground">
//                       ({option.count})
//                     </span>
//                   )}
//                 </label>
//               ))
//             ) : (
//               <p className="px-2 py-3 text-sm text-muted-foreground">
//                 No options available
//               </p>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// function toggle(list: string[] | undefined, value: string, on: boolean) {
//   const set = new Set(list ?? []);

//   if (on) set.add(value);
//   else set.delete(value);

//   const out = [...set];
//   return out.length ? out : undefined;
// }

// function sortedEntries(map: Map<string, number>, order?: string[]) {
//   return [...map.entries()].sort((a, b) =>
//     order
//       ? order.indexOf(a[0]) - order.indexOf(b[0]) || a[0].localeCompare(b[0])
//       : b[1] - a[1] || a[0].localeCompare(b[0]),
//   );
// }

// export function FilterSidebar({
//   vehicles,
//   search,
//   onChange,
//   onClear,
// }: {
//   vehicles: VehicleSummary[];
//   search: InventorySearch;
//   onChange: (patch: SearchPatch) => void;
//   onClear: () => void;
// }) {
//   const facets = useMemo(() => {
//     const by = (skip: Parameters<typeof filterVehicles>[2]) =>
//       filterVehicles(vehicles, search, skip);

//     const makeBase = by("make");
//     const modelBase = by("model");
//     const trimBase = by("trim");

//     return {
//       condition: countBy(by("condition"), (v) => v.condition),

//       make: countBy(makeBase, (v) => v.make),
//       allMakes: [...new Set(vehicles.map((v) => v.make).filter(Boolean))].sort(),

//       model: countBy(modelBase, (v) => `${v.make}|${v.model}`),

//       trim: countBy(trimBase, (v) => v.trim).size
//         ? countBy(trimBase, (v) => v.trim)
//         : new Map<string, number>(),

//       body: countBy(by("body"), (v) => v.bodyType),
//       ext: countBy(by("ext"), (v) => v.exteriorColor),
//       int: countBy(by("int"), (v) => v.interiorColor),

//       prices: by("minPrice")
//         .filter((v) => v.price != null)
//         .map((v) => v.price as number),

//       miles: by("minMiles").map((v) => v.mileage ?? 0),
//       years: by("minYear").map((v) => v.year),
//     };
//   }, [vehicles, search]);

//   const bounds = useMemo(() => {
//     const p = vehicles.map((v) => v.price ?? 0);
//     const m = vehicles.map((v) => v.mileage ?? 0);
//     const y = vehicles.map((v) => v.year);

//     const roundDown = (n: number, s: number) => Math.floor(n / s) * s;
//     const roundUp = (n: number, s: number) => Math.ceil(n / s) * s;

//     return {
//       price: [roundDown(Math.min(...p), 1000), roundUp(Math.max(...p), 1000)] as const,
//       miles: [0, roundUp(Math.max(...m), 5000)] as const,
//       year: [Math.min(...y), Math.max(...y)] as const,
//     };
//   }, [vehicles]);

//   const selectedMakes = search.make ?? [];
//   const selectedModels = search.model ?? [];
//   const selectedTrims = search.trim ?? [];

//   const makeOptions: SelectOption[] = facets.allMakes.map((make) => ({
//     value: make,
//     label: make,
//     count: facets.make.get(make) ?? 0,
//   }));

//   const modelsForMakes = sortedEntries(facets.model)
//     .filter(
//       ([key]) =>
//         selectedMakes.length === 0 || selectedMakes.includes(key.split("|")[0] ?? ""),
//     )
//     .sort((a, b) => (a[0].split("|")[1] ?? "").localeCompare(b[0].split("|")[1] ?? ""));

//   const modelOptions: SelectOption[] = modelsForMakes.map(([key, count]) => ({
//     value: key,
//     label: key.split("|")[1] ?? key,
//     count,
//   }));

//   const trimEnabled = selectedMakes.length > 0 && selectedModels.length > 0;

//   const trimOptions: SelectOption[] = sortedEntries(facets.trim).map(([trim, count]) => ({
//     value: trim,
//     label: trim,
//     count,
//   }));

//   return (
//     <aside className="overflow-visible border border-border bg-card">
//       <div className="flex items-center justify-between gap-2 bg-primary-deep px-4 py-4 text-primary-foreground">
//         <h2 className="font-sans text-base font-bold">Filter Inventory</h2>

//         <button
//           type="button"
//           onClick={onClear}
//           className="text-sm font-bold underline underline-offset-2 transition-opacity hover:opacity-80"
//         >
//           Clear
//         </button>
//       </div>

//       <Section title="Condition">
//         {sortedEntries(facets.condition).map(([key, count]) => (
//           <Check
//             key={key}
//             label={key}
//             count={count}
//             checked={search.condition?.includes(key) ?? false}
//             onChange={(checked) =>
//               onChange({ condition: toggle(search.condition, key, checked) })
//             }
//           />
//         ))}
//       </Section>

//       <Section title="Make, Model & Trim">
//         <div className="space-y-2">
//           <MultiSelectDropdown
//             placeholder="All Makes"
//             options={makeOptions}
//             value={selectedMakes}
//             onChange={(nextMakes) => {
//               const validModels = selectedModels.filter((modelKey) =>
//                 nextMakes.includes(modelKey.split("|")[0] ?? ""),
//               );

//               onChange({
//                 make: nextMakes.length ? nextMakes : undefined,
//                 model: validModels.length ? validModels : undefined,
//                 trim: undefined,
//               });
//             }}
//           />

//           <MultiSelectDropdown
//             placeholder="All Models"
//             options={modelOptions}
//             value={selectedModels}
//             onChange={(nextModels) =>
//               onChange({
//                 model: nextModels.length ? nextModels : undefined,
//                 trim: undefined,
//               })
//             }
//           />

//           <MultiSelectDropdown
//             placeholder="All Trims"
//             options={trimOptions}
//             value={selectedTrims}
//             disabled={!trimEnabled}
//             onChange={(nextTrims) =>
//               onChange({ trim: nextTrims.length ? nextTrims : undefined })
//             }
//           />
//         </div>

//         {!trimEnabled && (
//           <p className="mt-2 text-xs text-muted-foreground">
//             Select a make and model to choose a trim.
//           </p>
//         )}
//       </Section>

//       <RangeFilter
//         label="Price"
//         prefix="$"
//         min={bounds.price[0]}
//         max={bounds.price[1]}
//         step={500}
//         values={facets.prices}
//         low={search.minPrice}
//         high={search.maxPrice}
//         onCommit={(minPrice, maxPrice) => onChange({ minPrice, maxPrice })}
//       />

//       <RangeFilter
//         label="Mileage"
//         min={bounds.miles[0]}
//         max={bounds.miles[1]}
//         step={1000}
//         values={facets.miles}
//         low={search.minMiles}
//         high={search.maxMiles}
//         onCommit={(minMiles, maxMiles) => onChange({ minMiles, maxMiles })}
//       />

//       <YearRange bounds={bounds.year} search={search} onChange={onChange} values={facets.years} />

//       <Section title="Body Style">
//         {sortedEntries(facets.body, BODY_ORDER).map(([key, count]) => (
//           <Check
//             key={key}
//             label={key}
//             count={count}
//             checked={search.body?.includes(key) ?? false}
//             onChange={(checked) =>
//               onChange({ body: toggle(search.body, key, checked) })
//             }
//           />
//         ))}
//       </Section>

//       <Section title="Style">
//         <p className="mb-2 text-xs font-bold uppercase text-muted-foreground">
//           Exterior Color
//         </p>

//         <div className="grid grid-cols-2 gap-x-2">
//           {sortedEntries(facets.ext).map(([key, count]) => (
//             <Check
//               key={key}
//               label={key}
//               count={count}
//               swatch={key.toLowerCase()}
//               checked={search.ext?.includes(key) ?? false}
//               onChange={(checked) =>
//                 onChange({ ext: toggle(search.ext, key, checked) })
//               }
//             />
//           ))}
//         </div>

//         <p className="mb-2 mt-4 text-xs font-bold uppercase text-muted-foreground">
//           Interior Color
//         </p>

//         <div className="grid grid-cols-2 gap-x-2">
//           {sortedEntries(facets.int).map(([key, count]) => (
//             <Check
//               key={key}
//               label={key}
//               count={count}
//               swatch={key.toLowerCase()}
//               checked={search.int?.includes(key) ?? false}
//               onChange={(checked) =>
//                 onChange({ int: toggle(search.int, key, checked) })
//               }
//             />
//           ))}
//         </div>
//       </Section>
//     </aside>
//   );
// }

// function YearRange({
//   bounds,
//   search,
//   onChange,
//   values,
// }: {
//   bounds: readonly [number, number];
//   search: InventorySearch;
//   onChange: (p: SearchPatch) => void;
//   values: number[];
// }) {
//   return (
//     <RangeFilter
//       label="Year"
//       plain
//       min={bounds[0]}
//       max={bounds[1]}
//       step={1}
//       values={values}
//       low={search.minYear}
//       high={search.maxYear}
//       onCommit={(minYear, maxYear) => onChange({ minYear, maxYear })}
//     />
//   );
// }
//corrected code above
//--------------
//-----eror one below
// import { ChevronDown, X } from "lucide-react";
// import { useMemo, useState, type ReactNode } from "react";
// import { countBy, filterVehicles, type InventorySearch } from "@/lib/inventory-filter";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { RangeFilter } from "./RangeFilter";

// export type SearchPatch = Partial<InventorySearch>;

// const BODY_ORDER = [
//   "Convertible",
//   "Coupe",
//   "Hatchback",
//   "Minivan",
//   "Pickup",
//   "SUV",
//   "Sedan",
//   "Wagon",
// ];

// type SelectOption = {
//   value: string;
//   label: string;
//   count?: number;
// };

// function Section({
//   title,
//   children,
//   defaultOpen = true,
// }: {
//   title: string;
//   children: ReactNode;
//   defaultOpen?: boolean;
// }) {
//   const [open, setOpen] = useState(defaultOpen);

//   return (
//     <div className="relative min-w-0 border-b border-border">
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         aria-expanded={open}
//         className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-medium transition-colors hover:text-primary"
//       >
//         {title}
//         <ChevronDown
//           className={cn(
//             "size-3.5 shrink-0 transition-transform duration-300",
//             open && "rotate-180",
//           )}
//         />
//       </button>

//       <div
//         className={cn(
//           "grid transition-all duration-300",
//           open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
//         )}
//       >
//         <div className={cn("min-h-0", open ? "overflow-visible" : "overflow-hidden")}>
//           <div className="min-w-0 px-3 pb-3">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Check({
//   label,
//   count,
//   checked,
//   onChange,
//   swatch,
// }: {
//   label: string;
//   count?: number;
//   checked: boolean;
//   onChange: (c: boolean) => void;
//   swatch?: string;
// }) {
//   return (
//     <label className="group flex min-w-0 cursor-pointer items-center gap-1.5 py-0.5 text-[11px] leading-tight">
//       <input
//         type="checkbox"
//         checked={checked}
//         onChange={(e) => onChange(e.target.checked)}
//         className="size-3.5 shrink-0 cursor-pointer accent-primary"
//       />

//       {swatch && (
//         <span
//           className="size-3 shrink-0 border border-border"
//           style={{ background: `var(--swatch-${swatch})` }}
//         />
//       )}

//       <span className="min-w-0 break-words transition-colors group-hover:text-primary">
//         {label}
//         {count != null && <span className="text-muted-foreground"> ({count})</span>}
//       </span>
//     </label>
//   );
// }

// function MultiSelectDropdown({
//   placeholder,
//   options,
//   value,
//   onChange,
//   disabled = false,
// }: {
//   placeholder: string;
//   options: SelectOption[];
//   value: string[];
//   onChange: (value: string[]) => void;
//   disabled?: boolean;
// }) {
//   const [open, setOpen] = useState(false);

//   const toggleValue = (option: string) => {
//     const next = value.includes(option)
//       ? value.filter((item) => item !== option)
//       : [...value, option];

//     onChange(next);
//   };

//   return (
//     <div className={cn("relative z-0 min-w-0 w-full", open && "z-30")}>
//       <div
//         className={cn(
//           "flex min-h-9 w-full min-w-0 items-center gap-1 border border-border bg-card px-2 py-1",
//           disabled
//             ? "cursor-not-allowed bg-muted/40 opacity-60"
//             : "focus-within:border-primary",
//         )}
//       >
//         <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden">
//           {value.length > 0 ? (
//             value.map((selected) => (
//               <span
//                 key={selected}
//                 className="inline-flex min-w-0 max-w-full items-center gap-1 border border-border bg-muted px-1.5 py-0.5 text-[10px]"
//               >
//                 <span className="min-w-0 truncate">{selected}</span>
//                 <button
//                   type="button"
//                   disabled={disabled}
//                   aria-label={`Remove ${selected}`}
//                   onClick={() => toggleValue(selected)}
//                   className="shrink-0 rounded-full text-muted-foreground hover:text-foreground"
//                 >
//                   <X className="size-3" />
//                 </button>
//               </span>
//             ))
//           ) : (
//             <button
//               type="button"
//               disabled={disabled}
//               onClick={() => setOpen((current) => !current)}
//               className="min-h-6 min-w-0 flex-1 truncate text-left text-xs text-muted-foreground disabled:cursor-not-allowed"
//             >
//               {placeholder}
//             </button>
//           )}
//         </div>

//         <button
//           type="button"
//           disabled={disabled}
//           aria-label={`Open ${placeholder} options`}
//           aria-expanded={open}
//           onClick={() => setOpen((current) => !current)}
//           className="shrink-0 p-0.5 text-muted-foreground hover:text-foreground disabled:cursor-not-allowed"
//         >
//           <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} />
//         </button>
//       </div>

//       {open && !disabled && (
//         <>
//           <button
//             type="button"
//             aria-label="Close dropdown"
//             className="fixed inset-0 z-10 cursor-default"
//             onClick={() => setOpen(false)}
//           />

//           <div className="absolute left-0 top-full z-20 mt-1 max-h-44 w-full min-w-0 overflow-x-hidden overflow-y-auto border border-border bg-card p-1.5 shadow-lg">
//             {options.length > 0 ? (
//               options.map((option) => (
//                 <label
//                   key={option.value}
//                   className="flex min-w-0 cursor-pointer items-center gap-1.5 px-1.5 py-1.5 text-xs hover:bg-muted"
//                 >
//                   <input
//                     type="checkbox"
//                     checked={value.includes(option.value)}
//                     onChange={() => toggleValue(option.value)}
//                     className="size-3.5 shrink-0 accent-primary"
//                   />

//                   <span className="min-w-0 flex-1 break-words">{option.label}</span>

//                   {option.count != null && (
//                     <span className="shrink-0 text-[10px] text-muted-foreground">
//                       ({option.count})
//                     </span>
//                   )}
//                 </label>
//               ))
//             ) : (
//               <p className="px-2 py-2 text-xs text-muted-foreground">
//                 No options available
//               </p>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// function toggle(list: string[] | undefined, value: string, on: boolean) {
//   const set = new Set(list ?? []);

//   if (on) set.add(value);
//   else set.delete(value);

//   const out = [...set];
//   return out.length ? out : undefined;
// }

// function sortedEntries(map: Map<string, number>, order?: string[]) {
//   return [...map.entries()].sort((a, b) =>
//     order
//       ? order.indexOf(a[0]) - order.indexOf(b[0]) || a[0].localeCompare(b[0])
//       : b[1] - a[1] || a[0].localeCompare(b[0]),
//   );
// }

// export function FilterSidebar({
//   vehicles,
//   search,
//   onChange,
//   onClear,
// }: {
//   vehicles: VehicleSummary[];
//   search: InventorySearch;
//   onChange: (patch: SearchPatch) => void;
//   onClear: () => void;
// }) {
//   const facets = useMemo(() => {
//     const by = (skip: Parameters<typeof filterVehicles>[2]) =>
//       filterVehicles(vehicles, search, skip);

//     const makeBase = by("make");
//     const modelBase = by("model");
//     const trimBase = by("trim");

//     return {
//       condition: countBy(by("condition"), (v) => v.condition),
//       make: countBy(makeBase, (v) => v.make),
//       allMakes: [...new Set(vehicles.map((v) => v.make).filter(Boolean))].sort(),
//       model: countBy(modelBase, (v) => `${v.make}|${v.model}`),
//       trim: countBy(trimBase, (v) => v.trim),
//       body: countBy(by("body"), (v) => v.bodyType),
//       ext: countBy(by("ext"), (v) => v.exteriorColor),
//       int: countBy(by("int"), (v) => v.interiorColor),
//       prices: by("minPrice")
//         .filter((v) => v.price != null)
//         .map((v) => v.price as number),
//       miles: by("minMiles").map((v) => v.mileage ?? 0),
//       years: by("minYear").map((v) => v.year),
//     };
//   }, [vehicles, search]);

//   const bounds = useMemo(() => {
//     const p = vehicles.map((v) => v.price ?? 0);
//     const m = vehicles.map((v) => v.mileage ?? 0);
//     const y = vehicles.map((v) => v.year);

//     const roundDown = (n: number, s: number) => Math.floor(n / s) * s;
//     const roundUp = (n: number, s: number) => Math.ceil(n / s) * s;

//     return {
//       price: [roundDown(Math.min(...p), 1000), roundUp(Math.max(...p), 1000)] as const,
//       miles: [0, roundUp(Math.max(...m), 5000)] as const,
//       year: [Math.min(...y), Math.max(...y)] as const,
//     };
//   }, [vehicles]);

//   const selectedMakes = search.make ?? [];
//   const selectedModels = search.model ?? [];
//   const selectedTrims = search.trim ?? [];

//   const makeOptions: SelectOption[] = facets.allMakes.map((make) => ({
//     value: make,
//     label: make,
//     count: facets.make.get(make) ?? 0,
//   }));

//   const modelsForMakes = sortedEntries(facets.model)
//     .filter(
//       ([key]) =>
//         selectedMakes.length === 0 || selectedMakes.includes(key.split("|")[0] ?? ""),
//     )
//     .sort((a, b) => (a[0].split("|")[1] ?? "").localeCompare(b[0].split("|")[1] ?? ""));

//   const modelOptions: SelectOption[] = modelsForMakes.map(([key, count]) => ({
//     value: key,
//     label: key.split("|")[1] ?? key,
//     count,
//   }));

//   const trimEnabled = selectedMakes.length > 0 && selectedModels.length > 0;

//   const selectedModelKeys = new Set(selectedModels);

//   const trimVehicles = vehicles.filter(
//     (v) =>
//       selectedMakes.includes(v.make) &&
//       selectedModelKeys.has(`${v.make}|${v.model}`),
//   );

//   const trimOptions: SelectOption[] = sortedEntries(
//     countBy(trimVehicles, (v) => v.trim),
//   ).map(([trim, count]) => ({
//     value: trim,
//     label: trim,
//     count,
//   }));

//   return (
//     <aside className="w-full min-w-0 overflow-visible border border-border bg-card">
//       <div className="flex items-center justify-between gap-2 bg-primary-deep px-3 py-2.5 text-primary-foreground">
//         <h2 className="font-sans text-sm font-bold">Filter Inventory</h2>

//         <button
//           type="button"
//           onClick={onClear}
//           className="text-xs font-bold underline underline-offset-2 transition-opacity hover:opacity-80"
//         >
//           Clear
//         </button>
//       </div>

//       <Section title="Condition">
//         {sortedEntries(facets.condition).map(([key, count]) => (
//           <Check
//             key={key}
//             label={key}
//             count={count}
//             checked={search.condition?.includes(key) ?? false}
//             onChange={(checked) =>
//               onChange({ condition: toggle(search.condition, key, checked) })
//             }
//           />
//         ))}
//       </Section>

//       <Section title="Make, Model & Trim">
//         <div className="w-full min-w-0 space-y-1.5">
//           <MultiSelectDropdown
//             placeholder="All Makes"
//             options={makeOptions}
//             value={selectedMakes}
//             onChange={(nextMakes) => {
//               const validModels = selectedModels.filter((modelKey) =>
//                 nextMakes.includes(modelKey.split("|")[0] ?? ""),
//               );

//               onChange({
//                 make: nextMakes.length ? nextMakes : undefined,
//                 model: validModels.length ? validModels : undefined,
//                 trim: undefined,
//               });
//             }}
//           />

//           <MultiSelectDropdown
//             placeholder="All Models"
//             options={modelOptions}
//             value={selectedModels}
//             onChange={(nextModels) =>
//               onChange({
//                 model: nextModels.length ? nextModels : undefined,
//                 trim: undefined,
//               })
//             }
//           />

//           <MultiSelectDropdown
//             placeholder="All Trims"
//             options={trimOptions}
//             value={selectedTrims}
//             disabled={!trimEnabled}
//             onChange={(nextTrims) =>
//               onChange({ trim: nextTrims.length ? nextTrims : undefined })
//             }
//           />
//         </div>

//         {!trimEnabled && (
//           <p className="mt-1.5 text-[10px] text-muted-foreground">
//             Select a make and model to choose a trim.
//           </p>
//         )}
//       </Section>

//       <RangeFilter
//         label="Price"
//         prefix="$"
//         min={bounds.price[0]}
//         max={bounds.price[1]}
//         step={500}
//         values={facets.prices}
//         low={search.minPrice}
//         high={search.maxPrice}
//         onCommit={(minPrice, maxPrice) => onChange({ minPrice, maxPrice })}
//       />

//       <RangeFilter
//         label="Mileage"
//         min={bounds.miles[0]}
//         max={bounds.miles[1]}
//         step={1000}
//         values={facets.miles}
//         low={search.minMiles}
//         high={search.maxMiles}
//         onCommit={(minMiles, maxMiles) => onChange({ minMiles, maxMiles })}
//       />

//       <YearRange bounds={bounds.year} search={search} onChange={onChange} values={facets.years} />

//       <Section title="Body Style">
//         {sortedEntries(facets.body, BODY_ORDER).map(([key, count]) => (
//           <Check
//             key={key}
//             label={key}
//             count={count}
//             checked={search.body?.includes(key) ?? false}
//             onChange={(checked) =>
//               onChange({ body: toggle(search.body, key, checked) })
//             }
//           />
//         ))}
//       </Section>

//       <Section title="Style">
//         <p className="mb-1.5 text-[10px] font-bold uppercase text-muted-foreground">
//           Exterior Color
//         </p>

//         <div className="grid grid-cols-2 gap-x-1">
//           {sortedEntries(facets.ext).map(([key, count]) => (
//             <Check
//               key={key}
//               label={key}
//               count={count}
//               swatch={key.toLowerCase()}
//               checked={search.ext?.includes(key) ?? false}
//               onChange={(checked) =>
//                 onChange({ ext: toggle(search.ext, key, checked) })
//               }
//             />
//           ))}
//         </div>

//         <p className="mb-1.5 mt-3 text-[10px] font-bold uppercase text-muted-foreground">
//           Interior Color
//         </p>

//         <div className="grid grid-cols-2 gap-x-1">
//           {sortedEntries(facets.int).map(([key, count]) => (
//             <Check
//               key={key}
//               label={key}
//               count={count}
//               swatch={key.toLowerCase()}
//               checked={search.int?.includes(key) ?? false}
//               onChange={(checked) =>
//                 onChange({ int: toggle(search.int, key, checked) })
//               }
//             />
//           ))}
//         </div>
//       </Section>
//     </aside>
//   );
// }

// function YearRange({
//   bounds,
//   search,
//   onChange,
//   values,
// }: {
//   bounds: readonly [number, number];
//   search: InventorySearch;
//   onChange: (p: SearchPatch) => void;
//   values: number[];
// }) {
//   return (
//     <RangeFilter
//       label="Year"
//       plain
//       min={bounds[0]}
//       max={bounds[1]}
//       step={1}
//       values={values}
//       low={search.minYear}
//       high={search.maxYear}
//       onCommit={(minYear, maxYear) => onChange({ minYear, maxYear })}
//     />
//   );
// }
////---------------------
//trim appear when select both
// import { ChevronDown, X } from "lucide-react";
// import { useMemo, useState, type ReactNode } from "react";
// import {
//   countBy,
//   filterVehicles,
//   type InventorySearch,
// } from "@/lib/inventory-filter";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { RangeFilter } from "./RangeFilter";

// export type SearchPatch = Partial<InventorySearch>;

// const BODY_ORDER = [
//   "Convertible",
//   "Coupe",
//   "Hatchback",
//   "Minivan",
//   "Pickup",
//   "SUV",
//   "Sedan",
//   "Wagon",
// ];

// type SelectOption = {
//   value: string;
//   label: string;
//   count?: number;
// };

// function Section({
//   title,
//   children,
//   defaultOpen = true,
// }: {
//   title: string;
//   children: ReactNode;
//   defaultOpen?: boolean;
// }) {
//   const [open, setOpen] = useState(defaultOpen);

//   return (
//     <div className="relative min-w-0 max-w-full border-b border-border">
//       <button
//         type="button"
//         onClick={() => setOpen((o) => !o)}
//         aria-expanded={open}
//         className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-xs font-medium transition-colors hover:text-primary"
//       >
//         {title}
//         <ChevronDown
//           className={cn(
//             "size-3.5 shrink-0 transition-transform duration-300",
//             open && "rotate-180",
//           )}
//         />
//       </button>

//       <div
//         className={cn(
//           "grid transition-all duration-300",
//           open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
//         )}
//       >
//         <div
//           className={cn(
//             "min-h-0",
//             open ? "overflow-visible" : "overflow-hidden",
//           )}
//         >
//           <div className="min-w-0 px-3 pb-3">{children}</div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function Check({
//   label,
//   count,
//   checked,
//   onChange,
//   swatch,
// }: {
//   label: string;
//   count?: number;
//   checked: boolean;
//   onChange: (c: boolean) => void;
//   swatch?: string;
// }) {
//   return (
//     <label className="group flex min-w-0 cursor-pointer items-center gap-1.5 py-0.5 text-xs leading-tight">
//       <input
//         type="checkbox"
//         checked={checked}
//         onChange={(e) => onChange(e.target.checked)}
//         className="size-3.5 shrink-0 cursor-pointer accent-primary"
//       />

//       {swatch && (
//         <span
//           className="size-3 shrink-0 border border-border"
//           style={{ background: `var(--swatch-${swatch})` }}
//         />
//       )}

//       <span className="min-w-0 truncate transition-colors group-hover:text-primary">
//         {label}
//         {count != null && (
//           <span className="text-muted-foreground"> ({count})</span>
//         )}
//       </span>
//     </label>
//   );
// }

// function MultiSelectDropdown({
//   placeholder,
//   options,
//   value,
//   onChange,
// }: {
//   placeholder: string;
//   options: SelectOption[];
//   value: string[];
//   onChange: (value: string[]) => void;
// }) {
//   const [open, setOpen] = useState(false);

//   const toggleValue = (option: string) => {
//     const next = value.includes(option)
//       ? value.filter((item) => item !== option)
//       : [...value, option];

//     onChange(next);
//   };

//   return (
//     <div className={cn("relative z-0 w-full min-w-0 max-w-full", open && "z-30")}>
//       <div className="flex min-h-9 w-full min-w-0 max-w-full items-center gap-1.5 overflow-hidden border border-border bg-card px-2 py-1.5 focus-within:border-primary">
//         <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1 overflow-hidden">
//           {value.length > 0 ? (
//             value.map((selected) => (
//               <span
//                 key={selected}
//                 title={selected}
//                 className="inline-flex min-w-0 max-w-full items-center gap-1 overflow-hidden border border-border bg-muted px-1.5 py-1 text-[11px]"
//               >
//                 <span className="min-w-0 flex-1 truncate">
//                   {selected}
//                 </span>

//                 <button
//                   type="button"
//                   aria-label={`Remove ${selected}`}
//                   onClick={() => toggleValue(selected)}
//                   className="shrink-0 text-muted-foreground hover:text-foreground"
//                 >
//                   <X className="size-3" />
//                 </button>
//               </span>
//             ))
//           ) : (
//             <button
//               type="button"
//               onClick={() => setOpen((current) => !current)}
//               className="min-h-6 min-w-0 flex-1 truncate text-left text-xs text-muted-foreground"
//             >
//               {placeholder}
//             </button>
//           )}
//         </div>

//         <button
//           type="button"
//           aria-label={`Open ${placeholder} options`}
//           aria-expanded={open}
//           onClick={() => setOpen((current) => !current)}
//           className="shrink-0 p-0.5 text-muted-foreground hover:text-foreground"
//         >
//           <ChevronDown
//             className={cn(
//               "size-3.5 transition-transform",
//               open && "rotate-180",
//             )}
//           />
//         </button>
//       </div>

//       {open && (
//         <>
//           <button
//             type="button"
//             aria-label="Close dropdown"
//             className="fixed inset-0 z-10 cursor-default"
//             onClick={() => setOpen(false)}
//           />

//           <div className="absolute left-0 top-full z-20 mt-1 max-h-48 w-full min-w-0 max-w-full overflow-x-hidden overflow-y-auto border border-border bg-card p-1.5 shadow-lg">
//             {options.length > 0 ? (
//               options.map((option) => (
//                 <label
//                   key={option.value}
//                   className="flex min-w-0 cursor-pointer items-center gap-1.5 px-1.5 py-1.5 text-xs hover:bg-muted"
//                 >
//                   <input
//                     type="checkbox"
//                     checked={value.includes(option.value)}
//                     onChange={() => toggleValue(option.value)}
//                     className="size-3.5 shrink-0 accent-primary"
//                   />

//                   <span className="min-w-0 flex-1 truncate">
//                     {option.label}
//                   </span>

//                   {option.count != null && (
//                     <span className="shrink-0 text-[10px] text-muted-foreground">
//                       ({option.count})
//                     </span>
//                   )}
//                 </label>
//               ))
//             ) : (
//               <p className="px-2 py-2 text-xs text-muted-foreground">
//                 No options available
//               </p>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// function toggle(
//   list: string[] | undefined,
//   value: string,
//   on: boolean,
// ) {
//   const set = new Set(list ?? []);

//   if (on) set.add(value);
//   else set.delete(value);

//   const out = [...set];
//   return out.length ? out : undefined;
// }

// function sortedEntries(map: Map<string, number>, order?: string[]) {
//   return [...map.entries()].sort((a, b) =>
//     order
//       ? order.indexOf(a[0]) - order.indexOf(b[0]) ||
//         a[0].localeCompare(b[0])
//       : b[1] - a[1] || a[0].localeCompare(b[0]),
//   );
// }

// export function FilterSidebar({
//   vehicles,
//   search,
//   onChange,
//   onClear,
// }: {
//   vehicles: VehicleSummary[];
//   search: InventorySearch;
//   onChange: (patch: SearchPatch) => void;
//   onClear: () => void;
// }) {
//   const facets = useMemo(() => {
//     const by = (skip: Parameters<typeof filterVehicles>[2]) =>
//       filterVehicles(vehicles, search, skip);

//     const makeBase = by("make");
//     const modelBase = by("model");
//     const trimBase = by("trim");

//     return {
//       condition: countBy(by("condition"), (v) => v.condition),

//       make: countBy(makeBase, (v) => v.make),
//       allMakes: [...new Set(vehicles.map((v) => v.make).filter(Boolean))].sort(),

//       model: countBy(modelBase, (v) => `${v.make}|${v.model}`),

//       trim: countBy(trimBase, (v) => v.trim),

//       body: countBy(by("body"), (v) => v.bodyType),
//       ext: countBy(by("ext"), (v) => v.exteriorColor),
//       int: countBy(by("int"), (v) => v.interiorColor),

//       prices: by("minPrice")
//         .filter((v) => v.price != null)
//         .map((v) => v.price as number),

//       miles: by("minMiles").map((v) => v.mileage ?? 0),
//       years: by("minYear").map((v) => v.year),
//     };
//   }, [vehicles, search]);

//   const bounds = useMemo(() => {
//     const p = vehicles.map((v) => v.price ?? 0);
//     const m = vehicles.map((v) => v.mileage ?? 0);
//     const y = vehicles.map((v) => v.year);

//     const roundDown = (n: number, s: number) => Math.floor(n / s) * s;
//     const roundUp = (n: number, s: number) => Math.ceil(n / s) * s;

//     return {
//       price: [
//         roundDown(Math.min(...p), 1000),
//         roundUp(Math.max(...p), 1000),
//       ] as const,
//       miles: [0, roundUp(Math.max(...m), 5000)] as const,
//       year: [Math.min(...y), Math.max(...y)] as const,
//     };
//   }, [vehicles]);

//   const selectedMakes = search.make ?? [];
//   const selectedModels = search.model ?? [];

//   // Do not display or apply a trim until both Make and Model are selected.
//   const trimEnabled =
//     selectedMakes.length > 0 && selectedModels.length > 0;

//   const selectedTrims = trimEnabled ? search.trim ?? [] : [];

//   const makeOptions: SelectOption[] = facets.allMakes.map((make) => ({
//     value: make,
//     label: make,
//     count: facets.make.get(make) ?? 0,
//   }));

//   const modelsForMakes = sortedEntries(facets.model)
//     .filter(
//       ([key]) =>
//         selectedMakes.length === 0 ||
//         selectedMakes.includes(key.split("|")[0] ?? ""),
//     )
//     .sort((a, b) =>
//       (a[0].split("|")[1] ?? "").localeCompare(
//         b[0].split("|")[1] ?? "",
//       ),
//     );

//   const modelOptions: SelectOption[] = modelsForMakes.map(
//     ([key, count]) => ({
//       value: key,
//       label: key.split("|")[1] ?? key,
//       count,
//     }),
//   );

//   const trimOptions: SelectOption[] = trimEnabled
//     ? sortedEntries(facets.trim)
//         .filter(([trim]) => Boolean(trim.trim()))
//         .map(([trim, count]) => ({
//           value: trim,
//           label: trim,
//           count,
//         }))
//     : [];

//   return (
//     <aside className="relative w-full min-w-0 max-w-full overflow-visible border border-border bg-card">
//       <div className="flex items-center justify-between gap-2 bg-primary-deep px-3 py-3 text-primary-foreground">
//         <h2 className="font-sans text-sm font-bold">
//           Filter Inventory
//         </h2>

//         <button
//           type="button"
//           onClick={onClear}
//           className="text-xs font-bold underline underline-offset-2 transition-opacity hover:opacity-80"
//         >
//           Clear
//         </button>
//       </div>

//       <Section title="Condition">
//         {sortedEntries(facets.condition).map(([key, count]) => (
//           <Check
//             key={key}
//             label={key}
//             count={count}
//             checked={search.condition?.includes(key) ?? false}
//             onChange={(checked) =>
//               onChange({
//                 condition: toggle(search.condition, key, checked),
//               })
//             }
//           />
//         ))}
//       </Section>

//       <Section title="Make, Model & Trim">
//         <div className="w-full min-w-0 space-y-1.5">
//           <MultiSelectDropdown
//             placeholder="All Makes"
//             options={makeOptions}
//             value={selectedMakes}
//             onChange={(nextMakes) => {
//               const validModels = selectedModels.filter((modelKey) =>
//                 nextMakes.includes(modelKey.split("|")[0] ?? ""),
//               );

//               onChange({
//                 make: nextMakes.length ? nextMakes : undefined,
//                 model: validModels.length ? validModels : undefined,
//                 trim: undefined,
//               });
//             }}
//           />

//           <MultiSelectDropdown
//             placeholder="All Models"
//             options={modelOptions}
//             value={selectedModels}
//             onChange={(nextModels) =>
//               onChange({
//                 model: nextModels.length ? nextModels : undefined,
//                 trim: undefined,
//               })
//             }
//           />

//           {trimEnabled && (
//             <MultiSelectDropdown
//               placeholder="All Trims"
//               options={trimOptions}
//               value={selectedTrims}
//               onChange={(nextTrims) =>
//                 onChange({
//                   trim: nextTrims.length ? nextTrims : undefined,
//                 })
//               }
//             />
//           )}
//         </div>

//         {!trimEnabled && (
//           <p className="mt-1.5 text-[10px] text-muted-foreground">
//             Select a make and model to choose a trim.
//           </p>
//         )}
//       </Section>

//       <RangeFilter
//         label="Price"
//         prefix="$"
//         min={bounds.price[0]}
//         max={bounds.price[1]}
//         step={500}
//         values={facets.prices}
//         low={search.minPrice}
//         high={search.maxPrice}
//         onCommit={(minPrice, maxPrice) =>
//           onChange({ minPrice, maxPrice })
//         }
//       />

//       <RangeFilter
//         label="Mileage"
//         min={bounds.miles[0]}
//         max={bounds.miles[1]}
//         step={1000}
//         values={facets.miles}
//         low={search.minMiles}
//         high={search.maxMiles}
//         onCommit={(minMiles, maxMiles) =>
//           onChange({ minMiles, maxMiles })
//         }
//       />

//       <YearRange
//         bounds={bounds.year}
//         search={search}
//         onChange={onChange}
//         values={facets.years}
//       />

//       <Section title="Body Style">
//         {sortedEntries(facets.body, BODY_ORDER).map(([key, count]) => (
//           <Check
//             key={key}
//             label={key}
//             count={count}
//             checked={search.body?.includes(key) ?? false}
//             onChange={(checked) =>
//               onChange({
//                 body: toggle(search.body, key, checked),
//               })
//             }
//           />
//         ))}
//       </Section>

//       <Section title="Style">
//         <p className="mb-1.5 text-[10px] font-bold uppercase text-muted-foreground">
//           Exterior Color
//         </p>

//         <div className="grid grid-cols-2 gap-x-1">
//           {sortedEntries(facets.ext).map(([key, count]) => (
//             <Check
//               key={key}
//               label={key}
//               count={count}
//               swatch={key.toLowerCase()}
//               checked={search.ext?.includes(key) ?? false}
//               onChange={(checked) =>
//                 onChange({
//                   ext: toggle(search.ext, key, checked),
//                 })
//               }
//             />
//           ))}
//         </div>

//         <p className="mb-1.5 mt-3 text-[10px] font-bold uppercase text-muted-foreground">
//           Interior Color
//         </p>

//         <div className="grid grid-cols-2 gap-x-1">
//           {sortedEntries(facets.int).map(([key, count]) => (
//             <Check
//               key={key}
//               label={key}
//               count={count}
//               swatch={key.toLowerCase()}
//               checked={search.int?.includes(key) ?? false}
//               onChange={(checked) =>
//                 onChange({
//                   int: toggle(search.int, key, checked),
//                 })
//               }
//             />
//           ))}
//         </div>
//       </Section>
//     </aside>
//   );
// }

// function YearRange({
//   bounds,
//   search,
//   onChange,
//   values,
// }: {
//   bounds: readonly [number, number];
//   search: InventorySearch;
//   onChange: (p: SearchPatch) => void;
//   values: number[];
// }) {
//   return (
//     <RangeFilter
//       label="Year"
//       plain
//       min={bounds[0]}
//       max={bounds[1]}
//       step={1}
//       values={values}
//       low={search.minYear}
//       high={search.maxYear}
//       onCommit={(minYear, maxYear) =>
//         onChange({ minYear, maxYear })
//       }
//     />
//   );
// }
//-------------

import { ChevronDown, X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { countBy, filterVehicles, type InventorySearch } from "@/lib/inventory-filter";
import type { VehicleSummary } from "@/lib/vehicle-types";
import { cn } from "@/lib/utils";
import { RangeFilter } from "./RangeFilter";

export type SearchPatch = Partial<InventorySearch>;

const BODY_ORDER = [
  "Convertible",
  "Coupe",
  "Hatchback",
  "Minivan",
  "Pickup",
  "SUV",
  "Sedan",
  "Wagon",
];

type SelectOption = {
  value: string;
  label: string;
  count?: number;
};

function Section({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="relative min-w-0 max-w-full border-b border-border">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full min-w-0 items-center justify-between gap-2 px-3 py-2.5 text-left text-[13px] font-medium transition-colors hover:text-primary"
      >
        {title}

        <ChevronDown
          className={cn("size-4 shrink-0 transition-transform duration-300", open && "rotate-180")}
        />
      </button>

      <div
        className={cn(
          "grid transition-all duration-300",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div
          className={cn(
            "min-h-0 min-w-0 max-w-full",
            open ? "overflow-visible" : "overflow-hidden",
          )}
        >
          <div className="min-w-0 max-w-full px-3 pb-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Check({
  label,
  count,
  checked,
  onChange,
  swatch,
}: {
  label: string;
  count?: number;
  checked: boolean;
  onChange: (c: boolean) => void;
  swatch?: string;
}) {
  return (
    <label className="group flex min-w-0 cursor-pointer items-center gap-1.5 py-1 text-[12px] leading-none">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-2.5 shrink-0 cursor-pointer accent-primary"
      />

      {swatch && (
        <span
          className="size-4 shrink-0 rounded-full border border-border"
          style={{
            backgroundColor: swatch === "burgundy" ? "#800020" : `var(--swatch-${swatch})`,
          }}
        />
      )}

      <span className="flex min-w-0 items-center gap-1 whitespace-nowrap transition-colors group-hover:text-primary">
        <span>{label}</span>
        {count != null && <span className="shrink-0 text-muted-foreground">({count})</span>}
      </span>
    </label>
  );
}

// function MultiSelectDropdown({
//   placeholder,
//   options,
//   value,
//   onChange,
//   disabled = false,
// }: {
//   placeholder: string;
//   options: SelectOption[];
//   value: string[];
//   onChange: (value: string[]) => void;
//   disabled?: boolean;
// }) {
//   const [open, setOpen] = useState(false);

//   const toggleValue = (option: string) => {
//     const next = value.includes(option)
//       ? value.filter((item) => item !== option)
//       : [...value, option];

//     onChange(next);
//   };

//   return (
//     <div className={cn("relative w-full min-w-0 max-w-full", open && "z-30")}>
//       {/* Selected values field */}
//       <div
//         className={cn(
//           "flex min-h-10 w-full min-w-0 max-w-full items-center gap-1.5 border border-border bg-card px-2 py-1.5",
//           disabled ? "cursor-not-allowed bg-muted/40 opacity-60" : "focus-within:border-primary",
//         )}
//       >
//         <div className="flex min-w-0 max-w-full flex-1 flex-wrap items-center gap-1">
//           {value.map((selected) => (
//             <span
//               key={selected}
//               title={selected}
//               className="inline-flex min-w-0 max-w-full items-center gap-1 border border-border bg-muted px-1.5 py-1 text-[11px] leading-tight"
//             >
//               <span className="min-w-0 truncate">{selected}</span>

//               <button
//                 type="button"
//                 disabled={disabled}
//                 aria-label={`Remove ${selected}`}
//                 onClick={() => toggleValue(selected)}
//                 className="shrink-0 rounded-full text-muted-foreground hover:text-foreground"
//               >
//                 <X className="size-3" />
//               </button>
//             </span>
//           ))}

//           {value.length === 0 && (
//             <button
//               type="button"
//               disabled={disabled}
//               onClick={() => setOpen((current) => !current)}
//               className="min-h-7 min-w-0 flex-1 text-left text-[13px] text-muted-foreground disabled:cursor-not-allowed"
//             >
//               {placeholder}
//             </button>
//           )}
//         </div>

//         <button
//           type="button"
//           disabled={disabled}
//           aria-label={`Open ${placeholder} options`}
//           aria-expanded={open}
//           onClick={() => setOpen((current) => !current)}
//           className="shrink-0 p-1 text-muted-foreground hover:text-foreground disabled:cursor-not-allowed"
//         >
//           <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
//         </button>
//       </div>

//       {/* Dropdown options */}
//       {open && !disabled && (
//         <>
//           <button
//             type="button"
//             aria-label="Close dropdown"
//             className="fixed inset-0 z-10 cursor-default"
//             onClick={() => setOpen(false)}
//           />

//           <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-48 w-full min-w-0 max-w-full overflow-x-hidden overflow-y-auto border border-border bg-card p-1.5 shadow-lg">
//             {options.length > 0 ? (
//               options.map((option) => (
//                 <label
//                   key={option.value}
//                   className="flex min-w-0 cursor-pointer items-center gap-2 px-1 py-1.5 text-[13px] hover:bg-muted"
//                 >
//                   <input
//                     type="checkbox"
//                     checked={value.includes(option.value)}
//                     onChange={() => toggleValue(option.value)}
//                     className="size-4 shrink-0 accent-primary"
//                   />

//                   <span className="min-w-0 flex-1 break-words">{option.label}</span>

//                   {option.count != null && (
//                     <span className="shrink-0 text-[11px] text-muted-foreground">
//                       ({option.count})
//                     </span>
//                   )}
//                 </label>
//               ))
//             ) : (
//               <p className="px-2 py-3 text-[13px] text-muted-foreground">No options available</p>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

function MultiSelectDropdown({
  placeholder,
  options,
  value,
  onChange,
  disabled = false,
}: {
  placeholder: string;
  options: SelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const toggleValue = (option: string) => {
    const next = value.includes(option)
      ? value.filter((item) => item !== option)
      : [...value, option];

    onChange(next);
  };

  return (
    <div className={cn("relative w-full min-w-0", open && "z-30")}>
      <div
        className={cn(
          "flex min-h-10 w-full items-center gap-1.5 border border-border bg-card px-2 py-1.5",
          disabled ? "cursor-not-allowed bg-muted/40 opacity-60" : "focus-within:border-primary",
        )}
      >
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
          {value.map((selected) => (
            <span
              key={selected}
              title={selected}
              className="inline-flex min-w-0 max-w-full items-center gap-1 border border-border bg-muted px-1.5 py-1 text-[11px] leading-tight"
            >
              <span className="min-w-0 truncate">
                {selected.includes("|") ? selected.split("|").slice(1).join("|") : selected}
              </span>

              <button
                type="button"
                disabled={disabled}
                aria-label={`Remove ${selected}`}
                onClick={() => toggleValue(selected)}
                className="shrink-0 rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="size-3" />
              </button>
            </span>
          ))}

          <input
            type="text"
            value={query}
            disabled={disabled}
            placeholder={value.length ? "Add another..." : placeholder}
            aria-label={`Search ${placeholder}`}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            className="min-h-7 min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
          />
        </div>

        <button
          type="button"
          disabled={disabled}
          aria-label={`Open ${placeholder} options`}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
          className="shrink-0 p-1 text-muted-foreground hover:text-foreground disabled:cursor-not-allowed"
        >
          <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        </button>
      </div>

      {open && !disabled && (
        <>
          <button
            type="button"
            aria-label="Close dropdown"
            className="fixed inset-0 z-10 cursor-default"
            onClick={() => {
              setOpen(false);
              setQuery("");
            }}
          />

          <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-48 w-full overflow-y-auto overflow-x-hidden border border-border bg-card p-1.5 shadow-lg">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <label
                  key={option.value}
                  className="flex min-w-0 cursor-pointer items-center gap-2 px-1 py-1.5 text-[13px] hover:bg-muted"
                >
                  <input
                    type="checkbox"
                    checked={value.includes(option.value)}
                    onChange={() => toggleValue(option.value)}
                    className="size-4 shrink-0 accent-primary"
                  />

                  <span className="min-w-0 flex-1 break-words">{option.label}</span>

                  {option.count != null && (
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      ({option.count})
                    </span>
                  )}
                </label>
              ))
            ) : (
              <p className="px-2 py-3 text-[13px] text-muted-foreground">No matching options</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function toggle(list: string[] | undefined, value: string, on: boolean) {
  const set = new Set(list ?? []);

  if (on) set.add(value);
  else set.delete(value);

  const out = [...set];
  return out.length ? out : undefined;
}

function sortedEntries(map: Map<string, number>, order?: string[]) {
  return [...map.entries()].sort((a, b) =>
    order
      ? order.indexOf(a[0]) - order.indexOf(b[0]) || a[0].localeCompare(b[0])
      : b[1] - a[1] || a[0].localeCompare(b[0]),
  );
}

export function FilterSidebar({
  vehicles,
  search,
  onChange,
  onClear,
}: {
  vehicles: VehicleSummary[];
  search: InventorySearch;
  onChange: (patch: SearchPatch) => void;
  onClear: () => void;
}) {
  const facets = useMemo(() => {
    const by = (skip: Parameters<typeof filterVehicles>[2]) =>
      filterVehicles(vehicles, search, skip);

    const makeBase = by("make");
    const modelBase = by("model");
    const trimBase = by("trim");

    return {
      condition: countBy(by("condition"), (v) => v.condition),

      make: countBy(makeBase, (v) => v.make),

      allMakes: [...new Set(vehicles.map((v) => v.make).filter(Boolean))].sort(),

      model: countBy(modelBase, (v) => `${v.make}|${v.model}`),

      trim: countBy(trimBase, (v) => v.trim),

      body: countBy(by("body"), (v) => v.bodyType),

      ext: countBy(by("ext"), (v) => v.exteriorColor),

      int: countBy(by("int"), (v) => v.interiorColor),

      prices: by("minPrice")
        .filter((v) => v.price != null)
        .map((v) => v.price as number),

      miles: by("minMiles").map((v) => v.mileage ?? 0),

      years: by("minYear").map((v) => v.year),
    };
  }, [vehicles, search]);

  const bounds = useMemo(() => {
    const p = vehicles.map((v) => v.price ?? 0);
    const m = vehicles.map((v) => v.mileage ?? 0);
    const y = vehicles.map((v) => v.year);

    const roundDown = (n: number, s: number) => Math.floor(n / s) * s;

    const roundUp = (n: number, s: number) => Math.ceil(n / s) * s;

    return {
      price: [roundDown(Math.min(...p), 1000), roundUp(Math.max(...p), 1000)] as const,

      miles: [0, roundUp(Math.max(...m), 5000)] as const,

      year: [Math.min(...y), Math.max(...y)] as const,
    };
  }, [vehicles]);

  const selectedMakes = search.make ?? [];
  const selectedModels = search.model ?? [];
  const selectedTrims = search.trim ?? [];

  const makeOptions: SelectOption[] = facets.allMakes.map((make) => ({
    value: make,
    label: make,
    count: facets.make.get(make) ?? 0,
  }));

  const modelsForMakes = sortedEntries(facets.model)
    .filter(
      ([key]) => selectedMakes.length === 0 || selectedMakes.includes(key.split("|")[0] ?? ""),
    )
    .sort((a, b) => (a[0].split("|")[1] ?? "").localeCompare(b[0].split("|")[1] ?? ""));

  const modelOptions: SelectOption[] = modelsForMakes.map(([key, count]) => ({
    value: key,
    label: key.split("|")[1] ?? key,
    count,
  }));

  // const trimEnabled = selectedMakes.length > 0 && selectedModels.length > 0;
  const trimEnabled = selectedMakes.length > 0 || selectedModels.length > 0;

  const trimOptions: SelectOption[] = sortedEntries(facets.trim).map(([trim, count]) => ({
    value: trim,
    label: trim,
    count,
  }));

  return (
    <aside className="w-full min-w-0 max-w-full overflow-visible border border-border bg-card">
      <div className="flex min-w-0 items-center justify-between gap-2 bg-primary-deep px-3 py-3 text-primary-foreground">
        <h2 className="font-sans text-sm font-bold">Filter Inventory</h2>

        <button
          type="button"
          onClick={onClear}
          className="shrink-0 text-xs font-bold underline underline-offset-2 transition-opacity hover:opacity-80"
        >
          Clear
        </button>
      </div>
      {/* This is condition used section uncomment this         */}
      {/* <Section title="Condition">
        {sortedEntries(facets.condition).map(([key, count]) => (
          <Check
            key={key}
            label={key}
            count={count}
            checked={search.condition?.includes(key) ?? false}
            onChange={(checked) =>
              onChange({
                condition: toggle(search.condition, key, checked),
              })
            }
          />
        ))}
      </Section> */}

      <Section title="Make, Model & Trim">
        <div className="w-full min-w-0 space-y-2">
          <MultiSelectDropdown
            placeholder="All Makes"
            options={makeOptions}
            value={selectedMakes}

            onChange={(nextMakes) => {
              const validModels = selectedModels.filter((modelKey) =>
                nextMakes.includes(modelKey.split("|")[0] ?? ""),
              );

              onChange({
                make: nextMakes.length ? nextMakes : undefined,
                model: validModels.length ? validModels : undefined,
                trim: undefined,
              });
            }}
          />

          <MultiSelectDropdown
            placeholder="All Models"
            options={modelOptions}
            value={selectedModels}
            onChange={(nextModels) =>
              onChange({
                model: nextModels.length ? nextModels : undefined,
                trim: undefined,
              })
            }
          />

          <MultiSelectDropdown
            placeholder="All Trims"
            options={trimOptions}
            value={selectedTrims}
            disabled={!trimEnabled}
            onChange={(nextTrims) =>
              onChange({
                trim: nextTrims.length ? nextTrims : undefined,
              })
            }
          />
        </div>

        {!trimEnabled && (
          <p className="mt-2 text-[11px] text-muted-foreground">
            Select a make and model to choose a trim.
          </p>
        )}
      </Section>

      <RangeFilter
        label="Price"
        prefix="$"
        min={bounds.price[0]}
        max={bounds.price[1]}
        step={500}
        values={facets.prices}
        low={search.minPrice}
        high={search.maxPrice}
        onCommit={(minPrice, maxPrice) => onChange({ minPrice, maxPrice })}
      />

      <RangeFilter
        label="Mileage"
        min={bounds.miles[0]}
        max={bounds.miles[1]}
        step={1000}
        values={facets.miles}
        low={search.minMiles}
        high={search.maxMiles}
        onCommit={(minMiles, maxMiles) => onChange({ minMiles, maxMiles })}
      />

      <YearRange bounds={bounds.year} search={search} onChange={onChange} values={facets.years} />

      <Section title="Body Style">
        {sortedEntries(facets.body, BODY_ORDER).map(([key, count]) => (
          <Check
            key={key}
            label={key}
            count={count}
            checked={search.body?.includes(key) ?? false}
            onChange={(checked) =>
              onChange({
                body: toggle(search.body, key, checked),
              })
            }
          />
        ))}
      </Section>

      <Section title="Style">
        <p className="mb-2 text-[11px] font-bold uppercase text-muted-foreground">Exterior Color</p>

        <div className="grid min-w-0 grid-cols-[minmax(0,1.4fr)_minmax(0,1.05fr)] gap-x-0 gap-y-0.5">
          {sortedEntries(facets.ext).map(([key, count]) => (
            <Check
              key={key}
              label={key}
              count={count}
              swatch={key.toLowerCase()}
              checked={search.ext?.includes(key) ?? false}
              onChange={(checked) =>
                onChange({
                  ext: toggle(search.ext, key, checked),
                })
              }
            />
          ))}
        </div>

        <p className="mb-2 mt-4 text-[11px] font-bold uppercase text-muted-foreground">
          Interior Color
        </p>

        <div className="grid min-w-0 grid-cols-[minmax(0,1.4fr)_minmax(0,1.05fr)] gap-x-0 gap-y-0.5">
          {sortedEntries(facets.int).map(([key, count]) => (
            <Check
              key={key}
              label={key}
              count={count}
              swatch={key.toLowerCase()}
              checked={search.int?.includes(key) ?? false}
              onChange={(checked) =>
                onChange({
                  int: toggle(search.int, key, checked),
                })
              }
            />
          ))}
        </div>
      </Section>
    </aside>
  );
}

function YearRange({
  bounds,
  search,
  onChange,
  values,
}: {
  bounds: readonly [number, number];
  search: InventorySearch;
  onChange: (p: SearchPatch) => void;
  values: number[];
}) {
  return (
    <RangeFilter
      label="Year"
      plain
      min={bounds[0]}
      max={bounds[1]}
      step={1}
      values={values}
      low={search.minYear}
      high={search.maxYear}
      onCommit={(minYear, maxYear) => onChange({ minYear, maxYear })}
    />
  );
}
