import { Rol } from "../../../core/models/rol"

export interface Auth {
    correo: string
    contraseña: string
    token: string
    rol: Rol
}
