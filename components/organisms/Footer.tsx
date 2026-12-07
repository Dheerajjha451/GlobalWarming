import { ArrowUpRightIcon } from "@/components/ui/arrow-up-right";
import { Logo } from "@/components/atoms/Logo";
import { TextAnimate } from "@/components/ui/text-animate";
import { FooterShadow } from "@/components/molecules/FooterShadow";

export function Footer() {
  return (
    <>
      <section className="future section-wrap" id="future">
        <div className="future-row">
          <TextAnimate
            text="The future is still ours to shape."
            type="fadeInUp"
            className="future-title"
          />
          <div>
            <p>
              Every fraction of a degree of warming avoided matters. The choices
              we make today can create a more livable tomorrow.
            </p>
            <a
              className="primary-button"
              href="https://www.ipcc.ch/report/ar6/syr/"
              target="_blank"
              rel="noreferrer"
            >
              Explore climate solutions <ArrowUpRightIcon size={16} />
            </a>
          </div>
        </div>
      </section>
      <footer id="sources" className="landscape-footer">
        <div className="footer-landscape">
          <FooterShadow />
          <div className="footer-top">
            <div>
              <Logo />
              <p>
                An invitation to understand our changing planet, and the part we
                all play in its future.
              </p>
            </div>
            <div>
              <span>THE SCIENCE</span>
              <a
                href="https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025"
                target="_blank"
                rel="noreferrer"
              >
                World Meteorological Organization <ArrowUpRightIcon size={14} />
              </a>
              <a
                href="https://gml.noaa.gov/aggi/aggi.html"
                target="_blank"
                rel="noreferrer"
              >
                NOAA Global Monitoring Laboratory <ArrowUpRightIcon size={14} />
              </a>
              <a
                href="https://www.ipcc.ch/report/ar6/syr/"
                target="_blank"
                rel="noreferrer"
              >
                IPCC Sixth Assessment Report <ArrowUpRightIcon size={14} />
              </a>
            </div>
            <div>
              <span>EXPLORE</span>
              <a href="#story">The story</a>
              <a href="#evidence">The evidence</a>
              <a href="#top">Back to the top</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© EARTH IN TIME</span>
            <span>MADE FOR A PLANET WORTH PROTECTING.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
