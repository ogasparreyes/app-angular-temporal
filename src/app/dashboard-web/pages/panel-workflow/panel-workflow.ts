import { Component, inject } from '@angular/core';
import { WorkflowsService } from '../../services/workflows.service';

@Component({
  selector: 'panel-workflow',
  imports: [],
  templateUrl: './panel-workflow.html',
})
export class PanelWorkflow {

  private scheduleService = inject(WorkflowsService);
  enviando = false;
  mensaje = '';
  error = '';

  lanzarProceso(): void {
    this.enviando = true;
    this.mensaje = '';
    this.error = '';

    this.scheduleService
      .lanzarProceso('WORKFLOW-ONE', '*/2 * * * *', '/data/archivos/clientes.csv')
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
