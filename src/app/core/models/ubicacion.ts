export interface Estado {
    idEstado: number
    nombre: string
}

export interface Municipio {
    idMunicipio: number
    nombre: string
    estado: Estado
}

export interface Colonia {
    idColonia: number
    nombre: string
    codigoPostal: string
    municipio: Municipio
}

export interface Direccion {
    idDireccion: number
    calle: string
    numeroInterior: string
    numeroExterior: string
    colonia: Colonia
}