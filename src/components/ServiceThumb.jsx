import a1 from "../assets/img/service-art/01-marketing-strategy.svg";
import a2 from "../assets/img/service-art/02-digital-social-media.svg";
import a3 from "../assets/img/service-art/03-content-copywriting.svg";
import a4 from "../assets/img/service-art/04-campaign-planning.svg";
import a5 from "../assets/img/service-art/05-brand-positioning.svg";
import a6 from "../assets/img/service-art/06-promotional-video.svg";
import a7 from "../assets/img/service-art/07-influencer-partnership.svg";
import a8 from "../assets/img/service-art/08-market-research.svg";
import a9 from "../assets/img/service-art/09-social-performance.svg";

const ART = [a1, a2, a3, a4, a5, a6, a7, a8, a9];

export default function ServiceThumb({ index }) {
  return (
    <span className="svc-thumb">
      <img src={ART[index] || ART[0]} alt="" loading="lazy" width="96" height="96" />
    </span>
  );
}
