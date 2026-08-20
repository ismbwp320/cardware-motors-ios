import 'dotenv/config';

export interface Credentials {
  username: string;
  password: string;
}

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable "${name}". ` +
        'Copy .env.example to .env and provide a value.',
    );
  }
  return value;
}

/**
 * Login credentials, sourced from the environment so nothing sensitive is ever
 * committed. Throws a clear error at test-collection time if a value is missing.
 */
export function getCredentials(): Credentials {
  return {
    username: required('TEST_USERNAME'),
    password: required('TEST_PASSWORD'),
  };
}
