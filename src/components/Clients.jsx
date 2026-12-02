// Logos: any file saved in src/assets/img/clients/ named after the client
// (viveka-hotel.png, vireka-group.png, apss-international.png ...) is picked up automatically.
const FILES = import.meta.glob("../assets/img/clients/*.{png,jpg,jpeg,svg,webp}", { eager: true, import: "default" });

const logoFor = (slug) => {
  const key = Object.keys(FILES).find((k) => new RegExp(`/${slug}\\.[a-z]+$`, "i").test(k));
  return key ? FILES[key] : null;
};

const CLIENTS = [
  {
    meta: "Sri Lanka  ·  2025 – Present",
    name: "Viveka Hotel", slug: "viveka-hotel", mark: "V", bg: "#021d0c",
    role: "Freelance Marketing & Brand Management",
    text: "Brand communication, social media content, promotional campaigns and creative direction.",
    links: [],
  },
  {
    meta: "London, UK  ·  2025 – Present",
    name: "Vireka Group", slug: "vireka-group", mark: "VG",
    role: "Freelance Marketing & Brand Management",
    text: "Digital marketing and brand communication.",
    links: [],
  },
  {
    meta: "Australia  ·  Remote",
    name: "Lawfinity Consultants", slug: "lawfinity", bg: "#ffffff",
    role: "Digital Marketing",
    text: "Digital marketing and social media campaigns, content planning, copywriting, reporting and administrative coordination.",
    links: [
      ["Instagram", "https://www.instagram.com/lawfinity.consultants/"],
      ["Facebook", "https://www.facebook.com/share/1F94P9ZhMJ/"],
    ],
  },
  {
    meta: "Sri Lanka",
    name: "APSS International", slug: "apss-international", mark: "APSS", bg: "#ffffff",
    role: "Marketing Campaign Development",
    text: "Campaigns and promotional content for City & Guilds engineering qualification examination opportunities.",
    links: [["Instagram", "https://www.instagram.com/apss.international/"]],
  },
  {
    meta: "Sri Lanka",
    name: "The Fifth Frame", slug: "the-fifth-frame", mark: "TFF", bg: "#173157",
    role: "Creative & Concept Director",
    text: "Creative direction and concept development for corporate shoots, fashion shoots, brand films and short films.",
    links: [["Instagram", "https://www.instagram.com/thefifthframe.co/"]],
  },
];

export default function Clients() {
  return (
    <div className="clients">
      {CLIENTS.map((c) => {
        const logo = logoFor(c.slug);
        return (
          <article className="client reveal" key={c.name}>
            <div className="client-logo" style={logo && c.bg ? { background: c.bg, borderColor: c.bg } : undefined}>
              {logo ? (
                <img src={logo} alt={`${c.name} logo`} loading="lazy" />
              ) : (
                <span className="client-mark" aria-hidden="true">{c.mark}</span>
              )}
            </div>
            <p className="client-meta">{c.meta}</p>
            <h4>{c.name}</h4>
            <p className="client-role">{c.role}</p>
            <p className="client-text">{c.text}</p>
            {c.links.length > 0 && (
              <p className="client-links">
                {c.links.map(([label, url]) => (
                  <a key={url} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${c.name} on ${label} (opens in a new tab)`}>{label} <span aria-hidden="true">&#8599;</span></a>
                ))}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
}
