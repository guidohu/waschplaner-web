<script setup>
import BaseCallout from '../../components/BaseCallout.vue'
import BaseIcon from '../../components/BaseIcon.vue'
import BaseColorDot from '../components/BaseColorDot.vue'
import BaseStepper from '../../components/BaseStepper.vue'
import { draft, fillByFloor, fillNumbered, parties, setPartyColor, setPartyCount, setPartyName } from '../draft'
import { usePlanFile } from '../composables/usePlanFile'

// A plan saved as a file (on the last step) can be opened here to edit it again,
// also in another browser or on another device.
const { fileInput, chooseFile, openFile } = usePlanFile()
</script>

<template>
  <section class="setup-step">
    <header class="step-head">
      <h1 tabindex="-1">{{ $t('setup.house.title') }}</h1>
      <p class="lead">{{ $t('setup.house.lead') }}</p>
    </header>

    <div class="card resume-card">
      <span class="resume-icon"><BaseIcon name="upload" :size="20" /></span>
      <div class="resume-text">
        <h2>{{ $t('planner.file.resumeTitle') }}</h2>
        <p class="muted small">{{ $t('planner.file.resumeText') }}</p>
      </div>
      <button type="button" class="btn ghost sm" @click="chooseFile">{{ $t('planner.file.open') }}</button>
      <input ref="fileInput" type="file" accept=".json,application/json" class="sr-only" tabindex="-1" @change="openFile">
    </div>

    <div class="card stack">
      <label class="field">
        <span>{{ $t('setup.house.name') }}</span>
        <input
          v-model="draft.houseName"
          :placeholder="$t('setup.house.namePh')"
          maxlength="120"
          autocomplete="off"
        >
        <span class="hint">{{ $t('setup.house.nameHint') }}</span>
      </label>
    </div>

    <div class="card stack">
      <h2>{{ $t('setup.house.flatsTitle') }}</h2>
      <div class="field">
        <span id="flat-count">{{ $t('setup.house.count') }}</span>
        <BaseStepper
          :model-value="draft.parties.length"
          :label="$t('setup.house.count')"
          :min="1"
          :max="60"
          @update:model-value="setPartyCount"
        />
      </div>

      <div class="field">
        <span>{{ $t('setup.house.names') }}</span>
        <div class="quickfill">
          <span class="muted small">{{ $t('setup.house.quickFill') }}</span>
          <button type="button" class="chip" @click="fillNumbered">{{ $t('setup.house.fillNumbers') }}</button>
          <button type="button" class="chip" @click="fillByFloor(2)">{{ $t('setup.house.fillFloors2') }}</button>
          <button type="button" class="chip" @click="fillByFloor(1)">{{ $t('setup.house.fillFloors1') }}</button>
        </div>
        <div class="name-grid">
          <div v-for="(p, i) in parties" :key="p.id" class="name-input">
            <BaseColorDot
              :model-value="p.color"
              :label="$t('setup.house.colorLabel', { name: p.name })"
              :size="18"
              @update:model-value="setPartyColor(i, $event)"
            />
            <input
              :value="p.name"
              maxlength="60"
              :aria-label="$t('setup.house.flatLabel', { n: i + 1 })"
              :aria-invalid="!p.name"
              @input="setPartyName(i, $event.target.value)"
            >
          </div>
        </div>
        <span class="hint">{{ $t('setup.house.colorHint') }}</span>
      </div>

      <BaseCallout tone="privacy">{{ $t('setup.house.privacyTip') }}</BaseCallout>
    </div>
  </section>
</template>

<style scoped>
.resume-card { display: flex; align-items: center; gap: 0.9rem; }
.resume-icon {
  flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center;
  background: var(--primary-soft); color: var(--primary);
}
.resume-text { flex: 1; min-width: 0; }
.resume-text h2 { font-size: 1.02rem; margin: 0 0 0.15rem; }
.resume-text p { margin: 0; }
@media (max-width: 560px) {
  .resume-card { flex-wrap: wrap; }
  .resume-card .btn { flex-basis: 100%; }
}
.quickfill { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem; margin-bottom: 0.25rem; }
.quickfill .chip { font-size: 0.84rem; min-height: 32px; padding: 0.2rem 0.7rem; }
</style>
