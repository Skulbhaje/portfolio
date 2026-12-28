'use client';

import { useState } from 'react';
import { ExternalLink, Linkedin, Play, Quote } from 'lucide-react';
import { introductionVideo, recommendations } from '@/content/about';
import { profile } from '@/content/profile';

export function IntroductionVideo(){
  const [playing,setPlaying]=useState(false);

  return <section id="introduction" className="about-highlight-section" aria-labelledby="introduction-heading">
    <div className="section-heading">
      <div><h2 id="introduction-heading">Introduction video</h2><p className="muted section-description">Get to know me through my professional introduction.</p></div>
      <a className="text-link" href={introductionVideo.watchUrl} target="_blank" rel="noopener noreferrer">Watch on YouTube <ExternalLink size={16}/></a>
    </div>
    <div className="introduction-video">
      {playing
        ? <iframe
          title={introductionVideo.title}
          src={'https://www.youtube-nocookie.com/embed/'+introductionVideo.id+'?autoplay=1'}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
        />
        : <button className="introduction-play" type="button" onClick={()=>setPlaying(true)} aria-label="Play introduction video">
          <span className="introduction-play-icon"><Play size={31} fill="currentColor"/></span>
          <strong>Play introduction</strong>
          <span className="introduction-play-caption">Loads the YouTube player on this page</span>
        </button>}
    </div>
  </section>;
}

export function LinkedInRecommendations(){
  return <section id="recommendations" className="about-highlight-section" aria-labelledby="recommendations-heading">
    <div className="section-heading">
      <div><h2 id="recommendations-heading">LinkedIn recommendations</h2><p className="muted section-description">Feedback from colleagues I worked with at FIS.</p></div>
      <a className="button secondary" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> View LinkedIn profile <ExternalLink size={15}/></a>
    </div>
    <div className="recommendation-grid">
      {recommendations.map(recommendation=><figure className="card recommendation-card" key={recommendation.name}>
        <div className="recommendation-source"><Quote size={26} aria-hidden="true"/><span><Linkedin size={14}/> LinkedIn recommendation</span></div>
        <blockquote><p>{recommendation.excerpt}</p></blockquote>
        <figcaption>
          <span className="recommendation-avatar" aria-hidden="true">{recommendation.initials}</span>
          <div><h3>{recommendation.name}</h3><p>{recommendation.role}</p></div>
        </figcaption>
        <p className="recommendation-context"><time dateTime={recommendation.date}>{recommendation.dateLabel}</time> · {recommendation.relationship}</p>
      </figure>)}
    </div>
    <p className="disclaimer recommendation-disclaimer">Excerpts from received LinkedIn recommendations. See my LinkedIn profile for the full recommendations.</p>
  </section>;
}
