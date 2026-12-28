import React, { useEffect, useState } from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import avatar from '../assets/images/profile.png';

const REPO = 'smokevan/smokevan.github.io';

const Main: React.FC = () => {
  const [lastUpdate, setLastUpdate] = useState<string>('');

  useEffect(() => {
    // Fetch the most recent commit on `main` so the line stays current
    // automatically without needing a rebuild.
    fetch(`https://api.github.com/repos/${REPO}/commits/main`)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        const message = (data?.commit?.message || '').split('\n')[0];
        const isoDate = data?.commit?.committer?.date || data?.commit?.author?.date;
        const date = isoDate
          ? new Date(isoDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })
          : '';
        if (message && date) {
          setLastUpdate(`"${message}" — ${date}`);
        } else if (message) {
          setLastUpdate(`"${message}"`);
        }
      })
      .catch(() => {
        /* leave the line empty if the commit can't be fetched */
      });
  }, []);

  return (
    <header className="about-section" id="home">
      <a className="avatar" href="https://github.com/smokevan" target="_blank" rel="noreferrer">
        <img src={avatar} alt="Iván Mokeyev" />
      </a>
      <div className="content">
        <h1>Iván Mokeyev</h1>
        <p className="last-update">last update - {lastUpdate}</p>
        <p className="bio">
          an undergraduate at Cornell - aside from making chips and such, big fan of skiing, music, firefighting, working with my hands
        </p>
      </div>
      <div className="social-icons">
        <a href="https://github.com/smokevan" target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon/></a>
        <a href="https://www.linkedin.com/in/ism27/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon/></a>
      </div>
    </header>
  );
}

export default Main;
