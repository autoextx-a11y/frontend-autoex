// import { ChevronLeft, ChevronRight, X } from "lucide-react";
// import { useCallback, useEffect, useState } from "react";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { ComingSoonImage } from "./ComingSoonImage";

// /** Main photo + 4 thumbnails grid; any photo opens a full-screen lightbox. */
// export function PhotoGallery({ photos, alt }: { photos: string[]; alt: string }) {
//   const [open, setOpen] = useState(false);
//   const [idx, setIdx] = useState(0);
//   const [failedPhotos, setFailedPhotos] = useState<Set<string>>(() => new Set());

//   // Reset failed images when the vehicle's photos change.
//   useEffect(() => {
//     setFailedPhotos(new Set());
//     setIdx(0);
//     setOpen(false);
//   }, [photos]);

//   // Only display photos that have not failed to load.
//   const validPhotos = photos.filter((p) => p && p.trim().length > 0 && !failedPhotos.has(p));

//   const count = validPhotos.length;
//   const extra = count - 5;

//   const markPhotoFailed = (photo: string) => {
//     setFailedPhotos((current) => {
//       const next = new Set(current);
//       next.add(photo);
//       return next;
//     });
//   };

//   const show = (i: number) => {
//     setIdx(i);
//     setOpen(true);
//   };

//   const go = useCallback(
//     (d: number) => {
//       if (count === 0) return;
//       setIdx((i) => (i + d + count) % count);
//     },
//     [count],
//   );

//   useEffect(() => {
//     if (!open || count === 0) return;

//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "ArrowRight") go(1);
//       if (e.key === "ArrowLeft") go(-1);
//     };

//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, go, count]);

//   // Keep the selected index within the available photos.
//   useEffect(() => {
//     if (count === 0) {
//       setOpen(false);
//       setIdx(0);
//     } else if (idx >= count) {
//       setIdx(count - 1);
//     }
//   }, [count, idx]);

//   const main = validPhotos[0];
//   const thumbs = validPhotos.slice(1, 5);

//   // No photos available: show the Coming Soon placeholder.
//   if (count === 0) {
//     return (
//       <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
//         <ComingSoonImage />
//       </div>
//     );
//   }

//   return (
//     <>
//       <div className={cn("grid gap-2", thumbs.length ? "md:grid-cols-2" : "")}>
//         {main && (
//           <button
//             type="button"
//             onClick={() => show(0)}
//             className="group relative block aspect-[4/3] w-full overflow-hidden bg-muted"
//             aria-label="Open photo gallery"
//           >
//             <img
//               src={photoUrl(main, "1280x960")}
//               alt={alt}
//               width={960}
//               height={720}
//               onError={() => markPhotoFailed(main)}
//               className="animate-fade-in h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//             />
//           </button>
//         )}

//         {thumbs.length > 0 && (
//           <div className="grid grid-cols-2 gap-2">
//             {thumbs.map((p, i) => {
//               const isLast = i === thumbs.length - 1 && extra > 0;

//               return (
//                 <button
//                   key={p}
//                   type="button"
//                   onClick={() => show(i + 1)}
//                   className="group relative block overflow-hidden bg-muted"
//                   aria-label={isLast ? `View all ${count} photos` : `Open photo ${i + 2}`}
//                 >
//                   <img
//                     src={photoUrl(p, "800x600")}
//                     alt={alt}
//                     width={480}
//                     height={360}
//                     loading="lazy"
//                     onError={() => markPhotoFailed(p)}
//                     className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />

//                   {isLast && (
//                     <span className="absolute inset-0 grid place-items-center bg-ink/55 font-display text-4xl font-bold text-ink-foreground transition-colors group-hover:bg-ink/35 md:text-5xl">
//                       +{extra}
//                     </span>
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-w-6xl border-0 bg-ink p-0 text-ink-foreground [&>button]:hidden">
//           <DialogTitle className="sr-only">
//             {alt} ({count})
//           </DialogTitle>

//           <div className="flex items-center justify-between px-4 py-3">
//             <p className="font-display font-semibold">
//               {alt}{" "}
//               <span className="text-ink-foreground/60">
//                 ({idx + 1} / {count})
//               </span>
//             </p>

//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close gallery"
//               className="rounded p-1 hover:bg-ink-soft"
//             >
//               <X className="size-6" />
//             </button>
//           </div>

//           <div className="relative">
//             {validPhotos[idx] && (
//               <img
//                 key={validPhotos[idx]}
//                 src={photoUrl(validPhotos[idx], "1280x960")}
//                 alt={alt}
//                 onError={() => markPhotoFailed(validPhotos[idx])}
//                 className="animate-fade-in mx-auto max-h-[70vh] w-auto object-contain"
//               />
//             )}

//             {count > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={() => go(-1)}
//                   aria-label="Previous photo"
//                   className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronLeft />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => go(1)}
//                   aria-label="Next photo"
//                   className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronRight />
//                 </button>
//               </>
//             )}
//           </div>

//           <div className="flex gap-2 overflow-x-auto p-3">
//             {validPhotos.map((p, i) => (
//               <button
//                 key={p}
//                 type="button"
//                 onClick={() => setIdx(i)}
//                 aria-label={`Show photo ${i + 1}`}
//                 className={cn(
//                   "shrink-0 border-2 transition-opacity",
//                   i === idx ? "border-primary" : "border-transparent opacity-60 hover:opacity-100",
//                 )}
//               >
//                 <img
//                   src={photoUrl(p, "480x360")}
//                   alt=""
//                   loading="lazy"
//                   onError={() => markPhotoFailed(p)}
//                   className="h-16 w-20 object-cover"
//                 />
//               </button>
//             ))}
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//-----

// import { ChevronLeft, ChevronRight, X } from "lucide-react";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { ComingSoonImage } from "./ComingSoonImage";

// /** Main photo + 4 thumbnails grid; any photo opens a full-screen lightbox. */
// export function PhotoGallery({ photos, alt }: { photos: string[]; alt: string }) {
//   const [open, setOpen] = useState(false);
//   const [idx, setIdx] = useState(0);
//   const [failedPhotos, setFailedPhotos] = useState<Set<string>>(() => new Set());

//   const galleryRef = useRef<HTMLDivElement>(null);

//   // Use photo contents rather than array identity to detect vehicle changes.
//   const photoKey = photos.join("|");

