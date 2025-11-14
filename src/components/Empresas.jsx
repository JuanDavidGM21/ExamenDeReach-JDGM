import data from "../assets/empresas.json"
import { useEffect } from "react"
import { Link } from "react-router-dom"

export default Empresas


function Empresas() {
    return (

        <>
            <h1>Acerca de las Empresas relacionadas</h1>
            <ul>
                {data.map((item,index) => (
                    <li key={index}>

                        {item.nombre} {item.ciudad}
                    </li>
                ))}

            </ul>
        </>
    )

}
