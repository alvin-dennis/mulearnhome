import type { ImageProps } from "next/image";
import { MuImage } from "./mu-image";

export function Logo(props: Omit<ImageProps, "src" | "alt">) {
  return <MuImage {...props} src="/assets/logo.webp" alt="µLearn" />;
}
