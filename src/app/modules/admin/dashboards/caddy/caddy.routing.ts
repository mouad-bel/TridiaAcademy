import { Route } from '@angular/router';
import { CaddyComponent } from 'app/modules/admin/dashboards/caddy/caddy.component';
import { CaddyResolver } from 'app/modules/admin/dashboards/caddy/caddy.resolvers';

export const caddyRoutes: Route[] = [
    {
        path     : '',
        component: CaddyComponent,
        resolve  : {
            data: CaddyResolver
        }
    }
];
