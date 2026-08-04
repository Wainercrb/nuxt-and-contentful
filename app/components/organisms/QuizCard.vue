<script setup lang="ts">
const {
  activeBank,
  currentQuestion,
  currentIndex,
  total,
  selectedIndex,
  isAnswered,
  isCorrect,
  canGoNext,
  canGoPrev,
  selectBank,
  goNext,
  goPrev,
  selectOption,
} = useQuizNavigation()
</script>

<template>
  <div class="bg-white dark:bg-gray-900 rounded-lg shadow-md p-6 max-w-2xl mx-auto">
    <QuizTabSelector :active-bank="activeBank" class="mb-6" @select="selectBank" />

    <QuizProgressBar :current="currentIndex" :total="total" class="mb-6" />

    <Badge :label="currentQuestion.topic" color="blue" class="mb-3" />

    <Text tag="h2" variant="heading" class="mb-4">
      {{ currentQuestion.question }}
    </Text>

    <QuizOptions
      :options="currentQuestion.options"
      :selected-index="selectedIndex"
      :correct-index="currentQuestion.correctIndex"
      :is-answered="isAnswered"
      @select="selectOption"
    />

    <div
      v-if="isAnswered"
      aria-live="polite"
      class="mt-4 p-3 rounded-lg font-semibold"
      :class="isCorrect
        ? 'bg-green-50 dark:bg-green-950/30 text-green-900 dark:text-green-200'
        : 'bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200'"
    >
      {{ isCorrect ? 'Correcto' : 'Incorrecto' }}
    </div>

    <QuizAnswer
      :answer-markdown="currentQuestion.answerMarkdown"
      :code="currentQuestion.code"
      :revealed="isAnswered"
    />

    <div class="flex justify-between mt-6">
      <Button
        label="Anterior"
        variant="ghost"
        :disabled="!canGoPrev"
        @click="goPrev"
      />
      <Button
        label="Siguiente"
        variant="primary"
        :disabled="!canGoNext"
        @click="goNext"
      />
    </div>
  </div>
</template>
