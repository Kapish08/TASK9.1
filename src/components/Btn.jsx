import './Btn.css';


function btn(props) {
    return(
        <div class="btn">
            <button>{props.desc}</button>
        </div>
    )
}

export default btn;