//   // Reset gallery state when the vehicle's photos change.
//   useEffect(() => {
//     setFailedPhotos(new Set());
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   const markPhotoFailed = useCallback((photo: string) => {
//     setFailedPhotos((current) => {
//       if (current.has(photo)) return current;

//       const next = new Set(current);
//       next.add(photo);
//       return next;
//     });
//   }, []);

//   // Detect images that failed before React attached their onError handlers.
//   useEffect(() => {
//     const images =
//       galleryRef.current?.querySelectorAll<HTMLImageElement>(
//         "img[data-gallery-photo]",
//       );

//     images?.forEach((image) => {
//       const photo = image.dataset.galleryPhoto;

//       if (
//         photo &&
//         image.complete &&
//         image.naturalWidth === 0 &&
//         !failedPhotos.has(photo)
//       ) {
//         markPhotoFailed(photo);
//       }
//     });
//   }, [photoKey, failedPhotos, markPhotoFailed]);

//   // Only display photos that have not failed to load.
//   const validPhotos = photos.filter(
//     (p) => p && p.trim().length > 0 && !failedPhotos.has(p),
//   );

//   const count = validPhotos.length;
//   const extra = count - 5;

//   const show = (i: number) => {
//     setIdx(i);
//     setOpen(true);
//   };

//   const go = useCallback(
//     (d: number) => {
//       if (count === 0) return;
//       setIdx((i) => (i + d + count) % count);
//     },
//     [count],
//   );

//   useEffect(() => {
//     if (!open || count === 0) return;

//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "ArrowRight") go(1);
//       if (e.key === "ArrowLeft") go(-1);
//     };

//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, go, count]);

//   // Keep the selected index within the available photos.
//   useEffect(() => {
//     if (count === 0) {
//       setOpen(false);
//       setIdx(0);
//     } else if (idx >= count) {
//       setIdx(count - 1);
//     }
//   }, [count, idx]);

//   const main = validPhotos[0];
//   const thumbs = validPhotos.slice(1, 5);

//   // No photos available: show the Coming Soon placeholder.
//   if (count === 0) {
//     return (
//       <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
//         <ComingSoonImage />
//       </div>
//     );
//   }

//   return (
//     <>
//       <div
//         ref={galleryRef}
//         className={cn("grid gap-2", thumbs.length ? "md:grid-cols-2" : "")}
//       >
//         {main && (
//           <button
//             type="button"
//             onClick={() => show(0)}
//             className="group relative block aspect-[4/3] w-full overflow-hidden bg-muted"
//             aria-label="Open photo gallery"
//           >
//             <img
//               data-gallery-photo={main}
//               src={photoUrl(main, "1280x960")}
//               alt={alt}
//               width={960}
//               height={720}
//               onError={() => markPhotoFailed(main)}
//               className="animate-fade-in h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//             />
//           </button>
//         )}

//         {thumbs.length > 0 && (
//           <div className="grid grid-cols-2 gap-2">
//             {thumbs.map((p, i) => {
//               const isLast = i === thumbs.length - 1 && extra > 0;

//               return (
//                 <button
//                   key={p}
//                   type="button"
//                   onClick={() => show(i + 1)}
//                   className="group relative block overflow-hidden bg-muted"
//                   aria-label={isLast ? `View all ${count} photos` : `Open photo ${i + 2}`}
//                 >
//                   <img
//                     data-gallery-photo={p}
//                     src={photoUrl(p, "800x600")}
//                     alt={alt}
//                     width={480}
//                     height={360}
//                     loading="lazy"
//                     onError={() => markPhotoFailed(p)}
//                     className="aspect-[4/3] h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   />

//                   {isLast && (
//                     <span className="absolute inset-0 grid place-items-center bg-ink/55 font-display text-4xl font-bold text-ink-foreground transition-colors group-hover:bg-ink/35 md:text-5xl">
//                       +{extra}
//                     </span>
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-w-6xl border-0 bg-ink p-0 text-ink-foreground [&>button]:hidden">
//           <DialogTitle className="sr-only">
//             {alt} ({count})
//           </DialogTitle>

//           <div className="flex items-center justify-between px-4 py-3">
//             <p className="font-display font-semibold">
//               {alt}{" "}
//               <span className="text-ink-foreground/60">
//                 ({idx + 1} / {count})
//               </span>
//             </p>

//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close gallery"
//               className="rounded p-1 hover:bg-ink-soft"
//             >
//               <X className="size-6" />
//             </button>
//           </div>

//           <div className="relative">
//             {validPhotos[idx] && (
//               <img
//                 key={validPhotos[idx]}
//                 src={photoUrl(validPhotos[idx], "1280x960")}
//                 alt={alt}
//                 onError={() => markPhotoFailed(validPhotos[idx])}
//                 className="animate-fade-in mx-auto max-h-[70vh] w-auto object-contain"
//               />
//             )}

//             {count > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={() => go(-1)}
//                   aria-label="Previous photo"
//                   className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronLeft />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => go(1)}
//                   aria-label="Next photo"
//                   className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronRight />
//                 </button>
//               </>
//             )}
//           </div>

//           <div className="flex gap-2 overflow-x-auto p-3">
//             {validPhotos.map((p, i) => (
//               <button
//                 key={p}
//                 type="button"
//                 onClick={() => setIdx(i)}
//                 aria-label={`Show photo ${i + 1}`}
//                 className={cn(
//                   "shrink-0 border-2 transition-opacity",
//                   i === idx
//                     ? "border-primary"
//                     : "border-transparent opacity-60 hover:opacity-100",
//                 )}
//               >
//                 <img
//                   src={photoUrl(p, "480x360")}
//                   alt=""
//                   loading="lazy"
//                   onError={() => markPhotoFailed(p)}
//                   className="h-16 w-20 object-cover"
//                 />
//               </button>
//             ))}
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//-----------------

// import { ChevronLeft, ChevronRight, X } from "lucide-react";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { ComingSoonImage } from "./ComingSoonImage";

// /** Main photo + 4 thumbnails grid; any photo opens a full-screen lightbox. */
// export function PhotoGallery({ photos, alt }: { photos: string[]; alt: string }) {
//   const [open, setOpen] = useState(false);
//   const [idx, setIdx] = useState(0);
//   const [failedPhotos, setFailedPhotos] = useState<Set<string>>(() => new Set());
//   const [loadedPhotos, setLoadedPhotos] = useState<Set<string>>(() => new Set());

//   const galleryRef = useRef<HTMLDivElement>(null);

//   // Detect vehicle photo changes.
//   const photoKey = photos.join("|");

//   // Reset gallery state when the vehicle's photos change.
//   useEffect(() => {
//     setFailedPhotos(new Set());
//     setLoadedPhotos(new Set());
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   // Mark a photo as failed.
//   const markPhotoFailed = useCallback((photo: string) => {
//     setFailedPhotos((current) => {
//       if (current.has(photo)) return current;

//       const next = new Set(current);
//       next.add(photo);
//       return next;
//     });

//     setLoadedPhotos((current) => {
//       if (!current.has(photo)) return current;

//       const next = new Set(current);
//       next.delete(photo);
//       return next;
//     });
//   }, []);

//   // Mark a photo as successfully loaded.
//   const markPhotoLoaded = useCallback((photo: string) => {
//     setLoadedPhotos((current) => {
//       if (current.has(photo)) return current;

//       const next = new Set(current);
//       next.add(photo);
//       return next;
//     });
//   }, []);

//   // Detect images that loaded or failed before React attached event handlers.
//   useEffect(() => {
//     const images =
//       galleryRef.current?.querySelectorAll<HTMLImageElement>(
//         "img[data-gallery-photo]",
//       );

//     images?.forEach((image) => {
//       const photo = image.dataset.galleryPhoto;

//       if (!photo || !image.complete) return;

//       if (image.naturalWidth === 0) {
//         markPhotoFailed(photo);
//       } else {
//         markPhotoLoaded(photo);
//       }
//     });
//   }, [photoKey, failedPhotos, loadedPhotos, markPhotoFailed, markPhotoLoaded]);

//   // Only display photos that have not failed to load.
//   const validPhotos = photos.filter(
//     (p) => p && p.trim().length > 0 && !failedPhotos.has(p),
//   );

//   const count = validPhotos.length;
//   const extra = count - 5;

//   const show = (i: number) => {
//     setIdx(i);
//     setOpen(true);
//   };

//   const go = useCallback(
//     (d: number) => {
//       if (count === 0) return;
//       setIdx((i) => (i + d + count) % count);
//     },
//     [count],
//   );

//   // Keyboard navigation.
//   useEffect(() => {
//     if (!open || count === 0) return;

//     const onKey = (e: KeyboardEvent) => {
//       if (e.key === "ArrowRight") go(1);
//       if (e.key === "ArrowLeft") go(-1);
//     };

//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, go, count]);

//   // Keep the selected index within the available photos.
//   useEffect(() => {
//     if (count === 0) {
//       setOpen(false);
//       setIdx(0);
//     } else if (idx >= count) {
//       setIdx(count - 1);
//     }
//   }, [count, idx]);

//   const main = validPhotos[0];
//   const thumbs = validPhotos.slice(1, 5);

//   // No photos available: show the Coming Soon placeholder.
//   if (count === 0) {
//     return (
//       <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
//         <ComingSoonImage />
//       </div>
//     );
//   }

//   return (
//     <>
//       <div
//         ref={galleryRef}
//         className={cn("grid gap-2", thumbs.length ? "md:grid-cols-2" : "")}
//       >
//         {main && (
//           <button
//             type="button"
//             onClick={() => show(0)}
//             className="group relative block aspect-[4/3] w-full overflow-hidden bg-muted"
//             aria-label="Open photo gallery"
//           >
//             <img
//               data-gallery-photo={main}
//               src={photoUrl(main, "1280x960")}
//               alt={alt}
//               width={960}
//               height={720}
//               onLoad={() => markPhotoLoaded(main)}
//               onError={() => markPhotoFailed(main)}
//               className={cn(
//                 "h-full w-full object-cover transition-opacity duration-150 transition-transform duration-700 group-hover:scale-105",
//                 loadedPhotos.has(main) ? "opacity-100" : "opacity-0",
//               )}
//             />
//           </button>
//         )}

//         {thumbs.length > 0 && (
//           <div className="grid grid-cols-2 gap-2">
//             {thumbs.map((p, i) => {
//               const isLast = i === thumbs.length - 1 && extra > 0;

//               return (
//                 <button
//                   key={p}
//                   type="button"
//                   onClick={() => show(i + 1)}
//                   className="group relative block overflow-hidden bg-muted"
//                   aria-label={
//                     isLast ? `View all ${count} photos` : `Open photo ${i + 2}`
//                   }
//                 >
//                   <img
//                     data-gallery-photo={p}
//                     src={photoUrl(p, "800x600")}
//                     alt={alt}
//                     width={480}
//                     height={360}
//                     loading="lazy"
//                     onLoad={() => markPhotoLoaded(p)}
//                     onError={() => markPhotoFailed(p)}
//                     className={cn(
//                       "aspect-[4/3] h-full w-full object-cover transition-opacity duration-150 transition-transform duration-700 group-hover:scale-110",
//                       loadedPhotos.has(p) ? "opacity-100" : "opacity-0",
//                     )}
//                   />

//                   {isLast && (
//                     <span className="absolute inset-0 grid place-items-center bg-ink/55 font-display text-4xl font-bold text-ink-foreground transition-colors group-hover:bg-ink/35 md:text-5xl">
//                       +{extra}
//                     </span>
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-w-6xl border-0 bg-ink p-0 text-ink-foreground [&>button]:hidden">
//           <DialogTitle className="sr-only">
//             {alt} ({count})
//           </DialogTitle>

//           <div className="flex items-center justify-between px-4 py-3">
//             <p className="font-display font-semibold">
//               {alt}{" "}
//               <span className="text-ink-foreground/60">
//                 ({idx + 1} / {count})
//               </span>
//             </p>

//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close gallery"
//               className="rounded p-1 hover:bg-ink-soft"
//             >
//               <X className="size-6" />
//             </button>
//           </div>

//           <div className="relative">
//             {validPhotos[idx] && (
//               <img
//                 key={validPhotos[idx]}
//                 src={photoUrl(validPhotos[idx], "1280x960")}
//                 alt={alt}
//                 onError={() => markPhotoFailed(validPhotos[idx])}
//                 className="animate-fade-in mx-auto max-h-[70vh] w-auto object-contain"
//               />
//             )}

//             {count > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={() => go(-1)}
//                   aria-label="Previous photo"
//                   className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronLeft />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => go(1)}
//                   aria-label="Next photo"
//                   className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronRight />
//                 </button>
//               </>
//             )}
//           </div>

//           <div className="flex gap-2 overflow-x-auto p-3">
//             {validPhotos.map((p, i) => (
//               <button
//                 key={p}
//                 type="button"
//                 onClick={() => setIdx(i)}
//                 aria-label={`Show photo ${i + 1}`}
//                 className={cn(
//                   "shrink-0 border-2 transition-opacity",
//                   i === idx
//                     ? "border-primary"
//                     : "border-transparent opacity-60 hover:opacity-100",
//                 )}
//               >
//                 <img
//                   src={photoUrl(p, "480x360")}
//                   alt=""
//                   loading="lazy"
//                   onError={() => markPhotoFailed(p)}
//                   className="h-16 w-20 object-cover"
//                 />
//               </button>
//             ))}
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//--------------

// import { ChevronLeft, ChevronRight, X, Camera } from "lucide-react";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { cn } from "@/lib/utils";
// import { ComingSoonImage } from "./ComingSoonImage";

// type PhotoGalleryProps = {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
// };

// /** Vehicle photo gallery with a two-panel fallback when photos are unavailable. */
// export function PhotoGallery({
//   photos,
//   alt,
//   vehicleId,
// }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);
//   const [failedPhotos, setFailedPhotos] = useState<Set<string>>(
//     () => new Set(),
//   );
//   const [loadedPhotos, setLoadedPhotos] = useState<Set<string>>(
//     () => new Set(),
//   );

//   const galleryRef = useRef<HTMLDivElement>(null);

//   const photoKey = photos.join("|");

//   // Reset gallery state when the vehicle photos change.
//   useEffect(() => {
//     setFailedPhotos(new Set());
//     setLoadedPhotos(new Set());
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   // Record a failed image.
//   const markPhotoFailed = useCallback((photo: string) => {
//     setFailedPhotos((current) => {
//       if (current.has(photo)) return current;
//       const next = new Set(current);
//       next.add(photo);
//       return next;
//     });

//     setLoadedPhotos((current) => {
//       if (!current.has(photo)) return current;
//       const next = new Set(current);
//       next.delete(photo);
//       return next;
//     });
//   }, []);

//   // Record a successfully loaded image.
//   const markPhotoLoaded = useCallback((photo: string) => {
//     setLoadedPhotos((current) => {
//       if (current.has(photo)) return current;
//       const next = new Set(current);
//       next.add(photo);
//       return next;
//     });
//   }, []);

//   // Detect images that completed before React attached event handlers.
//   useEffect(() => {
//     const images =
//       galleryRef.current?.querySelectorAll<HTMLImageElement>(
//         "img[data-gallery-photo]",
//       );

//     images?.forEach((image) => {
//       const photo = image.dataset.galleryPhoto;

//       if (!photo || !image.complete) return;

//       if (image.naturalWidth === 0) {
//         markPhotoFailed(photo);
//       } else {
//         markPhotoLoaded(photo);
//       }
//     });
//   }, [photoKey, failedPhotos, loadedPhotos, markPhotoFailed, markPhotoLoaded]);

//   const validPhotos = photos.filter(
//     (p) =>
//       typeof p === "string" &&
//       p.trim().length > 0 &&
//       !failedPhotos.has(p),
//   );

//   const count = validPhotos.length;
//   const extra = count - 5;

//   const show = (i: number) => {
//     setIdx(i);
//     setOpen(true);
//   };

//   const go = useCallback(
//     (direction: number) => {
//       if (count === 0) return;
//       setIdx((current) => (current + direction + count) % count);
//     },
//     [count],
//   );

//   // Keyboard navigation in the lightbox.
//   useEffect(() => {
//     if (!open || count === 0) return;

//     const onKey = (event: KeyboardEvent) => {
//       if (event.key === "ArrowRight") go(1);
//       if (event.key === "ArrowLeft") go(-1);
//     };

//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [open, go, count]);

//   // Keep the selected index valid.
//   useEffect(() => {
//     if (count === 0) {
//       setOpen(false);
//       setIdx(0);
//     } else if (idx >= count) {
//       setIdx(count - 1);
//     }
//   }, [count, idx]);

//   const main = validPhotos[0];
//   const thumbs = validPhotos.slice(1, 5);

//   // Two-panel design when no usable photos are available.
//   if (count === 0) {
//     return (
//       <>
//         <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//           {/* Left: Coming Soon image */}
//           <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* Right: Photo unavailable message */}
//           <div className="flex aspect-[4/3] flex-col items-center justify-center gap-5 border border-border bg-[#f5f5f5] px-5 text-center">
//             <Camera className="size-12 text-muted-foreground" />

//             <div className="space-y-2">
//               <h2 className="font-display text-2xl font-semibold text-foreground">
//                 Photo Not Available
//               </h2>

//               <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
//                 Photos for this vehicle are currently unavailable.
//                 Contact us to request additional photos.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={() => setRequestOpen(true)}
//               className="btn-shine inline-flex min-h-11 items-center justify-center rounded-[3px] bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-all duration-300 hover:bg-primary-deep hover:shadow-[var(--shadow-glow)]"
//             >
//               Request More Photos
//             </button>
//           </div>
//         </div>

//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title="Request More Photos"
//           vehicleId={vehicleId}
//           defaultMessage="I would like to request additional photos of this vehicle. Please send me more pictures when available."
//         />
//       </>
//     );
//   }

//   return (
//     <>
//       <div
//         ref={galleryRef}
//         className={cn(
//           "grid gap-2",
//           thumbs.length ? "md:grid-cols-2" : "",
//         )}
//       >
//         {main && (
//           <button
//             type="button"
//             onClick={() => show(0)}
//             className="group relative block aspect-[4/3] w-full overflow-hidden bg-muted"
//             aria-label="Open photo gallery"
//           >
//             <img
//               data-gallery-photo={main}
//               src={photoUrl(main, "1280x960")}
//               alt={alt}
//               width={960}
//               height={720}
//               onLoad={() => markPhotoLoaded(main)}
//               onError={() => markPhotoFailed(main)}
//               className={cn(
//                 "h-full w-full object-cover transition-opacity duration-150",
//                 "transition-transform duration-700 group-hover:scale-105",
//                 loadedPhotos.has(main) ? "opacity-100" : "opacity-0",
//               )}
//             />
//           </button>
//         )}

//         {thumbs.length > 0 && (
//           <div className="grid grid-cols-2 gap-2">
//             {thumbs.map((photo, i) => {
//               const isLast = i === thumbs.length - 1 && extra > 0;

//               return (
//                 <button
//                   key={photo}
//                   type="button"
//                   onClick={() => show(i + 1)}
//                   className="group relative block overflow-hidden bg-muted"
//                   aria-label={
//                     isLast
//                       ? `View all ${count} photos`
//                       : `Open photo ${i + 2}`
//                   }
//                 >
//                   <img
//                     data-gallery-photo={photo}
//                     src={photoUrl(photo, "800x600")}
//                     alt={alt}
//                     width={480}
//                     height={360}
//                     loading="lazy"
//                     onLoad={() => markPhotoLoaded(photo)}
//                     onError={() => markPhotoFailed(photo)}
//                     className={cn(
//                       "aspect-[4/3] h-full w-full object-cover",
//                       "transition-opacity duration-150 transition-transform duration-700 group-hover:scale-110",
//                       loadedPhotos.has(photo)
//                         ? "opacity-100"
//                         : "opacity-0",
//                     )}
//                   />

//                   {isLast && (
//                     <span className="absolute inset-0 grid place-items-center bg-ink/55 font-display text-4xl font-bold text-ink-foreground transition-colors group-hover:bg-ink/35 md:text-5xl">
//                       +{extra}
//                     </span>
//                   )}
//                 </button>
//               );
//             })}
//           </div>
//         )}
//       </div>

//       {/* Full-screen photo gallery */}
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-w-6xl border-0 bg-ink p-0 text-ink-foreground [&>button]:hidden">
//           <DialogTitle className="sr-only">
//             {alt} ({count})
//           </DialogTitle>

//           <div className="flex items-center justify-between px-4 py-3">
//             <p className="font-display font-semibold">
//               {alt}{" "}
//               <span className="text-ink-foreground/60">
//                 ({idx + 1} / {count})
//               </span>
//             </p>

//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close gallery"
//               className="rounded p-1 hover:bg-ink-soft"
//             >
//               <X className="size-6" />
//             </button>
//           </div>

//           <div className="relative">
//             {validPhotos[idx] && (
//               <img
//                 key={validPhotos[idx]}
//                 src={photoUrl(validPhotos[idx], "1280x960")}
//                 alt={alt}
//                 onError={() => markPhotoFailed(validPhotos[idx])}
//                 className="animate-fade-in mx-auto max-h-[70vh] w-auto object-contain"
//               />
//             )}

//             {count > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={() => go(-1)}
//                   aria-label="Previous photo"
//                   className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronLeft />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => go(1)}
//                   aria-label="Next photo"
//                   className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-primary transition-transform hover:scale-110"
//                 >
//                   <ChevronRight />
//                 </button>
//               </>
//             )}
//           </div>

//           <div className="flex gap-2 overflow-x-auto p-3">
//             {validPhotos.map((photo, i) => (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => setIdx(i)}
//                 aria-label={`Show photo ${i + 1}`}
//                 className={cn(
//                   "shrink-0 border-2 transition-opacity",
//                   i === idx
//                     ? "border-primary"
//                     : "border-transparent opacity-60 hover:opacity-100",
//                 )}
//               >
//                 <img
//                   src={photoUrl(photo, "480x360")}
//                   alt=""
//                   loading="lazy"
//                   onError={() => markPhotoFailed(photo)}
//                   className="h-16 w-20 object-cover"
//                 />
//               </button>
//             ))}
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//--------------

// import { useCallback, useEffect, useState } from "react";
// import {
//   Camera,
//   ChevronLeft,
//   ChevronRight,
//   X,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogTitle,
// } from "@/components/ui/dialog";

// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { ComingSoonImage } from "./ComingSoonImage";
// import { photoUrl } from "@/lib/vehicle-types";

// interface PhotoGalleryProps {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
//   vehicleName?: string;
// }

// export function PhotoGallery({
//   photos,
//   alt,
//   vehicleId,
//   vehicleName,
// }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);
//   const [failedPhotos, setFailedPhotos] = useState<Set<string>>(
//     () => new Set()
//   );

//   const photoKey = photos.join("|");

//   // Reset photo state when the vehicle's photos change.
//   useEffect(() => {
//     setFailedPhotos(new Set());
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   // Remove photos that failed to load.
//   const validPhotos = photos.filter(
//     (photo) =>
//       typeof photo === "string" &&
//       photo.trim().length > 0 &&
//       !failedPhotos.has(photo)
//   );

//   const currentIndex = Math.min(
//     idx,
//     Math.max(validPhotos.length - 1, 0)
//   );

//   const currentPhoto = validPhotos[currentIndex];

//   const markPhotoFailed = useCallback((photo: string) => {
//     setFailedPhotos((previous) => {
//       if (previous.has(photo)) return previous;

//       const next = new Set(previous);
//       next.add(photo);
//       return next;
//     });
//   }, []);

//   const previousPhoto = useCallback(() => {
//     setIdx((current) =>
//       current <= 0 ? validPhotos.length - 1 : current - 1
//     );
//   }, [validPhotos.length]);

//   const nextPhoto = useCallback(() => {
//     setIdx((current) =>
//       current >= validPhotos.length - 1 ? 0 : current + 1
//     );
//   }, [validPhotos.length]);

//   // Keyboard navigation in the photo viewer.
//   useEffect(() => {
//     if (!open || validPhotos.length <= 1) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "ArrowLeft") {
//         previousPhoto();
//       }

//       if (event.key === "ArrowRight") {
//         nextPhoto();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [open, validPhotos.length, previousPhoto, nextPhoto]);

//   // No usable photos: display the exact two-panel fallback layout.
//   if (validPhotos.length === 0) {
//     return (
//       <>
//         <div className="grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">

//           {/* LEFT PANEL: COMING SOON */}
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* RIGHT PANEL: PHOTO NOT AVAILABLE */}
//           <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">

//             {/* Separate circular camera icon */}
//             <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
//               <Camera
//                 className="h-[19px] w-[19px] text-[#777777]"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             </div>

//             {/* Heading */}
//             <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
//               Photo Not Available
//             </h3>

//             {/* Request button */}
//             <Button
//               type="button"
//               variant="brand"
//               onClick={() => setRequestOpen(true)}
//               className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
//             >
//               Request More Photos
//             </Button>
//           </div>
//         </div>

//         {/* Request More Photos popup */}
//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title="Request More Photos"
//           vehicleName={vehicleName}
//           vehicleId={vehicleId}
//           defaultMessage={`I would like to request additional photos of the ${
//             vehicleName || "vehicle"
//           }. Please send me more pictures when available.`}
//         />
//       </>
//     );
//   }

//   // Normal gallery when usable vehicle photos are available.
//   return (
//     <>
//       <div className="w-full space-y-3">
//         {/* Main photo */}
//         <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-gray-200 bg-white">
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="absolute inset-0 flex h-full w-full items-center justify-center"
//             aria-label="Open vehicle photo"
//           >
//             <img
//               key={currentPhoto}
//               src={photoUrl(currentPhoto)}
//               alt={alt}
//               className="h-full w-full object-contain"
//               onError={() => markPhotoFailed(currentPhoto)}
//             />
//           </button>

//           {validPhotos.length > 1 && (
//             <>
//               <button
//                 type="button"
//                 onClick={previousPhoto}
//                 aria-label="Previous photo"
//                 className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity hover:bg-black/70 group-hover:opacity-100"
//               >
//                 <ChevronLeft className="h-6 w-6" />
//               </button>

//               <button
//                 type="button"
//                 onClick={nextPhoto}
//                 aria-label="Next photo"
//                 className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity hover:bg-black/70 group-hover:opacity-100"
//               >
//                 <ChevronRight className="h-6 w-6" />
//               </button>
//             </>
//           )}
//         </div>

//         {/* Photo thumbnails */}
//         {validPhotos.length > 1 && (
//           <div className="grid grid-cols-4 gap-2">
//             {validPhotos.slice(0, 4).map((photo, index) => (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => setIdx(index)}
//                 aria-label={`View photo ${index + 1}`}
//                 aria-pressed={currentIndex === index}
//                 className={`aspect-[4/3] overflow-hidden rounded-md border-2 bg-white transition-colors ${
//                   currentIndex === index
//                     ? "border-orange-500"
//                     : "border-gray-200 hover:border-gray-400"
//                 }`}
//               >
//                 <img
//                   src={photoUrl(photo)}
//                   alt={`${alt} photo ${index + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => markPhotoFailed(photo)}
//                 />
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Photo count for actual vehicle photos only */}
//         <p className="text-sm font-medium text-gray-700">
//           {validPhotos.length}{" "}
//           {validPhotos.length === 1 ? "Photo" : "Photos"}
//         </p>
//       </div>

