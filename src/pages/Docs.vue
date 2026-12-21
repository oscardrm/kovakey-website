<script setup lang="ts">
import { provide } from 'vue'
import { useHead } from '@unhead/vue'
import LogoMark from '../components/LogoMark.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { contentKey, contents, type Lang } from '../i18n'
import { docs } from '../i18n/docs'
import { docsICloud } from '../i18n/docs-icloud'

const props = defineProps<{ lang: Lang; page?: 'guide' | 'icloud' }>()
const d = (props.page === 'icloud' ? docsICloud : docs)[props.lang]
const self = d.href ?? (props.lang === 'en' ? '/docs' : '/es/docs')
provide(contentKey, contents[props.lang])

useHead({
  title: d.metaTitle,
  htmlAttrs: { lang: d.lang },
  meta: [{ name: 'description', content: d.metaDescription }],
  link: [
    { rel: 'alternate', hreflang: props.lang === 'en' ? 'en' : 'es', href: self },
    { rel: 'alternate', hreflang: props.lang === 'en' ? 'es' : 'en', href: d.switchTo },
  ],
})
</script>

<template>
  <header class="top">
    <div class="wrap top-row">
      <RouterLink class="brand" :to="d.homeHref" :aria-label="d.back">
        <LogoMark :size="34" />
        <span>KovaKey</span>
      </RouterLink>
      <RouterLink class="lang" :to="d.switchTo">{{ d.switchLabel }}</RouterLink>
    </div>
  </header>
  <main class="wrap doc">
    <div class="intro">
      <p class="eyebrow">{{ d.eyebrow }}</p>
      <h1>{{ d.title }}</h1>
      <p v-if="d.status" class="status">{{ d.status }}</p>
      <p class="lead">{{ d.lead }}</p>
    </div>

    <nav class="toc" :aria-label="d.tocLabel">
      <p class="eyebrow">{{ d.tocLabel }}</p>
      <ol>
        <li v-for="s in d.sections" :key="s.id">
          <a :href="`#${s.id}`">{{ s.title }}</a>
        </li>
      </ol>
    </nav>

    <section v-for="(s, si) in d.sections" :id="s.id" :key="s.id">
      <h2><span class="num">{{ si + 1 }}</span>{{ s.title }}</h2>
      <template v-for="(b, bi) in s.blocks" :key="bi">
        <p v-if="b.kind === 'p'">{{ b.text }}</p>
        <h3 v-else-if="b.kind === 'h3'">{{ b.text }}</h3>
        <ol v-else-if="b.kind === 'steps'" class="steps">
          <li v-for="(item, i) in b.items" :key="i">{{ item }}</li>
        </ol>
        <ul v-else-if="b.kind === 'list'" class="list">
          <li v-for="(item, i) in b.items" :key="i">
            <strong v-if="item.term">{{ item.term }}</strong> {{ item.text }}
          </li>
        </ul>
        <div v-else-if="b.kind === 'note'" class="note">
          <strong>{{ b.title }}</strong> {{ b.text }}
        </div>
        <div v-else-if="b.kind === 'table'" class="table" tabindex="0">
          <table>
            <thead>
              <tr>
                <th v-for="(h, i) in b.head" :key="i" scope="col">{{ h }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(row, ri) in b.rows" :key="ri">
                <th scope="row">{{ row[0] }}</th>
                <td v-for="(cell, ci) in row.slice(1)" :key="ci">{{ cell }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ol v-else-if="b.kind === 'flow'" class="flow">
          <li v-for="(item, i) in b.items" :key="i" :class="{ mid: i === 1 }">
            <strong>{{ item.title }}</strong>
            <span>{{ item.text }}</span>
          </li>
        </ol>
        <div v-else-if="b.kind === 'faq'" class="faq">
          <details v-for="(item, i) in b.items" :key="i">
            <summary>{{ item.q }}</summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
      </template>
    </section>

    <p class="back">
      <RouterLink v-if="d.moreHref" :to="d.moreHref">{{ d.moreLabel }}</RouterLink>
      <RouterLink :to="d.privacyHref">{{ d.privacyLabel }}</RouterLink>
      <RouterLink :to="d.homeHref">{{ d.back }}</RouterLink>
    </p>
  </main>
  <SiteFooter />
</template>

<style scoped>
.top {
  background: var(--ink);
  color: var(--on-dark);
  border-bottom: 1px solid var(--line-dark);
}
.top-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 68px;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.3rem;
  color: inherit;
  text-decoration: none;
}
.lang {
  color: var(--on-dark-soft);
  text-decoration: none;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}
.lang:hover {
  color: var(--on-dark);
}
.doc {
  max-width: calc(46rem + var(--gutter) * 2);
  display: flex;
  flex-direction: column;
  gap: 40px;
  padding-block: clamp(48px, 8vw, 96px);
}
.intro {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.eyebrow {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-soft);
}
.doc h1 {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 6vw, 3.6rem);
  font-variation-settings: 'wdth' 86;
  letter-spacing: -0.03em;
  line-height: 1.05;
  text-wrap: balance;
}
.status {
  align-self: flex-start;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--brass-ink);
  border: 1px solid var(--brass-ink);
  border-radius: 999px;
  padding: 2px 12px;
}
.lead {
  font-size: 1.18rem;
  color: var(--text-soft);
  max-width: 38rem;
}
.toc {
  background: var(--card);
  border: 1px solid var(--line-light);
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.toc ol {
  list-style: decimal;
  padding-left: 1.3em;
  display: grid;
  gap: 4px;
}
.doc a {
  color: var(--brass-ink);
  text-underline-offset: 3px;
}
section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  scroll-margin-top: 24px;
}
section h2 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  line-height: 1.2;
  text-wrap: balance;
  display: flex;
  align-items: baseline;
  gap: 12px;
}
.num {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--brass-ink);
}
section h3 {
  font-family: var(--font-display);
  font-size: 1.15rem;
  margin-top: 8px;
}
.steps {
  list-style: none;
  counter-reset: step;
  display: grid;
  gap: 8px;
}
.steps li {
  counter-increment: step;
  position: relative;
  background: var(--card);
  border: 1px solid var(--line-light);
  border-radius: 12px;
  padding: 12px 16px 12px 56px;
}
.steps li::before {
  content: counter(step);
  position: absolute;
  left: 14px;
  top: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--navy);
  color: var(--brass);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
