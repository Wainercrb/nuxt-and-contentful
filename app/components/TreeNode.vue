
<script lang="ts" setup>

const { node, level = 0 } = defineProps<{
  node: TreeNode,
  level?: number
}>()

const isOpen = ref(false)

const nodes =  computed(() => node?.children || [])
const isFile = computed(() => !node?.children || node.children.length === 0)

const handleToggle = () => {
  isOpen.value = !isOpen.value
}

</script>

<template>
  <div :class="['cursor-pointer', { 'ml-4': level > 0 }]">
    <span @click="handleToggle">{{ isFile ? '📄' : '📁'  }} {{ node.name }}</span>

    <TreeNode
      v-if="isOpen"
      v-for="child in nodes"
      :key="child.idx"
      :node="child"
      :level="level + 1"
    />
  </div>
</template>

<style>

</style>