// index.js
const tasks = require('./tasks');
const chalk = require('chalk');
const figlet = require('figlet');

function printBanner() {
  console.log(
    chalk.cyanBright(
      figlet.textSync('Task Manager', { horizontalLayout: 'default' })
    )
  );
}

function printHelp() {
  console.log(chalk.yellowBright(`
${chalk.bold('Cara Pakai:')}
  ${chalk.green('node index.js add "deskripsi tugas"')}   → Tambah tugas baru
  ${chalk.green('node index.js list')}                    → Lihat semua tugas
  ${chalk.green('node index.js done <id>')}               → Tandai tugas selesai
  ${chalk.green('node index.js remove <id>')}             → Hapus tugas
`));
}

async function main() {
  printBanner();
  const [, , cmd, ...args] = process.argv;

  try {
    switch ((cmd || '').toLowerCase()) {
      case 'add': {
        const desc = args.join(' ');
        if (!desc) return console.log(chalk.red('⚠️  Masukkan deskripsi tugas!'));
        const t = await tasks.addTask(desc);
        console.log(chalk.greenBright(`✅ Tugas ditambahkan (ID: ${t.id})`));
        break;
      }

      case 'list': {
        const list = await tasks.listTasks();
        if (list.length === 0)
          return console.log(chalk.gray('📭 Tidak ada tugas.'));
        console.log(chalk.bold('\n📋 Daftar Tugas:\n'));
        list.forEach(t => {
          const status = t.done ? chalk.green('[✔]') : chalk.red('[ ]');
          console.log(`${chalk.cyan(t.id + '.')}`, status, t.description);
        });
        break;
      }

      case 'done': {
        if (!args[0]) return console.log(chalk.red('⚠️  Masukkan ID tugas!'));
        const id = Number(args[0]);
        if (Number.isNaN(id)) return console.log(chalk.red('⚠️  ID harus angka!'));
        await tasks.markDone(id);
        console.log(chalk.green('🎉 Tugas ditandai selesai!'));
        break;
      }

      case 'remove': {
        if (!args[0]) return console.log(chalk.red('⚠️  Masukkan ID tugas!'));
        const id = Number(args[0]);
        if (Number.isNaN(id)) return console.log(chalk.red('⚠️  ID harus angka!'));
        await tasks.removeTask(id);
        console.log(chalk.yellow('🗑️  Tugas dihapus!'));
        break;
      }

      default:
        printHelp();
    }
  } catch (err) {
    console.error(chalk.bgRed.white(' Error: '), err.message);
  }
}

main();
