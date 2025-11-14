import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import "leaflet/dist/leaflet.css"
import empresas from "../assets/empresas.json"


export default function Mapa() {
  const style = {
    height: "500px"
  }
  const position = [40.4074, -3.6885]

  return (
    <>
      <h1>Mapa de las Empresas</h1>

      <div>
        <MapContainer style={style} center={position} zoom={9} scrollWheelZoom={false}>
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright"> OpenStreetMap </a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {empresas.map((item, index) => (
            <Marker key={index} position={[item.lat,item.lng]}></Marker>
          ))}

          
        </MapContainer>
      </div>

    </>

  )

}


