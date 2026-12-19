// Облікові дані тестових користувачів НЕ зберігаються в коді.
// Локально їх задає файл .env (не потрапляє в git і в образ),
// у конвеєрі - GitHub Secrets, передані як змінні середовища.
export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Змінну середовища ${name} не задано. Локально додайте її до .env, ` +
        'у GitHub Actions - до Settings → Secrets and variables → Actions.',
    );
  }
  return value;
}

export interface Credentials {
  username: string;
  password: string;
}

// Геттери: змінні читаються лише тоді, коли тест справді їх використовує
export const USERS = {
  get standard(): Credentials {
    return { username: requireEnv('SAUCE_USERNAME'), password: requireEnv('SAUCE_PASSWORD') };
  },
  // ЛР10, крок 5: користувач із навмисно неправильними зображеннями товарів
  get problem(): Credentials {
    return { username: requireEnv('SAUCE_PROBLEM_USERNAME'), password: requireEnv('SAUCE_PASSWORD') };
  },
  get locked(): Credentials {
    return { username: requireEnv('SAUCE_LOCKED_USERNAME'), password: requireEnv('SAUCE_PASSWORD') };
  },
};