//       {/* Full-screen photo viewer */}
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl overflow-hidden border-0 bg-black p-0">
//           <DialogTitle className="sr-only">
//             Vehicle photos
//           </DialogTitle>

//           <div className="relative flex h-[85vh] w-full items-center justify-center bg-black">
//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close photo viewer"
//               className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//             >
//               <X className="h-6 w-6" />
//             </button>

//             {currentPhoto && (
//               <img
//                 key={currentPhoto}
//                 src={photoUrl(currentPhoto)}
//                 alt={alt}
//                 className="max-h-full max-w-full object-contain"
//                 onError={() => markPhotoFailed(currentPhoto)}
//               />
//             )}

//             {validPhotos.length > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={previousPhoto}
//                   aria-label="Previous photo"
//                   className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//                 >
//                   <ChevronLeft className="h-7 w-7" />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={nextPhoto}
//                   aria-label="Next photo"
//                   className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//                 >
//                   <ChevronRight className="h-7 w-7" />
//                 </button>
//               </>
//             )}

//             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-sm text-white">
//               {currentIndex + 1} / {validPhotos.length}
//             </div>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//------------

// import { useCallback, useEffect, useRef, useState } from "react";
// import {
//   Camera,
//   ChevronLeft,
//   ChevronRight,
//   X,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogTitle,
// } from "@/components/ui/dialog";

// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { ComingSoonImage } from "./ComingSoonImage";

// interface PhotoGalleryProps {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
//   vehicleName?: string;
//   comingSoon?: boolean;
// }

// interface FailureState {
//   photoKey: string;
//   failed: Set<string>;
// }

// export function PhotoGallery({
//   photos,
//   alt,
//   vehicleId,
//   vehicleName,
//   comingSoon = false,
// }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);

//   const normalizedPhotos = Array.isArray(photos)
//     ? photos.filter(
//         (photo): photo is string =>
//           typeof photo === "string" && photo.trim().length > 0
//       )
//     : [];

//   // Identify the current vehicle photo list.
//   const photoKey = JSON.stringify(normalizedPhotos);

