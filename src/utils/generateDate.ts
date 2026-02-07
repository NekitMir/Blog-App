export const getRandomDate = (daysAgo: number) => {
  const date = new Date(Date.now() - Math.random() * daysAgo * 24 * 60 * 60 * 1000)
  return date.toLocaleDateString('ru-RU')
}