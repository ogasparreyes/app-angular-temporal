import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@environments/environment';

@Injectable({ providedIn: 'root' })
export class WorkflowsService {
    private httpClient = inject(HttpClient);

    lanzarProceso(scheduleId: string, cronExpression: string, filePath: string) {
        return this.httpClient.post(
            `${environment.urlWorflowCSV}/automatic`,
            { scheduleId, cronExpression, filePath },
            { responseType: 'text' }
        );
    }

}