//   // Track which photo list is currently being displayed.
//   const currentPhotoKey = useRef(photoKey);
//   currentPhotoKey.current = photoKey;

//   // Store failed images together with the photo list they belong to.
//   const [failureState, setFailureState] = useState<FailureState>(() => ({
//     photoKey,
//     failed: new Set<string>(),
//   }));

//   // IMPORTANT:
//   // Derive failed photos from the current photo list.
//   // This avoids clearing an image error that happened during initial loading.
//   const failedPhotos =
//     failureState.photoKey === photoKey
//       ? failureState.failed
//       : new Set<string>();

//   const validPhotos = normalizedPhotos.filter(
//     (photo) => !failedPhotos.has(photo)
//   );

//   // Keep the current index inside the available photo range.
//   const currentIndex = Math.min(
//     idx,
//     Math.max(validPhotos.length - 1, 0)
//   );

//   const currentPhoto = validPhotos[currentIndex];

//   // Record a failed image without losing errors during refresh.
//   const markPhotoFailed = useCallback(
//     (photo: string) => {
//       // Ignore errors from an older vehicle/photo list.
//       if (currentPhotoKey.current !== photoKey) return;

//       setFailureState((previous) => {
//         const previousFailed =
//           previous.photoKey === photoKey
//             ? previous.failed
//             : new Set<string>();

//         if (previousFailed.has(photo)) {
//           return previous;
//         }

//         const nextFailed = new Set(previousFailed);
//         nextFailed.add(photo);

//         return {
//           photoKey,
//           failed: nextFailed,
//         };
//       });
//     },
//     [photoKey]
//   );

//   const previousPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current <= 0 ? validPhotos.length - 1 : current - 1
//     );
//   }, [validPhotos.length]);

//   const nextPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current >= validPhotos.length - 1 ? 0 : current + 1
//     );
//   }, [validPhotos.length]);

//   // Keyboard navigation in the lightbox.
//   useEffect(() => {
//     if (!open || validPhotos.length <= 1) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "ArrowLeft") {
//         previousPhoto();
//       }

//       if (event.key === "ArrowRight") {
//         nextPhoto();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [
//     open,
//     validPhotos.length,
//     previousPhoto,
//     nextPhoto,
//   ]);

//   // Close the lightbox when the vehicle changes.
//   useEffect(() => {
//     setOpen(false);
//     setIdx(0);
//   }, [photoKey]);

//   // =========================================================
//   // NO USABLE PHOTOS: EXACT TWO-PANEL FALLBACK DESIGN
//   // =========================================================

//   if (comingSoon || validPhotos.length === 0) {
//     return (
//       <>
//        <div className="mt-2 grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">

//           {/* LEFT: COMING SOON IMAGE */}
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* RIGHT: PHOTO NOT AVAILABLE */}
//           <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">

//             {/* Circular camera icon */}
//             <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
//               <Camera
//                 className="h-[19px] w-[19px] text-[#777777]"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             </div>

//             {/* Heading */}
//             <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
//               Photo Not Available
//             </h3>

//             {/* Request button */}
//             <Button
//               type="button"
//               variant="brand"
//               onClick={() => setRequestOpen(true)}
//               className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
//             >
//               Request More Photos
//             </Button>
//           </div>
//         </div>

//         {/* Request More Photos popup */}
//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title="Request More Photos"
//           vehicleName={vehicleName}
//           vehicleId={vehicleId}
//           defaultMessage={`I would like to request additional photos of the ${
//             vehicleName || "vehicle"
//           }. Please send me more pictures when available.`}
//         />
//       </>
//     );
//   }

//   // =========================================================
//   // NORMAL VEHICLE PHOTO GALLERY
//   // =========================================================

//   return (
//     <>
//       <div className="w-full space-y-3">

//         {/* Main photo */}
//         <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-gray-200 bg-white">
//           <button
//             type="button"
//             onClick={() => setOpen(true)}
//             className="absolute inset-0 flex h-full w-full items-center justify-center"
//             aria-label="Open vehicle photo"
//           >
//             <img
//               key={currentPhoto}
//               src={photoUrl(currentPhoto, "1280x960")}
//               alt={alt}
//               className="h-full w-full object-contain"
//               onError={() => markPhotoFailed(currentPhoto)}
//             />
//           </button>

//           {validPhotos.length > 1 && (
//             <>
//               <button
//                 type="button"
//                 onClick={previousPhoto}
//                 aria-label="Previous photo"
//                 className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity hover:bg-black/70 group-hover:opacity-100"
//               >
//                 <ChevronLeft className="h-6 w-6" />
//               </button>

//               <button
//                 type="button"
//                 onClick={nextPhoto}
//                 aria-label="Next photo"
//                 className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity hover:bg-black/70 group-hover:opacity-100"
//               >
//                 <ChevronRight className="h-6 w-6" />
//               </button>
//             </>
//           )}
//         </div>

//         {/* Thumbnails */}
//         {validPhotos.length > 1 && (
//           <div className="grid grid-cols-4 gap-2">
//             {validPhotos.slice(0, 4).map((photo, index) => (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => setIdx(index)}
//                 aria-label={`View photo ${index + 1}`}
//                 aria-pressed={currentIndex === index}
//                 className={`aspect-[4/3] overflow-hidden rounded-md border-2 bg-white transition-colors ${
//                   currentIndex === index
//                     ? "border-orange-500"
//                     : "border-gray-200 hover:border-gray-400"
//                 }`}
//               >
//                 <img
//                   src={photoUrl(photo, "800x600")}
//                   alt={`${alt} photo ${index + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => markPhotoFailed(photo)}
//                 />
//               </button>
//             ))}
//           </div>
//         )}

//         {/* Actual photo count only */}
//         <p className="text-sm font-medium text-gray-700">
//           {validPhotos.length}{" "}
//           {validPhotos.length === 1 ? "Photo" : "Photos"}
//         </p>
//       </div>

//       {/* =====================================================
//           LIGHTBOX
//       ===================================================== */}

//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl overflow-hidden border-0 bg-black p-0">
//           <DialogTitle className="sr-only">
//             Vehicle photos
//           </DialogTitle>

//           <div className="relative flex h-[85vh] w-full items-center justify-center bg-black">

//             {/* Close */}
//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close photo viewer"
//               className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//             >
//               <X className="h-6 w-6" />
//             </button>

//             {/* Large image */}
//             {currentPhoto && (
//               <img
//                 key={currentPhoto}
//                 src={photoUrl(currentPhoto, "1280x960")}
//                 alt={alt}
//                 className="max-h-full max-w-full object-contain"
//                 onError={() => markPhotoFailed(currentPhoto)}
//               />
//             )}

//             {/* Previous / next */}
//             {validPhotos.length > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={previousPhoto}
//                   aria-label="Previous photo"
//                   className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//                 >
//                   <ChevronLeft className="h-7 w-7" />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={nextPhoto}
//                   aria-label="Next photo"
//                   className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//                 >
//                   <ChevronRight className="h-7 w-7" />
//                 </button>
//               </>
//             )}

//             {/* Photo counter */}
//             <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-sm text-white">
//               {currentIndex + 1} / {validPhotos.length}
//             </div>
//           </div>

//           {/* Lightbox thumbnails */}
//           {validPhotos.length > 1 && (
//             <div className="flex gap-2 overflow-x-auto bg-black px-4 pb-4">
//               {validPhotos.map((photo, index) => (
//                 <button
//                   key={photo}
//                   type="button"
//                   onClick={() => setIdx(index)}
//                   aria-label={`View photo ${index + 1}`}
//                   aria-pressed={currentIndex === index}
//                   className={`h-[65px] w-[85px] shrink-0 overflow-hidden rounded border-2 ${
//                     currentIndex === index
//                       ? "border-orange-500"
//                       : "border-transparent"
//                   }`}
//                 >
//                   <img
//                     src={photoUrl(photo, "480x360")}
//                     alt={`${alt} thumbnail ${index + 1}`}
//                     className="h-full w-full object-cover"
//                     onError={() => markPhotoFailed(photo)}
//                   />
//                 </button>
//               ))}
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//------------

// import { useCallback, useEffect, useRef, useState } from "react";
// import {
//   Camera,
//   ChevronLeft,
//   ChevronRight,
//   X,
// } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogTitle,
// } from "@/components/ui/dialog";

// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { ComingSoonImage } from "./ComingSoonImage";

// interface PhotoGalleryProps {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
//   vehicleName?: string;
//   comingSoon?: boolean;
// }

// interface FailureState {
//   photoKey: string;
//   failed: Set<string>;
// }

// export function PhotoGallery({
//   photos,
//   alt,
//   vehicleId,
//   vehicleName,
//   comingSoon = false,
// }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);

//   const normalizedPhotos = Array.isArray(photos)
//     ? photos.filter(
//         (photo): photo is string =>
//           typeof photo === "string" && photo.trim().length > 0
//       )
//     : [];

//   const photoKey = JSON.stringify(normalizedPhotos);

//   const currentPhotoKey = useRef(photoKey);
//   currentPhotoKey.current = photoKey;

//   const [failureState, setFailureState] = useState<FailureState>(() => ({
//     photoKey,
//     failed: new Set<string>(),
//   }));

//   const failedPhotos =
//     failureState.photoKey === photoKey
//       ? failureState.failed
//       : new Set<string>();

//   const validPhotos = normalizedPhotos.filter(
//     (photo) => !failedPhotos.has(photo)
//   );

//   const currentIndex = Math.min(
//     idx,
//     Math.max(validPhotos.length - 1, 0)
//   );

//   const currentPhoto = validPhotos[currentIndex];

//   const markPhotoFailed = useCallback(
//     (photo: string) => {
//       if (currentPhotoKey.current !== photoKey) return;

//       setFailureState((previous) => {
//         const previousFailed =
//           previous.photoKey === photoKey
//             ? previous.failed
//             : new Set<string>();

//         if (previousFailed.has(photo)) {
//           return previous;
//         }

//         const nextFailed = new Set(previousFailed);
//         nextFailed.add(photo);

//         return {
//           photoKey,
//           failed: nextFailed,
//         };
//       });
//     },
//     [photoKey]
//   );

//   const previousPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current <= 0 ? validPhotos.length - 1 : current - 1
//     );
//   }, [validPhotos.length]);

//   const nextPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current >= validPhotos.length - 1 ? 0 : current + 1
//     );
//   }, [validPhotos.length]);

//   // Preserve keyboard navigation in the lightbox.
//   useEffect(() => {
//     if (!open || validPhotos.length <= 1) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "ArrowLeft") {
//         previousPhoto();
//       }

//       if (event.key === "ArrowRight") {
//         nextPhoto();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [open, validPhotos.length, previousPhoto, nextPhoto]);

//   // Reset the viewer when the vehicle photo list changes.
//   useEffect(() => {
//     setOpen(false);
//     setIdx(0);
//   }, [photoKey]);

//   // =========================================================
//   // NO USABLE PHOTOS: TWO-PANEL FALLBACK
//   // =========================================================

//   if (comingSoon || validPhotos.length === 0) {
//     return (
//       <>
//         <div className="mt-2 grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">
//           {/* LEFT: COMING SOON */}
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* RIGHT: PHOTO NOT AVAILABLE */}
//           <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
//               <Camera
//                 className="h-[19px] w-[19px] text-[#777777]"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
//               Photo Not Available
//             </h3>

//             <Button
//               type="button"
//               variant="brand"
//               onClick={() => setRequestOpen(true)}
//               className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
//             >
//               Request More Photos
//             </Button>
//           </div>
//         </div>

//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title={
//             vehicleName
//               ? `Request More Photos - ${vehicleName}`
//               : "Request More Photos"
//           }
//           vehicleId={vehicleId}
//           defaultMessage={`I would like to request additional photos of the ${
//             vehicleName || "vehicle"
//           }. Please send me more pictures when available.`}
//         />
//       </>
//     );
//   }