.list {
  list-style: disc;
  padding-left: 1.2em;
  display: grid;
  gap: 6px;
}
.note {
  background: var(--card);
  border: 1px solid var(--line-light);
  border-radius: 12px;
  padding: 14px 16px;
  color: var(--text-soft);
}
.note strong {
  color: var(--text);
}
.table {
  overflow-x: auto;
  border: 1px solid var(--line-light);
  border-radius: 12px;
  background: var(--card);
}
table {
  border-collapse: collapse;
  width: 100%;
  min-width: 520px;
}
th,
td {
  text-align: left;
  vertical-align: top;
  padding: 10px 14px;
  border-bottom: 1px solid var(--line-light);
}
thead th {
  font-size: 0.85rem;
  color: var(--text-soft);
}
tbody th {
  font-weight: 600;
}
tbody tr:last-child th,
tbody tr:last-child td {
  border-bottom: 0;
}
.flow {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.flow li {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: var(--card);
  border: 1px solid var(--line-light);
  border-radius: 12px;
  padding: 14px;
  font-size: 0.95rem;
  color: var(--text-soft);
}
.flow li strong {
  color: var(--text);
}
.flow li.mid {
  background: var(--navy);
  border-color: var(--navy);
  color: var(--on-dark-soft);
}
.flow li.mid strong {
  color: var(--on-dark);
}
.faq {
  display: grid;
  gap: 8px;
}
details {
  background: var(--card);
  border: 1px solid var(--line-light);
  border-radius: 12px;
  padding: 0 16px;
}
summary {
  cursor: pointer;
  font-weight: 600;
  min-height: 48px;
  display: flex;
  align-items: center;
}
details p {
  padding: 4px 0 14px;
  color: var(--text-soft);
}
.back {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding-top: 16px;
  border-top: 1px solid var(--line-light);
}
@media (max-width: 640px) {
  .flow {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
