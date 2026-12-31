<script lang="ts">
  let { href = 'https://github.com/andrei0x309/show-note/releases' } = $props();
</script>

<a class="releases-button" {href} target="_blank" rel="noopener noreferrer">
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.7-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.09-1.16 3.09-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
  </svg>
  Get Show Note on GitHub
</a>

<style>
  .releases-button {
    display: inline-flex;
    align-items: center;
    gap: .65rem;
    padding: .8rem 1.1rem;
    border: 1px solid var(--sl-color-gray-5);
    border-radius: .65rem;
    color: var(--sl-color-white);
    background: var(--sl-color-gray-6);
    font-weight: 600;
    text-decoration: none;
  }
  .releases-button:hover { border-color: var(--sl-color-accent); }
  .releases-button:focus-visible { outline: 3px solid var(--sl-color-accent); outline-offset: 3px; }
  svg { width: 1.3rem; height: 1.3rem; }
</style>
