import "./FeatureTutorial.css";
function FeaturedTutorials(props) {
    return(
        <div className="tutorial-card">
            <img src= {props.image} className="img" alt="" ></img>
            <h2 className="tutor-name">{props.tutorname}</h2>
            <h3 className="tutorial-desc">{props.tutorialdescription}</h3>
            <p className="username">{props.username}</p>
            <p className="rate"><span style={{color: "#BA8E23"}}>&#9733;</span>Rating: {props.rating}</p>
        </div>
    )
}   

export default FeaturedTutorials;