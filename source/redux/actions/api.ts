import {createAction} from '@reduxjs/toolkit';

export const apiCallBegan = createAction<object>('api/beforeCallBegan');
export const apiCallSuccess = createAction<object>('api/beforeCallSuccess');
export const apiCallFailed = createAction<object>('api/beforeCallFailed');
