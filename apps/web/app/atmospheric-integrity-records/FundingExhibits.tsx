import AirNarration from './AirNarration';
import { fundingExhibits } from './fundingExhibits';

export default function FundingExhibits(){
  return <div className="air-funding-exhibits">
    {fundingExhibits.map((exhibit,index)=>{
      const url='/'+encodeURIComponent(exhibit.file);
      return <article className="air-funding-chapter" id={'funding-'+exhibit.id} key={exhibit.id}>
        <figure className="air-funding-figure">
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={'Enlarge exhibit: '+exhibit.title}><img src={url} width={1536} height={1024} loading={index===0?'eager':'lazy'} alt={exhibit.alt}/></a>
          <figcaption><span>Exhibit {index+1} of {fundingExhibits.length} · Illustrative teaching artwork</span><a href={url} target="_blank" rel="noopener noreferrer">Open full-resolution illustration ↗</a></figcaption>
        </figure>
        <div className="air-exhibit-lesson">
          {index===0?<h2>{exhibit.title}</h2>:<h3>{exhibit.title}</h3>}
          <p className="air-lead">{exhibit.lesson}</p>
          {index===0&&<div className="air-actions"><a className="air-primary" href="#funding-lab">Explore the interactive funding dossier →</a><a href="#funding-traceable-expenditure">Begin the guided exhibits</a><a href="/work-with-ta14">Discuss an AIR assessment</a></div>}
          <AirNarration title={exhibit.title} transcript={exhibit.narration}/>
          <div className="air-learning-transition">
            <div><p className="air-kicker">What we just learned</p><p>{exhibit.learned}</p></div>
            <div><p className="air-kicker">What we are about to learn</p><p>{exhibit.next}</p><a href={index<fundingExhibits.length-1?'#funding-'+fundingExhibits[index+1].id:'#funding-lab'}>{index<fundingExhibits.length-1?'Continue to the next exhibit →':'Enter the funding laboratory →'}</a></div>
          </div>
        </div>
      </article>;
    })}
  </div>;
}
