import loginReducer from './login';
import theme from './theme';
import user from './user';
import countries from './countries';

export default {
  theme: theme,
  loggedInUser: user,
  countries: countries,
  loginReducer: loginReducer,
};
