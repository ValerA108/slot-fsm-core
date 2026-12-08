import { describe, it, expect } from 'vitest';
import { evaluateWin } from './evaluateWin.js';

describe('evaluateWin', () => {
    it('Смесь из трёх (обычный + бонус + триггер)', () => {
        const data = { tickets: [ { win: 5000 },
        { win: 50000, extra: { game: 1 } },
        { win: 50, free: 80 },] };
        const result = evaluateWin(data);
        expect(result.win).toBe(5000);
        expect(result.winWithoutFg).toBe(55000);
        expect(result.freeWin).toBe(50);
    });
    it('пустой массив', () => {
        const data = { tickets: [] };
        const result = evaluateWin(data);
        expect(result.win).toBe(0);
        expect(result.winWithoutFg).toBe(0);
        expect(result.freeWin).toBe(0);
    });
    it('win: 0', () => {
        const data = { tickets: [ { win: 0 }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(0);
        expect(result.winWithoutFg).toBe(0);
        expect(result.freeWin).toBe(0);
    });
    it('Один обычный: { win: 5000 }', () => {
        const data = { tickets: [ { win: 5000 }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(5000);
        expect(result.winWithoutFg).toBe(5000);
        expect(result.freeWin).toBe(0);
    });
    it('Один бонусный: { win: 50000, extra: { game: 1 } }', () => {
        const data = { tickets: [{ win: 50000, extra: { game: 1 } }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(0);
        expect(result.winWithoutFg).toBe(50000);
        expect(result.freeWin).toBe(0);
    });
    it('Один фриспин: { win: 5000, free: 80 }', () => {
        const data = { tickets: [{ win: 5000, free: 80 }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(0);
        expect(result.winWithoutFg).toBe(0);
        expect(result.freeWin).toBe(5000);
    });
    it('Один триггер: { win: 50, free: 80 }', () => {
        const data = { tickets: [{ win: 50, free: 80 }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(0);
        expect(result.winWithoutFg).toBe(0);
        expect(result.freeWin).toBe(50);
    });
    it('Два обычных: { win: 1000 }, { win: 2000 }', () => {
        const data = { tickets: [{ win: 1000 }, { win: 2000 }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(3000);
        expect(result.winWithoutFg).toBe(3000);
        expect(result.freeWin).toBe(0);
    });
    it('Два фриспина: { win: 5000, free: 80 }, { win: 300, free: 80 }', () => {
        const data = { tickets: [{ win: 5000, free: 80 }, { win: 300, free: 80 }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(0);
        expect(result.winWithoutFg).toBe(0);
        expect(result.freeWin).toBe(5300);
    });
    it('Ноль + обычный: { win: 0 }, { win: 5000 }', () => {
        const data = { tickets: [{ win: 0 }, { win: 5000 }] };
        const result = evaluateWin(data);
        expect(result.win).toBe(5000);
        expect(result.winWithoutFg).toBe(5000);
        expect(result.freeWin).toBe(0);
    });
});