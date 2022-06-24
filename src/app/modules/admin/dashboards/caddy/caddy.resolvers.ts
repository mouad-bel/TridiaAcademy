import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { CaddyService } from 'app/modules/admin/dashboards/caddy/caddy.service';

@Injectable({
    providedIn: 'root'
})
export class CaddyResolver implements Resolve<any>
{
    /**
     * Constructor
     */
    constructor(private _caddyService: CaddyService)
    {
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Resolver
     *
     * @param route
     * @param state
     */
    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<any>
    {
        return this._caddyService.getData();
    }
}