//   // =========================================================
//   // NORMAL VEHICLE GALLERY
//   // ORIGINAL LARGE IMAGE + FOUR RIGHT-SIDE IMAGES
//   // =========================================================

//   const mainPhoto = validPhotos[0];
//   const galleryTiles = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="w-full">
//         <div className="grid h-[225px] w-full grid-cols-2 grid-rows-2 gap-[7px] sm:h-[255px] sm:gap-[8px]">
//           {/* LARGE MAIN IMAGE ON LEFT */}
//           <button
//             type="button"
//             onClick={() => {
//               setIdx(0);
//               setOpen(true);
//             }}
//             aria-label="View main vehicle photo"
//             className="relative row-span-2 min-h-0 min-w-0 overflow-hidden bg-white"
//           >
//             <img
//               key={mainPhoto}
//               src={photoUrl(mainPhoto, "1280x960")}
//               alt={alt}
//               className="h-full w-full object-cover"
//               onError={() => markPhotoFailed(mainPhoto)}
//             />
//           </button>

//           {/* FOUR SMALLER IMAGES ON RIGHT */}
//           {galleryTiles.map((photo, index) => {
//             const photoIndex = index + 1;
//             const isLastTile = index === 3;
//             const showMoreOverlay =
//               isLastTile && additionalPhotoCount > 0;

//             return (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => {
//                   setIdx(photoIndex);
//                   setOpen(true);
//                 }}
//                 aria-label={
//                   showMoreOverlay
//                     ? `View photo ${photoIndex + 1} and ${additionalPhotoCount} more photos`
//                     : `View vehicle photo ${photoIndex + 1}`
//                 }
//                 className="relative min-h-0 min-w-0 overflow-hidden bg-white"
//               >
//                 <img
//                   src={photoUrl(photo, "800x600")}
//                   alt={`${alt} photo ${photoIndex + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => markPhotoFailed(photo)}
//                 />

//                 {/* +N OVERLAY ON FIFTH DISPLAYED PHOTO */}
//                 {showMoreOverlay && (
//                   <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[32px] font-bold text-white sm:text-[40px]">
//                     +{additionalPhotoCount}
//                   </span>
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* =====================================================
//           ORIGINAL LIGHTBOX
//       ===================================================== */}

//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl overflow-hidden border-0 bg-black p-0">
//           <DialogTitle className="sr-only">
//             {vehicleName || "Vehicle"} photos
//           </DialogTitle>

//           <div className="relative flex h-[85vh] w-full items-center justify-center bg-black">
//             {/* CLOSE */}
//             <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close photo viewer"
//               className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//             >
//               <X className="h-6 w-6" />
//             </button>

//             {/* LARGE LIGHTBOX IMAGE */}
//             {currentPhoto && (
//               <img
//                 key={currentPhoto}
//                 src={photoUrl(currentPhoto, "1280x960")}
//                 alt={alt}
//                 className="max-h-full max-w-full object-contain"
//                 onError={() => markPhotoFailed(currentPhoto)}
//               />
//             )}

//             {/* PREVIOUS / NEXT ARROWS */}
//             {validPhotos.length > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={previousPhoto}
//                   aria-label="Previous photo"
//                   className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//                 >
//                   <ChevronLeft className="h-7 w-7" />
//                 </button>

//                 <button
//                   type="button"
//                   onClick={nextPhoto}
//                   aria-label="Next photo"
//                   className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
//                 >
//                   <ChevronRight className="h-7 w-7" />
//                 </button>
//               </>
//             )}

//             {/* PHOTO COUNTER */}
//             <div className="absolute left-1/2 bottom-4 -translate-x-1/2 rounded-full bg-black/60 px-4 py-2 text-sm text-white">
//               {currentIndex + 1} / {validPhotos.length}
//             </div>
//           </div>

//           {/* LIGHTBOX THUMBNAIL STRIP */}
//           {validPhotos.length > 1 && (
//             <div className="flex gap-2 overflow-x-auto bg-black px-4 pb-4">
//               {validPhotos.map((photo, index) => (
//                 <button
//                   key={photo}
//                   type="button"
//                   onClick={() => setIdx(index)}
//                   aria-label={`View photo ${index + 1}`}
//                   aria-pressed={currentIndex === index}
//                   className={`h-[65px] w-[85px] shrink-0 overflow-hidden rounded border-2 ${
//                     currentIndex === index
//                       ? "border-orange-500"
//                       : "border-transparent"
//                   }`}
//                 >
//                   <img
//                     src={photoUrl(photo, "480x360")}
//                     alt={`${alt} thumbnail ${index + 1}`}
//                     className="h-full w-full object-cover"
//                     onError={() => markPhotoFailed(photo)}
//                   />
//                 </button>
//               ))}
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//--------------
// import { getVehiclePhotos, shouldShowComingSoon } from "@/lib/photo-utils";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { ComingSoonImage } from "./ComingSoonImage";

// interface PhotoGalleryProps {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
//   vehicleName?: string;
//   comingSoon?: boolean;
// }

// interface PhotoFailureState {
//   key: string;
//   failed: Set<string>;
// }

// export function PhotoGallery({
//   photos,
//   alt,
//   vehicleId,
//   vehicleName,
//   comingSoon = false,
// }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);
//  const normalizedPhotos = getVehiclePhotos(photos);
//   // const normalizedPhotos = Array.isArray(photos)
//     ? photos.filter(
//         (photo): photo is string => typeof photo === "string" && photo.trim().length > 0,
//       )
//     : [];

//   const photoKey = JSON.stringify(normalizedPhotos);
//   const currentPhotoKey = useRef(photoKey);

//   currentPhotoKey.current = photoKey;

//   const [failureState, setFailureState] = useState<PhotoFailureState>({
//     key: photoKey,
//     failed: new Set<string>(),
//   });

//   const failedPhotos = failureState.key === photoKey ? failureState.failed : new Set<string>();

//   const validPhotos = normalizedPhotos.filter((photo) => !failedPhotos.has(photo));

//   const currentIndex = validPhotos.length > 0 ? Math.min(idx, validPhotos.length - 1) : 0;

//   const currentPhoto = validPhotos[currentIndex];

//   const markPhotoFailed = useCallback(
//     (photo: string) => {
//       if (currentPhotoKey.current !== photoKey) return;

//       setFailureState((previous) => {
//         const previousFailed = previous.key === photoKey ? previous.failed : new Set<string>();

//         if (previousFailed.has(photo)) return previous;

//         const nextFailed = new Set(previousFailed);
//         nextFailed.add(photo);

//         return {
//           key: photoKey,
//           failed: nextFailed,
//         };
//       });
//     },
//     [photoKey],
//   );

//   // Reset gallery navigation when the vehicle's photos change.
//   useEffect(() => {
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   const previousPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) => (current <= 0 ? validPhotos.length - 1 : current - 1));
//   }, [validPhotos.length]);

//   const nextPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) => (current >= validPhotos.length - 1 ? 0 : current + 1));
//   }, [validPhotos.length]);

//   // Keyboard navigation in the photo viewer.
//   useEffect(() => {
//     if (!open || validPhotos.length <= 1) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "ArrowLeft") {
//         previousPhoto();
//       } else if (event.key === "ArrowRight") {
//         nextPhoto();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [open, validPhotos.length, previousPhoto, nextPhoto]);

//   // =========================================================
//   // NO PHOTOS: COMING SOON + PHOTO NOT AVAILABLE
//   // =========================================================

//   // if (comingSoon || validPhotos.length === 0) {
//   if (
//   comingSoon ||
//   validPhotos.length <= 1 ||
//   shouldShowComingSoon(normalizedPhotos)
// ) {
//     return (
//       <>
//         <div className="mt-2 grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">
//           {/* LEFT PANEL: COMING SOON */}
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* RIGHT PANEL: PHOTO NOT AVAILABLE */}
//           <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
//               <Camera
//                 className="h-[19px] w-[19px] text-[#777777]"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
//               Photo Not Available
//             </h3>

//             <Button
//               type="button"
//               variant="brand"
//               onClick={() => setRequestOpen(true)}
//               className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
//             >
//               Request More Photos
//             </Button>
//           </div>
//         </div>

//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title={vehicleName ? `Request More Photos - ${vehicleName}` : "Request More Photos"}
//           vehicleId={vehicleId}
//           defaultMessage={`I would like to request additional photos of the ${
//             vehicleName || "vehicle"
//           }. Please send me more pictures when available.`}
//         />
//       </>
//     );
//   }

//   // =========================================================
//   // NORMAL PHOTO GALLERY
//   // LARGE LEFT IMAGE + FOUR RIGHT-SIDE IMAGES
//   // =========================================================

//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE: LEFT TWO COLUMNS, BOTH ROWS */}
//           <button
//             type="button"
//             onClick={() => {
//               setIdx(0);
//               setOpen(true);
//             }}
//             aria-label="View main vehicle photo"
//             className="relative col-span-2 row-span-2 min-h-0 min-w-0 overflow-hidden bg-white"
//           >
//             <img
//               key={mainPhoto}
//               src={photoUrl(mainPhoto, "1280x960")}
//               alt={alt}
//               className="h-full w-full object-cover"
//               onError={() => markPhotoFailed(mainPhoto)}
//             />
//           </button>

//           {/* FOUR SMALL IMAGES: RIGHT TWO COLUMNS */}
//           {rightPhotos.map((photo, index) => {
//             const photoIndex = index + 1;
//             const isLastTile = index === 3;

//             return (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => {
//                   setIdx(photoIndex);
//                   setOpen(true);
//                 }}
//                 aria-label={`View vehicle photo ${photoIndex + 1}`}
//                 className="relative min-h-0 min-w-0 overflow-hidden bg-white"
//               >
//                 <img
//                   src={photoUrl(photo, "800x600")}
//                   alt={`${alt} photo ${photoIndex + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => markPhotoFailed(photo)}
//                 />

//                 {/* +N OVERLAY ON THE FIFTH DISPLAYED IMAGE */}
//                 {isLastTile && additionalPhotoCount > 0 && (
//                   <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[38px] font-bold text-white sm:text-[40px]">
//                     +{additionalPhotoCount}
//                   </span>
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* =====================================================
//           PHOTO LIGHTBOX
//       ===================================================== */}

//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">
//           <div className="flex items-center justify-between px-5 py-4">
//             <DialogTitle className="text-left text-[15px] font-semibold text-white">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>

//             {/* <button
//               type="button"
//               onClick={() => setOpen(false)}
//               aria-label="Close photo viewer"
//               className="flex h-9 w-9 items-center justify-center rounded-full text-white hover:bg-white/15"
//             >
//               <X className="h-6 w-6" />
//             </button> */}
//           </div>

//           {/* MAIN LIGHTBOX IMAGE */}
//           <div className="relative flex h-[min(68vh,650px)] w-full items-center justify-center bg-[#171717] px-12">
//             {currentPhoto && (
//               <img
//                 key={currentPhoto}
//                 src={photoUrl(currentPhoto, "1280x960")}
//                 alt={alt}
//                 className="max-h-full max-w-full object-contain"
//                 onError={() => markPhotoFailed(currentPhoto)}
//               />
//             )}

//             {/* PREVIOUS PHOTO */}
//             {validPhotos.length > 1 && (
//               <button
//                 type="button"
//                 onClick={previousPhoto}
//                 aria-label="Previous photo"
//                 className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//               >
//                 <ChevronLeft className="h-7 w-7" />
//               </button>
//             )}

//             {/* NEXT PHOTO */}
//             {validPhotos.length > 1 && (
//               <button
//                 type="button"
//                 onClick={nextPhoto}
//                 aria-label="Next photo"
//                 className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//               >
//                 <ChevronRight className="h-7 w-7" />
//               </button>
//             )}
//           </div>

