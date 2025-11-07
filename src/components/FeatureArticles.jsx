import "./FeatureArticles.css";
function FeaturedArticles(props) {
    return(
        <div className="article-card">
            <img src= {props.image} className="img" alt=""></img>
            <h2 className="article-name">{props.articlename}</h2>
            <h3 className="article-desc">{props.articledescription}</h3>
            <p className="author">{props.author}</p>
            <p className="rate"><span style={{color: "#BA8E23"}}>&#9733;</span>Rating: {props.rating}</p>
        </div>
    )
}   

export default FeaturedArticles;