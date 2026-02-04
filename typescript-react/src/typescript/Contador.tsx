import { useState } from "react"


export const Contador = () => {
    //hook useState: permite cambiar el estado (valor) de variables,arreglos,objetos,componentes
    const [contador, setContador] = useState<number>(0);

    //una funcion que va atrbajar con el setContador para actualizar el estado del contador
    const cambiarContador = (numero: number): void => {
        //llamar la funcion setcontador para modificar el estado del contador
        setContador(contador + numero);
        //setContador(2)

    }
    /* //una funcion que va atrbajar con el setContador para actualizar el estado del contador
    const cambiarrContador = (numero: number):void => {
        //llamar la funcion setcontador para modificar el estado del contador
        setContador(contador - numero);
        //setContador(2)
        
    } */
    return (
        <div>

            <h3>Contador:<small>{contador}</small></h3>
            <button className="btn btn-primary"
                onClick={() => cambiarContador(1)}>
                +1
            </button>
            &nbsp;
            <button className="btn btn-primary"
                onClick={() => cambiarContador(-1)}>
                -1
            </button>
        </div>
    )
}
