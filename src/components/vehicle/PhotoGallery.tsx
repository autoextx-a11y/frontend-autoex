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

//   // Automatically scroll the active thumbnail into view.
//   // Supports vertical desktop rail and horizontal mobile rail.
//   useEffect(() => {
//     if (!open) return;

//     const rail = thumbnailRailRef.current;
//     const activeThumbnail = thumbnailRefs.current[currentIndex];

//     if (!rail || !activeThumbnail) return;

//     if (rail.scrollWidth > rail.clientWidth) {
//       const targetLeft =
//         activeThumbnail.offsetLeft -
//         rail.offsetLeft -
//         (rail.clientWidth - activeThumbnail.offsetWidth) / 2;

//       rail.scrollTo({
//         left: Math.max(0, targetLeft),
//         behavior: "smooth",
//       });
//     } else {
//       const targetTop =
//         activeThumbnail.offsetTop -
//         rail.offsetTop -
//         (rail.clientHeight - activeThumbnail.offsetHeight) / 2;

//       rail.scrollTo({
//         top: Math.max(0, targetTop),
//         behavior: "smooth",
//       });
//     }
//   }, [open, currentIndex, validPhotos.length]);

//   // Keyboard navigation.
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
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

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

//   // NORMAL PHOTO GALLERY.
//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE */}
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

//           {/* FOUR SMALL IMAGES */}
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
//         <DialogContent className="w-[95vw] max-w-[95vw] gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white sm:w-fit sm:max-w-[95vw]">

//           {/* HEADER */}
//           <div className="flex items-center justify-between px-5 py-4 sm:px-3">
//             <DialogTitle className="text-left text-[15px] font-semibold text-white">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>
//           </div>

//           {/* IMAGE AND THUMBNAILS */}
//           <div className="grid h-[min(65vh,560px)] w-full grid-cols-1 grid-rows-[minmax(0,1fr)_90px] gap-3 overflow-hidden bg-[#171717] px-3 pb-3 sm:h-[min(72vh,700px)] sm:w-fit sm:grid-cols-[max-content_128px] sm:grid-rows-1 sm:gap-2 sm:px-3 sm:pb-3">

//             {/* MAIN IMAGE */}
//             <div className="relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden sm:w-fit sm:justify-start sm:overflow-visible">

//               {currentPhoto && (
//                 <div className="relative inline-flex min-h-0 max-h-full max-w-full items-center justify-center">

//                   <img
//                     key={currentPhoto}
//                     src={photoUrl(currentPhoto, "1280x960")}
//                     alt={alt}
//                     className="block max-h-full max-w-full object-contain sm:max-w-[calc(95vw-170px)]"
//                     onError={() => markPhotoFailed(currentPhoto)}
//                   />

//                   {/* PREVIOUS PHOTO */}
//                   {validPhotos.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={previousPhoto}
//                       aria-label="Previous photo"
//                       className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f]/70 text-white opacity-40 shadow-sm transition-all duration-200 hover:bg-[#ff501f] hover:opacity-100 active:bg-[#ff501f] active:opacity-100 focus-visible:bg-[#ff501f] focus-visible:opacity-100"
//                     >
//                       <ChevronLeft className="h-4 w-4" />
//                     </button>
//                   )}

//                   {/* NEXT PHOTO */}
//                   {validPhotos.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={nextPhoto}
//                       aria-label="Next photo"
//                       className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff501f]/70 text-white opacity-40 shadow-sm transition-all duration-200 hover:bg-[#ff501f] hover:opacity-100 active:bg-[#ff501f] active:opacity-100 focus-visible:bg-[#ff501f] focus-visible:opacity-100"
//                     >
//                       <ChevronRight className="h-4 w-4" />
//                     </button>
//                   )}

//                 </div>
//               )}
//             </div>

