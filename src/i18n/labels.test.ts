import { describe, expect, it } from 'vitest'
import { labels } from './labels.ts'

describe('counted labels', () => {
  it('counts course projects and courses in each language', () => {
    expect(labels.en.showCourseProjects(1)).toBe('Show 1 course project')
    expect(labels.en.showCourses(4)).toBe('Show 4 courses')
    expect(labels.et.showCourses(4)).toBe('Näita 4 kursust')
    expect(labels.ru.showCourseProjects(3)).toBe('Показать 3 учебных проекта')
    expect(labels.ru.showCourseProjects(5)).toBe('Показать 5 учебных проектов')
    expect(labels.ru.showCourses(21)).toBe('Показать 21 курс')
  })
})