//           {/* BOTTOM THUMBNAIL STRIP */}
//           {validPhotos.length > 1 && (
//             <div className="flex gap-2 overflow-x-auto bg-[#171717] px-4 py-4">
//               {validPhotos.map((photo, index) => (
//                 <button
//                   key={photo}
//                   type="button"
//                   onClick={() => setIdx(index)}
//                   aria-label={`View photo ${index + 1}`}
//                   aria-pressed={currentIndex === index}
//                   className={`h-[65px] w-[85px] shrink-0 overflow-hidden border-2 ${
//                     currentIndex === index ? "border-[#ff501f]" : "border-transparent"
//                   }`}
//                 >
//                   <img
//                     src={photoUrl(photo, "480x360")}
//                     alt={`${alt} thumbnail ${index + 1}`}
//                     className="h-full w-full object-cover"
//                     onError={() => markPhotoFailed(photo)}
//                   />
//                 </button>
//               ))}
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//-----------------
//----working below old one
// import { getVehiclePhotos } from "@/lib/photo-utils";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { ComingSoonImage } from "./ComingSoonImage";

// interface PhotoGalleryProps {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
//   vehicleName?: string;
//   comingSoon?: boolean;
// }

// interface PhotoFailureState {
//   key: string;
//   failed: Set<string>;
// }

// export function PhotoGallery({ photos, alt, vehicleId, vehicleName }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);

//   const normalizedPhotos = getVehiclePhotos(photos);

//   const photoKey = JSON.stringify(normalizedPhotos);
//   const currentPhotoKey = useRef(photoKey);

//   currentPhotoKey.current = photoKey;

//   const [failureState, setFailureState] = useState<PhotoFailureState>({
//     key: photoKey,
//     failed: new Set<string>(),
//   });

//   const failedPhotos = failureState.key === photoKey ? failureState.failed : new Set<string>();

//   const validPhotos = normalizedPhotos.filter((photo) => !failedPhotos.has(photo));

//   const currentIndex = validPhotos.length > 0 ? Math.min(idx, validPhotos.length - 1) : 0;

//   const currentPhoto = validPhotos[currentIndex];

//   const markPhotoFailed = useCallback(
//     (photo: string) => {
//       if (currentPhotoKey.current !== photoKey) return;

//       setFailureState((previous) => {
//         const previousFailed = previous.key === photoKey ? previous.failed : new Set<string>();

//         if (previousFailed.has(photo)) return previous;

//         const nextFailed = new Set(previousFailed);
//         nextFailed.add(photo);

//         return {
//           key: photoKey,
//           failed: nextFailed,
//         };
//       });
//     },
//     [photoKey],
//   );

//   // Reset gallery navigation when the vehicle's photos change.
//   useEffect(() => {
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   const previousPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) => (current <= 0 ? validPhotos.length - 1 : current - 1));
//   }, [validPhotos.length]);

//   const nextPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) => (current >= validPhotos.length - 1 ? 0 : current + 1));
//   }, [validPhotos.length]);

//   // Keyboard navigation in the photo viewer.
//   useEffect(() => {
//     if (!open || validPhotos.length <= 1) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "ArrowLeft") {
//         previousPhoto();
//       } else if (event.key === "ArrowRight") {
//         nextPhoto();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [open, validPhotos.length, previousPhoto, nextPhoto]);

//   // COMING SOON: zero or one genuine photo.
//   if (validPhotos.length <= 1) {
//     return (
//       <>
//         <div className="mt-2 grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">
//           {/* LEFT PANEL: COMING SOON */}
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* RIGHT PANEL: PHOTO NOT AVAILABLE */}
//           <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
//               <Camera
//                 className="h-[19px] w-[19px] text-[#777777]"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
//               Photo Not Available
//             </h3>

//             <Button
//               type="button"
//               variant="brand"
//               onClick={() => setRequestOpen(true)}
//               className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
//             >
//               Request More Photos
//             </Button>
//           </div>
//         </div>

//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title={vehicleName ? `Request More Photos - ${vehicleName}` : "Request More Photos"}
//           vehicleId={vehicleId}
//           defaultMessage={`I would like to request additional photos of the ${
//             vehicleName || "vehicle"
//           }. Please send me more pictures when available.`}
//         />
//       </>
//     );
//   }

//   // NORMAL PHOTO GALLERY
//   // LARGE LEFT IMAGE + FOUR RIGHT-SIDE IMAGES

//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE: LEFT TWO COLUMNS, BOTH ROWS */}
//           <button
//             type="button"
//             onClick={() => {
//               setIdx(0);
//               setOpen(true);
//             }}
//             aria-label="View main vehicle photo"
//             className="relative col-span-2 row-span-2 min-h-0 min-w-0 overflow-hidden bg-white"
//           >
//             <img
//               key={mainPhoto}
//               src={photoUrl(mainPhoto, "1280x960")}
//               alt={alt}
//               className="h-full w-full object-cover"
//               onError={() => markPhotoFailed(mainPhoto)}
//             />
//           </button>

//           {/* FOUR SMALL IMAGES: RIGHT TWO COLUMNS */}
//           {rightPhotos.map((photo, index) => {
//             const photoIndex = index + 1;
//             const isLastTile = index === 3;

//             return (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => {
//                   setIdx(photoIndex);
//                   setOpen(true);
//                 }}
//                 aria-label={`View vehicle photo ${photoIndex + 1}`}
//                 className="relative min-h-0 min-w-0 overflow-hidden bg-white"
//               >
//                 <img
//                   src={photoUrl(photo, "800x600")}
//                   alt={`${alt} photo ${photoIndex + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => markPhotoFailed(photo)}
//                 />

//                 {/* +N OVERLAY ON THE FIFTH DISPLAYED IMAGE */}
//                 {isLastTile && additionalPhotoCount > 0 && (
//                   <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[38px] font-bold text-white sm:text-[40px]">
//                     +{additionalPhotoCount}
//                   </span>
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* PHOTO LIGHTBOX */}
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">
//           <div className="flex items-center justify-between px-5 py-4">
//             <DialogTitle className="text-left text-[15px] font-semibold text-white">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>
//           </div>

//           {/* MAIN LIGHTBOX IMAGE */}
//           <div className="relative flex h-[min(68vh,650px)] w-full items-center justify-center bg-[#171717] px-12">
//             {currentPhoto && (
//               <img
//                 key={currentPhoto}
//                 src={photoUrl(currentPhoto, "1280x960")}
//                 alt={alt}
//                 className="max-h-full max-w-full object-contain"
//                 onError={() => markPhotoFailed(currentPhoto)}
//               />
//             )}

//             {/* PREVIOUS PHOTO */}
//             {validPhotos.length > 1 && (
//               <button
//                 type="button"
//                 onClick={previousPhoto}
//                 aria-label="Previous photo"
//                 className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//               >
//                 <ChevronLeft className="h-7 w-7" />
//               </button>
//             )}

//             {/* NEXT PHOTO */}
//             {validPhotos.length > 1 && (
//               <button
//                 type="button"
//                 onClick={nextPhoto}
//                 aria-label="Next photo"
//                 className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//               >
//                 <ChevronRight className="h-7 w-7" />
//               </button>
//             )}
//           </div>

//           {/* BOTTOM THUMBNAIL STRIP */}
//           {validPhotos.length > 1 && (
//             <div className="flex gap-2 overflow-x-auto bg-[#171717] px-4 py-4">
//               {validPhotos.map((photo, index) => (
//                 <button
//                   key={photo}
//                   type="button"
//                   onClick={() => setIdx(index)}
//                   aria-label={`View photo ${index + 1}`}
//                   aria-pressed={currentIndex === index}
//                   className={`h-[65px] w-[85px] shrink-0 overflow-hidden border-2 ${
//                     currentIndex === index ? "border-[#ff501f]" : "border-transparent"
//                   }`}
//                 >
//                   <img
//                     src={photoUrl(photo, "480x360")}
//                     alt={`${alt} thumbnail ${index + 1}`}
//                     className="h-full w-full object-cover"
//                     onError={() => markPhotoFailed(photo)}
//                   />
//                 </button>
//               ))}
//             </div>
//           )}
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//-------------

//------------- correct but thumbnails are smaller
// import { getVehiclePhotos } from "@/lib/photo-utils";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { ComingSoonImage } from "./ComingSoonImage";

// interface PhotoGalleryProps {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
//   vehicleName?: string;
//   comingSoon?: boolean;
// }

// interface PhotoFailureState {
//   key: string;
//   failed: Set<string>;
// }

// export function PhotoGallery({
//   photos,
//   alt,
//   vehicleId,
//   vehicleName,
// }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);

//   const normalizedPhotos = getVehiclePhotos(photos);

//   const photoKey = JSON.stringify(normalizedPhotos);
//   const currentPhotoKey = useRef(photoKey);

//   currentPhotoKey.current = photoKey;

//   const [failureState, setFailureState] = useState<PhotoFailureState>({
//     key: photoKey,
//     failed: new Set<string>(),
//   });

//   const failedPhotos =
//     failureState.key === photoKey
//       ? failureState.failed
//       : new Set<string>();

//   const validPhotos = normalizedPhotos.filter(
//     (photo) => !failedPhotos.has(photo),
//   );

//   const currentIndex =
//     validPhotos.length > 0
//       ? Math.min(idx, validPhotos.length - 1)
//       : 0;

//   const currentPhoto = validPhotos[currentIndex];

//   // Thumbnail scrolling references.
//   const thumbnailRailRef = useRef<HTMLDivElement>(null);
//   const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

//   const markPhotoFailed = useCallback(
//     (photo: string) => {
//       if (currentPhotoKey.current !== photoKey) return;

//       setFailureState((previous) => {
//         const previousFailed =
//           previous.key === photoKey
//             ? previous.failed
//             : new Set<string>();

//         if (previousFailed.has(photo)) return previous;

//         const nextFailed = new Set(previousFailed);
//         nextFailed.add(photo);

//         return {
//           key: photoKey,
//           failed: nextFailed,
//         };
//       });
//     },
//     [photoKey],
//   );

//   // Reset gallery navigation when vehicle photos change.
//   useEffect(() => {
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   const previousPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current <= 0 ? validPhotos.length - 1 : current - 1,
//     );
//   }, [validPhotos.length]);

//   const nextPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current >= validPhotos.length - 1 ? 0 : current + 1,
//     );
//   }, [validPhotos.length]);

//   // Automatically scroll the selected thumbnail into view.
//   useEffect(() => {
//     if (!open) return;

//     const rail = thumbnailRailRef.current;
//     const activeThumbnail = thumbnailRefs.current[currentIndex];

//     if (!rail || !activeThumbnail) return;

//     const targetTop =
//       activeThumbnail.offsetTop -
//       rail.offsetTop -
//       (rail.clientHeight - activeThumbnail.offsetHeight) / 2;

//     rail.scrollTo({
//       top: Math.max(0, targetTop),
//       behavior: "smooth",
//     });
//   }, [open, currentIndex, validPhotos.length]);

//   // Keyboard navigation in the photo viewer.
//   useEffect(() => {
//     if (!open || validPhotos.length <= 1) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "ArrowLeft") {
//         previousPhoto();
//       } else if (event.key === "ArrowRight") {
//         nextPhoto();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [open, validPhotos.length, previousPhoto, nextPhoto]);

//   // COMING SOON: zero or one genuine photo.
//   if (validPhotos.length <= 1) {
//     return (
//       <>
//         <div className="mt-2 grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">
//           {/* LEFT PANEL: COMING SOON */}
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* RIGHT PANEL: PHOTO NOT AVAILABLE */}
//           <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
//               <Camera
//                 className="h-[19px] w-[19px] text-[#777777]"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
//               Photo Not Available
//             </h3>

//             <Button
//               type="button"
//               variant="brand"
//               onClick={() => setRequestOpen(true)}
//               className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
//             >
//               Request More Photos
//             </Button>
//           </div>
//         </div>

//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title={
//             vehicleName
//               ? `Request More Photos - ${vehicleName}`
//               : "Request More Photos"
//           }
//           vehicleId={vehicleId}
//           defaultMessage={`I would like to request additional photos of the ${
//             vehicleName || "vehicle"
//           }. Please send me more pictures when available.`}
//         />
//       </>
//     );
//   }

//   // NORMAL PHOTO GALLERY
//   // LARGE LEFT IMAGE + FOUR RIGHT-SIDE IMAGES

