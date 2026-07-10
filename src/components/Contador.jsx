import { useState } from "react";

function Contador() {
    const [contador, setContador] = useState(0);

    return (
        <section className="tarjeta">
            <h2>Tareas Hechas</h2>

            <p className="numero">{contador}</p>

            <div className="botones">
                <button onClick={() => setContador(contador + 1)}>
                    Aumentar
                </button>

                <button onClick={() => setContador(0)}>
                    Reiniciar
                </button>
            </div>
        </section>
    );
}

export default Contador;