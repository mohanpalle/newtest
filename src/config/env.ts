import playwrightConfig from '../../playwright.config';
import { readEnv } from './read-env';

export type EnvName = 'dev' | 'qa' | 'stage';

export function getCurrentEnv(): EnvName {
  const env = (process.env.ENV ?? 'qa').toLowerCase();
  if (env === 'dev' || env === 'qa' || env === 'stage') {
    return env;
  }
  throw new Error(`Unsupported ENV "${process.env.ENV}". Use ENV=dev, ENV=qa, or ENV=stage.`);
}

export function getProjectConfig() {
  const env = getCurrentEnv();
  const project = playwrightConfig.projects?.find((item) => item.name === env);
  if (!project?.use) {
    throw new Error(`No Playwright project named "${env}" in playwright.config.ts.`);
  }
  return project;
}

export function getBaseUrl(): string {
  const baseURL = getProjectConfig().use?.baseURL;
  if (!baseURL) {
    throw new Error(`Project "${getCurrentEnv()}" is missing baseURL.`);
  }
  return baseURL;
}

export function getCredentials() {
  return {
    standardUser: readEnv('STANDARD_USER', 'standard_user'),
    lockedOutUser: readEnv('LOCKED_OUT_USER', 'locked_out_user'),
    password: readEnv('PASSWORD', 'secret_sauce'),
  };
}

export function isHeaded(): boolean {
  return process.env.HEADED === 'false';
}
