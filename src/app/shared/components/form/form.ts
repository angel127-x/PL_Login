import {
  Component,
  effect,
  inject,
  input,
  OnInit,
  Signal,
  signal,
} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { UsuarioService } from '../../../core/admin/usuario/usuario/service/usuario.service';
import { Select } from '../select/select';
import { UbicacionService } from '../../../core/services/ubicacion.service';
import { Colonia, Estado, Municipio } from '../../../core/models/ubicacion';
import { toSignal } from '@angular/core/rxjs-interop';
import { Usuario } from '../../../core/admin/usuario/usuario/model/usuario';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule, Select, RouterModule],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form{
  public regresar = input<string>('')
  
  private route = inject(ActivatedRoute);
  private usuarioService = inject(UsuarioService);
  private ubicacionService = inject(UbicacionService);
  private router = inject(Router)

  public estado: Signal<Estado[] | undefined> = toSignal(
    this.ubicacionService.getEstado()
  );
  public municipio = signal<Municipio[]>([]);
  public colonia = signal<Colonia[]>([]);

  estadoSeleccionado = signal<number | null>(null);
  municipioSeleccionado = signal<number | null>(null);
  coloniaSeleccionada = signal<number | null>(null);

  public fb: FormGroup;
  idUsuario: FormControl
  imagen: FormControl;
  userName: FormControl;
  nombre: FormControl;
  apellidoPaterno: FormControl;
  apellidoMaterno: FormControl;
  telefono: FormControl;
  sexo: FormControl;
  fechaDeNacimiento: FormControl;
  correo: FormControl;
  contraseña: FormControl;
  calle: FormControl;
  numeroInterior: FormControl;
  numeroExterior: FormControl;
  rol: FormControl;
  estadoSelect: FormControl;
  municipioSelect: FormControl;
  coloniaSelect: FormControl;

  constructor() {
    const idUsuario = this.route.snapshot.params['idUsuario'];

    const token = localStorage.getItem("authToken")
    if (token == null) {
      if (idUsuario) {
        this.usuarioGetById(idUsuario);
      }
    }

    this.idUsuario = new FormControl(0)
    this.imagen = new FormControl('');
    this.userName = new FormControl('');
    this.nombre = new FormControl('');
    this.apellidoPaterno = new FormControl('');
    this.apellidoMaterno = new FormControl('');
    this.telefono = new FormControl('');
    this.sexo = new FormControl('');
    this.fechaDeNacimiento = new FormControl('');
    this.correo = new FormControl('');
    this.contraseña = new FormControl('');
    this.rol = new FormControl('');
    this.calle = new FormControl('');
    this.numeroInterior = new FormControl('');
    this.numeroExterior = new FormControl('');

    this.estadoSelect = new FormControl(null);
    this.municipioSelect = new FormControl(null);
    this.coloniaSelect = new FormControl(null);

    this.fb = new FormGroup({
      idUsuario: this.idUsuario,
      imagen: this.imagen,
      userName: this.userName,
      nombre: this.nombre,
      apellidoPaterno: this.apellidoPaterno,
      apellidoMaterno: this.apellidoMaterno,
      telefono: this.telefono,
      sexo: this.sexo,
      fechaDeNacimiento: this.fechaDeNacimiento,
      correo: this.correo,
      contraseña: this.contraseña,
      rol: this.rol,
      calle: this.calle,
      numeroExterior: this.numeroExterior,
      numeroInterior: this.numeroInterior,
      colonia: this.coloniaSelect, 
    });

    effect(
      () => {
        const idEstado = this.estadoSeleccionado();
        if (idEstado) {
          // Resetear inmediatamente al cambiar de marca
          this.municipio.set([]);
          this.colonia.set([]);
          this.municipioSeleccionado.set(null);
          this.coloniaSeleccionada.set(null);

          

          this.ubicacionService.getMunicipio(idEstado).subscribe({
            next: (municipio) => {
              this.municipio.set(municipio), console.log(municipio);
            },
            error: (error) => console.error(error),
          });
        } else {
          this.municipio.set([]);
          
        }
      },
      { allowSignalWrites: true }
    );

    effect(
      () => {
        const idMunicipio = this.municipioSeleccionado();
        if (idMunicipio) {
          // Resetear inmediatamente al cambiar de marca

          this.colonia.set([]);
          this.coloniaSeleccionada.set(null);

          

          this.ubicacionService.getColonia(idMunicipio).subscribe({
            next: (colonia) => this.colonia.set(colonia),
            error: (error) => console.error(error),
          });
        } else {
          this.colonia.set([]);
          
        }
      },
      { allowSignalWrites: true }
    );

    effect(
      () => {
        const idColonia = this.coloniaSeleccionada();
        // Actualiza el control del formulario
        this.fb.get('idColonia')?.setValue(idColonia);
      },
      { allowSignalWrites: true }
    );
  }

  submitForm() {
    console.log(this.fb.value);
    const formValue = this.fb.value
    const usuario: Usuario = {
        idUsuario: formValue.idUsuario,
        userName: formValue.userName,
        nombre: formValue.nombre,
        apellidoPaterno: formValue.apellidoPaterno,
        apellidoMaterno: formValue.apellidoMaterno,
        telefono: formValue.telefono,
        sexo: formValue.sexo,
        fechaDeNacimiento: formValue.fechaDeNacimiento,
        imagen: formValue.imagen, // Agregado para cumplir con la interfaz Usuario
        auth: {
          correo: formValue.correo,
          contraseña: formValue.contraseña,
          token: '',
          rol: {
            idRol: 2,
            nombreRol: ''
          }
        },
        direccion: { // Objeto Direccion completo
        idDireccion: formValue.idDireccion || 0, // Valor por defecto si no existe
        calle: formValue.calle,
        numeroInterior: formValue.numeroInterior || '', // Valor por defecto
        numeroExterior: formValue.numeroExterior || '', // Valor por defecto
        colonia: { // Objeto Colonia mínimo
            idColonia: formValue.colonia,
            nombre: '', // Valor por defecto
            codigoPostal: '', // Valor por defecto
            municipio: {
              idMunicipio: 0,
              nombre: '',
              estado: { idEstado: 0, nombre: '' }
            }
        }
    } 
    }

    if(this.fb.value.idUsuario != 0){
      this.usuarioUpdate(usuario)
    }else{
      this.usuarioAdd(usuario)
    }
  }

  usuarioGetById(idUsuario: number) {
    this.usuarioService.usuarioGetById(idUsuario).subscribe({
      next: (usuario) => {
        this.fb.patchValue({
          imagen: usuario.imagen,
          userName: usuario.userName,
          nombre: usuario.nombre,
          apellidoPaterno: usuario.apellidoPaterno,
          apellidoMaterno: usuario.apellidoMaterno,
          telefono: usuario.telefono,
          sexo: usuario.sexo,
          fechaDeNacimiento: usuario.fechaDeNacimiento,
          rol: usuario.auth.rol.nombreRol,
          // colonia: usuario.direccion.colonia.idColonia
        });
      },
    });
  }

  usuarioUpdate(usuario: Usuario) { 
    this.usuarioService.usuarioUpdate(usuario).subscribe({
      next: ressult => console.log(ressult),
      error: error => console.error(error)
    })
  }

  usuarioAdd(usuario: Usuario){
    this.usuarioService.usuarioAdd(usuario).subscribe({
      next: ressult => console.log(ressult),
      error: error => console.error(error)
    })
  }

  // regresar(){
  //   this.router.navigate(['../'])
  // }

  estaLogueado(){
    const token = localStorage.getItem("authToken")

    if(token){
      return true
    }else{
      return false
    }
  }
}
