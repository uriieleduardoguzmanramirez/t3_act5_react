function ListaTareas() {
    const tareas = [
        "Practicar",
        "leer ",
        "investigar metodos",
        "Subir el proyecto"
    ];

    return (
        <section className="tarjeta">
            <h2>Lista de tareas</h2>

            <ul className="lista">
                {tareas.map((tarea, index) => (
                    <li key={index}>{tarea}</li>
                ))}
            </ul>
        </section>
    );
}

export default ListaTareas;