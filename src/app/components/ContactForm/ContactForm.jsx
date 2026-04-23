'use client'
import styles from './ContactForm.module.css'
import { useState, useEffect } from 'react'

export default function ContactForm({ isOpen, onClose }) {
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
    }

    useEffect(() => {
        if (submitted) {
            const timer = setTimeout(() => {
                onClose(); // Bruker lukkefunksjonen fra Nav
                setTimeout(() => setSubmitted(false), 500);
            }, 4000);
            return () => clearTimeout(timer);
        }
    }, [submitted, onClose]);

    // Hvis isOpen er false, returnerer vi ingenting (skjuler modalen)
    if (!isOpen) return null;

    return (
        <>
            <div className={`${styles.overlay} ${styles.active}`} onClick={() => !submitted && onClose()} />
            
            <div className={`${styles.modal} ${styles.active}`}>
                {!submitted ? (
                    <>
                        <h2 style={{fontSize: '1.2rem', marginBottom: '10px', textAlign: 'center'}}>
                            Venligst skriv dit spørsmål så vender vi tilbage så hurtigt som mulig
                        </h2>
                        <div className={styles.inputContainer}>
                            <label htmlFor='name'>Dit navn</label>
                            <input id='name' type='text' className={styles.input}/>
                        </div>
                        <div className={styles.inputContainer}>
                            <label htmlFor='email'>Din email</label>
                            <input id='email' type='email' className={styles.input}/>
                        </div>
                        <div className={styles.inputContainer}>
                            <label htmlFor='question'>Dit spørgsmål</label>
                            <textarea id='question' rows="4" className={styles.textAreaInput} placeholder="Skriv her..." />
                        </div>
                        <button onClick={handleSubmit} className={styles.signUpBtn}>Send ind</button>
                    </>
                ) : (
                    <div className={styles.successMessage}>
                        <h2 style={{color: '#D43F3F'}}>Tak for din henvendelse!</h2>
                        <p>Vi vender tilbage så hurtigt som muligt.</p>
                        <div className={styles.loaderBar} />
                    </div>
                )}
            </div>
        </>
    )
}