//             {/* THUMBNAILS */}
//             {validPhotos.length > 1 && (
//               <div
//                 ref={thumbnailRailRef}
//                 className="flex h-full min-h-0 min-w-0 flex-row gap-2 overflow-x-auto overflow-y-hidden bg-transparent pb-1 scrollbar-thin [&::-webkit-scrollbar]:h-[7px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#555555] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#ff501f] [&::-webkit-scrollbar-thumb]:hover:bg-[#ff6a40] sm:w-[128px] sm:flex-col sm:gap-2 sm:overflow-x-hidden sm:overflow-y-auto sm:pb-0 sm:pr-1 sm:[&::-webkit-scrollbar]:h-0 sm:[&::-webkit-scrollbar]:w-[7px]"
//                 style={{
//                   scrollbarColor: "#ff501f #555555",
//                   scrollbarWidth: "thin",
//                 }}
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
//                     className={`h-[75px] w-[105px] shrink-0 overflow-hidden border-2 transition-colors sm:h-[105px] sm:w-full ${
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
//--------------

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

//   // Automatically scroll the active thumbnail into view.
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

//   // Keyboard navigation.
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
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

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

//   // NORMAL PHOTO GALLERY.
//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE */}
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

//           {/* FOUR SMALL IMAGES */}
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
//         <DialogContent className="flex max-h-[94dvh] w-[96vw] max-w-[1100px] flex-col gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">

//           {/* HEADER */}
//           <div className="flex min-h-[50px] shrink-0 items-center justify-between px-4 py-3 sm:px-5">
//             <DialogTitle className="min-w-0 text-left text-[13px] font-semibold text-white sm:text-[15px]">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>
//           </div>

//           {/* IMAGE AND VERTICAL THUMBNAILS */}
//           <div className="grid h-[min(78dvh,700px)] min-h-0 w-full grid-cols-[minmax(0,1fr)_76px] gap-2 overflow-hidden bg-[#171717] px-2 pb-3 sm:grid-cols-[minmax(0,1fr)_112px] sm:gap-3 sm:px-3">

//          {/* MAIN IMAGE */}
// <div className="relative flex h-full min-h-0 min-w-0 items-center justify-center overflow-hidden">
//   {currentPhoto && (
//     <div className="relative inline-flex h-fit w-fit max-h-full max-w-full shrink-0 items-center justify-center">
//       <img
//         key={currentPhoto}
//         src={photoUrl(currentPhoto, "1280x960")}
//         alt={alt}
//         className="block h-auto w-auto max-h-[min(78dvh,700px)] max-w-full object-contain"
//         onError={() => markPhotoFailed(currentPhoto)}
//       />

//       {/* PREVIOUS PHOTO */}
//       {validPhotos.length > 1 && (
//         <button
//           type="button"
//           onClick={previousPhoto}
//           aria-label="Previous photo"
//           className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
//         >
//           <ChevronLeft className="h-4 w-4" />
//         </button>
//       )}

//       {/* NEXT PHOTO */}
//       {validPhotos.length > 1 && (
//         <button
//           type="button"
//           onClick={nextPhoto}
//           aria-label="Next photo"
//           className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
//         >
//           <ChevronRight className="h-4 w-4" />
//         </button>
//       )}
//     </div>
//   )}
// </div>

//             {/* VERTICAL THUMBNAIL RAIL - ALL SCREEN SIZES */}
//             {validPhotos.length > 1 && (
//               <div
//                 ref={thumbnailRailRef}
//                 className="flex h-full min-h-0 min-w-0 flex-col gap-2 overflow-x-hidden overflow-y-auto bg-transparent pr-1 scrollbar-thin [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#555555] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#ff501f] [&::-webkit-scrollbar-thumb]:hover:bg-[#ff6a40]"
//                 style={{
//                   scrollbarColor: "#ff501f #555555",
//                   scrollbarWidth: "thin",
//                 }}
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
//                     className={`h-[66px] w-full shrink-0 overflow-hidden border-2 transition-colors sm:h-[96px] ${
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
//----------------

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

