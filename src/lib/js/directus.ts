import { createDirectus, rest } from "@directus/sdk";
import type { ClientOptions, DirectusClient, FetchInterface, RestClient } from "@directus/sdk";
import { defaultConfig } from "./config";
import type { SchemaFiles } from "./types/directus-all";

/**
 * Returns a Directus instance that uses the default config and endpoint.
 * The returned instance contains the rest plugin.
 * Note that this instance can only access public data.
 *
 * @param {Function} fetch - The fetch function to use for network requests.
 * @return {Object} The Directus instance.
 */
function getDirectusInstance(fetch?: FetchInterface | null): DirectusClient<any> & RestClient<any> {
  const options: ClientOptions = fetch ? { globals: { fetch } } : {};
  const directus = createDirectus<any>(defaultConfig.directusEndpoint, options).with(rest());
  return directus;
}

type Enumerate<N extends number, Acc extends number[] = []> = Acc["length"] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc["length"]]>;

type IntRange<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>;

type getImageUrlOptions = {
  width?: number;
  height?: number;
  format?: "auto" | "jpg" | "png" | "webp" | "tiff" | "avif";
  quality?: IntRange<1, 100>;
  fit?: "cover" | "contain" | "inside" | "outside";
  withoutEnlargement?: boolean;
};

/**
 * Returns a URL for the given asset ID.
 * Note that only public assets can be accessed.
 *
 * @param assetId
 * @param options See https://docs.directus.io/reference/files.html#custom-transformations for a list of options and their values
 * @returns
 */
function getImageUrl(assetId: string | null | undefined, options: getImageUrlOptions = {}): string {
  if (!assetId) return "";

  let url = `${defaultConfig.directusEndpoint}/assets/${assetId}`;

  // Add the query parameters
  let params = [];
  if (options.width) params.push(`width=${options.width}`);
  if (options.height) params.push(`height=${options.height}`);
  if (options.format) params.push(`format=${options.format}`);
  if (options.quality) params.push(`quality=${options.quality}`);
  if (options.fit) params.push(`fit=${options.fit}`);
  if (options.withoutEnlargement) params.push(`withoutEnlargement=${options.withoutEnlargement}`);

  if (params.length > 0) {
    url = `${url}?${params.join("&")}`;
  }

  return url;
}

/**
 * Generates a `srcset` attribute value for an image, using the specified widths and image formats.
 *
 * The function creates a comma-separated string of image URLs with their corresponding widths,
 * suitable for use in the `srcset` attribute of an `<img>` tag. It includes URLs for each width
 * provided in the `widths` array, as well as one for the original image width.
 *
 * @param image - The image object containing at least an `id` and `width` property.
 * @param widths - An array of widths (in pixels) for which to generate image URLs.
 * @param format - The desired image format. Can be "auto", "jpg", "png", "webp", "tiff", or "avif".
 * @returns A string suitable for use as the value of an `img` element's `srcset` attribute.
 */
function generateSrcset(
  image: SchemaFiles,
  widths: number[],
  format: "auto" | "jpg" | "png" | "webp" | "tiff" | "avif"
): string {
  if (!image || !image.id || !image.width) {
    throw new Error("Invalid image object provided. It must contain 'id' and 'width' properties.");
  }
  // Generate a srcset string for the image with the specified widths and format + one at the original size
  return widths
    .concat([image.width])
    .map((width) => {
      const url = getImageUrl(image.id, { format, width });
      return `${url} ${width}w`;
    })
    .join(", ");
}

export { getDirectusInstance, getImageUrl, generateSrcset };
