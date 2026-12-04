type Props = { src: string; alt: string; };

/** Wide, accessible hero for classified showroom directories. */
export default function ShowroomClassHero({src,alt}:Props){
  return <figure style={{margin:'24px 0 0',width:'100%'}}>
    <img src={src} alt={alt} decoding="async" fetchPriority="high" style={{display:'block',width:'100%',height:'auto',aspectRatio:'16 / 9',objectFit:'contain',borderRadius:16,border:'1px solid rgba(118,221,255,.2)',background:'#02070c'}} />
  </figure>;
}
