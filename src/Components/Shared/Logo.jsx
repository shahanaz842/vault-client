import { Link } from "react-router";


const Logo = () => {
    return (
        <Link to='/'>
            <h2 className="text-2xl font-bold">V <span className="text-accent">Λ</span> U L T</h2>
        </Link>
    );
};

export default Logo;