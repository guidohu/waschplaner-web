import { describe, expect, it } from 'vitest'
import { FILE_KIND, STEPS, draft, openPlan, planFile, readPlan, resetDraft } from './draft'

describe('plan files', () => {
  it('opens a saved plan again, on the last step', async () => {
    resetDraft()
    draft.houseName = 'Musterweg 1'
    draft.entries = [{ slot_id: 'u-all|3|420', party_id: 'p1', cycle_weeks: 1, week_offset: 0, month_week: 2 }]
    const text = await planFile().blob.text()

    resetDraft()
    expect(draft.houseName).toBe('')
    expect(openPlan(text)).toBe(true)
    expect(draft.houseName).toBe('Musterweg 1')
    expect(draft.entries).toHaveLength(1)
    expect(draft.entries[0].month_week).toBe(2)
    expect(draft.step).toBe(STEPS.indexOf('print'))
    expect(draft.planPending).toBe(false)
  })

  it('names the file after the house', () => {
    resetDraft()
    draft.houseName = 'Haus am See'
    expect(planFile().name).toBe('Haus-am-See.waschplan.json')
  })

  it('rejects what is not a plan, and leaves the current plan alone', () => {
    resetDraft()
    draft.houseName = 'Bleibt'
    for (const text of ['', 'kein JSON', '{}', JSON.stringify({ kind: 'other', version: 1, parties: [], items: [] }), JSON.stringify({ kind: FILE_KIND, version: 99, parties: [], items: [] })]) {
      expect(readPlan(text)).toBeNull()
      expect(openPlan(text)).toBe(false)
    }
    expect(draft.houseName).toBe('Bleibt')
  })
})
