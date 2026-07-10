function TarjetaPerfil({ nombre, carrera, materia }) {
    return (
        <section className="tarjeta">
            <h2>Perfil del estudiante</h2>
            <p><strong>Nombre:</strong> {nombre}</p>
            <p><strong>Carrera:</strong> {carrera}</p>
            <p><strong>Materia:</strong> {materia}</p>
        </section>
    );
}

export default TarjetaPerfil;