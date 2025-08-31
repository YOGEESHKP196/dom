import { Link } from "react-router-dom";

const Homepage = ()=>{
    return(
        <>
        <h1>Homepage</h1>
       <Link to={'/about'}>Go to Aboutpage</Link>
        </>
    )
};
export default Homepage; 