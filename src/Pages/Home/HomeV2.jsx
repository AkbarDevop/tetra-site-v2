import React from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../../Layoutes/Navbar/Navbar";
import Footer from "../../Layoutes/Footer/Footer";

import supremImg from "../../Images/polotno/SUPREM.jpg";
import futerImg from "../../Images/polotno/FUTER.jpeg";
import pikeImg from "../../Images/polotno/PIKE.jpeg";
import ribanaImg from "../../Images/polotno/RIBANA.jpg";
import interlokImg from "../../Images/polotno/INTERLOK.jpg";
import dvuxnitkaImg from "../../Images/polotno/DVUXNITKA.jpg";
import jakkardImg from "../../Images/polotno/JAKKARD.png";
import velyurImg from "../../Images/polotno/VELYUR.jpg";
import tryoxnitkaImg from "../../Images/polotno/TRYOXNITKA.jpg";

import "./home-v2.scss";

const TG_URL = "https://t.me/tetrabntextilerobot";

const FABRICS = [
  { img: supremImg,      nameKey: "1productName", textKey: "1productTxt" },
  { img: futerImg,       nameKey: "2productName", textKey: "2productTxt" },
  { img: pikeImg,        nameKey: "3productName", textKey: "3productTxt" },
  { img: ribanaImg,      nameKey: "4productName", textKey: "4productTxt" },
  { img: interlokImg,    nameKey: "5productName", textKey: "5productTxt" },
  { img: dvuxnitkaImg,   nameKey: "6productName", textKey: "6productTxt" },
  { img: jakkardImg,     nameKey: "7productName", textKey: "7productTxt" },
  { img: velyurImg,      nameKey: "8productName", textKey: "8productTxt" },
  { img: tryoxnitkaImg,  nameKey: "9productName", textKey: "9productTxt" },
];

const tgWithPrefill = (fabricName) => {
  const msg = `Здравствуйте! Интересует образец: ${fabricName}. Откуда писать и сроки поставки?`;
  return `${TG_URL}?start=${encodeURIComponent(fabricName)}&text=${encodeURIComponent(msg)}`;
};

const HomeV2 = () => {
  const { t } = useTranslation();

  return (
    <div className="home-v2">
      <Navbar />

      <section className="hero-v2">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${supremImg})` }}
          aria-hidden="true"
        />
        <div className="hero-inner">
          <h1 className="hero-title">{t("heroHeadline")}</h1>
          <p className="hero-sub">{t("heroSub")}</p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={TG_URL} target="_blank" rel="noreferrer">
              {t("ctaPrimary")} <span className="arrow">→</span>
            </a>
            <a className="btn btn-ghost" href="#catalog">{t("ctaSecondary")}</a>
          </div>
          <div className="hero-stats">
            <div><strong>6+</strong><span>{t("firstNmb")}</span></div>
            <div><strong>14+</strong><span>{t("secondNmb")}</span></div>
            <div><strong>180+</strong><span>{t("thirdNmb")}</span></div>
          </div>
        </div>
      </section>

      <section className="catalog-v2" id="catalog">
        <div className="container">
          <h2>{t("catalogHeadline")}</h2>
          <p className="section-sub">{t("catalogSub")}</p>
          <div className="catalog-grid">
            {FABRICS.map((f, i) => {
              const name = t(f.nameKey);
              return (
                <article className="fabric-card" key={i}>
                  <div className="fabric-media">
                    <img src={f.img} alt={name} loading="lazy" />
                  </div>
                  <div className="fabric-body">
                    <h3>{name}</h3>
                    <p>{t(f.textKey)}</p>
                    <a className="btn btn-small" href={tgWithPrefill(name)} target="_blank" rel="noreferrer">
                      {t("requestSample")} →
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="why-v2">
        <div className="container">
          <h2>{t("whyUs")}</h2>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-badge">01</div>
              <h3>{t("why1Title")}</h3>
              <p>{t("why1Text")}</p>
            </div>
            <div className="why-card">
              <div className="why-badge">02</div>
              <h3>{t("why2Title")}</h3>
              <p>{t("why2Text")}</p>
            </div>
            <div className="why-card">
              <div className="why-badge">03</div>
              <h3>{t("why3Title")}</h3>
              <p>{t("why3Text")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container">
          <h2>{t("finalCta")}</h2>
          <p>{t("finalCtaSub")}</p>
          <a className="btn btn-primary btn-large" href={TG_URL} target="_blank" rel="noreferrer">
            {t("ctaPrimary")} <span className="arrow">→</span>
          </a>
        </div>
      </section>

      <Footer />

      <a className="tg-float" href={TG_URL} target="_blank" rel="noreferrer" aria-label="Telegram">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M9.04 15.56l-.37 5.2c.53 0 .76-.23 1.03-.5l2.48-2.37 5.14 3.76c.94.52 1.61.25 1.86-.87l3.37-15.78h.01c.3-1.4-.5-1.95-1.42-1.61L1.6 9.64C.23 10.18.25 10.97 1.37 11.3l5.22 1.63 12.12-7.64c.57-.37 1.09-.17.66.2" />
        </svg>
      </a>
    </div>
  );
};

export default HomeV2;
