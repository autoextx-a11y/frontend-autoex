const DEALERCENTER_PLACEHOLDER_FILENAME = "202603-41d7f236c67f4d1c943a963a4cdc207f.jpg";

export function isDealerCenterPlaceholder(photo: string): boolean {
  try {
    const pathname = new URL(photo, "https://placeholder.local").pathname;

    return pathname.toLowerCase().endsWith(DEALERCENTER_PLACEHOLDER_FILENAME.toLowerCase());
  } catch {
    return false;
  }
}

export function getVehiclePhotos(photos: unknown): string[] {
  if (!Array.isArray(photos)) return [];

  return photos.filter(
    (photo): photo is string => typeof photo === "string" && photo.trim().length > 0,
  );
}

export function shouldShowComingSoon(photos: unknown): boolean {
  const validPhotos = getVehiclePhotos(photos);

  return validPhotos.length <= 1 || validPhotos.some(isDealerCenterPlaceholder);
}
