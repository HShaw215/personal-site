import React, {lazy, Suspense} from 'react';
import '../stylesheet/styles.css';

const Component1 = lazy(() => import(
   '../components/LazyImage'
))

const Main = () => {
    return (
         <main class="main">
            <hr class='line'></hr>
            <section class='text'>
                <Suspense fallback = 
                {<div>Photo loading please wait...</div>}>
                    <Component1 />
                </Suspense>
                {/* <img src={hunter} class="pic" alt="Hunter Shaw"></img> */}
                <body class="bio">
                    <p>
                        Hello, I'm Hunter, a senior software engineer currently working at 
                        <a class='project' href='https://www.flocksafety.com/'> Flock Safety</a>
                        , a public safety company working to prevent crime. My role involves building out
                        user authentication and permission provisioning.
                    </p>
                    <p>
                        Before Flock, I worked at
                        <a class='project' href='https://rekuberate.org'> ReKuberate</a>
                        , a Kubernetes cluster monitoring tool with visualization capabilities.
                    </p>
                    <p>
                        Way before that, I worked as a software engineer at  
                        <a class='project' href='https://www.brooklyngrid.com/'> Brooklyn Grid </a>
                         designing and building various fullstack applications to track rentals and
                         building violations. I also created the website for the rental company
                        <a class='project' href='https://bestopllc.com/'> Bestop</a>.
                    </p>
                    <p>
                        Outside of coding I am passionate about doing standup comedy, writing sci-fi, hockey, 
                        reading, skiing, and DJing.
                    </p>
                </body>
            </section>
        </main> 
    )
}

export default Main;