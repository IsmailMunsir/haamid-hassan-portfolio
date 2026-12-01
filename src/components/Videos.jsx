import blueStarTshirt from "../assets/img/work/blue-star-tshirt.jpg";
import blueStar50 from "../assets/img/work/blue-star-50th.jpg";
import dhanika from "../assets/img/work/dhanika-perera.jpg";
import umair from "../assets/img/work/umair-latheef.jpg";
import dailyFt from "../assets/img/work/daily-ft.jpg";
import atPeace from "../assets/img/work/at-peace.jpg";
import address from "../assets/img/work/address-clothing.jpg";
import ruth from "../assets/img/work/ruth-fitness.jpg";
import misterFitness from "../assets/img/work/mister-fitness.jpg";
import studio from "../assets/img/work/studio-shoot.jpg";
import thanuj from "../assets/img/work/thanuj.jpg";

const INSTAGRAM = "https://www.instagram.com/haamidhassan.official";

const VIDEOS = [
  { title: "Blue Star Official T-Shirt Reveal", type: "Brand video", img: blueStarTshirt, url: "https://www.instagram.com/reel/DP81-75E9MI/" },
  { title: "Blue Star Football Club, Kalutara", type: "50th anniversary celebration video", img: blueStar50, url: "https://www.instagram.com/reel/DbbMnjAuInH/" },
  { title: "Dhanika Perera's Corporate Shoot", type: "Corporate shoot", img: dhanika, url: "https://www.instagram.com/reel/DeqFUqazXVo/" },
  { title: "Umair Latheef's Fashion Shoot", type: "Fashion shoot with the Indian actor", img: umair, url: "https://www.instagram.com/reel/Ddd2pJHSJ9y/" },
  { title: "Daily FT CEO Nisthar Cassim", type: "Corporate shoot", img: dailyFt, url: "https://www.instagram.com/reel/DZkaK92FNfY/" },
  { title: "At Peace", type: "Short film", img: atPeace, url: "https://www.instagram.com/reel/DWv8ssujNi6/" },
  { title: "Address Clothing", type: "Brand campaign: The Essentials", img: address, url: "https://www.instagram.com/reel/DSmpskPE3OW/" },
  { title: "Ruth Fitness Gym Shoot", type: "Fitness brand shoot", img: ruth, url: "https://www.instagram.com/reel/DSXBRwpiJ1H/" },
  { title: "Mister Fitness 2025 Story", type: "The journey to Mister Fitness", img: misterFitness, url: "https://www.instagram.com/reel/DPRPv0xCMg1/" },
  { title: "The Fifth Frame Studio Shoot", type: "Studio shoot", img: studio, url: "https://www.instagram.com/reel/DSPBl9HiFPF/" },
  { title: "Jailer 2 Gym Remake", type: "Gym remake", img: null, url: "https://www.instagram.com/reel/DfhcZFQy71P/" },
  { title: "Thanuj Goonawardena Corporate Shoot", type: "Actor corporate shoot", img: thanuj, url: "https://www.instagram.com/reel/Dcr4j1ZSV7c/" },
];

export default function Videos() {
  return (
    <section className="section section-ink videos" id="videos">
      <div className="wrap">
        <div className="section-head">
          <p className="kicker reveal">Video Work</p>
          <h2 className="reveal">Films, Reels <em>&amp; Shoots.</em></h2>
          <p className="section-intro reveal">A selection of brand films, corporate shoots, short films and reels I have created, directed or taken part in. Select any card to watch it on Instagram.</p>
        </div>

        <ul className="vgrid">
          {VIDEOS.map((v) => (
            <li className="reveal" key={v.url}>
              <a className="vcard" href={v.url} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${v.title} on Instagram (opens in a new tab)`}>
                <span className="vthumb">
                  {v.img ? (
                    <img src={v.img} alt="" loading="lazy" width="900" height="506" />
                  ) : (
                    <span className="vph" aria-hidden="true">The Fifth Frame</span>
                  )}
                  <span className="vplay" aria-hidden="true"></span>
                </span>
                <span className="vmeta">
                  <span className="vtype">{v.type}</span>
                  <span className="vtitle">{v.title}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <p className="vmore reveal">
          <a className="btn" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">See more on Instagram</a>
        </p>
      </div>
    </section>
  );
}
