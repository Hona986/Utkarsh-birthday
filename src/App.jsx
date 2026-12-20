
import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("welcome");

  return (
    <div className="birthday-page">

      {page === "welcome" ? (
        <>
          <div className="stars">✦ ✧ ✦ ✧ ✦</div>

          <p className="small-heading">
            A LITTLE SURPRISE FOR YOU
          </p>

          <h1>
            Hey, <span>Utkarsh!</span>
          </h1>

          <p className="intro">
            Someone has made something special
            just for you...
          </p>

          <div className="flower">🌷</div>

          <button
            className="surprise-button"
            onClick={() => setPage("birthday")}
          >
            Open Your Surprise ♡
          </button>

          <p className="bottom-text">
            Made with lots of friendship & memories
          </p>
        </>
      ) : (
        <div className="celebration">

          <div className="floating-hearts">
  🌸　✦　🌷　✨　💕　✧　🌸
</div>

          <p className="small-heading">
            TODAY IS ALL ABOUT YOU
          </p>

          <h1 className="birthday-title">
            Happy Birthday
            <span>Utkarsh!</span>
          </h1>

          

          <p className="birthday-message">
            Another year of laughter, happiness
            and beautiful memories!
          </p>

          <p className="birthday-message">
            You deserve all the happiness
            in the world. Keep smiling!
          </p>

          <button
            className="surprise-button"
            onClick={() => alert("Our friendship story is coming next! ❤️")}
          >
            <button
  className="surprise-button"
  onClick={() => setPage("story")}
>
  Read Our Story ♡
</button>
          </button>

          <p className="bottom-text">
            From your forever 8th class friend ❤️
          </p>

        </div>
      )}
{page === "story" && (
  <div className="story-page">
    <p className="small-heading">A LITTLE TRIP DOWN MEMORY LANE</p>

    <h1>Our Story <span>♡</span></h1>
    <div className="memory-photos">
  <div className="memory-photo">
    <img src="/photos/photo1.jpeg" alt="Utkarsh photo 1" />
    <p>A little glimpse of the person who made 8th class memorable.</p>
  </div>

  <div className="memory-photo">
    <img src="/photos/photo2.jpeg" alt="Utkarsh photo 2" />
    <p>Some memories never get old.</p>
  </div>
</div>

    <p className="story-text">
      Remember our 8th class days in Vizag?
      Who knew two classmates who used to talk and fight all the time
      would become such good friends?
    </p>

    <p className="story-text">
      From sharing lunch to laughing over silly things,
      those little moments became some of my favourite memories.
    </p>

    <p className="story-text">
      Then you left Vizag, and we never got to meet again.
      But somehow, distance never stopped our friendship.
    </p>

    <p className="story-text">
      Even today, whenever life feels a little difficult,
      we still know we can talk to each other.
      Utkarsh “My first-ever website, dedicated to you!
    </p>

    <h2>2017 — ♾️</h2>
    <p className="story-ending">
      8 years apart,<br />
      but never strangers.<br />
      Our 8th class story is still waiting for its next chapter...
    </p>

    <button className="surprise-button">
      Ab jaldi mil bhi jao! 😂
    </button>
  </div>
)}
    </div>
  );
}

export default App;
