import { createAction, props } from '@ngrx/store';
import { User } from '../../shared/models/user.model';
import { LoginRequest } from '../../shared/models/auth.model';

export const login = createAction(
  '[Auth] Login',
  props<{ credentials: LoginRequest }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ user: User; token: string }>()
);

export const loginFailure = createAction(
  '[Auth] Login Failure',
  props<{ error: string }>()
);

export const logout = createAction('[Auth] Logout');

export const checkAuth = createAction('[Auth] Check Auth');

export const setUser = createAction(
  '[Auth] Set User',
  props<{ user: User }>()
);