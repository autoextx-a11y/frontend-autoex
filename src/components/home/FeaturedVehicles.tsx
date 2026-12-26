// import { Link } from "@tanstack/react-router";
// import useEmblaCarousel from "embla-carousel-react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useCallback, useEffect, useState } from "react";
// import { Price } from "@/components/common/Price";
// import { Reveal } from "@/components/common/Reveal";
// import { ComingSoonImage } from "@/components/vehicle/ComingSoonImage";
// import { Button } from "@/components/ui/button";
// import { fmtNumber } from "@/lib/format";
// import { photoUrl, vehicleName, vehicleDetailsUrl, type VehicleSummary } from "@/lib/vehicle-types";

// function FeaturedCard({ v }: { v: VehicleSummary }) {
//   const rows = [
//     ["Engine", v.engine],
//     ["Transmission", v.transmission],
//     ["Drivetrain", v.drivetrain],
//     ["Ext. Color", v.exteriorColor],
//   ] as const;

//   // const cover = v.photos?.find((photo) => typeof photo === "string" && photo.trim().length > 0);

//   // const [imageFailed, setImageFailed] = useState(false);
//   const cover = v.photos?.find(
//     (photo) => typeof photo === "string" && photo.trim().length > 0 && photo !== "/placeholder.svg",
//   );

//   const [imageFailed, setImageFailed] = useState(false);

//   const showComingSoon = v.comingSoon || !cover || imageFailed;
//   const detailsUrl = vehicleDetailsUrl(v);

//   return (
//     <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
//       <Link
//         to={detailsUrl as "/inventory/$make/$model/$stock"}
//         className="relative block aspect-[4/3] overflow-hidden bg-muted"
//       >
//         {/* {cover && !imageFailed ? ( */}
//         {!showComingSoon && cover ? (
//           <img
//             src={photoUrl(cover, "800x600")}
//             alt={`${vehicleName(v)} for sale at AutoEx in Irving, TX`}
//             width={640}
//             height={480}
//             loading="lazy"
//             onError={() => setImageFailed(true)}
//             className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//           />
//         ) : (
//           <ComingSoonImage />
//         )}
//       </Link>

//       <div className="flex flex-1 flex-col px-2 pb-3 pt-3">
//         <Link to={detailsUrl as "/inventory/$make/$model/$stock"} className="text-center">
//           <h3 className="font-display text-lg font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
//             {vehicleName(v)}
//           </h3>

//           <p className="min-h-5 text-xs text-muted-foreground">{v.trim}</p>
//         </Link>

//         <div className="mx-2 mt-2 grid grid-cols-2 bg-primary py-1.5 text-center text-primary-foreground">
//           <div className="border-r border-primary-foreground/60">
//             <p className="text-[10px]">Price</p>
//             <Price value={v.price} className="text-base font-bold" />
//           </div>

//           <div>
//             <p className="text-[10px]">Mileage</p>
//             <p className="text-base font-bold">
//               {v.mileage == null ? "Coming Soon" : fmtNumber(v.mileage)}
//             </p>
//           </div>
//         </div>

//         <dl className="mt-3 flex-1 px-2 text-[11px]">
//           {rows.map(([k, val]) => (
//             <div key={k} className="flex justify-between gap-3 border-b border-border/70 py-2">
//               <dt>{k}</dt>
//               <dd className="text-right font-semibold">{val || "Coming Soon"}</dd>
//             </div>
//           ))}
//         </dl>

//         <Button asChild variant="brand" className="mx-2 mt-4 h-10">
//           <Link to={detailsUrl as "/inventory/$make/$model/$stock"}>View Details</Link>
//         </Button>
//       </div>
//     </article>
//   );
// }

// export function FeaturedVehicles({ vehicles }: { vehicles: VehicleSummary[] }) {
//   const [emblaRef, embla] = useEmblaCarousel({
//     loop: true,
//     align: "start",
//   });

//   const [paused, setPaused] = useState(false);

//   const prev = useCallback(() => embla?.scrollPrev(), [embla]);
//   const next = useCallback(() => embla?.scrollNext(), [embla]);

//   useEffect(() => {
//     if (!embla || paused || vehicles.length <= 1) return;

//     const timer = window.setInterval(() => {
//       embla.scrollNext();
//     }, 4500);

//     return () => window.clearInterval(timer);
//   }, [embla, paused, vehicles.length]);

