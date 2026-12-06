import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { Gamepad2, ScanLine, Smartphone, Users } from "lucide-react";
import registration from "@/public/images/digital-infrastructure/game-registration.png";
import chapters from "@/public/images/digital-infrastructure/game-chapters.png";
import scan from "@/public/images/digital-infrastructure/scan-identify-dispose.png";
import journey from "@/public/images/digital-infrastructure/application-journey.png";
import summary from "@/public/images/digital-infrastructure/smarter-segregation.png";
import "./digital-infrastructure.css";

export const metadata: Metadata = {
  title: "Digital Infrastructure",
  description:
    "Explore Humus waste segregation games and our proposed computer-vision AI model for waste identification, bin guidance, and practical learning.",
};

const gameUrl = "https://game.hwaem.com/";

function Preview({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return (
    <figure className="digital-preview">
      <a href={src.src} target="_blank" rel="noopener noreferrer" aria-label={`View full-size image: ${caption} (opens in a new tab)`}>
        <Image src={src} alt={alt} sizes="(max-width: 768px) 100vw, 1100px" />
      </a>
      <figcaption>{caption}<span>Open image to view full size</span></figcaption>
    </figure>
  );
}

export default function DigitalInfrastructurePage() {
  return (
    <>
      <section className="subhero digital-hero" aria-labelledby="digital-title">
        <div className="container">
          <div className="micro">DIGITAL INFRASTRUCTURE</div>
          <h1 id="digital-title">Learn to segregate.<br /><em>Make every waste count.</em></h1>
          <p>Online games and AI-assisted learning to help the public and waste collection teams understand waste, choose the right bin, and build better everyday habits.</p>
          <div className="digital-actions">
            <a href={gameUrl} className="button white">Play the web game</a>
            <a href="#ai-model" className="digital-hero-link">Explore our AI model</a>
          </div>
        </div>
      </section>

      <section className="section digital-section" aria-labelledby="digital-learning-title">
        <div className="container">
          <div className="digital-intro">
            <div>
              <div className="micro eyebrow">EVERYDAY TOOLS, LASTING HABITS</div>
              <h2 id="digital-learning-title" className="section-heading">Better segregation starts with <em>understanding.</em></h2>
            </div>
            <div className="digital-copy">
              <p>From social media and online payments to shopping, learning platforms, and games, digital tools are part of everyday life. This widespread adoption offers an opportunity to inform and educate people about good waste segregation practices.</p>
              <p>We propose interactive training and learning that helps people overcome segregation challenges, quickly identify waste, and find the right bin for disposal.</p>
            </div>
          </div>
          <nav className="digital-options" aria-label="Digital initiatives">
            <a href="#online-games" className="digital-option">
              <Gamepad2 size={30} aria-hidden="true" />
              <h3>Games</h3>
              <p>Web-based and mobile-based learning for everyday waste segregation.</p>
              <span>Explore online games</span>
            </a>
            <a href="#ai-model" className="digital-option">
              <ScanLine size={30} aria-hidden="true" />
              <h3>AI model</h3>
              <p>Computer vision, profile-based guidance, a waste directory, recent scan history, and disposal instructions.</p>
              <span>Explore the AI model</span>
            </a>
          </nav>
        </div>
      </section>

      <section id="online-games" className="section digital-section digital-tinted" aria-labelledby="games-title">
        <div className="container">
          <div className="digital-intro">
            <div>
              <div className="micro eyebrow">ONLINE GAMES</div>
              <h2 id="games-title" className="section-heading">Small challenges.<br /><em>Better daily choices.</em></h2>
              <div className="digital-tags"><span><Users size={16} aria-hidden="true" /> Ages 10 and above</span><span><Smartphone size={16} aria-hidden="true" /> Web &amp; phones</span></div>
              <a href={gameUrl} className="button">Play the waste segregation game</a>
            </div>
            <div className="digital-copy">
              <p>Our game is designed for people aged 10 and above, with web and phone-based learning focused on the waste segregation challenges and opportunities encountered in everyday life.</p>
              <p>Sections will offer different levels of complexity and passing marks, tailored to players’ age groups and professions. The programme will capture player details, send notifications, gather feedback, and provide reports to game facilitators.</p>
              <p>Games can be customized for geographical locations, languages, workplaces, and other training needs.</p>
            </div>
          </div>
          <div className="digital-game-previews">
            <Preview src={registration} alt="Game programme registration screen with participant, profession, age, household, and school fields" caption="Join the programme" />
            <Preview src={chapters} alt="Game chapter selection showing Breakfast Sorting, No Waste in Drains, Collection Time, School Courtyard, Blocked Street Drain, and Neighbourhood Challenge" caption="Everyday challenges, chapter by chapter" />
          </div>
        </div>
      </section>

      <section id="ai-model" className="section digital-section" aria-labelledby="ai-title">
        <div className="container">
          <div className="digital-intro">
            <div>
              <div className="micro eyebrow">AI MODEL / COMPUTER VISION</div>
              <h2 id="ai-title" className="section-heading">Scan. Identify.<br /><em>Dispose with confidence.</em></h2>
            </div>
            <div className="digital-copy">
              <p>Sometimes it is difficult to identify a type of waste or decide which bin to use. Our proposed AI model uses computer vision to analyse and interpret visual information, identify waste, and offer guidance in the user’s preferred language.</p>
              <p>Profile-based access will tailor results for the public and collection or segregation staff. A searchable waste directory, recent scan history, and disposal instructions will support everyday decisions.</p>
            </div>
          </div>
          <Preview src={scan} alt="Three AI app concept screens demonstrating scanning a banana peel, identifying it, and recommending a green bin with disposal instructions" caption="AI app concept: scan, identify, and dispose" />
          <div className="digital-benefits">
            <div>
              <h3>Benefits</h3>
              <ul>
                <li>Results tailored to user profiles: collection staff, segregation staff, and the public.</li>
                <li>Identification of waste types and the appropriate colour-coded bin.</li>
                <li>Waste-specific safety instructions, such as keeping an item away from children, wrapping it in paper, or reporting it promptly.</li>
                <li>Information about risks if the recommended measures are not followed.</li>
                <li>A growing municipal solid waste (MSW) database.</li>
                <li>Optional location information, only if the user chooses to share it.</li>
              </ul>
            </div>
            <div>
              <h3>Why an AI model?</h3>
              <ul>
                <li>Make bin colour codes easier to identify.</li>
                <li>Adapt segregation guidance to the requirements of each user profile.</li>
                <li>Help segregation staff and the public identify waste quickly.</li>
                <li>Support future automation of waste segregation at a larger scale.</li>
              </ul>
            </div>
          </div>
          <div className="digital-journey">
            <h3>From the first scan to the right bin</h3>
            <p>The proposed application journey includes profile setup, scanning, identification, bin recommendations, and disposal instructions, with a directory search when an item cannot be identified.</p>
            <Preview src={journey} alt="AI application flow from welcome, registration, login and verification to the dashboard, scanning, identification, recommended bin and disposal instructions; includes a directory browsing path and an unable-to-identify fallback" caption="Proposed application user journey" />
          </div>
          <Preview src={summary} alt="AI app summary showing a newspaper identified as dry waste with a blue-bin recommendation, alongside waste identification, directory, recycling and composting benefits" caption="A smarter way to segregate waste" />
        </div>
      </section>
    </>
  );
}