//   // Keep the active thumbnail visible.
//   // Mobile: horizontal scrolling.
//   // Desktop: vertical scrolling.
//   useEffect(() => {
//     if (!open) return;

//     const rail = thumbnailRailRef.current;
//     const activeThumbnail = thumbnailRefs.current[currentIndex];

//     if (!rail || !activeThumbnail) return;

//     if (rail.scrollWidth > rail.clientWidth) {
//       const targetLeft =
//         activeThumbnail.offsetLeft -
//         rail.offsetLeft -
//         (rail.clientWidth - activeThumbnail.offsetWidth) / 2;

//       rail.scrollTo({
//         left: Math.max(0, targetLeft),
//         behavior: "smooth",
//       });
//     } else {
//       const targetTop =
//         activeThumbnail.offsetTop -
//         rail.offsetTop -
//         (rail.clientHeight - activeThumbnail.offsetHeight) / 2;

//       rail.scrollTo({
//         top: Math.max(0, targetTop),
//         behavior: "smooth",
//       });
//     }
//   }, [open, currentIndex, validPhotos.length]);

//   // Keyboard navigation.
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
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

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

//   // NORMAL PHOTO GALLERY.
//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE */}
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

//           {/* FOUR SMALL IMAGES */}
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
//         <DialogContent className="flex max-h-[94dvh] w-[96vw] max-w-[1100px] flex-col gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">

//           {/* HEADER */}
//           <div className="flex min-h-[50px] shrink-0 items-center justify-between px-4 py-3 sm:px-5">
//             <DialogTitle className="min-w-0 text-left text-[13px] font-semibold text-white sm:text-[15px]">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>
//           </div>

//           {/* IMAGE AND RESPONSIVE THUMBNAILS */}
//           <div className="grid h-[min(76dvh,680px)] min-h-0 w-full grid-cols-1 grid-rows-[minmax(0,1fr)_90px] gap-3 overflow-hidden bg-[#171717] px-3 pb-3 sm:grid-cols-[minmax(0,1fr)_112px] sm:grid-rows-1 sm:gap-3">

//             {/* MAIN IMAGE */}
//             <div className="relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden">
//               {currentPhoto && (
//                 <div className="relative inline-flex h-fit w-fit max-h-full max-w-full shrink-0 items-center justify-center">
//                   <img
//                     key={currentPhoto}
//                     src={photoUrl(currentPhoto, "1280x960")}
//                     alt={alt}
//                     className="block h-auto w-auto max-h-full max-w-full object-contain"
//                     onError={() => markPhotoFailed(currentPhoto)}
//                   />

//                   {/* PREVIOUS PHOTO */}
//                   {validPhotos.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={previousPhoto}
//                       aria-label="Previous photo"
//                       className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
//                     >
//                       <ChevronLeft className="h-4 w-4" />
//                     </button>
//                   )}

//                   {/* NEXT PHOTO */}
//                   {validPhotos.length > 1 && (
//                     <button
//                       type="button"
//                       onClick={nextPhoto}
//                       aria-label="Next photo"
//                       className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
//                     >
//                       <ChevronRight className="h-4 w-4" />
//                     </button>
//                   )}
//                 </div>
//               )}
//             </div>

//             {/* THUMBNAILS */}
//             {validPhotos.length > 1 && (
//               <div
//                 ref={thumbnailRailRef}
//                 className="flex h-full min-h-0 min-w-0 flex-row gap-2 overflow-x-auto overflow-y-hidden bg-transparent pb-1 scrollbar-thin [&::-webkit-scrollbar]:h-[6px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#555555] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#ff501f] [&::-webkit-scrollbar-thumb]:hover:bg-[#ff6a40] sm:w-[112px] sm:flex-col sm:gap-2 sm:overflow-x-hidden sm:overflow-y-auto sm:pb-0 sm:pr-1 sm:[&::-webkit-scrollbar]:h-0 sm:[&::-webkit-scrollbar]:w-[6px]"
//                 style={{
//                   scrollbarColor: "#ff501f #555555",
//                   scrollbarWidth: "thin",
//                 }}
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
//                     className={`h-[75px] w-[105px] shrink-0 overflow-hidden border-2 transition-colors sm:h-[96px] sm:w-full ${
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
//--------------