//   return (
//     <section className="pb-20 pt-16">
//       <div className="container-site">
//         <Reveal className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
//           <div className="max-w-3xl">
//             <h2>
//               <span className="block font-sans text-2xl font-normal uppercase">Featured</span>
//               <span className="block text-[2.5rem] font-extrabold uppercase leading-[0.9] md:text-5xl">
//                 Vehicles
//               </span>
//             </h2>

//             <p className="mt-3 text-sm leading-relaxed">
//               Explore our featured vehicles, where you’ll find the best deals on the latest models
//               and popular makes. From sleek sedans to powerful trucks, our featured vehicles offer
//               exceptional value and quality that you won’t find anywhere else.
//             </p>
//           </div>

//           <Button asChild variant="brand" className="w-fit">
//             <Link to="/inventory">View All Inventory</Link>
//           </Button>
//         </Reveal>

//         <Reveal className="relative px-6" delay={150}>
//           <div
//             className="overflow-hidden"
//             ref={emblaRef}
//             onMouseEnter={() => setPaused(true)}
//             onMouseLeave={() => setPaused(false)}
//           >
//             <div className="-ml-2 flex">
//               {vehicles.map((v) => (
//                 <div
//                   key={v.id}
//                   className="min-w-0 shrink-0 grow-0 basis-full pl-2 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
//                 >
//                   <FeaturedCard v={v} />
//                 </div>
//               ))}
//             </div>
//           </div>

//           {vehicles.length > 1 && (
//             <>
//               <button
//                 type="button"
//                 onClick={prev}
//                 aria-label="Previous vehicles"
//                 className="absolute left-0 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-125"
//               >
//                 <ChevronLeft className="size-4" />
//               </button>

//               <button
//                 type="button"
//                 onClick={next}
//                 aria-label="Next vehicles"
//                 className="absolute right-0 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-125"
//               >
//                 <ChevronRight className="size-4" />
//               </button>
//             </>
//           )}
//         </Reveal>
//       </div>
//     </section>
//   );
// }
//-------------

import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Price } from "@/components/common/Price";
import { Reveal } from "@/components/common/Reveal";
import { ComingSoonImage } from "@/components/vehicle/ComingSoonImage";
import { Button } from "@/components/ui/button";
import { fmtNumber } from "@/lib/format";
import { fetchFeaturedCars } from "@/lib/cars-api";
import { mapApiCarToVehicle } from "@/lib/car-mapper";
import { photoUrl, vehicleName, vehicleDetailsUrl, type VehicleSummary } from "@/lib/vehicle-types";

function FeaturedCard({ v }: { v: VehicleSummary }) {
  const rows = [
    ["Engine", v.engine],
    ["Transmission", v.transmission],
    ["Drivetrain", v.drivetrain],
    ["Ext. Color", v.exteriorColor],
  ] as const;

  const cover = v.photos?.find(
    (photo) => typeof photo === "string" && photo.trim().length > 0 && photo !== "/placeholder.svg",
  );

  const [imageFailed, setImageFailed] = useState(false);

  const showComingSoon = v.comingSoon || !cover || imageFailed;
  const detailsUrl = vehicleDetailsUrl(v);

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
      <Link
        to={detailsUrl as "/inventory/$make/$model/$stock"}
        // className="relative block aspect-[4/3] overflow-hidden bg-muted"
        className="relative block aspect-[5/3] overflow-hidden bg-muted"
        // className="relative block aspect-video overflow-hidden bg-muted"
      >
        {!showComingSoon && cover ? (
          <img
            src={photoUrl(cover, "800x600")}
            alt={`${vehicleName(v)} for sale at AutoEx in Irving, TX`}
            width={640}
            height={480}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <ComingSoonImage />
        )}
      </Link>

      {/* <div className="flex flex-1 flex-col px-2 pb-3 pt-3"> */}
      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-2">
        <Link to={detailsUrl as "/inventory/$make/$model/$stock"} className="text-center">
          {/* <h3 className="font-display text-lg font-semibold leading-tight text-ink transition-colors group-hover:text-primary"> */}
          {/* <h3 className="font-display text-base font-semibold leading-tight text-ink transition-colors group-hover:text-primary">  */}
          <h3 className="font-display text-sm font-semibold leading-tight text-ink transition-colors group-hover:text-primary">
            {/* <h3 className="line-clamp-2 min-h-10 font-display text-sm font-semibold leading-tight text-ink transition-colors group-hover:text-primary"> */}
            {vehicleName(v)}
          </h3>

          <p className="min-h-5 text-xs text-muted-foreground">{v.trim}</p>
        </Link>

        {/* <div className="mx-2 mt-2 grid grid-cols-2 bg-primary py-1.5 text-center text-primary-foreground"> */}
        <div className="mx-1 mt-1 grid grid-cols-2 bg-primary py-1 text-center text-primary-foreground">
          <div className="border-r border-primary-foreground/60">
            <p className="text-[10px]">Price</p>
            <Price value={v.price} className="text-base font-bold" />
          </div>

          <div>
            <p className="text-[10px]">Mileage</p>
            <p className="text-base font-bold">
              {v.mileage == null ? "Coming Soon" : fmtNumber(v.mileage)}
            </p>
          </div>
        </div>

        {/* <dl className="mt-3 flex-1 px-2 text-[11px]"> */}
        <dl className="mt-2 flex-1 px-1 text-[10px]">
          {rows.map(([k, val]) => (
            // <div key={k} className="flex justify-between gap-3 border-b border-border/70 py-2">
            <div key={k} className="flex justify-between gap-2 border-b border-border/70 py-1">
              <dt>{k}</dt>
              <dd className="text-right font-semibold">{val || "Coming Soon"}</dd>
            </div>
          ))}
        </dl>

        {/* <Button asChild variant="brand" className="mx-2 mt-4 h-10"> */}
        <Button asChild variant="brand" className="mx-1 mt-2 h-8 text-xs">
          <Link to={detailsUrl as "/inventory/$make/$model/$stock"}>View Details</Link>
        </Button>
      </div>
    </article>
  );
}

