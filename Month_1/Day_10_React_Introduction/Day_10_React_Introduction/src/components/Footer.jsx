
function Footer({ year, message }) {
    return (
        <footer className="footer">
            <p>{message}</p>
            <p>Copyright © {year}</p>
        </footer>
    );
}

export default Footer;
