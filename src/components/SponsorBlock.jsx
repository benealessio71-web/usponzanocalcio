import React from "react";

const SponsorBlock = () => {
  // Dati degli sponsor divisi in due categorie
  const primarySponsors = [
    {
      id: 1,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/Sponsors/hummel-logo-white_ua6urf.webp",
      websiteUrl: "https://www.hummel.co.uk/",
    },
    {
      id: 2,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/Partners/Starling_Bank_Logo_Horizontal_1_falyt3.png",
      websiteUrl: "https://www.starlingbank.com/",
    },
    {
      id: 3,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/Partners/Draper-tools-white_ulggyt.png",
      websiteUrl: "https://www.drapertools.com/",
    },
    {
      id: 4,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/2023-24/Partnerships/Moonpig/Moonpig_Footer_Logo_v2_zfs6kf.png",
      websiteUrl: "https://www.moonpig.com/uk/",
    },
    {
      id: 5,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/2023-24/Partnerships/Mairon/Mairon_Footer_Logo_tix62s.png",
      websiteUrl: "https://mairon.co.uk/",
    },
    {
      id: 6,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/Sponsors/utilita_mrfq1y.png",
      websiteUrl: "https://utilita.co.uk/",
    },
    // Aggiungi altri sponsor della categoria primaria
  ];

  const secondarySponsors = [
    {
      id: 1,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/Partners/Solent-uni-white_lsy4i7.png",
      websiteUrl: "https://www.solent.ac.uk/",
    },
    {
      id: 2,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/2023-24/Partnerships/Kingfisher_Footer_Logo_ussr4v.png",
      websiteUrl: "https://kingfisherbeer.co.uk/",
    },
    {
      id: 3,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/Sponsors/acronis-logo-white_tbj5wo.webp",
      websiteUrl: "https://www.tmtech.co.uk/it/it-solutions/acronis-by-tmt/",
    },
    {
      id: 4,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/Partners/W12-Peter-Cooper-Motor-Group-Square-Logo-FINAL-28621-White-Small_ax5tvs.png",
      websiteUrl: "https://www.petercoopergroup.co.uk/",
    },
    {
      id: 5,
      imageUrl:
        "https://res.cloudinary.com/southampton//image/upload/f_auto,c_pad,h_144,w_144,q_90/2023-24/Partnerships/8x8/8x8_Footer_Logo_h9fclv.png",
      websiteUrl:
        "https://www.8x8.com/?locale=uk&amp;utm_medium=affiliate&amp;utm_source=other&amp;utm_campaign=701Ht000001YwleIAC",
    },
    // Aggiungi altri sponsor della categoria secondaria
  ];

  // Gestore di evento per il clic sugli sponsor
  const handleSponsorClick = (websiteUrl) => {
    window.open(websiteUrl, "_blank"); // Apri il sito web dello sponsor in una nuova scheda
  };

  return (
    <section className="sponsor-block">
      <div className="container">
        <div className="sponsors-block__sponsors sponsors-block__sponsors--primary">
          <ul className="sponsors-nav">
            {primarySponsors.map((sponsor) => (
              <li className="sponsors-nav__item" key={sponsor.id}>
                <a
                  className="sponsors-nav__link"
                  href={sponsor.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <div className="responsive-image responsive-image--transparent">
                    <div className="responsive-image__preload-ref">
                      <img
                        className="blur-up false lazyloaded"
                        src={sponsor.imageUrl}
                        alt={`Sponsor ${sponsor.id}`}
                        onClick={() => handleSponsorClick(sponsor.websiteUrl)}
                      />
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="sponsors-block__sponsors sponsors-block__sponsors--secondary">
          <ul className="sponsors-nav">
            {secondarySponsors.map((sponsor) => (
              <li className="sponsors-nav__item" key={sponsor.id}>
                <a
                  className="sponsors-nav__link"
                  href={sponsor.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                                    <div className="responsive-image responsive-image--transparent">
                    <div className="responsive-image__preload-ref">

                  <img
                    className="blur-up false lazyloaded"
                    src={sponsor.imageUrl}
                    alt={`Sponsor ${sponsor.id}`}
                    onClick={() => handleSponsorClick(sponsor.websiteUrl)}
                  /></div></div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default SponsorBlock;
