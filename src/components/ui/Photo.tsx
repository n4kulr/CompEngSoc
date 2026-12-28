/** A photo from public/photos, saved at a few widths as name-640.webp and so on. */
export default function Photo({name,alt,widths,sizes,className}:{name:string;alt:string;widths:number[];sizes:string;className?:string}){
 const file=(w:number)=>`/photos/${name}-${w}.webp`;
 return <picture className={className}>
  <img src={file(widths[0])} srcSet={widths.map(w=>`${file(w)} ${w}w`).join(",")} sizes={sizes} alt={alt} loading="lazy" decoding="async"/>
 </picture>
}
