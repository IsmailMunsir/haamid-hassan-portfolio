import t1 from "../assets/img/thumbs/t1.jpg";
import t2 from "../assets/img/thumbs/t2.jpg";
import t3 from "../assets/img/thumbs/t3.jpg";
import t4 from "../assets/img/thumbs/t4.jpg";
import t5 from "../assets/img/thumbs/t5.jpg";
import t6 from "../assets/img/thumbs/t6.jpg";
import t7 from "../assets/img/thumbs/t7.jpg";
import t8 from "../assets/img/thumbs/t8.jpg";
import t9 from "../assets/img/thumbs/t9.jpg";

const THUMBS = [t1, t2, t3, t4, t5, t6, t7, t8, t9];

export default function ServiceThumb({ index }) {
  return (
    <span className="svc-thumb">
      <img src={THUMBS[index] || THUMBS[0]} alt="" loading="lazy" width="88" height="88" />
    </span>
  );
}