//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE: LEFT TWO COLUMNS, BOTH ROWS */}
//           <button
//             type="button"
//             onClick={() => {
//               setIdx(0);
//               setOpen(true);
//             }}
//             aria-label="View main vehicle photo"
//             className="relative col-span-2 row-span-2 min-h-0 min-w-0 overflow-hidden bg-white"
//           >
//             <img
//               key={mainPhoto}
//               src={photoUrl(mainPhoto, "1280x960")}
//               alt={alt}
//               className="h-full w-full object-cover"
//               onError={() => markPhotoFailed(mainPhoto)}
//             />
//           </button>

//           {/* FOUR SMALL IMAGES: RIGHT TWO COLUMNS */}
//           {rightPhotos.map((photo, index) => {
//             const photoIndex = index + 1;
//             const isLastTile = index === 3;

//             return (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => {
//                   setIdx(photoIndex);
//                   setOpen(true);
//                 }}
//                 aria-label={`View vehicle photo ${photoIndex + 1}`}
//                 className="relative min-h-0 min-w-0 overflow-hidden bg-white"
//               >
//                 <img
//                   src={photoUrl(photo, "800x600")}
//                   alt={`${alt} photo ${photoIndex + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => markPhotoFailed(photo)}
//                 />

//                 {/* +N OVERLAY ON THE FIFTH DISPLAYED IMAGE */}
//                 {isLastTile && additionalPhotoCount > 0 && (
//                   <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[38px] font-bold text-white sm:text-[40px]">
//                     +{additionalPhotoCount}
//                   </span>
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* PHOTO LIGHTBOX */}
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">
//           {/* HEADER */}
//           <div className="flex items-center justify-between px-5 py-4">
//             <DialogTitle className="text-left text-[15px] font-semibold text-white">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>
//           </div>

//           {/* MAIN IMAGE + RIGHT VERTICAL THUMBNAILS */}
//           <div className="flex h-[min(68vh,650px)] w-full min-w-0 gap-4 bg-[#171717] pl-3 pr-7 pb-4">
//             {/* MAIN LIGHTBOX IMAGE */}
//             <div className="relative flex min-w-0 flex-1 items-center justify-center">
//               {currentPhoto && (
//                 <img
//                   key={currentPhoto}
//                   src={photoUrl(currentPhoto, "1280x960")}
//                   alt={alt}
//                   className="max-h-full max-w-full object-contain"
//                   onError={() => markPhotoFailed(currentPhoto)}
//                 />
//               )}

//               {/* PREVIOUS PHOTO */}
//               {validPhotos.length > 1 && (
//                 <button
//                   type="button"
//                   onClick={previousPhoto}
//                   aria-label="Previous photo"
//                   className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                 >
//                   <ChevronLeft className="h-7 w-7" />
//                 </button>
//               )}

//               {/* NEXT PHOTO */}
//               {validPhotos.length > 1 && (
//                 <button
//                   type="button"
//                   onClick={nextPhoto}
//                   aria-label="Next photo"
//                   className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                 >
//                   <ChevronRight className="h-7 w-7" />
//                 </button>
//               )}
//             </div>

//             {/* RIGHT-SIDE VERTICAL THUMBNAILS */}
//             {validPhotos.length > 1 && (
//               <div
//                 ref={thumbnailRailRef}
//                 className="flex w-[76px] shrink-0 flex-col gap-2 overflow-x-hidden overflow-y-auto py-1 pr-1 sm:w-[90px]"
//                 aria-label="Vehicle photo thumbnails"
//               >
//                 {validPhotos.map((photo, index) => (
//                   <button
//                     key={photo}
//                     ref={(element) => {
//                       thumbnailRefs.current[index] = element;
//                     }}
//                     type="button"
//                     onClick={() => setIdx(index)}
//                     aria-label={`View photo ${index + 1}`}
//                     aria-pressed={currentIndex === index}
//                     className={`h-[65px] w-full shrink-0 overflow-hidden border-2 transition-colors ${
//                       currentIndex === index
//                         ? "border-[#ff501f]"
//                         : "border-transparent"
//                     }`}
//                   >
//                     <img
//                       src={photoUrl(photo, "480x360")}
//                       alt={`${alt} thumbnail ${index + 1}`}
//                       className="h-full w-full object-cover"
//                       onError={() => markPhotoFailed(photo)}
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//-------------

// import { getVehiclePhotos } from "@/lib/photo-utils";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

// import { MessageDialog } from "@/components/forms/MessageDialog";
// import { photoUrl } from "@/lib/vehicle-types";
// import { ComingSoonImage } from "./ComingSoonImage";

// interface PhotoGalleryProps {
//   photos: string[];
//   alt: string;
//   vehicleId?: string;
//   vehicleName?: string;
//   comingSoon?: boolean;
// }

// interface PhotoFailureState {
//   key: string;
//   failed: Set<string>;
// }

// export function PhotoGallery({
//   photos,
//   alt,
//   vehicleId,
//   vehicleName,
// }: PhotoGalleryProps) {
//   const [open, setOpen] = useState(false);
//   const [requestOpen, setRequestOpen] = useState(false);
//   const [idx, setIdx] = useState(0);

//   const normalizedPhotos = getVehiclePhotos(photos);

//   const photoKey = JSON.stringify(normalizedPhotos);
//   const currentPhotoKey = useRef(photoKey);

//   currentPhotoKey.current = photoKey;

//   const [failureState, setFailureState] = useState<PhotoFailureState>({
//     key: photoKey,
//     failed: new Set<string>(),
//   });

//   const failedPhotos =
//     failureState.key === photoKey
//       ? failureState.failed
//       : new Set<string>();

//   const validPhotos = normalizedPhotos.filter(
//     (photo) => !failedPhotos.has(photo),
//   );

//   const currentIndex =
//     validPhotos.length > 0
//       ? Math.min(idx, validPhotos.length - 1)
//       : 0;

//   const currentPhoto = validPhotos[currentIndex];

//   // Thumbnail scrolling references.
//   const thumbnailRailRef = useRef<HTMLDivElement>(null);
//   const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

//   const markPhotoFailed = useCallback(
//     (photo: string) => {
//       if (currentPhotoKey.current !== photoKey) return;

//       setFailureState((previous) => {
//         const previousFailed =
//           previous.key === photoKey
//             ? previous.failed
//             : new Set<string>();

//         if (previousFailed.has(photo)) return previous;

//         const nextFailed = new Set(previousFailed);
//         nextFailed.add(photo);

//         return {
//           key: photoKey,
//           failed: nextFailed,
//         };
//       });
//     },
//     [photoKey],
//   );

//   // Reset gallery navigation when vehicle photos change.
//   useEffect(() => {
//     setIdx(0);
//     setOpen(false);
//   }, [photoKey]);

//   const previousPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current <= 0 ? validPhotos.length - 1 : current - 1,
//     );
//   }, [validPhotos.length]);

//   const nextPhoto = useCallback(() => {
//     if (validPhotos.length <= 1) return;

//     setIdx((current) =>
//       current >= validPhotos.length - 1 ? 0 : current + 1,
//     );
//   }, [validPhotos.length]);

//   // Automatically scroll the selected thumbnail into view.
//   useEffect(() => {
//     if (!open) return;

//     const rail = thumbnailRailRef.current;
//     const activeThumbnail = thumbnailRefs.current[currentIndex];

//     if (!rail || !activeThumbnail) return;

//     const targetTop =
//       activeThumbnail.offsetTop -
//       rail.offsetTop -
//       (rail.clientHeight - activeThumbnail.offsetHeight) / 2;

//     rail.scrollTo({
//       top: Math.max(0, targetTop),
//       behavior: "smooth",
//     });
//   }, [open, currentIndex, validPhotos.length]);

//   // Keyboard navigation in the photo viewer.
//   useEffect(() => {
//     if (!open || validPhotos.length <= 1) return;

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "ArrowLeft") {
//         previousPhoto();
//       } else if (event.key === "ArrowRight") {
//         nextPhoto();
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);

//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [open, validPhotos.length, previousPhoto, nextPhoto]);

//   // COMING SOON: zero or one genuine photo.
//   if (validPhotos.length <= 1) {
//     return (
//       <>
//         <div className="mt-2 grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">
//           {/* LEFT PANEL: COMING SOON */}
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

//           {/* RIGHT PANEL: PHOTO NOT AVAILABLE */}
//           <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
//               <Camera
//                 className="h-[19px] w-[19px] text-[#777777]"
//                 strokeWidth={1.8}
//                 aria-hidden="true"
//               />
//             </div>

//             <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
//               Photo Not Available
//             </h3>

//             <Button
//               type="button"
//               variant="brand"
//               onClick={() => setRequestOpen(true)}
//               className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
//             >
//               Request More Photos
//             </Button>
//           </div>
//         </div>

//         <MessageDialog
//           open={requestOpen}
//           onOpenChange={setRequestOpen}
//           title={
//             vehicleName
//               ? `Request More Photos - ${vehicleName}`
//               : "Request More Photos"
//           }
//           vehicleId={vehicleId}
//           defaultMessage={`I would like to request additional photos of the ${
//             vehicleName || "vehicle"
//           }. Please send me more pictures when available.`}
//         />
//       </>
//     );
//   }

//   // NORMAL PHOTO GALLERY
//   // LARGE LEFT IMAGE + FOUR RIGHT-SIDE IMAGES

//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE: LEFT TWO COLUMNS, BOTH ROWS */}
//           <button
//             type="button"
//             onClick={() => {
//               setIdx(0);
//               setOpen(true);
//             }}
//             aria-label="View main vehicle photo"
//             className="relative col-span-2 row-span-2 min-h-0 min-w-0 overflow-hidden bg-white"
//           >
//             <img
//               key={mainPhoto}
//               src={photoUrl(mainPhoto, "1280x960")}
//               alt={alt}
//               className="h-full w-full object-cover"
//               onError={() => markPhotoFailed(mainPhoto)}
//             />
//           </button>

//           {/* FOUR SMALL IMAGES: RIGHT TWO COLUMNS */}
//           {rightPhotos.map((photo, index) => {
//             const photoIndex = index + 1;
//             const isLastTile = index === 3;

//             return (
//               <button
//                 key={photo}
//                 type="button"
//                 onClick={() => {
//                   setIdx(photoIndex);
//                   setOpen(true);
//                 }}
//                 aria-label={`View vehicle photo ${photoIndex + 1}`}
//                 className="relative min-h-0 min-w-0 overflow-hidden bg-white"
//               >
//                 <img
//                   src={photoUrl(photo, "800x600")}
//                   alt={`${alt} photo ${photoIndex + 1}`}
//                   className="h-full w-full object-cover"
//                   onError={() => markPhotoFailed(photo)}
//                 />

//                 {/* +N OVERLAY ON THE FIFTH DISPLAYED IMAGE */}
//                 {isLastTile && additionalPhotoCount > 0 && (
//                   <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[38px] font-bold text-white sm:text-[40px]">
//                     +{additionalPhotoCount}
//                   </span>
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* PHOTO LIGHTBOX */}
//       <Dialog open={open} onOpenChange={setOpen}>
//         <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">
//           {/* HEADER */}
//           <div className="flex items-center justify-between px-5 py-4">
//             <DialogTitle className="text-left text-[15px] font-semibold text-white">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>
//           </div>

//           {/* MAIN IMAGE + RIGHT VERTICAL THUMBNAILS */}
//           <div className="flex h-[min(68vh,650px)] w-full min-w-0 gap-2 bg-[#171717] pl-3 pr-7 pb-4">
//             {/* MAIN LIGHTBOX IMAGE */}
//             <div className="relative flex min-w-0 flex-1 items-center justify-center">
//               {currentPhoto && (
//                 <img
//                   key={currentPhoto}
//                   src={photoUrl(currentPhoto, "1280x960")}
//                   alt={alt}
//                   className="max-h-full max-w-full object-contain"
//                   onError={() => markPhotoFailed(currentPhoto)}
//                 />
//               )}

