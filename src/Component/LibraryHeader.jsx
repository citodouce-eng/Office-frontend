import { Link } from 'react-router'

function LibraryHeader() {
    return (
        <nav>
            <Link to="/main" style={{ paddingRight: "10px" }}>DASHBOARD</Link>
            <Link to="/" style={{ paddingRight: "10px" }}>LOGIN</Link>
            <Link to="/office" style={{ paddingRight: "10px" }}>Offices</Link>
            <Link to="/office-list">Office list</Link>
        </nav>
    )
}

export default LibraryHeader;