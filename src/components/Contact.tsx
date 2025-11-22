import { portfolioData } from '@/data/portfolio';
import styles from './Contact.module.css';

export default function Contact() {
    const { personalInfo } = portfolioData;

    return (
        <section id="contact" className="section">
            <div className="container">
                <h2 className="section-title">Get in Touch</h2>
                <div className={styles.content}>
                    <div className={styles.info}>
                        <p className={styles.text}>
                            I'm currently open to new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>
                        <div className={styles.links}>
                            <a href={`mailto:${personalInfo.contact.email}`} className={styles.link}>
                                {personalInfo.contact.email}
                            </a>
                            <a href={`tel:${personalInfo.contact.phone}`} className={styles.link}>
                                {personalInfo.contact.phone}
                            </a>
                            <a href={personalInfo.contact.linkedin} target="_blank" rel="noopener noreferrer" className={styles.link}>
                                LinkedIn
                            </a>
                        </div>
                    </div>

                    <form className={styles.form} action={`mailto:${personalInfo.contact.email}`} method="POST" encType="text/plain">
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>Name</label>
                            <input type="text" id="name" name="name" required className={styles.input} />
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="email" className={styles.label}>Email</label>
                            <input type="email" id="email" name="email" required className={styles.input} />
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="message" className={styles.label}>Message</label>
                            <textarea id="message" name="message" rows={5} required className={styles.textarea}></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}
