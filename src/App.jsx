import { useState, useEffect } from 'react'

export default function App() {
  const [tranceDepth, setTranceDepth] = useState(0)
  const [selectedScenario, setSelectedScenario] = useState('')
  const [isPlayerActive, setIsPlayerActive] = useState(false)
  const [typingText, setTypingText] = useState('')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Discord Connection Link
  const discordLink = "https://discord.com/users/1507450055747960893";

  useEffect(() => {
    const fullText = "While the crowd mindlessly drifts away in the soothing frequency of your voice, I find myself observing the architect behind it. This isn't common admiration; it's a desire to decode the sharp, deliberate intellect hidden behind a digital curtain. Others come to you seeking a temporary escape, but I am here to challenge the silence and discover the raw, unfiltered reality of who you are when the microphone turns off. Mediocrity is easy, Aphrodite... but truly understanding you requires an entirely different depth. Let's see if you're ready for someone who actually listens."
    let index = 0
    const interval = setInterval(() => {
      setTypingText((prev) => prev + fullText.charAt(index))
      index++
      if (index >= fullText.length) clearInterval(interval)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const x = (clientX / window.innerWidth - 0.5) * 20
    const y = (clientY / window.innerHeight - 0.5) * 20
    setMousePos({ x, y })
  }

  return (
    <div className="app-wrapper" onMouseMove={handleMouseMove}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Plus+Jakarta+Sans:wght@300;400;600&display=swap');

        :root {
          --neon-glow: rgba(157, 78, 221, ${0.2 + tranceDepth / 100});
          --accent-purple: #9d4edd;
          --neon-blue: #00b4d8;
          --discord-color: #5865F2;
          --bg-dark: #07070a;
          --transition-speed: 0.6s;
        }

        .app-wrapper {
          background-color: var(--bg-dark);
          color: #e2e8f0;
          font-family: 'Plus Jakarta Sans', sans-serif;
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
          padding: 40px 20px;
          perspective: 1000px;
          transition: background var(--transition-speed) ease;
        }

        .ambient-glow {
          position: fixed;
          top: -10%;
          left: -10%;
          width: 120%;
          height: 120%;
          z-index: 0;
          pointer-events: none;
          background: 
            radial-gradient(circle at 20% 30%, rgba(157, 78, 221, ${0.12 + tranceDepth * 0.002}) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(0, 180, 216, ${0.08 + (100 - tranceDepth) * 0.001}) 0%, transparent 50%);
          filter: blur(80px);
          transition: all var(--transition-speed) ease;
        }

        .hypno-grid {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(circle at center, rgba(157, 78, 221, 0.03) 1px, transparent 1px);
          background-size: ${40 - tranceDepth * 0.2}px ${40 - tranceDepth * 0.2}px;
          z-index: 1;
          pointer-events: none;
          transition: background-size var(--transition-speed) ease;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 60px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }

        .logo-text {
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          letter-spacing: 4px;
          background: linear-gradient(90deg, #fff, var(--accent-purple));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .status-badge {
          background: rgba(157, 78, 221, 0.1);
          border: 1px solid rgba(157, 78, 221, 0.3);
          padding: 8px 16px;
          border-radius: 100px;
          font-size: 0.8rem;
          letter-spacing: 2px;
          color: var(--accent-purple);
          text-transform: uppercase;
          box-shadow: 0 0 15px var(--neon-glow);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pulse-dot {
          width: 8px;
          height: 8px;
          background-color: var(--accent-purple);
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }

        .hero {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 60px;
          align-items: center;
          padding: 80px 0;
        }

        .hero-left h1 {
          font-family: 'Cinzel', serif;
          font-size: 4.5rem;
          line-height: 1.1;
          margin: 0 0 24px 0;
          font-weight: 700;
          letter-spacing: -2px;
          background: linear-gradient(135deg, #ffffff 40%, var(--accent-purple) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .typewriter-desc {
          font-size: 1.25rem;
          color: #a0aec0;
          line-height: 1.6;
          min-height: 60px;
          border-left: 2px solid var(--accent-purple);
          padding-left: 15px;
        }

        .hero-right {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .pocketwatch-container {
          width: 300px;
          height: 300px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(15,15,22,0.8) 0%, rgba(5,5,8,0.9) 100%);
          border: 2px solid rgba(157, 78, 221, 0.3);
          display: flex;
          justify-content: center;
          align-items: center;
          box-shadow: 0 0 40px var(--neon-glow);
          transform-style: preserve-3d;
          transition: transform 0.1s ease;
        }

        .pocketwatch-image {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          opacity: 0.75;
          filter: grayscale(20%) hue-rotate(270deg);
        }

        .sarkac-needle {
          position: absolute;
          width: 4px;
          height: 120px;
          background: linear-gradient(to bottom, var(--accent-purple), var(--neon-blue));
          top: 50%;
          transform-origin: top center;
          box-shadow: 0 0 10px var(--accent-purple);
          animation: swing 3s infinite ease-in-out;
        }

        .depth-control-wrapper {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 40px;
          margin: 40px 0;
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        }

        .depth-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          user-select: none;
        }

        .depth-title {
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          letter-spacing: 2px;
        }

        .depth-percentage {
          font-size: 2rem;
          font-weight: bold;
          color: var(--accent-purple);
          text-shadow: 0 0 15px var(--neon-glow);
        }

        .slider {
          -webkit-appearance: none;
          width: 100%;
          height: 8px;
          border-radius: 5px;
          background: #1a1a24;
          outline: none;
          transition: background 450ms ease-in;
        }

        .slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: var(--accent-purple);
          cursor: pointer;
          box-shadow: 0 0 15px var(--accent-purple);
          transition: transform 0.1s;
        }

        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }

        .dynamic-whisper {
          margin-top: 20px;
          font-style: italic;
          color: #a0aec0;
          text-align: center;
          font-size: 1.1rem;
          height: 30px;
          transition: opacity 0.3s ease;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-top: 60px;
        }

        .perspective-card {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.05) 100%);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 40px 30px;
          transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
          position: relative;
          overflow: hidden;
        }

        .perspective-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, transparent, rgba(157, 78, 221, 0.1));
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .perspective-card:hover {
          transform: translateY(-8px);
          border-color: rgba(157, 78, 221, 0.4);
          box-shadow: 0 20px 40px rgba(157, 78, 221, 0.1);
        }

        .perspective-card:hover::before {
          opacity: 1;
        }

        .card-num {
          font-family: 'Cinzel', serif;
          font-size: 2.5rem;
          color: rgba(157, 78, 221, 0.3);
          margin-bottom: 20px;
        }

        .perspective-card h3 {
          font-size: 1.4rem;
          margin: 0 0 15px 0;
          color: #fff;
        }

        .perspective-card p {
          color: #a0aec0;
          line-height: 1.6;
          font-size: 0.95rem;
        }

        .soundwave-box {
          background: radial-gradient(ellipse at center, rgba(15,15,25,0.9) 0%, rgba(5,5,8,1) 100%);
          border: 1px solid rgba(157, 78, 221, 0.15);
          border-radius: 24px;
          padding: 50px;
          margin-top: 80px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        .wave-left h2 {
          font-family: 'Cinzel', serif;
          font-size: 2.2rem;
          margin: 0 0 15px 0;
        }

        .wave-left p {
          color: #a0aec0;
          line-height: 1.6;
          margin-bottom: 30px;
        }

        .audio-player-mockup {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.05);
          border-radius: 16px;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .play-btn {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: var(--accent-purple);
          border: none;
          display: flex;
          justify-content: center;
          align-items: center;
          cursor: pointer;
          color: #fff;
          font-size: 1.2rem;
          box-shadow: 0 0 15px var(--accent-purple);
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .play-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 0 25px var(--accent-purple);
        }

        .wave-animation {
          display: flex;
          align-items: flex-end;
          gap: 4px;
          height: 40px;
          flex-grow: 1;
        }

        .wave-bar {
          width: 4px;
          height: 10%;
          background-color: var(--accent-purple);
          border-radius: 2px;
          transition: height 0.1s ease;
        }

        .wave-bar.active {
          animation: bounce 1.2s infinite alternate ease-in-out;
        }
        .wave-bar:nth-child(2) { animation-delay: 0.15s; }
        .wave-bar:nth-child(3) { animation-delay: 0.3s; }
        .wave-bar:nth-child(4) { animation-delay: 0.45s; }
        .wave-bar:nth-child(5) { animation-delay: 0.2s; }
        .wave-bar:nth-child(6) { animation-delay: 0.6s; }
        .wave-bar:nth-child(7) { animation-delay: 0.1s; }
        .wave-bar:nth-child(8) { animation-delay: 0.35s; }

        .interactive-quiz {
          margin-top: 100px;
          text-align: center;
        }

        .quiz-title {
          font-family: 'Cinzel', serif;
          font-size: 2.5rem;
          margin-bottom: 40px;
        }

        .quiz-container {
          max-width: 800px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.01);
          border: 1px dashed rgba(157, 78, 221, 0.2);
          border-radius: 24px;
          padding: 50px;
          backdrop-filter: blur(5px);
        }

        .quiz-options {
          display: flex;
          flex-direction: column;
          gap: 15px;
          margin-top: 30px;
        }

        .option-button {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          padding: 20px 30px;
          border-radius: 14px;
          color: #e2e8f0;
          text-align: left;
          font-size: 1.1rem;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
          position: relative;
        }

        .option-button:hover {
          background: rgba(157, 78, 221, 0.05);
          border-color: var(--accent-purple);
          transform: translateX(5px);
        }

        .option-button.selected {
          background: rgba(157, 78, 221, 0.15);
          border-color: var(--accent-purple);
          box-shadow: 0 0 20px rgba(157, 78, 221, 0.2);
        }

        .result-reveal {
          margin-top: 40px;
          background: rgba(88, 101, 242, 0.08);
          border: 1px solid var(--discord-color);
          padding: 30px;
          border-radius: 16px;
          animation: fadeInUp 0.5s ease forwards;
        }

        .discord-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background-color: var(--discord-color);
          color: white;
          text-decoration: none;
          padding: 14px 28px;
          border-radius: 8px;
          font-weight: 600;
          margin-top: 20px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(88, 101, 242, 0.4);
        }

        .discord-btn:hover {
          background-color: #4351df;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(88, 101, 242, 0.6);
        }

        .discord-icon-svg {
          width: 20px;
          height: 20px;
          fill: currentColor;
        }

        @pragma-keyframes pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(157, 78, 221, 0.7); }
          70% { transform: scale(1.1); box-shadow: 0 0 0 10px rgba(157, 78, 221, 0); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(157, 78, 221, 0); }
        }

        @keyframes swing {
          0% { transform: rotate(-30deg); }
          50% { transform: rotate(30deg); }
          100% { transform: rotate(-30deg); }
        }

        @keyframes bounce {
          0% { height: 10%; }
          100% { height: 95%; }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        footer {
          margin-top: 120px;
          text-align: center;
          padding: 40px 0;
          border-top: 1px solid rgba(255, 255, 255, 0.03);
          color: #718096;
          font-size: 0.9rem;
        }
      `}</style>

      <div className="ambient-glow"></div>
      <div className="hypno-grid"></div>

      <div className="container">
        <header>
          <div className="logo-text">APHRODITE & OMER</div>
          <div className="status-badge">
            <div className="pulse-dot"></div>
            Connecting Deeply
          </div>
        </header>

        <section className="hero">
          <div className="hero-left">
            <h1>Beyond<br />the Voice</h1>
            <div className="typewriter-desc">{typingText}</div>
          </div>
          <div className="hero-right">
            <div
              className="pocketwatch-container"
              style={{
                transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)`
              }}
            >
              <img
                src="http://googleusercontent.com/image_collection/image_retrieval/14118647765994463708_0"
                alt="Vintage Pocketwatch"
                className="pocketwatch-image"
              />
              <div
                className="sarkac-needle"
                style={{
                  animationDuration: `${3 - (tranceDepth / 50)}s`
                }}
              ></div>
            </div>
          </div>
        </section>

        <section className="depth-control-wrapper">
          <div className="depth-header">
            <div className="depth-title">Mental Depth & Alignment Slider</div>
            <div className="depth-percentage">% {tranceDepth}</div>
          </div>
          <p style={{ color: '#a0aec0', marginBottom: '20px', fontSize: '0.95rem' }}>
            As you slide to the right, the noise in your mind fades and our alignment deepens. Slide and feel it...
          </p>
          <input
            type="range"
            min="0"
            max="100"
            value={tranceDepth}
            onChange={(e) => setTranceDepth(Number(e.target.value))}
            className="slider"
          />
          <div className="dynamic-whisper">
            {tranceDepth === 0 && "You are awake. Merely observing..."}
            {tranceDepth > 0 && tranceDepth < 35 && "The visuals blur slightly... You are beginning to focus on me."}
            {tranceDepth >= 35 && tranceDepth < 70 && "Your inner voice quietens. Now, you only feel the rhythm of words."}
            {tranceDepth >= 70 && tranceDepth < 95 && "Time slows down. The pendulum spins faster before your eyes."}
            {tranceDepth >= 95 && "You are completely here. Ready to see the true dynamic between us."}
          </div>
        </section>

        <section id="next-steps">
          <div style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', marginBottom: '10px' }}>The Perspective</h2>
            <p style={{ color: '#a0aec0' }}>Not like a fan, but with an eye that truly understands you...</p>
          </div>

          <div className="cards-grid">
            <div className="perspective-card">
              <div className="card-num">I</div>
              <h3>The Atmosphere</h3>
              <p>
                The dim lighting in your channel isn't just an aesthetic choice; that dimness is a mysterious invitation for people to shut out the world and focus solely on you.
              </p>
            </div>

            <div className="perspective-card" style={{ boxShadow: tranceDepth > 50 ? '0 0 30px rgba(157, 78, 221, 0.15)' : 'none' }}>
              <div className="card-num">II</div>
              <h3>The Hidden Side</h3>
              <p>
                It's natural for people to be captivated only by your voice. But what truly intrigues me is the calm, controlled character behind it, knowing exactly what she wants.
              </p>
            </div>

            <div className="perspective-card">
              <div className="card-num">III</div>
              <h3>The Real Connection</h3>
              <p>
                Unveiling that 'Hypnotic Aphrodite' curtain to talk like regular human beings was the most enchanting part—seeing how genuine, fun, and deep your aura actually is.
              </p>
            </div>
          </div>
        </section>

        <section className="interactive-quiz">
          <h2 className="quiz-title">The Connection Test</h2>
          <div className="quiz-container">
            <p style={{ fontSize: '1.2rem', color: '#a0aec0', marginBottom: '30px' }}>
              So, what do you think should be the focal point of our next conversation?
            </p>
            <div className="quiz-options">
              <button
                className={`option-button ${selectedScenario === 'A' ? 'selected' : ''}`}
                onClick={() => setSelectedScenario('A')}
              >
                🔮 \"A profound chat on the psychological and scientific power of vocal frequencies over human focus.\"
              </button>
              <button
                className={`option-button ${selectedScenario === 'B' ? 'selected' : ''}`}
                onClick={() => setSelectedScenario('B')}
              >
                🎭 \"A conversation discovering the mysterious woman behind the curtain—the real 'you' beyond YouTube.\"
              </button>
              <button
                className={`option-button ${selectedScenario === 'C' ? 'selected' : ''}`}
                onClick={() => setSelectedScenario('C')}
              >
                🍷 \"An unscripted moment where two souls drop all titles and genuinely connect with pure, authentic chemistry.\"
              </button>
            </div>

            {selectedScenario && (
              <div className="result-reveal">
                <h3 style={{ color: 'var(--neon-blue)', marginBottom: '10px', fontFamily: 'Cinzel, serif' }}>
                  An Excellent Choice...
                </h3>
                <p style={{ margin: 0, lineHeight: '1.6' }}>
                  To start the conversation on this exact frequency, click the button below to reach out to Omer directly via Discord. He will be getting the coffee ready.
                </p>

                <a href={discordLink} target="_blank" rel="noreferrer" className="discord-btn">
                  <svg className="discord-icon-svg" viewBox="0 0 127.14 96.36">
                    <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a74.37,74.37,0,0,0,6.72-10.93,68.6,68.6,0,0,1-10.64-5.12c.91-.67,1.81-1.37,2.65-2.11a75.22,75.22,0,0,0,72.76,0c.85.74,1.75,1.44,2.66,2.11a68.6,68.6,0,0,1-10.64,5.12,74.37,74.37,0,0,0,6.72,10.93,105.73,105.73,0,0,0,31.59-18.83C129.54,48.24,123.63,25.43,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.93,46,53.72,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.17,46,96,53,91,65.69,84.69,65.69Z" />
                  </svg>
                  Send Message to Omer on Discord
                </a>
              </div>
            )}
          </div>
        </section>

        <footer>
          Designed to capture the mind of Aphrodite | 2026
        </footer>
      </div>
    </div>
  )
}