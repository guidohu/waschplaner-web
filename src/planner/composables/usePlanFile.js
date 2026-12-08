// Saving the plan to a file and opening a saved one: on the first step (to edit a
// plan saved earlier, also on another device) and on the last. Nothing leaves the browser.
import { ref } from 'vue'
import { hasWork, openPlan, planFile, readPlan } from '../draft'
import { askConfirm } from './useConfirm'
import { toast } from '../toast'
import { t } from '../../i18n'

export function usePlanFile() {
  // Bind to a hidden <input type="file" accept=".json,application/json"> with @change="openFile".
  const fileInput = ref(null)

  function saveFile() {
    const { blob, name } = planFile()
    const url = URL.createObjectURL(blob)
    const a = Object.assign(document.createElement('a'), { href: url, download: name })
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const chooseFile = () => fileInput.value?.click()

  async function openFile(e) {
    const file = e.target.files?.[0]
    e.target.value = '' // the same file can be chosen again
    if (!file) return
    const plan = readPlan(await file.text())
    if (!plan) {
      toast(t('planner.file.invalid'), 'error', 5000)
      return
    }
    if (hasWork()) {
      const ok = await askConfirm({
        title: t('planner.file.replaceTitle'),
        text: t('planner.file.replaceText'),
        confirmLabel: t('planner.file.replaceOk'),
      })
      if (!ok) return
    }
    openPlan(plan)
    toast(t('planner.file.opened'))
  }

  return { fileInput, saveFile, chooseFile, openFile }
}
