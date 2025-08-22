import {
  Component,
  forwardRef,
  input,
  output,
} from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Estado, Municipio, Colonia} from '../../../core/models/ubicacion';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';

type ubicacion = Estado | Municipio | Colonia

@Component({
  selector: 'app-select',
  imports: [MatInputModule, MatSelectModule, MatFormFieldModule, FormsModule],
  templateUrl: './select.html',
  styleUrl: './select.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Select),
      multi: true
    }
  ]
})
export class Select implements ControlValueAccessor {
  datos = input.required<ubicacion[]>();
  textoLabel = input('Seleccione');
  valueField = input('id');
  displayField = input('nombre');
  showDefaultOption = input(true);
  defaultOptionText = input('-- Seleccione --');

  selected = output<number>();
  value: number | null = null;
  disabled = false;
  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  getValue(ubicacion: ubicacion): number {
    if ('idEstado' in ubicacion) return ubicacion.idEstado;
    if ('idMunicipio' in ubicacion) return ubicacion.idMunicipio;
    return ubicacion.idColonia;
  }

  getDisplayText(ubicacion: ubicacion): string {
    return ubicacion.nombre;
  }

  onSelectionChange(value: any): void {
    this.value = value;
    this.onChange(value);
    this.onTouched();
    this.selected.emit(value);
  }
}