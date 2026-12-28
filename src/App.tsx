import React, {useState, useEffect} from "react";
import {
    Main,
    Project,
    Footer,
} from "./components";
import FadeIn from './components/FadeIn';
import Documentation from './components/Documentation';
import './index.scss';

function App() {
    const [hash, setHash] = useState<string>(typeof window !== 'undefined' ? window.location.hash : '');

    useEffect(() => {
        const onHash = () => setHash(window.location.hash || '');
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);

    // Jump to the section named in the hash (`#/docs/<page>/<section>`), otherwise
    // start at the top, e.g. when opening an entry from further down the list.
    useEffect(() => {
        const section = hash.startsWith('#/docs/') ? hash.split('/')[3] : '';
        const target = section ? document.getElementById(section) : null;
        if (target) {
            target.scrollIntoView();
        } else {
            window.scrollTo(0, 0);
        }
    }, [hash]);

    return (
        <div className="main-container">
            <FadeIn transitionDuration={700}>
                {hash.startsWith('#/docs/') ? (
                    <Documentation projectId={hash.split('/')[2]} />
                ) : (
                    <>
                        <Main/>
                        <Project/>
                    </>
                )}
            </FadeIn>
            <Footer />
        </div>
    );
}

export default App;