export function FeaturedVehicles() {
  const [vehicles, setVehicles] = useState<VehicleSummary[]>([]);
  const [paused, setPaused] = useState(false);

  const [emblaRef, embla] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  const prev = useCallback(() => embla?.scrollPrev(), [embla]);
  const next = useCallback(() => embla?.scrollNext(), [embla]);

  useEffect(() => {
    let cancelled = false;

    async function loadFeaturedVehicles() {
      try {
        const response = await fetchFeaturedCars(24);

        if (cancelled) return;

        const mappedVehicles = response.data.map(mapApiCarToVehicle);

        setVehicles(mappedVehicles);
      } catch (error) {
        console.error("Failed to load featured vehicles:", error);

        if (!cancelled) {
          setVehicles([]);
        }
      }
    }

    loadFeaturedVehicles();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!embla || paused || vehicles.length <= 1) return;

    const timer = window.setInterval(() => {
      embla.scrollNext();
    }, 4500);

    return () => window.clearInterval(timer);
  }, [embla, paused, vehicles.length]);

  return (
    <section className="pb-20 pt-16">
      <div className="container-site">
        <Reveal className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <h2>
              <span className="block font-sans text-2xl font-normal uppercase">Featured</span>

              <span className="block text-[2.5rem] font-extrabold uppercase leading-[0.9] md:text-5xl">
                Vehicles
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed">
              Explore our featured vehicles, where you’ll find the best deals on the latest models
              and popular makes. From sleek sedans to powerful trucks, our featured vehicles offer
              exceptional value and quality that you won’t find anywhere else.
            </p>
          </div>

          <Button asChild variant="brand" className="w-fit">
            <Link to="/inventory">View All Inventory</Link>
          </Button>
        </Reveal>

        {vehicles.length > 0 && (
          <Reveal className="relative px-6" delay={150}>
            <div
              className="overflow-hidden"
              ref={emblaRef}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {/* <div className="-ml-2 flex"> */}

              <div className="flex">
                {vehicles.map((v) => (
                  <div
                    key={v.id}
                    // className="min-w-0 shrink-0 grow-0 basis-full pl-2 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
                    //  className="min-w-0 shrink-0 grow-0 basis-1/2 px-1 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
                    className="min-w-0 shrink-0 grow-0 basis-[85%] px-1 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 2xl:basis-1/5 min-[1920px]:basis-1/6"
                  >
                    <FeaturedCard v={v} />
                  </div>
                ))}
              </div>
            </div>

            {vehicles.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous vehicles"
                  className="absolute left-0 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-125"
                >
                  <ChevronLeft className="size-4" />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Next vehicles"
                  className="absolute right-0 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-125"
                >
                  <ChevronRight className="size-4" />
                </button>
              </>
            )}
          </Reveal>
        )}
      </div>
    </section>
  );
}
