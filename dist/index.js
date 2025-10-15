import 'dotenv/config';
import { startBot } from './core/bot.js';
async function main() {
    await startBot();
}
main().catch((err) => {
    console.error(err);
    process.exit(1);
});
//# sourceMappingURL=index.js.map