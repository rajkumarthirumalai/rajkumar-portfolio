import { portfolioData } from '@/data/portfolio';
import styles from './Experience.module.css';

export default function Experience() {
    const { experience } = portfolioData;

    return (
        <section id="experience" className="section">
            <div className="container">
                <h2 className="section-title">Experience</h2>
                <div className={styles.timeline}>
                    {experience.map((job, index) => (
                        <div key={index} className={styles.item}>
                            <div className={styles.marker}></div>
                            <div className={styles.content}>
                                <div className={styles.header}>
                                    <h3 className={styles.role}>{job.role}</h3>
                                    <span className={styles.period}>{job.period}</span>
                                </div>
                                <h4 className={styles.company}>{job.company}</h4>
                                <ul className={styles.description}>
                                    {job.description.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
