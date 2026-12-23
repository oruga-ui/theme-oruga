<script setup lang="ts">
import components from "@/components";
import { RouterLink, RouterView } from "vue-router";
import { colorScheme, colorSchemes } from "@/colorScheme";
</script>

<template>
    <div id="app">
        <aside id="nav">
            <RouterLink to="/" class="theme-label">
                <img
                    class="image__oruga"
                    src="https://oruga-ui.com/logo.png"
                    alt="Logo Oruga Default Theme" />
                <b>Oruga Default Theme</b>
            </RouterLink>

            <div class="color-scheme" role="group" aria-label="Color scheme">
                <button
                    v-for="scheme in colorSchemes"
                    :key="scheme"
                    type="button"
                    class="color-scheme__option"
                    :class="{ 'is-active': colorScheme === scheme }"
                    :aria-pressed="colorScheme === scheme"
                    @click="colorScheme = scheme">
                    {{ scheme }}
                </button>
            </div>

            <hr />

            <RouterLink
                v-for="component in components"
                :key="component"
                :to="{ name: component }">
                {{ component }}
            </RouterLink>
        </aside>

        <main class="main">
            <RouterView />
        </main>
    </div>
</template>

<style lang="scss">
@use "./assets/scss/utils/variables";

#app {
    display: flex;
    width: 100%;

    main {
        flex-grow: 1;
        width: 100%;
        height: 100vh;
        padding: 2rem;
        padding-bottom: 6rem;
        padding-left: calc(var(--vp-sidebar-width) + 2rem);

        > section {
            margin: 1rem 0;

            h3 {
                font-size: 1.75rem;
            }

            .buttons > *:not(:last-child) {
                margin-right: 0.5rem;
                margin-bottom: 0.5rem;
            }
        }
    }

    #nav {
        position: fixed;
        left: 0;
        display: flex;
        flex-direction: column;
        height: 100vh;
        min-width: var(--vp-sidebar-width);
        padding: 20px;
        padding-top: 0px;
        overflow-y: scroll;
        background-color: var(--vp-sidebar-bg-color);

        .theme-label {
            font-size: 1.25rem;
            text-align: center;
            padding: 1rem 0;
        }

        hr {
            width: 100%;
            margin-top: 0;
        }

        a {
            font-weight: 500;
            color: var(--vp-c-text-1);
            text-decoration: none;
            padding: 5px;
            font-size: 1rem;

            &.router-link-exact-active {
                color: var(--vp-c-brand-1);
            }
        }
    }
}

.color-scheme {
    display: flex;
    justify-content: center;
    margin-bottom: 0.5rem;

    &__option {
        flex: 1;
        padding: 0.25rem 0.5rem;
        font: inherit;
        font-size: 0.85rem;
        text-transform: capitalize;
        cursor: pointer;
        color: var(--vp-c-text-1);
        background: transparent;
        border: 1px solid var(--vp-c-text-1);

        &:first-child {
            border-radius: 4px 0 0 4px;
        }

        &:last-child {
            border-radius: 0 4px 4px 0;
        }

        &:not(:first-child) {
            border-left-width: 0;
        }

        &.is-active {
            color: var(--vp-c-bg, #fff);
            background: var(--vp-c-text-1);
        }
    }
}

.image__oruga {
    height: 64px;
    display: flex;
    margin: 0 auto;
}

@media (max-width: 576px) {
    #app {
        #nav {
            display: none;
        }
    }
}
</style>
