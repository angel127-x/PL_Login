import { Auth } from "../../../../../auth/login/models/login"
import { Direccion } from "../../../../models/ubicacion"

export interface Usuario {
    idUsuario: number
    userName: string
    nombre: string
    apellidoPaterno: string
    apellidoMaterno: string
    telefono: string
    sexo: string
    fechaDeNacimiento: string | Date
    imagen: string
    auth: Auth
    direccion: Direccion
}
