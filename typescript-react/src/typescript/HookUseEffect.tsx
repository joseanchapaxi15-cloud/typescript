
import { useEffect, useState } from "react"

export const HookUseEffect = () => {
    //hook useState : permite cmabair el valor de uan variable o un objeto
    const [valor, setValor] = useState<boolean>(false);

    //una funcion que trabaje con el setValor para cmabair el estdo 
    const cambiarValor = (): void => {
        setValor(!valor);
    }

    useEffect(() => {
        //codigo a ejecutar en segundo plano 
        console.log("Desde el useEffect");
    }, [valor])//[] corchetes vaciaos no tiene dependecias solo se ejucatar cuando se monta el dependiente 
    // podemos elimninar los corchetes para que se ejecute el hook cada vez que el componente sufre un cambio 


    return (
        <div>

            <h3>Hook - UseEffect</h3>
            <button onClick={cambiarValor}>Cambiar</button>
        </div>
    )
}
