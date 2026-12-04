import { Component,inject } from '@angular/core';
import { WorkflowsService } from '../../services/workflows.service';


@Component({
  selector: 'panel-schedules',
  imports: [],
  templateUrl: './panel-schedules.html',
})
export default class PanelSchedules {
  
  private scheduleService = inject(WorkflowsService);
  enviando = false;
  mensaje = '';
  error = '';

  lanzarProceso(): void {
    this.enviando = true;
    this.mensaje = '';
    this.error = '';

    this.scheduleService
      .lanzarProceso('*/2 * * * *')
      .subscribe({
        next: (msg) => {
          this.mensaje = msg;
          this.enviando = false;
        },
        error: (err) => {
          this.error = 'Error al encolar el proceso';
          console.error(err);
          this.enviando = false;
        }
      });
  }

}