// import { getVehiclePhotos } from "@/lib/photo-utils";
// import {
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
//   type TouchEvent,
// } from "react";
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

//   const thumbnailRailRef = useRef<HTMLDivElement>(null);
//   const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

//   // Touch tracking for mobile swipe navigation.
//   const touchStartX = useRef<number | null>(null);
//   const touchStartY = useRef<number | null>(null);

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

//   // Mobile swipe navigation.
//   const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
//     const touch = event.touches[0];

//     touchStartX.current = touch.clientX;
//     touchStartY.current = touch.clientY;
//   };

//   const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
//     if (
//       touchStartX.current === null ||
//       touchStartY.current === null
//     ) {
//       return;
//     }

//     const touch = event.changedTouches[0];

//     const deltaX = touch.clientX - touchStartX.current;
//     const deltaY = touch.clientY - touchStartY.current;

//     touchStartX.current = null;
//     touchStartY.current = null;

//     // Ignore small movements and vertical gestures.
//     if (Math.abs(deltaX) < 45) return;
//     if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

//     if (deltaX < 0) {
//       nextPhoto();
//     } else {
//       previousPhoto();
//     }
//   };

//   // Keep the active thumbnail visible.
//   // Mobile: horizontal scrolling.
//   // Desktop: vertical scrolling.
//   useEffect(() => {
//     if (!open) return;

//     const rail = thumbnailRailRef.current;
//     const activeThumbnail = thumbnailRefs.current[currentIndex];

//     if (!rail || !activeThumbnail) return;

//     if (rail.scrollWidth > rail.clientWidth) {
//       const targetLeft =
//         activeThumbnail.offsetLeft -
//         rail.offsetLeft -
//         (rail.clientWidth - activeThumbnail.offsetWidth) / 2;

//       rail.scrollTo({
//         left: Math.max(0, targetLeft),
//         behavior: "smooth",
//       });
//     } else {
//       const targetTop =
//         activeThumbnail.offsetTop -
//         rail.offsetTop -
//         (rail.clientHeight - activeThumbnail.offsetHeight) / 2;

//       rail.scrollTo({
//         top: Math.max(0, targetTop),
//         behavior: "smooth",
//       });
//     }
//   }, [open, currentIndex, validPhotos.length]);

//   // Keyboard navigation.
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
//           <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
//             <ComingSoonImage />
//           </div>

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

//   // NORMAL PHOTO GALLERY.
//   const mainPhoto = validPhotos[0];
//   const rightPhotos = validPhotos.slice(1, 5);
//   const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

//   return (
//     <>
//       <div className="mt-5 w-full">
//         <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
//           {/* LARGE IMAGE */}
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

//           {/* FOUR SMALL IMAGES */}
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
//         <DialogContent className="flex max-h-[94dvh] w-[96vw] max-w-[1100px] flex-col gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">

//           {/* HEADER */}
//           <div className="flex min-h-[50px] shrink-0 items-center justify-between px-4 py-3 sm:px-5">
//             <DialogTitle className="min-w-0 truncate text-left text-[13px] font-semibold text-white sm:text-[15px]">
//               {alt} ({currentIndex + 1} / {validPhotos.length})
//             </DialogTitle>
//           </div>

//           {/* IMAGE AND RESPONSIVE THUMBNAILS */}
//           <div className="grid h-[min(76dvh,680px)] min-h-0 w-full grid-cols-1 grid-rows-[minmax(0,1fr)_90px] gap-2 overflow-hidden bg-[#171717] px-2 pb-2 sm:grid-cols-[minmax(0,1fr)_104px] sm:grid-rows-1 sm:gap-1">

