// Descrição de página. O <head>, o cabeçalho e o rodapé vivem em src/layouts/Base.astro e src/components/*.astro.
import { site } from './ui.js';

/**
 * @param {{title:string, desc:string, path:string, body:string, schema?:object[], lb?:boolean, ogImage?:string, noindex?:boolean, bodyAttrs?:string}} p
 */
export function page({ title, desc, path, body, schema = [], lb = false, ogImage = site.brand.photo, noindex = false, bodyAttrs = '' }) {
  return { title, desc, path, body, schema, lb, ogImage, noindex, bodyAttrs };
}
