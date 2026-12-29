import assert from 'node:assert/strict';
import test from 'node:test';
import { chromium, firefox, webkit } from 'playwright';

const url = new URL('../puzzle.html', import.meta.url).href;

async function navigate(page, index) {
    const current = await page.evaluate(() => cursor);
    if (current % 2 !== index % 2) await page.keyboard.press(index % 2 ? 'ArrowRight' : 'ArrowLeft');
    if ((current > 1) !== (index > 1)) await page.keyboard.press(index > 1 ? 'ArrowDown' : 'ArrowUp');
}

async function play(page, method) {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url);
    const board = page.locator('#puzzle');
    const status = page.getByRole('status');
    const key = method === 'keyboard';
    if (key) await board.focus();
    const ready = async index => {
        await page.waitForFunction(i => level === i && phase === 'ready', index, { timeout: 5000 });
        assert.match(await status.innerText(), new RegExp('Level ' + (index + 1) + ' of 3'));
    };
    for (let i = 0; i < 3; i++) {
        await ready(i);
        const box = await board.boundingBox();
        assert.ok(box.width <= 350 && box.x >= 0 && box.x + box.width <= page.viewportSize().width);
        const point = n => [
            box.x + 1 + ((n % 2) + 0.5) * (box.width - 2) / 2,
            box.y + 1 + (Math.floor(n / 2) + 0.5) * (box.height - 2) / 2
        ];
        if (key) {
            await page.keyboard.press('Enter');
            await page.keyboard.press('ArrowLeft');
            await page.keyboard.press('ArrowUp');
            assert.match(await status.innerText(), /position 1/);
            await page.keyboard.press('Space');
            assert.match(await status.innerText(), /Holding tile/);
            await page.keyboard.press('Escape');
            assert.match(await status.innerText(), /cancelled/);
        } else {
            await board.click();
            await page.mouse.move(...point(0));
            await page.mouse.down();
            await page.mouse.move(2, 2);
            await page.mouse.up();
            assert.match(await status.innerText(), /cancelled/);
        }
        assert.equal(await page.evaluate(() => isSolved()), false);
        for (let j = 0; j < 3; j++) {
            const move = await page.evaluate(() => {
                const p = pieces.find(tile => tile.xPos !== tile.sx || tile.yPos !== tile.sy);
                return p && [p.xPos / pieceWidth + 2 * p.yPos / pieceHeight, p.sx / pieceWidth + 2 * p.sy / pieceHeight];
            });
            if (!move) break;
            const [from, to] = move;
            if (key) {
                await navigate(page, from);
                await page.keyboard.press('Space');
                await navigate(page, to);
                await page.keyboard.press('Enter');
            } else {
                await page.mouse.move(...point(from));
                await page.mouse.down();
                await page.mouse.move(...point(to), { steps: 3 });
                await page.mouse.up();
            }
        }
        assert.match(await status.innerText(), /solved!/);
    }
    await page.waitForFunction(() => phase === 'finished', null, {timeout: 5000});
    assert.match(await status.innerText(), /All levels solved/);
    if (key) await page.keyboard.press('Space');
    else await board.click();
    await ready(0);
    assert.deepEqual(errors, []);
}

for (const engine of [chromium, firefox, webkit]) {
    test(engine.name(), async t => {
        const browser = await engine.launch();
        t.after(() => browser.close());
        for (const width of [320, 1024]) {
            for (const method of ['keyboard', 'pointer']) {
                await t.test(method + ' at ' + width, async () => {
                    const page = await browser.newPage({viewport: {width, height: 768}});
                    page.setDefaultTimeout(5000);
                    try { await play(page, method); }
                    finally { await page.close(); }
                });
            }
        }
    });
}
