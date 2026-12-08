<script setup>
// The first step: start a new plan (or go on with the one kept in this browser),
// or open a plan saved as a file on the last step, also from another device.
import { computed, ref } from 'vue'
import BaseChoice from '../components/BaseChoice.vue'
import BaseIcon from '../../components/BaseIcon.vue'
import { STEPS, draft, hasWork } from '../draft'
import { usePlanFile } from '../composables/usePlanFile'
import { t } from '../../i18n'

const { fileInput, chooseFile, openFile } = usePlanFile()
const choice = ref('new') // new | file

const options = computed(() => [
  hasWork()
    ? {
        value: 'new',
        icon: 'edit',
        title: t('planner.start.continueTitle'),
        text: t('planner.start.continueText', { house: draft.houseName.trim() || t('planner.start.unnamed') }),
      }
    : { value: 'new', icon: 'plus-circle', title: t('planner.start.newTitle'), text: t('planner.start.newText') },
  { value: 'file', icon: 'upload', title: t('planner.start.fileTitle'), text: t('planner.start.fileText') },
])

const goOn = () => (draft.step = STEPS.indexOf('house'))
</script>

<template>
  <section class="setup-step">
    <header class="step-head">
      <h1 tabindex="-1">{{ $t('planner.start.title') }}</h1>
      <p class="lead">{{ $t('planner.start.lead') }}</p>
    </header>

    <div class="card stack">
      <BaseChoice v-model="choice" name="start" :label="$t('planner.start.title')" :options="options" :columns="2" />
      <div class="start-actions">
        <button v-if="choice === 'new'" type="button" class="btn" @click="goOn">
          {{ $t('common.next') }} <BaseIcon name="arrow-right" :size="18" />
        </button>
        <button v-else type="button" class="btn" @click="chooseFile">
          <BaseIcon name="upload" :size="18" /> {{ $t('planner.file.open') }}
        </button>
      </div>
      <input ref="fileInput" type="file" accept=".json,application/json" class="sr-only" tabindex="-1" @change="openFile">
    </div>
  </section>
</template>

<style scoped>
.start-actions { display: flex; justify-content: flex-end; }
@media (max-width: 560px) {
  .start-actions .btn { flex: 1; justify-content: center; }
}
</style>
