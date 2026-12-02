import s1 from "../assets/img/services/s1.jpg";
import s2 from "../assets/img/services/s2.jpg";
import s3 from "../assets/img/services/s3.jpg";
import s4 from "../assets/img/services/s4.jpg";
import s5 from "../assets/img/services/s5.jpg";
import s6 from "../assets/img/services/s6.jpg";
import s7 from "../assets/img/services/s7.jpg";
import s8 from "../assets/img/services/s8.jpg";
import s9 from "../assets/img/services/s9.jpg";

const IMGS = [s1, s2, s3, s4, s5, s6, s7, s8, s9];

export default function ServiceImage({ index }) {
  return (
    <span className="svc-img">
      <img src={IMGS[index] || IMGS[0]} alt="" loading="lazy" width="720" height="405" />
    </span>
  );
}
