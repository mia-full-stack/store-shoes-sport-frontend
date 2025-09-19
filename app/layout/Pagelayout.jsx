import styles from "./Pagelayout.module.css";

const PageLayout = ({children})=> {
    return <div className={styles.pageLayoutStyle}>{children}</div>
}

export default PageLayout;