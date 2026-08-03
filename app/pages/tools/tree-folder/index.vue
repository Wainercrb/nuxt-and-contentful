<script lang="ts" setup>
const nodes: TreeNode[] =  [
  {
    idx: 1,
    name: 'Folder 1',
    children: [
      {
        idx: 2,
        name: 'Subfolder 1-1',
        children: [
          { idx: 3, name: 'File 1-1-1' },
          { idx: 4, name: 'File 1-1-2' },
        ],
      },
      {
        idx: 5,
        name: 'Subfolder 1-2',
        children: [
          { idx: 6, name: 'File 1-2-1' },
          { idx: 7, name: 'File 1-2-2' },
        ],
      },
    ],
  }, 
  {
    idx: 8,
    name: 'file 1'
  },
  {
    idx: 9,
    name: 'file 2'
  }
]

</script>

<template>
  <div>
     <TreeNode
      v-for="child in nodes"
      :key="child.idx"
      :node="child"
    />
  </div>
</template>

<style>

</style>