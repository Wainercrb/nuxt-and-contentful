<script setup lang="ts">
import { ref, computed } from 'vue'

interface TreeNodeType {
  idx?: string
  name: string
  children?: TreeNodeType[]
}

interface Props {
  node: TreeNodeType
  level?: number
}

const props = withDefaults(defineProps<Props>(), {
  level: 0,
})

const isOpen = ref(false)

const nodes = computed(() => props.node?.children || [])
const isFile = computed(() => !props.node?.children || props.node.children.length === 0)

const handleToggle = () => {
  isOpen.value = !isOpen.value
}

const iconEmoji = computed(() => (isFile.value ? '📄' : '📁'))
</script>

<template>
  <div :class="['cursor-pointer transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 p-2 rounded', { 'ml-4': level > 0 }]">
    <div @click="handleToggle" class="flex items-center gap-2">
      <Text tag="span" variant="body">
        {{ iconEmoji }} {{ node.name }}
      </Text>
    </div>

    <TreeNode
      v-if="isOpen"
      v-for="child in nodes"
      :key="child.idx"
      :node="child"
      :level="level + 1"
    />
  </div>
</template>
