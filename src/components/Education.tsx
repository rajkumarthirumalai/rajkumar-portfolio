import { portfolioData } from '@/data/portfolio';
import styles from './Education.module.css';

export default function Education() {
    const { education } = portfolioData;

    return (
        <section className="section">
            <div className="container">
                <h2 className="section-title">Education</h2>
                <div className={styles.list}>
                    {education.map((edu, index) => (
                        <div key={index} className={styles.item}>
                            <div className={styles.header}>
                                <h3 className={styles.institution}>{edu.institution}</h3>
                                <span className={styles.period}>{edu.period}</span>
                            </div>
                            <p className={styles.details}>{edu.details}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
