import test from 'node:test';
import assert from 'node:assert/strict';
import { createEngine, createPromptFilter } from '../src/engine.js';

test('repeat sends reuse identical text, including empty results, and filter only changed copies', () => {
    const filter = createPromptFilter();
    const engine = createEngine({rules:[{find:'mist'}]});
    let calls = 0;
    const counted = {applyMarkup(...args) { calls++; return engine.applyMarkup(...args); }};
    const live = {mes:'mist'};
    const send = (last = 'mist at dawn') => {
        const list = [live, {mes:'mist'}, {mes:'mist',is_user:true}, {mes:'mist'}, {mes:last}];
        filter.filter(list,[live],counted,{});
        return list.map(m=>m.mes);
    };
    assert.deepEqual(send(), ['mist','','mist','','at dawn']);
    assert.equal(calls,2);
    send();
    assert.equal(calls,2);
    assert.equal(send('mist at dusk').at(-1),'at dusk');
    assert.equal(calls,3);
    filter.clear();
    send();
    assert.equal(calls,5);
});

test('different options and rule engines never return earlier results', () => {
    const filter = createPromptFilter();
    const red = createEngine({rules:[{find:'blue',replace:'red'}]});
    const green = createEngine({rules:[{find:'blue',replace:'green'}]});
    const send = (engine, includeCode, includeUser=true) => {
        const list = [{mes:'`blue` blue', is_user:true}];
        filter.filter(list,[],engine,{includeCode,includeUser});
        return list[0].mes;
    };
    assert.equal(send(red,false),'`blue` red');
    assert.equal(send(red,true),'`red` red');
    assert.equal(send(green,true),'`green` green');
    assert.equal(send(green,true,false),'`blue` blue');
});
