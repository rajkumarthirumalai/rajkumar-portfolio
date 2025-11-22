import { portfolioData } from '@/data/portfolio';
import styles from './Skills.module.css';

export default function Skills() {
    const { skills } = portfolioData;

    return (
        <section id="skills" className="section">
            <div className="container">
                <h2 className="section-title">Skills</h2>
                <div className={styles.grid}>
                    {skills.map((skillGroup) => (
                        <div key={skillGroup.category} className={styles.card}>
                            <h3 className={styles.category}>{skillGroup.category}</h3>
                            <div className={styles.tags}>
                                {skillGroup.items.map((skill) => (
                                    <span key={skill} className={styles.tag}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
