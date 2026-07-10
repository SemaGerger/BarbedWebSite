import Image from "next/image";
import styles from "./About.module.css";

export const metadata = {
  title: "About The Maker | BARBED LEATHER STYLE",
  description:
    "Learn more about the craftsmanship, story, and materials of Thorny Hands Craft. Handmade gothic jewelry and leather goods from Turkey since 2016.",
};

export default function AboutPage() {
  return (
    <main className={styles.aboutPage}>
      <section className={styles.story}>
        <div className={styles.storyText}>
          <h2>About Me</h2>

          <p>
            Ever since I can remember, I’ve added my own details to everything I use —
            my guitar, my clothes, especially my personal jewelry.
          </p>

          <p>
            Over time, this urge to customize turned into a desire to bring a warm,
            handmade touch into other people’s styles as well.
          </p>

          <p>
            I have been crafting jewelry and leather goods in Turkey since 2016.
            Today, my goal is to introduce my designs to the world and share objects
            that feel personal, durable and timeless.
          </p>

          <div className={styles.productLinks}>
            <a
              href="https://www.instagram.com/thornyhandscraft/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtn}
            >
              Instagram
            </a>
            <a
              href="https://www.etsy.com/shop/ThornyHandsCraft"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtn}
            >
              Etsy Store
            </a>
          </div>
        </div>

        <div className={styles.storyImageWrap}>
          <Image
            src="https://r.resimlink.com/dLAunT5CM.png"
            alt="Thorny Hands Craft Workshop"
            fill
            sizes="(max-width: 900px) 100vw, 450px"
            priority
            className={styles.storyImage}
          />
        </div>
      </section>
    </main>
  );
}
