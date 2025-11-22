import { portfolioData } from '@/data/portfolio';
import styles from './Hero.module.css';

export default function Hero() {
    const { personalInfo } = portfolioData;

    return (
        <section className={styles.hero}>
            <div className="container">
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        Hi, I'm <span className={styles.highlight}>{personalInfo.name}</span>
                    </h1>
                    <h2 className={styles.subtitle}>{personalInfo.title}</h2>
                    <p className={styles.tagline}>{personalInfo.tagline}</p>
                    <div className={styles.actions}>
                        <a href="#contact" className="btn btn-primary">Get in Touch</a>
                        <a href="#projects" className="btn btn-outline">View Work</a>
                    </div>
                </div>
            </div>
        </section>
    );
}
