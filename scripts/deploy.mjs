import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const REPO = 'https://github.com/ElkinAndrey/MoneyTrackBuild.git';
const SOURCE_REPO = 'https://github.com/ElkinAndrey/MoneyTrack';
const SITE = 'https://elkinandrey.github.io/MoneyTrackBuild/';
const BRANCH = 'main';
const DIR = 'build-repo';

function run(command, args) {
  return execFileSync(command, args, { encoding: 'utf8' }).trim();
}

function runVisible(command, args) {
  const result = spawnSync(command, args, { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (run('git', ['status', '--porcelain'])) {
  console.error(
    'Есть незакоммиченные изменения. Сначала закоммитьте их: сборка должна соответствовать коммиту.',
  );
  process.exit(1);
}
const commit = run('git', ['rev-parse', '--short', 'HEAD']);

if (!existsSync(join(DIR, '.git'))) {
  runVisible('git', ['clone', REPO, DIR]);
  // Иначе git при извлечении заменит переводы строк в файлах сборки
  run('git', ['-C', DIR, 'config', 'core.autocrlf', 'false']);
}
run('git', ['-C', DIR, 'switch', '-C', BRANCH]);

for (const name of readdirSync(DIR)) {
  if (name === '.git') continue;
  rmSync(join(DIR, name), { recursive: true, force: true });
}
cpSync('dist', DIR, { recursive: true });

const date = new Date().toLocaleDateString('ru-RU');
writeFileSync(
  join(DIR, 'README.md'),
  `# MoneyTrack — сборка

Готовая сборка приложения. Исходный код и описание — в [основном репозитории](${SOURCE_REPO}).

- Приложение: ${SITE}
- Собрано из коммита [${commit}](${SOURCE_REPO}/commit/${commit}) от ${date} и опубликовано командой \`npm run deploy\`.
`,
);

run('git', ['-C', DIR, 'add', '-A']);
if (run('git', ['-C', DIR, 'status', '--porcelain'])) {
  run('git', ['-C', DIR, 'commit', '-m', `Сборка ${commit} от ${date}`]);
  runVisible('git', ['-C', DIR, 'push', '--set-upstream', 'origin', BRANCH]);
  console.log(`Сборка ${commit} опубликована: ${SITE}`);
} else {
  console.log('Сборка не изменилась, публикация не нужна.');
}
