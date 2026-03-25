import Botao from "../botao/Botao"
import { useState } from "react"
import "./style.css"

function Calculadora() {
    const teclas = [
        { texto: 'AC', tipo: 'acao' }, { texto: '+/-', tipo: 'acao' }, { texto: '%', tipo: 'acao' }, { texto: '/', tipo: 'operador' },
        { texto: '7', tipo: 'numero' }, { texto: '8', tipo: 'numero' }, { texto: '9', tipo: 'numero' }, { texto: '*', tipo: 'operador' },
        { texto: '4', tipo: 'numero' }, { texto: '5', tipo: 'numero' }, { texto: '6', tipo: 'numero' }, { texto: '-', tipo: 'operador' },
        { texto: '1', tipo: 'numero' }, { texto: '2', tipo: 'numero' }, { texto: '3', tipo: 'numero' }, { texto: '+', tipo: 'operador' },
        { texto: '0', tipo: 'numero' }, { texto: '.', tipo: 'numero' }, { texto: '=', tipo: 'operador' },
    ];

    const [valorDisplay, setValorDisplay] = useState("0");
    const [numeroAnterior, setNumeroAnterior] = useState(null);
    const [operacao, setOperacao] = useState(null);

    const lidarComClique = (valor) => {
        if (valor === "AC") {
            setValorDisplay("0");
            setNumeroAnterior(null);
            setOperacao(null);
            return;
        }

        if (["+", "-", "*", "/"].includes(valor)) {
            setOperacao(valor);
            setNumeroAnterior(valorDisplay);
            setValorDisplay("0");
            return;
        }

        if (valor === "%") {
            setValorDisplay((atual) => String(parseFloat(atual) / 100));
            return;
        }

        if (valor === "+/-") {
            setValorDisplay((atual) => String(parseFloat(atual) * -1));
            return;
        }

        if (valor === "=") {
            if (!operacao || numeroAnterior === null) return;

            const atual = parseFloat(valorDisplay);
            const anterior = parseFloat(numeroAnterior);
            let resultado = 0;

            if (operacao === "+") resultado = anterior + atual;
            if (operacao === "-") resultado = anterior - atual;
            if (operacao === "*") resultado = anterior * atual;
            if (operacao === "/") resultado = anterior / atual;

            setValorDisplay(String(resultado));
            setNumeroAnterior(null);
            setOperacao(null);
            return;
        }

        setValorDisplay((valorAnterior) => {
            return valorAnterior === "0" ? valor : valorAnterior + valor;
        });
    }

    return (
        <div className="container">
            <div className="display">
                {valorDisplay}
            </div>
            <div className="teclado">
                {teclas.map((item) => (
                    <Botao 
                        key={item.texto} 
                        texto={item.texto} 
                        tipo={item.tipo}
                        onClick={() => lidarComClique(item.texto)}
                    />
                ))}
            </div>
        </div>
    )
}

export default Calculadora