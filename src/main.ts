import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

import { provideHttpClient } from '@angular/common/http';
import { provideHighcharts } from 'highcharts-angular';
import * as Highcharts from 'highcharts';

bootstrapApplication(App, {
  providers: [
    ...appConfig.providers,
    provideHttpClient(),
    provideHighcharts({ highcharts: Highcharts } as any) // <-- match HighchartsConfig
  ]
});
