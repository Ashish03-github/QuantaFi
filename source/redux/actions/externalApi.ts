import {createAction} from '@reduxjs/toolkit';

export const externalApiCallBegan = createAction<object>(
  'api/externalApiCallBegan',
);
export const externalApiCallSuccess = createAction<object>(
  'api/externalApiCallSuccess',
);
export const externalApiCallFailed = createAction<object>(
  'api/externalApiCallFailed',
);
