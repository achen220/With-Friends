import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('./app.tsx'),
  route('stepup', './routes/step-up.tsx'),
] satisfies RouteConfig;
