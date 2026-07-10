import './App.css';
import Encabezado from './components/Encabezado';
import TarjetaPerfil from './components/TarjetaPerfil';
import Contador from './components/Contador';
import ListaTareas from './components/ListaTareas';

function App() {
    return (
        <main className="contenedor">
            <Encabezado />

            <div className="grid">
                <TarjetaPerfil
                    nombre="Uriel Eduardo Guzmán Ramírez"
                    carrera="Ingeniería en Sistemas Computacionales"
                    materia="Programación Web"
                />

                <Contador />

                <ListaTareas />
            </div>
        </main>
    );
}

export default App;