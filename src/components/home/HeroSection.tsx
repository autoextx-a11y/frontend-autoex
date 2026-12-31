// import { Link } from "@tanstack/react-router";
// import { Button } from "@/components/ui/button";
// import { IMAGES } from "@/config/site";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// import { HeroSearch } from "./HeroSearch";

// export function HeroSection({ vehicles }: { vehicles: VehicleSummary[] }) {
//   return (
//     <section className="relative">
//       {/* Search panel floats over the hero on large screens, sits above it on small ones */}
//       <div className="bg-ink-soft py-4 sm:pt-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:bg-transparent lg:pt-14">
//         <div className="container-site lg:max-w-[1140px] 2xl:max-w-[1320px]">
//           <HeroSearch vehicles={vehicles} />
//         </div>
//       </div>

//       <div className="bg-hero relative z-[4] pb-24 pt-16 sm:pt-20 lg:min-h-[500px]">
//         <div className="container-site relative z-[2] text-ink-foreground">
//           <div className="max-w-[560px] lg:w-1/2 xl:w-5/12">
//             <img
//               src={IMAGES.heroLogo}
//               alt="AutoEx"
//               width={960}
//               height={200}
//               className="animate-slide-left h-auto w-full drop-shadow-[0_6px_10px_oklch(0_0_0/0.5)]"
//             />
//             <h1 className="animate-fade-up mt-3 text-[1.35rem] font-bold uppercase leading-tight [animation-delay:200ms] sm:text-2xl">
//               Your Next Drive Starts Here
//             </h1>
//             <p className="animate-fade-up mt-1 text-[0.95rem] [animation-delay:350ms]">
//               Quality Vehicles. Great Prices. Exceptional Service.
//             </p>
//             <div className="animate-fade-up mt-3 flex flex-wrap gap-2 [animation-delay:500ms]">
//               <Button asChild variant="brand" className="px-4">
//                 <Link to="/inventory">View Inventory</Link>
//               </Button>
//               <Button asChild variant="brandDeep" className="px-4">
//                 <Link to="/contact-us">Contact Us</Link>
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Angled orange / charcoal divider */}
//         <div className="absolute inset-x-0 -bottom-px z-[1]">
//           <svg
//             viewBox="0 0 1000 100"
//             preserveAspectRatio="none"
//             className="block h-[min(8vw,100px)] w-full"
//           >
//             <polygon points="0 0 500 90 1000 0 1000 99 0 99 0 0" className="fill-primary" />
//             <polygon points="0 7 500 90 1000 7 1000 100 0 100 0 7" className="fill-ink" />
//           </svg>
//         </div>
//       </div>
//     </section>
//   );
// }
//------------------
//--------correct one is below
// import { Link } from "@tanstack/react-router";
// import { CarFront, ChevronRight, HandCoins } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { IMAGES } from "@/config/site";
// import type { VehicleSummary } from "@/lib/vehicle-types";
// import { HeroSearch } from "./HeroSearch";

// export function HeroSection({ vehicles }: { vehicles: VehicleSummary[] }) {
//   return (
//     <section className="relative">
//       {/* Desktop search panel */}
//       <div className="hidden bg-ink-soft py-4 sm:pt-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:block lg:bg-transparent lg:pt-14">
//         <div className="container-site lg:max-w-[1140px] 2xl:max-w-[1320px]">
//           <HeroSearch vehicles={vehicles} mode="desktop" />
//         </div>
//       </div>

//       {/* Hero background uses the existing --img-hero image */}
//       {/* <div className="bg-hero relative z-[4] min-h-[460px] overflow-hidden pb-5 pt-8 lg:min-h-[500px] lg:pb-24 lg:pt-16"> */}
//           <div className="bg-hero relative z-[4] min-h-[500px] overflow-hidden pb-20 pt-8 lg:min-h-[500px] lg:pb-24 lg:pt-16">
//             {/* Mobile V-shaped orange divider */}
// <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[48px] lg:hidden">
//   <svg
//     viewBox="0 0 400 48"
//     preserveAspectRatio="none"
//     className="block h-full w-full"
//   >
//     <path
//       d="M0 0 L200 47 L400 0"
//       fill="none"
//       stroke="#ff5221"
//       strokeWidth="3"
//     />
//     <path
//       d="M0 3 L200 48 L400 3 L400 48 L0 48 Z"
//       fill="#1a1a1a"
//     />
//   </svg>
// </div>
//         <div className="container-site relative z-[2] text-ink-foreground">
//           {/* Mobile hero */}
//           <div className="lg:hidden">
//             <div className="max-w-[360px]">
//               <h1 className="text-[1.8rem] font-extrabold uppercase leading-[1.05] tracking-tight text-white drop-shadow-md">
//                 Right Car.
//                 <br />
//                 Right Price.
//               </h1>

