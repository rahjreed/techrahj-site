import React from 'react';

export const PANEL_PLAY_URL = 'https://player.mediadelivery.net/play/587199/eaa2d055-1343-4c49-bb9d-3ee2852d574c';
export const PANEL_EMBED_URL = 'https://player.mediadelivery.net/embed/587199/eaa2d055-1343-4c49-bb9d-3ee2852d574c?autoplay=false&loop=false&muted=false&preload=none';

export default function PanelTutorial() {
  return <article className="panel-tutorial">
    <div>
      <span className="eyebrow">A WALKTHROUGH WITH ROGER</span>
      <h2>Getting to Know Your Smart Hub</h2>
      <p>Watch Roger’s instructional walkthrough to get familiar with your security panel and everyday system controls.</p>
    </div>
    <div className="tutorial-player" style={{aspectRatio:'16 / 9',width:'100%',overflow:'hidden',borderRadius:12,background:'#05080e'}}>
      <iframe src={PANEL_EMBED_URL} title="Roger’s Smart Hub instructional video" loading="lazy" allow="accelerometer; gyroscope; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
    </div>
    <a className="secondary-button" href={PANEL_PLAY_URL} target="_blank" rel="noopener noreferrer">Open Video</a>
    <p>For a personal walkthrough of your installed system, contact Roger directly. For account or technical support, contact your security provider’s official support team.</p>
  </article>;
}
