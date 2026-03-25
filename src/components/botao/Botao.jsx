import "./style.css";

function Botao({tipo, texto, onClick}) {
    return (
        <button
            className={`btn ${tipo}`}
            onClick={onClick}
        >
            {texto}
        </button>
    )
}

export default Botao