//               <div className="mt-4">
//                 <HeroSearch vehicles={vehicles} mode="mobile" />
//               </div>
//             </div>
//           </div>

//           {/* Desktop hero - original content */}
//           <div className="hidden max-w-[560px] lg:block lg:w-1/2 xl:w-5/12">
//             <img
//               src={IMAGES.heroLogo}
//               alt="AutoEx"
//               width={960}
//               height={200}
//               className="animate-slide-left h-auto w-full drop-shadow-[0_6px_10px_oklch(0_0_0/0.5)]"
//             />

//             <h1 className="animate-fade-up mt-3 text-2xl font-bold uppercase leading-tight [animation-delay:200ms]">
//               Your Next Drive Starts Here
//             </h1>

//             <p className="animate-fade-up mt-1 text-[0.95rem] [animation-delay:350ms]">
//               Quality Vehicles. Great Prices. Exceptional Service.
//             </p>

//             <div className="animate-fade-up mt-3 flex flex-wrap gap-2 [animation-delay:500ms]">
//               <Button asChild variant="brand" className="px-4">
//                 <Link to="/inventory">View Inventory</Link>
//               </Button>

//               <Button asChild variant="brandDeep" className="px-4">
//                 <Link to="/contact-us">Contact Us</Link>
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Mobile action panels */}
//         <div className="absolute inset-x-3 bottom-5 z-[5] lg:hidden">
//           <div className="overflow-hidden rounded-xl border border-white/30 bg-black/45 px-4 text-white shadow-lg backdrop-blur-[3px]">
//             <Link
//               to="/apply-online"
//               className="flex min-h-[58px] items-center gap-3"
//             >
//               <HandCoins className="size-7 shrink-0" strokeWidth={1.5} />

//               <span className="flex-1 text-sm font-bold">
//                 Financing made easy
//               </span>

//               <ChevronRight className="size-6 shrink-0" />
//             </Link>

//             <div className="border-t border-white/40" />

//             <Link
//               to="/value-your-trade"
//               className="flex min-h-[58px] items-center gap-3"
//             >
//               <CarFront className="size-7 shrink-0" strokeWidth={1.5} />

//               <span className="flex-1 text-sm font-bold">
//                 Sell or trade your car
//               </span>

//               <ChevronRight className="size-6 shrink-0" />
//             </Link>
//           </div>
//         </div>

//         {/* Original angled divider - desktop only */}
//         <div className="absolute inset-x-0 -bottom-px z-[1] hidden lg:block">
//           <svg
//             viewBox="0 0 1000 100"
//             preserveAspectRatio="none"
//             className="block h-[min(8vw,100px)] w-full"
//           >
//             <polygon
//               points="0 0 500 90 1000 0 1000 99 0 99 0 0"
//               className="fill-primary"
//             />
//             <polygon
//               points="0 7 500 90 1000 7 1000 100 0 100 0 7"
//               className="fill-ink"
//             />
//           </svg>
//         </div>
//       </div>
//     </section>
//   );
// }
//----------------

import { Link } from "@tanstack/react-router";
import { CarFront, ChevronRight, HandCoins } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IMAGES } from "@/config/site";
import type { VehicleSummary } from "@/lib/vehicle-types";
import { HeroSearch } from "./HeroSearch";

