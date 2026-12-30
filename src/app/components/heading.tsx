import styles from "./heading.module.css";

const Mainheading = () => {
    return (<>
    <div className={styles.eyebrow}>Free online tool</div>
        <h1 className={styles.heading}>Click Speed Test</h1>
        <p className={styles.sub}>How fast can you click? Test your clicks per second.</p>
    </>
        
    )
}

export default Mainheading;