/** Every address of the app ends like this, for example `nativeui://component/Button`. */
const COMPONENT_LINK = /\/component\/([A-Za-z]+)\/?$/;

/** The component a link asks for. Anything else that opens the app gives `null`. */
export function componentOfLink(url: string | null | undefined): string | null {
  return url?.match(COMPONENT_LINK)?.[1] ?? null;
}
