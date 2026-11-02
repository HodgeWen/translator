import { describe, expect, test } from 'bun:test'
import { buildBody, renderPrompt } from '../src/lib/api/prompt'
import { encodeBatch } from '../src/lib/batch-protocol'
import type { ProviderConfig } from '../src/types'

// 回归：站点的段落分隔可能完全靠换行（X 的推文正文是 white-space: pre-wrap +
// 字面 \n，没有 <br> / <p>）。编码侧已保证换行能进到请求文本里，这里锁定提示词
// 侧的对应约束 —— 否则模型顺手把多段并成一段，用户看到的仍是糊成一团。

const TEMPLATE = 'Translate to {{targetLang}}.'

function systemPromptOf(body: Record<string, unknown>): string {
  const messages = body.messages as Array<{ role: string; content: string }>
  return messages[0].content
}

describe('renderPrompt 换行保护规则', () => {
  test('无换行时不追加规则（不给单行段落白付 token）', () => {
    const prompt = renderPrompt(TEMPLATE, 'Chinese', false, false)
    expect(prompt).not.toContain('line breaks')
  })

  test('有换行时追加「保留换行」规则', () => {
    const prompt = renderPrompt(TEMPLATE, 'Chinese', false, false, undefined, true)
    expect(prompt).toContain('line breaks')
    expect(prompt).toContain('Never merge separate lines')
  })
})

describe('buildBody 按文本自身决定是否加换行规则', () => {
  const provider = {} as ProviderConfig

  test('单行文本不带规则', () => {
    const body = buildBody('m', 'one line only', 'Chinese', {}, TEMPLATE, false, false, provider)
    expect(systemPromptOf(body)).not.toContain('line breaks')
  })

  test('多行文本带规则', () => {
    const body = buildBody(
      'm',
      'para one\n\npara two',
      'Chinese',
      {},
      TEMPLATE,
      false,
      false,
      provider
    )
    expect(systemPromptOf(body)).toContain('line breaks')
  })

  test('聚合请求：段落都单行时，协议标记的换行不算内容换行', () => {
    const text = encodeBatch([
      { id: 1, text: 'first' },
      { id: 2, text: 'second' }
    ])
    const body = buildBody('m', text, 'Chinese', {}, TEMPLATE, true, false, provider)
    expect(systemPromptOf(body)).not.toContain('line breaks')
  })

  test('聚合请求：任一段含内容换行时带规则', () => {
    const text = encodeBatch([
      { id: 1, text: 'first' },
      { id: 2, text: 'para a\n\npara b' }
    ])
    const body = buildBody('m', text, 'Chinese', {}, TEMPLATE, true, false, provider)
    expect(systemPromptOf(body)).toContain('line breaks')
  })
})