export function HeroSection({ vehicles }: { vehicles: VehicleSummary[] }) {
  return (
    <section className="relative">
      {/* Desktop search panel */}
      <div className="hidden bg-ink-soft py-4 sm:pt-6 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:block lg:bg-transparent lg:pt-14">
        <div className="container-site lg:max-w-[1140px] 2xl:max-w-[1320px]">
          <HeroSearch vehicles={vehicles} mode="desktop" />
        </div>
      </div>

      {/* Hero background */}
      <div className="bg-hero relative z-[4] min-h-[500px] overflow-hidden pb-20 pt-8 lg:min-h-[500px] lg:pb-24 lg:pt-16">
        {/* Mobile V-shaped orange and charcoal divider */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[48px] lg:hidden">
          <svg viewBox="0 0 400 48" preserveAspectRatio="none" className="block h-full w-full">
            <polygon points="0,0 200,47 400,0 400,48 0,48" fill="#ff5221" />
            <polygon points="0,4 200,48 400,4 400,48 0,48" fill="#1a1a1a" />
          </svg>
        </div>

        <div className="container-site relative z-[2] text-ink-foreground">
          {/* Mobile hero */}
          <div className="lg:hidden">
            <div className="mx-auto flex max-w-[380px] flex-col items-center text-center">
              {/* Stylish AutoEx logo */}
              <img
                src={IMAGES.heroLogo}
                alt="AutoEx"
                width={960}
                height={200}
                className="h-auto w-[min(78vw,300px)] drop-shadow-[0_5px_10px_rgba(0,0,0,0.65)]"
              />

              {/* Dealership label */}
              {/* <p className="-mt-1 text-[0.72rem] font-extrabold uppercase tracking-[0.28em] text-white drop-shadow-md">
                Auto Dealership
              </p> */}

              {/* Main heading */}
              <h1 className="mt-2 text-[1.15rem] font-bold leading-tight tracking-tight text-white drop-shadow-[0_3px_5px_rgba(0,0,0,0.7)]">
                Your Next Drive Starts Here
                {/* <br /> */}
              </h1>

              {/* Mobile keyword search */}
              <div id="mobile-hero-search" className="mt-5 w-full">
                <HeroSearch vehicles={vehicles} mode="mobile" />
              </div>
            </div>
          </div>

          {/* Desktop hero - original content unchanged */}
          <div className="hidden max-w-[560px] lg:block lg:w-1/2 xl:w-5/12">
            <img
              src={IMAGES.heroLogo}
              alt="AutoEx"
              width={960}
              height={200}
              className="animate-slide-left h-auto w-full drop-shadow-[0_6px_10px_oklch(0_0_0/0.5)]"
            />

            <h1 className="animate-fade-up mt-3 text-2xl font-bold uppercase leading-tight [animation-delay:200ms]">
              Your Next Drive Starts Here
            </h1>

            <p className="animate-fade-up mt-1 text-[0.95rem] [animation-delay:350ms]">
              Quality Vehicles. Great Prices. Exceptional Service.
            </p>

            <div className="animate-fade-up mt-3 flex flex-wrap gap-2 [animation-delay:500ms]">
              <Button asChild variant="brand" className="px-4">
                <Link to="/inventory">View Inventory</Link>
              </Button>

              <Button asChild variant="brandDeep" className="px-4">
                <Link to="/contact-us">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile action panels */}
        <div className="absolute inset-x-3 bottom-5 z-[5] lg:hidden">
          <div className="overflow-hidden rounded-xl border border-white/30 bg-black/45 px-4 text-white shadow-lg backdrop-blur-[3px]">
            <Link to="/apply-online" className="flex min-h-[58px] items-center gap-3">
              <HandCoins className="size-7 shrink-0" strokeWidth={1.5} />

              <span className="flex-1 text-sm font-bold">Financing made easy</span>

              <ChevronRight className="size-6 shrink-0" />
            </Link>

            <div className="border-t border-white/40" />

            <Link to="/value-your-trade" className="flex min-h-[58px] items-center gap-3">
              <CarFront className="size-7 shrink-0" strokeWidth={1.5} />

              <span className="flex-1 text-sm font-bold">Sell or trade your car</span>

              <ChevronRight className="size-6 shrink-0" />
            </Link>
          </div>
        </div>

        {/* Original angled divider - desktop only */}
        <div className="absolute inset-x-0 -bottom-px z-[1] hidden lg:block">
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="block h-[min(8vw,100px)] w-full"
          >
            <polygon points="0 0 500 90 1000 0 1000 99 0 99 0 0" className="fill-primary" />
            <polygon points="0 7 500 90 1000 7 1000 100 0 100 0 7" className="fill-ink" />
          </svg>
        </div>
      </div>
    </section>
  );
}