//               {/* PREVIOUS PHOTO */}
//               {validPhotos.length > 1 && (
//                 <button
//                   type="button"
//                   onClick={previousPhoto}
//                   aria-label="Previous photo"
//                   // className="absolute left-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                   // className="absolute left-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                   className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                 >
//                   <ChevronLeft className="h-4 w-4" />
//                 </button>
//               )}

//               {/* NEXT PHOTO */}
//               {validPhotos.length > 1 && (
//                 <button
//                   type="button"
//                   onClick={nextPhoto}
//                   aria-label="Next photo"
//                   // className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                   // className="absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                   className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
//                 >
//                   <ChevronRight className="h-4 w-4" />
//                 </button>
//               )}
//             </div>

//             {/* RIGHT-SIDE VERTICAL THUMBNAILS */}
//             {validPhotos.length > 1 && (
//               <div
//                 ref={thumbnailRailRef}
//                 // className="flex w-[105px] shrink-0 flex-col gap-3 overflow-x-hidden overflow-y-auto py-1 pr-1 sm:w-[125px]"
//                 className="flex w-[130px] shrink-0 flex-col gap-3 overflow-x-hidden overflow-y-auto py-1 pr-1 sm:w-[150px]"
//                 aria-label="Vehicle photo thumbnails"
//               >
//                 {validPhotos.map((photo, index) => (
//                   <button
//                     key={photo}
//                     ref={(element) => {
//                       thumbnailRefs.current[index] = element;
//                     }}
//                     type="button"
//                     onClick={() => setIdx(index)}
//                     aria-label={`View photo ${index + 1}`}
//                     aria-pressed={currentIndex === index}
//                     className={`h-[105px] w-full shrink-0 overflow-hidden border-2 transition-colors ${
//                       currentIndex === index
//                         ? "border-[#ff501f]"
//                         : "border-transparent"
//                     }`}
//                   >
//                     <img
//                       src={photoUrl(photo, "480x360")}
//                       alt={`${alt} thumbnail ${index + 1}`}
//                       className="h-full w-full object-cover"
//                       onError={() => markPhotoFailed(photo)}
//                     />
//                   </button>
//                 ))}
//               </div>
//             )}
//           </div>
//         </DialogContent>
//       </Dialog>
//     </>
//   );
// }
//-------------

import { getVehiclePhotos } from "@/lib/photo-utils";
import { useCallback, useEffect, useRef, useState } from "react";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

import { MessageDialog } from "@/components/forms/MessageDialog";
import { photoUrl } from "@/lib/vehicle-types";
import { ComingSoonImage } from "./ComingSoonImage";

interface PhotoGalleryProps {
  photos: string[];
  alt: string;
  vehicleId?: string;
  vehicleName?: string;
  comingSoon?: boolean;
}

interface PhotoFailureState {
  key: string;
  failed: Set<string>;
}

export function PhotoGallery({ photos, alt, vehicleId, vehicleName }: PhotoGalleryProps) {
  const [open, setOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const normalizedPhotos = getVehiclePhotos(photos);

  const photoKey = JSON.stringify(normalizedPhotos);
  const currentPhotoKey = useRef(photoKey);

  currentPhotoKey.current = photoKey;

  const [failureState, setFailureState] = useState<PhotoFailureState>({
    key: photoKey,
    failed: new Set<string>(),
  });

  const failedPhotos = failureState.key === photoKey ? failureState.failed : new Set<string>();

  const validPhotos = normalizedPhotos.filter((photo) => !failedPhotos.has(photo));

  const currentIndex = validPhotos.length > 0 ? Math.min(idx, validPhotos.length - 1) : 0;

  const currentPhoto = validPhotos[currentIndex];

  // Thumbnail scrolling references.
  const thumbnailRailRef = useRef<HTMLDivElement>(null);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const markPhotoFailed = useCallback(
    (photo: string) => {
      if (currentPhotoKey.current !== photoKey) return;

      setFailureState((previous) => {
        const previousFailed = previous.key === photoKey ? previous.failed : new Set<string>();

        if (previousFailed.has(photo)) return previous;

        const nextFailed = new Set(previousFailed);
        nextFailed.add(photo);

        return {
          key: photoKey,
          failed: nextFailed,
        };
      });
    },
    [photoKey],
  );

  // Reset gallery navigation when vehicle photos change.
  useEffect(() => {
    setIdx(0);
    setOpen(false);
  }, [photoKey]);

  const previousPhoto = useCallback(() => {
    if (validPhotos.length <= 1) return;

    setIdx((current) => (current <= 0 ? validPhotos.length - 1 : current - 1));
  }, [validPhotos.length]);

  const nextPhoto = useCallback(() => {
    if (validPhotos.length <= 1) return;

    setIdx((current) => (current >= validPhotos.length - 1 ? 0 : current + 1));
  }, [validPhotos.length]);

  // Automatically scroll the selected thumbnail into view.
  useEffect(() => {
    if (!open) return;

    const rail = thumbnailRailRef.current;
    const activeThumbnail = thumbnailRefs.current[currentIndex];

    if (!rail || !activeThumbnail) return;

    const targetTop =
      activeThumbnail.offsetTop -
      rail.offsetTop -
      (rail.clientHeight - activeThumbnail.offsetHeight) / 2;

    rail.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    });
  }, [open, currentIndex, validPhotos.length]);

  // Keyboard navigation in the photo viewer.
  useEffect(() => {
    if (!open || validPhotos.length <= 1) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        previousPhoto();
      } else if (event.key === "ArrowRight") {
        nextPhoto();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, validPhotos.length, previousPhoto, nextPhoto]);

  // COMING SOON: zero or one genuine photo.
  if (validPhotos.length <= 1) {
    return (
      <>
        <div className="mt-2 grid w-full grid-cols-1 items-stretch gap-[10px] sm:grid-cols-[1fr_2.03fr]">
          {/* LEFT PANEL: COMING SOON */}
          <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
            <ComingSoonImage />
          </div>

          {/* RIGHT PANEL: PHOTO NOT AVAILABLE */}
          <div className="flex h-[225px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
            <div className="mb-[10px] flex h-[78px] w-[78px] shrink-0 items-center justify-center rounded-full border border-[#eeeeee] bg-white shadow-[0_2px_5px_rgba(0,0,0,0.12)]">
              <Camera
                className="h-[19px] w-[19px] text-[#777777]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </div>

            <h3 className="mb-[16px] text-center text-[16px] font-normal leading-5 text-[#333333]">
              Photo Not Available
            </h3>

            <Button
              type="button"
              variant="brand"
              onClick={() => setRequestOpen(true)}
              className="h-[45px] min-w-[181px] rounded-[2px] px-5 text-[14px] font-semibold"
            >
              Request More Photos
            </Button>
          </div>
        </div>

        <MessageDialog
          open={requestOpen}
          onOpenChange={setRequestOpen}
          title={vehicleName ? `Request More Photos - ${vehicleName}` : "Request More Photos"}
          vehicleId={vehicleId}
          defaultMessage={`I would like to request additional photos of the ${
            vehicleName || "vehicle"
          }. Please send me more pictures when available.`}
        />
      </>
    );
  }

  // NORMAL PHOTO GALLERY
  // LARGE LEFT IMAGE + FOUR RIGHT-SIDE IMAGES

  const mainPhoto = validPhotos[0];
  const rightPhotos = validPhotos.slice(1, 5);
  const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

  return (
    <>
      <div className="mt-5 w-full">
        <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
          {/* LARGE IMAGE: LEFT TWO COLUMNS, BOTH ROWS */}
          <button
            type="button"
            onClick={() => {
              setIdx(0);
              setOpen(true);
            }}
            aria-label="View main vehicle photo"
            className="relative col-span-2 row-span-2 min-h-0 min-w-0 overflow-hidden bg-white"
          >
            <img
              key={mainPhoto}
              src={photoUrl(mainPhoto, "1280x960")}
              alt={alt}
              className="h-full w-full object-cover"
              onError={() => markPhotoFailed(mainPhoto)}
            />
          </button>

          {/* FOUR SMALL IMAGES: RIGHT TWO COLUMNS */}
          {rightPhotos.map((photo, index) => {
            const photoIndex = index + 1;
            const isLastTile = index === 3;

            return (
              <button
                key={photo}
                type="button"
                onClick={() => {
                  setIdx(photoIndex);
                  setOpen(true);
                }}
                aria-label={`View vehicle photo ${photoIndex + 1}`}
                className="relative min-h-0 min-w-0 overflow-hidden bg-white"
              >
                <img
                  src={photoUrl(photo, "800x600")}
                  alt={`${alt} photo ${photoIndex + 1}`}
                  className="h-full w-full object-cover"
                  onError={() => markPhotoFailed(photo)}
                />

                {/* +N OVERLAY ON THE FIFTH DISPLAYED IMAGE */}
                {isLastTile && additionalPhotoCount > 0 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-[38px] font-bold text-white sm:text-[40px]">
                    +{additionalPhotoCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* PHOTO LIGHTBOX */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[95vh] w-[95vw] max-w-6xl gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">
          {/* HEADER */}
          <div className="flex items-center justify-between px-5 py-4">
            <DialogTitle className="text-left text-[15px] font-semibold text-white">
              {alt} ({currentIndex + 1} / {validPhotos.length})
            </DialogTitle>
          </div>

          {/* MAIN IMAGE + RIGHT VERTICAL THUMBNAILS */}
          <div className="flex h-[min(68vh,650px)] w-full min-w-0 gap-2 bg-[#171717] pb-4 pl-3 pr-7">
            {/* MAIN LIGHTBOX IMAGE AREA */}
            <div className="flex min-w-0 flex-1 items-center justify-center">
              {/* IMAGE-SIZED WRAPPER: ARROWS POSITIONED RELATIVE TO IMAGE */}
              {/* <div className="relative inline-flex h-full max-w-full items-center justify-center"> */}
              <div className="relative inline-flex h-full w-fit max-w-full items-center justify-center">
                {currentPhoto && (
                  <img
                    key={currentPhoto}
                    src={photoUrl(currentPhoto, "1280x960")}
                    alt={alt}
                    className="block max-h-full max-w-full object-contain"
                    onError={() => markPhotoFailed(currentPhoto)}
                  />
                )}

                {/* PREVIOUS PHOTO */}
                {validPhotos.length > 1 && (
                  <button
                    type="button"
                    onClick={previousPhoto}
                    aria-label="Previous photo"
                    // className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
                    className="absolute left-0 top-1/2 z-10 flex h-8 w-8 -translate-x-[calc(100%+8px)] -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                )}

                {/* NEXT PHOTO */}
                {validPhotos.length > 1 && (
                  <button
                    type="button"
                    onClick={nextPhoto}
                    aria-label="Next photo"
                    // className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
                    className="absolute right-0 top-1/2 z-10 flex h-8 w-8 translate-x-[calc(100%+8px)] -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f] text-white hover:bg-[#e94316]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT-SIDE VERTICAL THUMBNAILS */}
            {validPhotos.length > 1 && (
              <div
                ref={thumbnailRailRef}
                className="flex w-[130px] shrink-0 flex-col gap-3 overflow-x-hidden overflow-y-auto py-1 pr-1 sm:w-[150px]"
                aria-label="Vehicle photo thumbnails"
              >
                {validPhotos.map((photo, index) => (
                  <button
                    key={photo}
                    ref={(element) => {
                      thumbnailRefs.current[index] = element;
                    }}
                    type="button"
                    onClick={() => setIdx(index)}
                    aria-label={`View photo ${index + 1}`}
                    aria-pressed={currentIndex === index}
                    className={`h-[105px] w-full shrink-0 overflow-hidden border-2 transition-colors ${
                      currentIndex === index ? "border-[#ff501f]" : "border-transparent"
                    }`}
                  >
                    <img
                      src={photoUrl(photo, "480x360")}
                      alt={`${alt} thumbnail ${index + 1}`}
                      className="h-full w-full object-cover"
                      onError={() => markPhotoFailed(photo)}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
