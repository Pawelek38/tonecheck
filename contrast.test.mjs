import { test } from 'node:test'
import assert from 'node:assert/strict'
import { contrast, luminance, grade } from './contrast.mjs'

test('extremes and shorthand', () => {
  assert.equal(contrast('#FFF', '#000000'), 21)
  assert.equal(contrast('#abc', '#AABBCC'), 1)
  assert.equal(luminance('#f00'), 0.2126)
})
test('order independence', () => {
  assert.equal(contrast('#a34', '#123'), contrast('#123', '#a34'))
})
test('thresholds use unrounded ratios', () => {
  assert.equal(grade('#777', '#fff'), 'Fail')
  assert.equal(grade('#777', '#fff', true), 'AA')
  assert.equal(grade('#767676', '#fff'), 'AA')
  assert.equal(grade('#767676', '#fff', true), 'AAA')
})
test('reject malformed or transparent colors', () => {
  for (const x of ['fff', '#ffee', '#xyz', null, '#ffffff00'])
    assert.throws(() => luminance(x), TypeError)
})
