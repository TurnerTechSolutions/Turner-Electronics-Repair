<script setup>
import TheHeader from './components/TheHeader.vue'
import HeroSection from './components/HeroSection.vue'
import RepairSection from './components/RepairSection.vue'
import CloningSection from './components/CloningSection.vue'
import DiagnosticsSection from './components/DiagnosticsSection.vue'
import KeysSection from './components/KeysSection.vue'
import CodingSection from './components/CodingSection.vue'
import TuningSection from './components/TuningSection.vue'
import ContactSection from './components/ContactSection.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <TheHeader />
  <main id="top">
    <HeroSection />
    <RepairSection id="repair" />
    <CloningSection id="cloning" />
    <DiagnosticsSection id="diagnostics" />
    <KeysSection id="keys" />
    <CodingSection id="coding" />
    <TuningSection id="tuning" />
    <ContactSection id="contact" />
  </main>
  <TheFooter />
</template>
