import { appRoot } from '@prisma/composer';
import service from './service.mjs';

export default appRoot('project-pomadoro', ({ provision }) => {
  provision(service);
});
