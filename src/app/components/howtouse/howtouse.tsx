import styles from "./howtouse.module.css"

const Howtouse = () => {
    return (<>
        <div className={styles.info}>
            <section className={styles.tile}>
                <h2>How to use</h2>
                <p>Choose a duration, click the test area to start, then click as fast as possible until the timer ends.</p>
            </section>
            <section className={styles.tile}>
                <h2>What is CPS?</h2>
                <p>CPS means clicks per second. Your score is your total clicks divided by the test duration.</p>
            </section>
        </div>
    </>)
}

export default Howtouse;