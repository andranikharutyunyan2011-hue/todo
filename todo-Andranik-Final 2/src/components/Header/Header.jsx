import styles from "./Header.module.css";

function Header() {
    return (
        <>
            <h1 className={styles.header}>TODO</h1>
            <h2>{name}</h2>
        </>
    )
}

export default Header;