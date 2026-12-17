import { Renderer, type RendererOptions } from "ogl";

/**
 * Creates an OGL renderer, or returns `null` when the browser has no WebGL (graphics acceleration
 * turned off, a blocked GPU), where `new Renderer()` throws and takes the whole page down with it.
 */
export function createRenderer(
  options?: Partial<RendererOptions>,
): Renderer | null {
  try {
    return new Renderer(options);
  } catch {
    return null;
  }
}