//             {/* MAIN IMAGE */}
//             {/* MAIN IMAGE */}
// <div className="relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden touch-pan-y sm:justify-end">
//   {currentPhoto && (
//     <div className="relative flex h-full w-fit min-h-0 max-w-full shrink-0 items-center justify-center overflow-hidden">
//       <img
//         key={currentPhoto}
//         src={photoUrl(currentPhoto, "1280x960")}
//         alt={alt}
//         className="block h-auto w-auto max-h-full max-w-full object-contain"
//         onError={() => markPhotoFailed(currentPhoto)}
//         draggable={false}
//       />

//       {/* PREVIOUS PHOTO */}
//       {validPhotos.length > 1 && (
//         <button
//           type="button"
//           onClick={previousPhoto}
//           aria-label="Previous photo"
//           className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
//         >
//           <ChevronLeft className="h-5 w-5" />
//         </button>
//       )}

//       {/* NEXT PHOTO */}
//       {validPhotos.length > 1 && (
//         <button
//           type="button"
//           onClick={nextPhoto}
//           aria-label="Next photo"
//           className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
//         >
//           <ChevronRight className="h-5 w-5" />
//         </button>
//       )}
//     </div>
//   )}
// </div>

//             {/* RESPONSIVE THUMBNAILS */}
//             {validPhotos.length > 1 && (
//               <div
//                 ref={thumbnailRailRef}
//                 className="flex h-full min-h-0 min-w-0 flex-row gap-2 overflow-x-auto overflow-y-hidden bg-transparent pb-1 scrollbar-thin [&::-webkit-scrollbar]:h-[6px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#555555] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#ff501f] [&::-webkit-scrollbar-thumb]:hover:bg-[#ff6a40] sm:w-[112px] sm:flex-col sm:gap-2 sm:overflow-x-hidden sm:overflow-y-auto sm:pb-0 sm:pr-1 sm:[&::-webkit-scrollbar]:h-0 sm:[&::-webkit-scrollbar]:w-[6px]"
//                 style={{
//                   scrollbarColor: "#ff501f #555555",
//                   scrollbarWidth: "thin",
//                 }}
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
//                     className={`h-[75px] w-[105px] shrink-0 overflow-hidden border-2 transition-colors sm:h-[96px] sm:w-full ${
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
//------

