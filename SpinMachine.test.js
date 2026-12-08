import { describe, it, expect, beforeEach } from 'vitest';
import { SpinMachine } from './SpinMachine.js';

describe('SpinMachine', () => {
        let machine;
    beforeEach(() => {
        machine = new SpinMachine();
        machine.transition('READY');   // → IDLE
    });
    it('нажатие SPIN из IDLE переводит в SPINNING', () => {


        // ДЕЙСТВИЕ
        const RESULT = machine.transition('SPIN');

        // ОЖИДАЮ
        expect(machine.current).toBe('SPINNING');
        expect(RESULT).toBe(true);
    });
    it('нажатие STOP из IDLE метод вернул false', () => {


        // ДЕЙСТВИЕ
        const result = machine.transition('STOP');

        // ОЖИДАЮ
        expect(machine.current).toBe('IDLE');
        expect(result).toBe(false);
    });
    it('нажатие STOP из SPINNING переводит в STOPPING', () => {

        machine.transition('SPIN');

        // ДЕЙСТВИЕ
        const result = machine.transition('STOP');

        // ОЖИДАЮ
        expect(machine.current).toBe('STOPPING');
        expect(result).toBe(true);
    });
    it('REELS_STOPPED из SPINNING переводит в EVALUATING', () => {

        machine.transition('SPIN');

        // ДЕЙСТВИЕ
        const result = machine.transition('REELS_STOPPED');

        // ОЖИДАЮ
        expect(machine.current).toBe('EVALUATING');
        expect(result).toBe(true);
    });
    it('REELS_STOPPED из STOPPING переводит в EVALUATING', () => {

        machine.transition('SPIN');
        machine.transition('STOP');

        // ДЕЙСТВИЕ
        const result = machine.transition('REELS_STOPPED');

        // ОЖИДАЮ
        expect(machine.current).toBe('EVALUATING');
        expect(result).toBe(true);
    });
    it('EVALUATING + EVAL_DONE → IDLE', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');

        // ДЕЙСТВИЕ
        const result = machine.transition('EVAL_DONE');

        // ОЖИДАЮ
        expect(machine.current).toBe('IDLE');
        expect(result).toBe(true);
    });
    it('Невалидный переход из другого состояния (не из IDLE', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');

        // ДЕЙСТВИЕ
        const result = machine.transition('SPIN');

        // ОЖИДАЮ
        expect(machine.current).toBe('EVALUATING');
        expect(result).toBe(false);
    });
    it('Полный цикл без STOP', () => {


        const test1 = machine.transition('SPIN');
        expect(machine.current).toBe('SPINNING');
        expect(test1).toBe(true);

        const test2 = machine.transition('REELS_STOPPED');
        expect(machine.current).toBe('EVALUATING');
        expect(test2).toBe(true);

        const test3 = machine.transition('EVAL_DONE');
        expect(machine.current).toBe('IDLE');
        expect(test3).toBe(true);
    });
    it('Полный цикл со STOP', () => {


        const test1 = machine.transition('SPIN');
        expect(machine.current).toBe('SPINNING');
        expect(test1).toBe(true);

        const testStop = machine.transition('STOP');
        expect(machine.current).toBe('STOPPING');
        expect(testStop).toBe(true);

        const test2 = machine.transition('REELS_STOPPED');
        expect(machine.current).toBe('EVALUATING');
        expect(test2).toBe(true);

        const test3 = machine.transition('EVAL_DONE');
        expect(machine.current).toBe('IDLE');
        expect(test3).toBe(true);
    });
    it('BONUS_TRIGGERED → BONUS_PENDING', () => {
        // const machine = new SpinMachine();
        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');

        // ДЕЙСТВИЕ
        const result = machine.transition('BONUS_TRIGGERED');

        // ОЖИДАЮ
        expect(machine.current).toBe('BONUS_PENDING');
        expect(result).toBe(true);
    });
    it('FREE_TRIGGERED → FREE_SPINS_INTRO', () => {
        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');

        // ДЕЙСТВИЕ
        const result = machine.transition('FREE_TRIGGERED');

        // ОЖИДАЮ
        expect(machine.current).toBe('FREE_SPINS_INTRO');
        expect(result).toBe(true);
    });
    it('PLAY_CLICKED → FREE_SPINS_SPINNING', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('FREE_TRIGGERED');

        // ДЕЙСТВИЕ
        const result = machine.transition('PLAY_CLICKED');

        // ОЖИДАЮ
        expect(machine.current).toBe('FREE_SPINS_SPINNING');
        expect(result).toBe(true);
    });
    it('FREE_REELS_STOPPED → FREE_SPINS_EVALUATING', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('FREE_TRIGGERED');
        machine.transition('PLAY_CLICKED');

        // ДЕЙСТВИЕ
        const result = machine.transition('REELS_STOPPED');

        // ОЖИДАЮ
        expect(machine.current).toBe('FREE_SPINS_EVALUATING');
        expect(result).toBe(true);
    });
    it('FREE_SPIN_NEXT → FREE_SPINS_SPINNING', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('FREE_TRIGGERED');
        machine.transition('PLAY_CLICKED');
        machine.transition('REELS_STOPPED');

        // ДЕЙСТВИЕ
        const result = machine.transition('FREE_SPIN_NEXT');

        // ОЖИДАЮ
        expect(machine.current).toBe('FREE_SPINS_SPINNING');
        expect(result).toBe(true);
    });
    it('FREE_SPINS_DONE → FREE_SPINS_OUTRO', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('FREE_TRIGGERED');
        machine.transition('PLAY_CLICKED');
        machine.transition('REELS_STOPPED');

        // ДЕЙСТВИЕ
        const result = machine.transition('FREE_SPINS_DONE');

        // ОЖИДАЮ
        expect(machine.current).toBe('FREE_SPINS_OUTRO');
        expect(result).toBe(true);
    });
    it('FREE_OUTRO_DONE → IDLE', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('FREE_TRIGGERED');
        machine.transition('PLAY_CLICKED');
        machine.transition('REELS_STOPPED');
        machine.transition('FREE_SPINS_DONE');

        // ДЕЙСТВИЕ
        const result = machine.transition('OUTRO_DONE');

        // ОЖИДАЮ
        expect(machine.current).toBe('IDLE');
        expect(result).toBe(true);
    });
    it('BONUS_STARTED → BONUS_PLAYING', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('BONUS_TRIGGERED');

        // ДЕЙСТВИЕ
        const result = machine.transition('BONUS_STARTED');

        // ОЖИДАЮ
        expect(machine.current).toBe('BONUS_PLAYING');
        expect(result).toBe(true);
    });
    it('BONUS_PLAYING → BONUS_OUTRO', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('BONUS_TRIGGERED');
        machine.transition('BONUS_STARTED');

        // ДЕЙСТВИЕ
        const result = machine.transition('ALL_SHOTS_DONE');

        // ОЖИДАЮ
        expect(machine.current).toBe('BONUS_OUTRO');
        expect(result).toBe(true);
    });
    it('BONUS_OUTRO_DONE → IDLE', () => {

        machine.transition('SPIN');
        machine.transition('STOP');
        machine.transition('REELS_STOPPED');
        machine.transition('BONUS_TRIGGERED');
        machine.transition('BONUS_STARTED');
        machine.transition('ALL_SHOTS_DONE');

        // ДЕЙСТВИЕ
        const result = machine.transition('OUTRO_DONE');

        // ОЖИДАЮ
        expect(machine.current).toBe('IDLE');
        expect(result).toBe(true);
    });
});

describe('SpinMachine — INIT / RESUME', () => {
    // БЕЗ beforeEach — каждый тест создаёт свою машину в INIT
    it('INIT → READY → IDLE', () => {
        const machine = new SpinMachine();
        expect(machine.current).toBe('INIT');   // ← проверка, что старт INIT
        const result = machine.transition('READY');
        expect(machine.current).toBe('IDLE');
        expect(result).toBe(true);
    });

    it('INIT → RESUME_FREE → FREE_SPINS_INTRO', () => {
        const machine = new SpinMachine();
        const result = machine.transition('RESUME_FREE');
        expect(machine.current).toBe('FREE_SPINS_INTRO');
        expect(result).toBe(true);
    });

    it('INIT → RESUME_BONUS → BONUS_PENDING', () => {
        const machine = new SpinMachine();
        const result = machine.transition('RESUME_BONUS');
        expect(machine.current).toBe('BONUS_PENDING');
        expect(result).toBe(true);
    });

    it('INIT → SPIN — невалидный (нельзя спин без READY)', () => {
        const machine = new SpinMachine();
        const result = machine.transition('SPIN');
        expect(machine.current).toBe('INIT');   // не изменилось
        expect(result).toBe(false);
    });
});