import { getVehiclePhotos } from "@/lib/photo-utils";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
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

  const thumbnailRailRef = useRef<HTMLDivElement>(null);
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Touch tracking for mobile swipe navigation.
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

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

  // Mobile swipe navigation.
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];

    touchStartX.current = touch.clientX;
    touchStartY.current = touch.clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) {
      return;
    }

    const touch = event.changedTouches[0];

    const deltaX = touch.clientX - touchStartX.current;
    const deltaY = touch.clientY - touchStartY.current;

    touchStartX.current = null;
    touchStartY.current = null;

    // Ignore small movements and vertical gestures.
    if (Math.abs(deltaX) < 45) return;
    if (Math.abs(deltaX) <= Math.abs(deltaY)) return;

    if (deltaX < 0) {
      nextPhoto();
    } else {
      previousPhoto();
    }
  };

  // Keep the active thumbnail visible.
  // Mobile: horizontal scrolling.
  // Desktop: vertical scrolling.
  useEffect(() => {
    if (!open) return;

    const rail = thumbnailRailRef.current;
    const activeThumbnail = thumbnailRefs.current[currentIndex];

    if (!rail || !activeThumbnail) return;

    if (rail.scrollWidth > rail.clientWidth) {
      const targetLeft =
        activeThumbnail.offsetLeft -
        rail.offsetLeft -
        (rail.clientWidth - activeThumbnail.offsetWidth) / 2;

      rail.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: "smooth",
      });
    } else {
      const targetTop =
        activeThumbnail.offsetTop -
        rail.offsetTop -
        (rail.clientHeight - activeThumbnail.offsetHeight) / 2;

      rail.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
    }
  }, [open, currentIndex, validPhotos.length]);

  // Keyboard navigation.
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
          <div className="relative h-[225px] min-w-0 overflow-hidden rounded-[10px] border border-[#e5e5e5] bg-white">
            <ComingSoonImage />
          </div>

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

  // NORMAL PHOTO GALLERY.
  const mainPhoto = validPhotos[0];
  const rightPhotos = validPhotos.slice(1, 5);
  const additionalPhotoCount = Math.max(validPhotos.length - 5, 0);

  return (
    <>
      <div className="mt-5 w-full">
        <div className="grid aspect-[2.7/1] w-full grid-cols-4 grid-rows-2 gap-[8px] overflow-hidden">
          {/* LARGE IMAGE */}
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

          {/* FOUR SMALL IMAGES */}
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
        <DialogContent className="flex max-h-[94dvh] w-[96vw] max-w-[1100px] flex-col gap-0 overflow-hidden border-0 bg-[#171717] p-0 text-white">
          {/* HEADER */}
          <div className="flex min-h-[50px] shrink-0 items-center justify-between px-4 py-3 sm:px-5">
            <DialogTitle className="min-w-0 truncate text-left text-[13px] font-semibold text-white sm:text-[15px]">
              {alt} ({currentIndex + 1} / {validPhotos.length})
            </DialogTitle>
          </div>

          {/* IMAGE AND RESPONSIVE THUMBNAILS */}
          <div className="grid h-[min(76dvh,680px)] min-h-0 w-full grid-cols-1 grid-rows-[minmax(0,1fr)_90px] gap-2 overflow-hidden bg-[#171717] px-2 pb-2 sm:grid-cols-[minmax(0,1fr)_104px] sm:grid-rows-1 sm:gap-1">
            {/* MAIN IMAGE */}
            <div
              className="relative flex min-h-0 min-w-0 items-center justify-center overflow-hidden touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStartX.current = null;
                touchStartY.current = null;
              }}
            >
              {currentPhoto && (
                <div className="relative inline-flex h-full max-h-full w-auto max-w-full shrink-0 items-center justify-center">
                  <img
                    key={currentPhoto}
                    src={photoUrl(currentPhoto, "1280x960")}
                    alt={alt}
                    className="block h-full w-auto max-h-full max-w-full object-contain"
                    onError={() => markPhotoFailed(currentPhoto)}
                    draggable={false}
                  />

                  {/* PREVIOUS PHOTO */}
                  {validPhotos.length > 1 && (
                    <button
                      type="button"
                      onClick={previousPhoto}
                      aria-label="Previous photo"
                      className="absolute left-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                  )}

                  {/* NEXT PHOTO */}
                  {validPhotos.length > 1 && (
                    <button
                      type="button"
                      onClick={nextPhoto}
                      aria-label="Next photo"
                      className="absolute right-2 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#555555]/90 text-white shadow-sm transition-colors duration-200 hover:bg-[#ff501f] focus-visible:bg-[#ff501f] active:bg-[#ff501f]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* RESPONSIVE THUMBNAILS */}
            {validPhotos.length > 1 && (
              <div
                ref={thumbnailRailRef}
                className="flex h-full min-h-0 min-w-0 flex-row gap-2 overflow-x-auto overflow-y-hidden bg-transparent pb-1 scrollbar-thin [&::-webkit-scrollbar]:h-[6px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-[#555555] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#ff501f] [&::-webkit-scrollbar-thumb]:hover:bg-[#ff6a40] sm:w-[104px] sm:flex-col sm:gap-2 sm:overflow-x-hidden sm:overflow-y-auto sm:pb-0 sm:pr-1 sm:[&::-webkit-scrollbar]:h-0 sm:[&::-webkit-scrollbar]:w-[6px]"
                style={{
                  scrollbarColor: "#ff501f #555555",
                  scrollbarWidth: "thin",
                }}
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
                    className={`h-[75px] w-[105px] shrink-0 overflow-hidden border-2 transition-colors sm:h-[96px] sm:w-full ${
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
